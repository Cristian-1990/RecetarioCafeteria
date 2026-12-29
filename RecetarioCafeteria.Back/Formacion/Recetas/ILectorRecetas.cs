using RecetarioCafeteria.Back.Animaciones;
using RecetarioCafeteria.Back.Formacion.Models;

namespace RecetarioCafeteria.Back.Formacion.Recetas;

/// <param name="Clave">Con la que se guardan sus explicaciones. No es el Id del recetario, que cambia al editar la receta.</param>
/// <param name="Dibujo">Dibujo del recetario, por ejemplo "ice-matcha/hielo". Null si no tiene.</param>
public record IngredienteLeido(string Clave, string Nombre, string? Dibujo, bool Opcional);

/// <param name="Animacion">Animación del recetario, por ejemplo "ice-matcha/batir". Null si no tiene.</param>
public record PasoLeido(string Clave, string Titulo, string? Detalle, string? Animacion);

/// <param name="Pasos">En el orden en que se hacen.</param>
/// <param name="Palabras">Todas las de la receta: lo que se nombra aquí no puede ser un intruso.</param>
/// <param name="Presentacion">El dibujo de cómo se sirve. Null si no tiene.</param>
public record RecetaLeida(
    int Id, string Titulo, string FotoUrl, TipoReceta Tipo,
    IReadOnlyList<IngredienteLeido> Ingredientes, IReadOnlyList<PasoLeido> Pasos, IReadOnlySet<string> Palabras,
    PresentacionDibujada? Presentacion);

/// <summary>
/// La única puerta de la formación al recetario, y solo de lectura. Para llevar el módulo a otra app basta con
/// cambiar esta pieza.
/// </summary>
public interface ILectorRecetas
{
    Task<IReadOnlyList<RecetaLeida>> GetAllAsync();
}
