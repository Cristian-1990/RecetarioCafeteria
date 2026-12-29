using CSharpFunctionalExtensions;
using Microsoft.EntityFrameworkCore;
using RecetarioCafeteria.Back.Errors.Common;
using RecetarioCafeteria.Back.Formacion.Dto;
using RecetarioCafeteria.Back.Formacion.Entity;
using RecetarioCafeteria.Back.Formacion.Errors;
using RecetarioCafeteria.Back.Formacion.Mappers;
using RecetarioCafeteria.Back.Formacion.Models;
using RecetarioCafeteria.Back.Formacion.Recetas;
using RecetarioCafeteria.Back.Formacion.Repositories;
using RecetarioCafeteria.Back.Formacion.Validators;
using RecetarioCafeteria.Back.Validators.Common;
using Serilog;

namespace RecetarioCafeteria.Back.Formacion.Services;

public class TostadasEditorService(
    ITostadasRepository repository, ILectorRecetas lector, IValidador<GuardarTostadaRequest> validador) : ITostadasEditorService
{
    private const int ErroresALaVista = 5;

    public async Task<IReadOnlyList<TostadaEditableResponse>> GetAllAsync() =>
        (await repository.GetRecetasAsync()).Select(r => r.ToEditable()).ToList();

    public async Task<IReadOnlyList<IngredienteTostadaResponse>> GetIngredientesAsync() =>
        (await repository.GetIngredientesAsync()).Where(i => !i.EsPan).Select(i => i.ToResponse()).ToList();

    public async Task<IReadOnlyList<string>> GetSugerenciasAsync()
    {
        var puestas = (await repository.GetRecetasAsync()).Select(r => r.Nombre).ToHashSet(StringComparer.CurrentCultureIgnoreCase);
        return (await lector.GetAllAsync())
            .Where(r => r.Tipo is TipoReceta.Salado && !puestas.Contains(r.Titulo)).Select(r => r.Titulo).ToList();
    }

    public async Task<ResumenTostadasResponse> GetResumenAsync()
    {
        var contadores = await repository.GetContadoresAsync();
        var recetas = (await repository.GetRecetasAsync()).ToDictionary(r => r.Id, r => r.Nombre);
        var ingredientes = (await repository.GetIngredientesAsync()).ToDictionary(i => i.Id, i => i.Nombre);
        var partidas = contadores.Sum(c => c.Partidas);

        return new ResumenTostadasResponse(
            partidas, partidas == 0 ? 0 : contadores.Sum(c => c.PuntosTotales) / partidas,
            contadores.Select(c => c.MejorRacha).DefaultIfEmpty().Max(),
            contadores.Sum(c => c.PanesQuemados), contadores.Sum(c => c.PanesPalidos),
            (await repository.GetErroresAsync())
                .GroupBy(e => (e.RecetaId, e.IngredienteId))
                .Select(g => new ErrorTostadaResponse(recetas[g.Key.RecetaId], ingredientes[g.Key.IngredienteId], g.Sum(e => e.Veces)))
                .OrderByDescending(e => e.Veces).ThenBy(e => e.Receta).Take(ErroresALaVista).ToList());
    }

    public async Task<UnitResult<DomainError>> ActivarAsync(int id, bool activa) =>
        await repository.ActivarAsync(id, activa)
            ? UnitResult.Success<DomainError>()
            : UnitResult.Failure(TostadasErrors.NotFound());

    public async Task<UnitResult<DomainError>> SaveAsync(int? id, GuardarTostadaRequest request)
    {
        var validado = validador.Validar(request);
        if (validado.IsFailure)
            return UnitResult.Failure(validado.Error);

        var recetas = await repository.GetRecetasAsync();
        var actual = recetas.FirstOrDefault(r => r.Id == id);
        if (id is not null && actual is null)
            return UnitResult.Failure(TostadasErrors.NotFound());

        var nombre = request.Nombre.Trim();
        if (recetas.Any(r => r.Id != id && r.Nombre.Equals(nombre, StringComparison.CurrentCultureIgnoreCase)))
            return UnitResult.Failure(TostadasErrors.Validation(["Ya hay una tostada con ese nombre."]));

        var ingredientes = await repository.GetIngredientesAsync();
        if (request.Capas.Any(c => !ingredientes.Any(i => i.Id == c && !i.EsPan)))
            return UnitResult.Failure(TostadasErrors.Validation(["Hay un ingrediente que ya no existe. Quítalo y elige otro."]));

        // De momento todas llevan masa madre, que es el primer pan que se cargó
        var panId = actual?.PanId ?? ingredientes.Where(i => i.EsPan).Min(i => i.Id);
        try
        {
            var guardada = await repository.SaveRecetaAsync(new RecetaTostadaEntity
            {
                Id = id ?? 0, Nombre = nombre, Activa = request.Activa, PanId = panId,
                Capas = request.Capas.Select((c, i) => new CapaTostadaEntity { RecetaId = id ?? 0, Orden = i + 1, IngredienteId = c }).ToList()
            });
            return guardada ? UnitResult.Success<DomainError>() : UnitResult.Failure(TostadasErrors.NotFound());
        }
        catch (DbUpdateException ex)
        {
            Log.Error(ex, "Error al guardar una tostada del juego");
            return UnitResult.Failure(TostadasErrors.DatabaseError(ex.Message));
        }
    }

    public async Task<Result<IngredienteTostadaResponse, DomainError>> CreateIngredienteAsync(string nombre)
    {
        nombre = nombre.Trim();
        if (nombre.Length is 0 or > TostadaValidador.MaximoIngrediente)
            return Fallo(TostadasErrors.Validation([$"Escribe el ingrediente, con {TostadaValidador.MaximoIngrediente} letras como mucho."]));

        var clave = NombreIngrediente.Clave(nombre);
        if ((await repository.GetIngredientesAsync()).FirstOrDefault(i => NombreIngrediente.Clave(i.Nombre) == clave) is { } igual)
            return Fallo(TostadasErrors.Validation([$"Ya está en la lista: «{igual.Nombre}»."]));

        var ingrediente = new IngredienteTostadaEntity { Nombre = char.ToUpper(nombre[0]) + nombre[1..] };
        try
        {
            await repository.CreateIngredienteAsync(ingrediente);
            return Result.Success<IngredienteTostadaResponse, DomainError>(ingrediente.ToResponse());
        }
        catch (DbUpdateException ex)
        {
            Log.Error(ex, "Error al crear un ingrediente del juego de tostadas");
            return Fallo(TostadasErrors.DatabaseError(ex.Message));
        }

        static Result<IngredienteTostadaResponse, DomainError> Fallo(DomainError error) =>
            Result.Failure<IngredienteTostadaResponse, DomainError>(error);
    }
}
