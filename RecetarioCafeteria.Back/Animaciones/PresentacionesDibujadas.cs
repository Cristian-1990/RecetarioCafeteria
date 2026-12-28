using RecetarioCafeteria.Back.Models;

namespace RecetarioCafeteria.Back.Animaciones;

/// <summary>
/// Cómo se presenta una receta: el dibujo ("archivo/animación") y, como mucho, 3 líneas cortas.
/// Lo que ya se ve en el dibujo (bandeja, mantel, servilleta y cubiertos) no se escribe.
/// </summary>
public sealed record PresentacionDibujada(string Clave, string[] Pasos);

/// <summary>
/// Presentaciones que tienen dibujo. Igual que en los grupos, se sabe por los dibujos de los pasos de la
/// receta, así que no hace falta guardar nada en la base de datos.
/// </summary>
public static class PresentacionesDibujadas
{
    private static readonly Dictionary<string, PresentacionDibujada> PorReceta = new()
    {
        ["carrot-cake"] = Nueva("carrot-cake", "Marca la tarta en cruz", "Divide un cuarto en 3", "Media nuez encima"),
        ["cheesecake"] = Nueva("cheesecake", "Marca la tarta en cruz", "Divide un cuarto en 3"),
        ["banana-bread"] = Nueva("banana-bread", "Corta en 8 rebanadas", "Sírvela tumbada"),
        ["cookie-bizcocho"] = Nueva("cookie-bizcocho", "Corta en 8 rebanadas", "Sírvela tumbada"),
        ["juan-limon"] = Nueva("juan-limon", "Corta en 8 rebanadas", "Sírvela tumbada"),
        ["negro-borracho"] = Nueva("negro-borracho", "Corta en 10 rebanadas", "Sírvela tumbada", "Sirope de dulce de leche encima"),
        ["lemon-pie"] = Nueva("lemon-pie", "Una tartaleta entera"),
        ["cinnamon-roll"] = Nueva("cinnamon-roll", "Quita el film", "30 segundos al micro, al máximo", "Crema y canela")
    };

    public static IEnumerable<PresentacionDibujada> Todas => PorReceta.Values;

    /// <summary>La presentación dibujada de la receta, o null si no tiene.</summary>
    public static PresentacionDibujada? De(Receta receta) => receta.Pasos
        .Select(p => CatalogoAnimaciones.RecetaDe(p.Animacion))
        .Where(clave => clave is not null)
        .Select(clave => PorReceta.GetValueOrDefault(clave!))
        .FirstOrDefault(p => p is not null);

    private static PresentacionDibujada Nueva(string receta, params string[] pasos) =>
        new($"presentacion-{receta}/montar", pasos);
}
