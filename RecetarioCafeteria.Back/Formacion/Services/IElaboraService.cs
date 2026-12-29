using CSharpFunctionalExtensions;
using RecetarioCafeteria.Back.Errors.Common;
using RecetarioCafeteria.Back.Formacion.Dto;

namespace RecetarioCafeteria.Back.Formacion.Services;

/// <summary>El juego "Elabora la receta", con las recetas del recetario.</summary>
public interface IElaboraService
{
    /// <summary>Las recetas que se pueden jugar y cómo le ha ido al trabajador en cada una.</summary>
    Task<IReadOnlyList<RecetaElegirResponse>> GetRecetasAsync(string trabajadorId);

    /// <summary>Prepara una partida: mezcla la despensa y pone las explicaciones. No guarda nada.</summary>
    Task<Result<RecetaParaJugar, DomainError>> EmpezarAsync(int recetaId);

    /// <summary>Guarda una receta completada.</summary>
    Task<UnitResult<DomainError>> TerminarAsync(string trabajadorId, int recetaId, int fallos);
}
