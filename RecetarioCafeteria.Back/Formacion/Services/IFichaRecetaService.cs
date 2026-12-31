using CSharpFunctionalExtensions;
using RecetarioCafeteria.Back.Errors.Common;
using RecetarioCafeteria.Back.Formacion.Dto;

namespace RecetarioCafeteria.Back.Formacion.Services;

/// <summary>Lo que el encargado prepara de cada receta para el juego: explicaciones, orden e intrusos.</summary>
public interface IFichaRecetaService
{
    Task<IReadOnlyList<RecetaResumenResponse>> GetAllAsync();

    Task<Result<FichaRecetaResponse, DomainError>> GetByIdAsync(int recetaId);

    Task<UnitResult<DomainError>> SaveAsync(int recetaId, GuardarFichaRequest request);
}
