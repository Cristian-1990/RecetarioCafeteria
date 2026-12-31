using CSharpFunctionalExtensions;
using RecetarioCafeteria.Back.Errors.Common;
using RecetarioCafeteria.Back.Formacion.Dto;
using RecetarioCafeteria.Back.Formacion.Models;

namespace RecetarioCafeteria.Back.Formacion.Services;

/// <summary>Los tests y repasos que juega un trabajador.</summary>
public interface ITestService
{
    Task<Result<PartidaResponse, DomainError>> EmpezarAsync(string trabajadorId, ModoJuego modo);

    /// <summary>Corrige y guarda una respuesta. Con la última, el test queda terminado.</summary>
    Task<Result<MarcadorResponse, DomainError>> ResponderAsync(string trabajadorId, ResponderRequest request);
}
