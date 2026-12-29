using RecetarioCafeteria.Back.Formacion.Models;

namespace RecetarioCafeteria.Back.Formacion.Dto;

/// <param name="Revisada">El encargado ya la ha guardado alguna vez.</param>
/// <param name="ConOrden">En el juego también se ordenan los pasos.</param>
public record RecetaResumenResponse(int Id, string Titulo, TipoReceta Tipo, bool Revisada, bool ConOrden);

public record ExplicacionIngredienteDto(string Clave, string Nombre, string Texto);

public record ExplicacionPasoDto(string Clave, string Titulo, string Texto, bool OrdenImporta);

public record IntrusoDto(string Nombre, string Motivo);

/// <summary>Lo que el encargado puede cambiar de una receta en el juego. La receta en sí no se toca.</summary>
/// <param name="Sugerencias">Ingredientes de otras recetas que valen como intrusos.</param>
public record FichaRecetaResponse(
    int Id, string Titulo, IReadOnlyList<ExplicacionIngredienteDto> Ingredientes, IReadOnlyList<ExplicacionPasoDto> Pasos,
    IReadOnlyList<IntrusoDto> Intrusos, IReadOnlyList<string> Sugerencias);

public record GuardarFichaRequest(
    IReadOnlyList<ExplicacionIngredienteDto> Ingredientes, IReadOnlyList<ExplicacionPasoDto> Pasos, IReadOnlyList<IntrusoDto> Intrusos);
