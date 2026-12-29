using CSharpFunctionalExtensions;
using RecetarioCafeteria.Back.Errors.Common;
using RecetarioCafeteria.Back.Formacion.Dto;
using RecetarioCafeteria.Back.Formacion.Models;

namespace RecetarioCafeteria.Back.Formacion.Services;

/// <summary>Los juegos "El intruso" y "Elabora la receta", con las recetas del recetario.</summary>
public interface IElaboraService
{
    /// <summary>
    /// Todas las recetas de una categoría, en un orden al azar y listas para jugar. Con null, las de todas las
    /// categorías mezcladas. Las despensas van sin mezclar y con los intrusos de sobra: cada nivel coge los suyos.
    /// No guarda nada.
    /// </summary>
    Task<IReadOnlyList<RecetaParaJugar>> GetRondaAsync(TipoReceta? categoria);

    /// <summary>Prepara una partida: mezcla la despensa y pone las explicaciones. No guarda nada.</summary>
    Task<Result<RecetaParaJugar, DomainError>> EmpezarAsync(int recetaId);

    /// <summary>Guarda una receta completada.</summary>
    Task<UnitResult<DomainError>> TerminarAsync(string trabajadorId, int recetaId, int fallos);
}
