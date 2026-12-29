using CSharpFunctionalExtensions;
using Microsoft.EntityFrameworkCore;
using RecetarioCafeteria.Back.Errors.Common;
using RecetarioCafeteria.Back.Formacion.Dto;
using RecetarioCafeteria.Back.Formacion.Entity;
using RecetarioCafeteria.Back.Formacion.Errors;
using RecetarioCafeteria.Back.Formacion.Recetas;
using RecetarioCafeteria.Back.Formacion.Repositories;
using RecetarioCafeteria.Back.Validators.Common;
using Serilog;

namespace RecetarioCafeteria.Back.Formacion.Services;

public class FichaRecetaService(
    ILectorRecetas lector, IFichaRecetaRepository repository, IValidador<GuardarFichaRequest> validador) : IFichaRecetaService
{
    public async Task<IReadOnlyList<RecetaResumenResponse>> GetAllAsync()
    {
        var revisadas = await repository.GetRevisadasAsync();
        return (await lector.GetAllAsync())
            .Select(r => new RecetaResumenResponse(
                r.Id, r.Titulo, r.Tipo, revisadas.Contains(r.Id), r.Pasos.Count >= ElaboraService.MinimoPasos))
            .ToList();
    }

    public async Task<Result<FichaRecetaResponse, DomainError>> GetByIdAsync(int recetaId)
    {
        var todas = await lector.GetAllAsync();
        var receta = todas.FirstOrDefault(r => r.Id == recetaId);
        if (receta is null)
            return Result.Failure<FichaRecetaResponse, DomainError>(RecetaJuegoErrors.NotFound());

        var ficha = await repository.GetAsync(recetaId);
        var pasos = receta.Pasos.Count >= ElaboraService.MinimoPasos ? receta.Pasos : [];
        return Result.Success<FichaRecetaResponse, DomainError>(new FichaRecetaResponse(
            receta.Id, receta.Titulo,
            receta.Ingredientes.Where(i => !i.Opcional)
                .Select(i => new ExplicacionIngredienteDto(i.Clave, i.Nombre, Explicaciones.De(receta, i, ficha) ?? string.Empty)).ToList(),
            pasos.DistinctBy(p => p.Clave)
                .Select(p => new ExplicacionPasoDto(
                    p.Clave, p.Titulo, Explicaciones.De(p, ficha) ?? string.Empty, Explicaciones.OrdenImporta(p, ficha))).ToList(),
            ficha?.Intrusos.Select(i => new IntrusoDto(i.Nombre, i.Motivo)).ToList() ?? [],
            Intrusos.Candidatos(receta, todas).Select(c => c.Ingrediente.Nombre).Order().ToList()));
    }

    public async Task<UnitResult<DomainError>> SaveAsync(int recetaId, GuardarFichaRequest request)
    {
        var receta = (await lector.GetAllAsync()).FirstOrDefault(r => r.Id == recetaId);
        if (receta is null)
            return UnitResult.Failure(RecetaJuegoErrors.NotFound());

        // Una fila sin nada escrito no es un intruso. Los ingredientes son los de la receta, con los opcionales
        var intrusos = request.Intrusos.Where(i => !string.IsNullOrWhiteSpace(i.Nombre) || !string.IsNullOrWhiteSpace(i.Motivo)).ToList();
        var textos = request.Ingredientes.DistinctBy(i => i.Clave).ToDictionary(i => i.Clave, i => i.Texto);
        var ingredientes = receta.Ingredientes
            .Select(i => new ExplicacionIngredienteDto(i.Clave, i.Nombre, textos.GetValueOrDefault(i.Clave, string.Empty))).ToList();

        var validado = validador.Validar(request with { Ingredientes = ingredientes, Intrusos = intrusos });
        if (validado.IsFailure)
            return UnitResult.Failure(validado.Error);

        try
        {
            await repository.ReplaceAsync(new FichaRecetaEntity
            {
                RecetaId = recetaId,
                Ingredientes = ingredientes
                    .Select(i => new ExplicacionIngredienteEntity { Clave = i.Clave, Texto = i.Texto.Trim() }).ToList(),
                Pasos = request.Pasos.DistinctBy(p => p.Clave)
                    .Select(p => new ExplicacionPasoEntity { Clave = p.Clave, Texto = p.Texto.Trim(), OrdenImporta = p.OrdenImporta }).ToList(),
                Intrusos = intrusos
                    .Select(i => new IntrusoEntity { Nombre = i.Nombre.Trim(), Motivo = i.Motivo.Trim() }).ToList()
            });
            return UnitResult.Success<DomainError>();
        }
        catch (DbUpdateException ex)
        {
            Log.Error(ex, "Error al guardar la ficha de la receta {RecetaId}", recetaId);
            return UnitResult.Failure(RecetaJuegoErrors.DatabaseError(ex.Message));
        }
    }
}
