using RecetarioCafeteria.Back.Formacion.Models;

namespace RecetarioCafeteria.Back.Formacion.Dto;

/// <param name="Hecha">El trabajador ya la ha completado alguna vez.</param>
/// <param name="SinFallos">La ha completado alguna vez sin ningún fallo.</param>
public record RecetaElegirResponse(int Id, string Titulo, string FotoUrl, TipoReceta Tipo, bool Hecha, bool SinFallos);

/// <param name="Explicacion">Para qué sirve o, si es un intruso, por qué no va. Null si no se ha escrito.</param>
public record IngredienteJuego(string Nombre, string? Dibujo, bool Intruso, string? Explicacion);

/// <param name="Explicacion">Por qué va en este momento. Null si no se ha escrito.</param>
/// <param name="Bloque">Los pasos del mismo bloque se pueden hacer en cualquier orden.</param>
public record PasoJuego(string Titulo, string? Detalle, string? Animacion, string? Explicacion, int Bloque);

/// <param name="Despensa">Ingredientes e intrusos, ya mezclados.</param>
/// <param name="Pasos">En su orden correcto. Vacío si la receta tiene tan pocos que ordenarlos no enseña nada.</param>
public record RecetaParaJugar(
    int Id, string Titulo, string FotoUrl, IReadOnlyList<IngredienteJuego> Despensa, IReadOnlyList<PasoJuego> Pasos);
