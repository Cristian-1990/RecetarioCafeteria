using CSharpFunctionalExtensions;
using RecetarioCafeteria.Back.Errors.Common;
using RecetarioCafeteria.Back.Formacion.Dto;
using RecetarioCafeteria.Back.Formacion.Tostadas;

namespace RecetarioCafeteria.Back.Formacion.Services;

/// <summary>El juego «Servicio de tostadas».</summary>
public interface ITostadasService
{
    Task<JuegoTostadasResponse> GetJuegoAsync();

    /// <summary>Guarda una partida acabada, y sus contadores sin nombre.</summary>
    Task<Result<FinTostadasResponse, DomainError>> TerminarAsync(string trabajadorId, PartidaTostadas partida);
}
