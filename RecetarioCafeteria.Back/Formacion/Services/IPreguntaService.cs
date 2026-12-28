using CSharpFunctionalExtensions;
using RecetarioCafeteria.Back.Errors.Common;
using RecetarioCafeteria.Back.Formacion.Dto;

namespace RecetarioCafeteria.Back.Formacion.Services;

/// <summary>El banco de preguntas y sus categorías. Lo cambia solo el encargado.</summary>
public interface IPreguntaService
{
    Task<IReadOnlyList<CategoriaResponse>> GetCategoriasAsync();
    Task<IReadOnlyList<PreguntaResponse>> GetAllAsync();

    /// <param name="id">Null para crear una nueva.</param>
    /// <param name="nombre">Nombre de la categoría.</param>
    Task<Result<CategoriaResponse, DomainError>> SaveCategoriaAsync(int? id, string nombre);

    /// <param name="id">Null para crear una nueva.</param>
    /// <param name="request">Datos de la pregunta.</param>
    Task<Result<PreguntaResponse, DomainError>> SaveAsync(int? id, GuardarPreguntaRequest request);
}
