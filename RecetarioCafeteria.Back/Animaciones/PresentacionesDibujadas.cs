using RecetarioCafeteria.Back.Models;

namespace RecetarioCafeteria.Back.Animaciones;

/// <summary>Cómo se coloca una receta al servirla: el dibujo ("archivo/animación") y dónde va cada cosa.</summary>
public sealed record PresentacionDibujada(string Clave, string[] Colocacion);

/// <summary>
/// Presentaciones que tienen dibujo. Igual que en los grupos, se sabe por los dibujos de los pasos de la
/// receta, así que no hace falta guardar nada en la base de datos.
/// </summary>
public static class PresentacionesDibujadas
{
    private static readonly Dictionary<string, PresentacionDibujada> PorReceta = new()
    {
        ["carrot-cake"] = new("presentacion-carrot-cake/montar",
        [
            "Bandeja de madera, en vertical",
            "El mantel en el centro, apaisado",
            "Arriba, la servilleta blanca en rombo",
            "El tenedor recto a la derecha, con las puntas sobre la servilleta",
            "La porción, con la punta hacia abajo",
            "Media nuez encima de la porción"
        ])
    };

    public static IEnumerable<PresentacionDibujada> Todas => PorReceta.Values;

    /// <summary>La presentación dibujada de la receta, o null si no tiene.</summary>
    public static PresentacionDibujada? De(Receta receta) => receta.Pasos
        .Select(p => CatalogoAnimaciones.RecetaDe(p.Animacion))
        .Where(clave => clave is not null)
        .Select(clave => PorReceta.GetValueOrDefault(clave!))
        .FirstOrDefault(p => p is not null);
}
