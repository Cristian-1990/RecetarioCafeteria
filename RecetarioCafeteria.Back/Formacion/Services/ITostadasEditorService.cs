using CSharpFunctionalExtensions;
using RecetarioCafeteria.Back.Errors.Common;
using RecetarioCafeteria.Back.Formacion.Dto;

namespace RecetarioCafeteria.Back.Formacion.Services;

/// <summary>Lo que el encargado prepara del juego de tostadas. No toca el recetario.</summary>
public interface ITostadasEditorService
{
    Task<IReadOnlyList<TostadaEditableResponse>> GetAllAsync();

    /// <summary>Lo que se puede poner encima del pan.</summary>
    Task<IReadOnlyList<IngredienteTostadaResponse>> GetIngredientesAsync();

    /// <summary>Recetas de salados del recetario que todavía no están en el juego.</summary>
    Task<IReadOnlyList<string>> GetSugerenciasAsync();

    Task<ResumenTostadasResponse> GetResumenAsync();

    Task<UnitResult<DomainError>> ActivarAsync(int id, bool activa);

    /// <param name="id">Null para una nueva.</param>
    Task<UnitResult<DomainError>> SaveAsync(int? id, GuardarTostadaRequest request);

    Task<Result<IngredienteTostadaResponse, DomainError>> CreateIngredienteAsync(string nombre);
}
