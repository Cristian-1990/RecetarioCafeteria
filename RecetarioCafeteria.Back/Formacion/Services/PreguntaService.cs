using CSharpFunctionalExtensions;
using Microsoft.EntityFrameworkCore;
using RecetarioCafeteria.Back.Errors.Common;
using RecetarioCafeteria.Back.Formacion.Dto;
using RecetarioCafeteria.Back.Formacion.Entity;
using RecetarioCafeteria.Back.Formacion.Errors;
using RecetarioCafeteria.Back.Formacion.Mappers;
using RecetarioCafeteria.Back.Formacion.Repositories;
using RecetarioCafeteria.Back.Validators.Common;
using Serilog;

namespace RecetarioCafeteria.Back.Formacion.Services;

public class PreguntaService(IPreguntaRepository repository, IValidador<GuardarPreguntaRequest> validador) : IPreguntaService
{
    public const int MaximoCategoria = 30;

    public async Task<IReadOnlyList<CategoriaResponse>> GetCategoriasAsync() =>
        (await repository.GetCategoriasAsync()).Select(c => c.ToResponse()).ToList();

    public async Task<IReadOnlyList<PreguntaResponse>> GetAllAsync() =>
        (await repository.GetAllAsync()).Select(p => p.ToResponse()).ToList();

    public async Task<Result<CategoriaResponse, DomainError>> SaveCategoriaAsync(int? id, string nombre)
    {
        nombre = nombre.Trim();
        if (nombre.Length is 0 or > MaximoCategoria)
            return Result.Failure<CategoriaResponse, DomainError>(PreguntaErrors.Validation(
                [$"El nombre de la categoría debe tener entre 1 y {MaximoCategoria} letras."]));

        var categorias = await repository.GetCategoriasAsync();
        if (categorias.Any(c => c.Id != id && c.Nombre.Equals(nombre, StringComparison.CurrentCultureIgnoreCase)))
            return Result.Failure<CategoriaResponse, DomainError>(PreguntaErrors.Validation(["Ya hay una categoría con ese nombre."]));

        var categoria = id is null ? new CategoriaEntity() : categorias.FirstOrDefault(c => c.Id == id);
        if (categoria is null)
            return Result.Failure<CategoriaResponse, DomainError>(PreguntaErrors.CategoriaNotFound());

        categoria.Nombre = nombre;
        try
        {
            await repository.SaveAsync(categoria);
            return Result.Success<CategoriaResponse, DomainError>(categoria.ToResponse());
        }
        catch (DbUpdateException ex)
        {
            Log.Error(ex, "Error al guardar una categoría de la formación");
            return Result.Failure<CategoriaResponse, DomainError>(PreguntaErrors.DatabaseError(ex.Message));
        }
    }

    public async Task<Result<PreguntaResponse, DomainError>> SaveAsync(int? id, GuardarPreguntaRequest request)
    {
        var validada = validador.Validar(request);
        if (validada.IsFailure)
            return Result.Failure<PreguntaResponse, DomainError>(validada.Error);

        var categoria = (await repository.GetCategoriasAsync()).FirstOrDefault(c => c.Id == request.CategoriaId);
        if (categoria is null)
            return Result.Failure<PreguntaResponse, DomainError>(PreguntaErrors.CategoriaNotFound());

        var pregunta = id is null ? new PreguntaEntity() : await repository.GetByIdAsync(id.Value);
        if (pregunta is null)
            return Result.Failure<PreguntaResponse, DomainError>(PreguntaErrors.NotFound());

        pregunta.Categoria = categoria;
        pregunta.CategoriaId = categoria.Id;
        pregunta.Texto = request.Texto.Trim();
        pregunta.Opciones = request.Opciones.Select(o => o.Trim()).ToList();
        pregunta.Correcta = request.Correcta;
        pregunta.Explicacion = request.Explicacion.Trim();
        pregunta.Activa = request.Activa;
        try
        {
            await repository.SaveAsync(pregunta);
            return Result.Success<PreguntaResponse, DomainError>(pregunta.ToResponse());
        }
        catch (DbUpdateException ex)
        {
            Log.Error(ex, "Error al guardar una pregunta de la formación");
            return Result.Failure<PreguntaResponse, DomainError>(PreguntaErrors.DatabaseError(ex.Message));
        }
    }
}
