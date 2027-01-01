using CSharpFunctionalExtensions;
using RecetarioCafeteria.Back.Errors.Common;
using RecetarioCafeteria.Back.Formacion.Dto;

namespace RecetarioCafeteria.Back.Formacion.Services;

/// <summary>Lo que un trabajador ve de lo que ha jugado: el ranking del mes y su perfil.</summary>
public interface IProgresoService
{
    /// <summary>
    /// Cuenta el mejor test del mes de cada uno, más lo que hayan sumado sus tostadas. Solo devuelve el podio y el puesto de quien pregunta: nadie
    /// puede ver en qué posición están los demás.
    /// </summary>
    Task<RankingResponse> GetRankingAsync(string trabajadorId);

    Task<Result<PerfilResponse, DomainError>> GetPerfilAsync(string trabajadorId);
}
