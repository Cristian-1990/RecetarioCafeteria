using CSharpFunctionalExtensions;
using RecetarioCafeteria.Back.Errors.Common;
using RecetarioCafeteria.Back.Formacion.Dto;

namespace RecetarioCafeteria.Back.Formacion.Services;

/// <summary>Los premios del ranking. Los ven todos, pero los cambia solo el encargado, que también los entrega.</summary>
public interface IPremioService
{
    Task<IReadOnlyList<PremioResponse>> GetAllAsync();

    /// <param name="id">Null para crear uno nuevo.</param>
    /// <param name="request">Datos del premio.</param>
    Task<Result<PremioResponse, DomainError>> SaveAsync(int? id, GuardarPremioRequest request);

    Task<UnitResult<DomainError>> DeleteAsync(int id);
}
