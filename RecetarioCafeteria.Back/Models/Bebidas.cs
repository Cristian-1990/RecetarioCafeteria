using RecetarioCafeteria.Back.Animaciones;

namespace RecetarioCafeteria.Back.Models;

public enum TemperaturaBebida
{
    Frio,
    Caliente
}

/// <summary>
/// En los menús hay una sola categoría de bebidas, con dos dentro: con café (Cafe) y sin café (Bebidas).
/// Los nombres guardados en la base de datos no cambian; solo cambia lo que se lee en pantalla.
/// </summary>
public static class Bebidas
{
    // La receta no guarda si es fría: se sabe por su título. Lo que no lleve ninguna de estas palabras es caliente
    private static readonly string[] PalabrasFrias =
    [
        "frio", "fria", "ice", "iced", "cold", "hielo", "helado", "helada", "frappe", "granizado", "granizada",
        "milkshake", "smoothie", "matchashake", "batido", "shakerato", "tonic", "tonica", "zumo", "limonada", "refresco"
    ];

    public static string Nombre(this CategoriaReceta categoria) => categoria switch
    {
        CategoriaReceta.Bebidas => "Bebidas sin café",
        CategoriaReceta.Cafe => "Bebidas con café",
        CategoriaReceta.Reposteria => "Repostería",
        _ => categoria.ToString()
    };

    public static bool EsBebida(this CategoriaReceta categoria) => categoria is CategoriaReceta.Bebidas or CategoriaReceta.Cafe;

    /// <summary>La categoría del menú principal en la que está: las bebidas con café están dentro de Bebidas.</summary>
    public static CategoriaReceta Principal(this CategoriaReceta categoria) =>
        categoria.EsBebida() ? CategoriaReceta.Bebidas : categoria;

    public static string NombrePrincipal(this CategoriaReceta categoria) =>
        categoria.EsBebida() ? "Bebidas" : categoria.Nombre();

    public static TemperaturaBebida Temperatura(this Receta receta) =>
        CatalogoAnimaciones.Normalizar(receta.Titulo).Split(' ').Any(PalabrasFrias.Contains)
            ? TemperaturaBebida.Frio
            : TemperaturaBebida.Caliente;
}
