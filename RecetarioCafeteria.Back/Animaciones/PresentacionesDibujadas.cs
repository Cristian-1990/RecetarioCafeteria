using RecetarioCafeteria.Back.Models;

namespace RecetarioCafeteria.Back.Animaciones;

/// <summary>Cómo se corta y se coloca una receta al servirla: el dibujo ("archivo/animación") y dónde va cada cosa.</summary>
public sealed record PresentacionDibujada(string Clave, string[] Colocacion);

/// <summary>
/// Presentaciones que tienen dibujo. Igual que en los grupos, se sabe por los dibujos de los pasos de la
/// receta, así que no hace falta guardar nada en la base de datos.
/// </summary>
public static class PresentacionesDibujadas
{
    private const string Tenedor = "El tenedor recto a la derecha, con las puntas sobre la servilleta";
    private const string TenedorYCuchillo = "A la derecha, el tenedor y el cuchillo, rectos";
    private const string Porcion = "La porción, con la punta hacia abajo";
    private const string Rebanada = "La rebanada, tumbada sobre el mantel";
    private const string CortarTarta = "Marca una cruz recta en la tarta, divide un cuarto en 3 y saca una porción";
    private const string CortarBizcocho = "Corta el bizcocho en 8 y saca una rebanada";

    private static readonly Dictionary<string, PresentacionDibujada> PorReceta = new()
    {
        ["carrot-cake"] = Nueva("carrot-cake", CortarTarta, Tenedor, Porcion, "Media nuez encima de la porción"),
        ["cheesecake"] = Nueva("cheesecake", CortarTarta, Tenedor, Porcion),
        ["banana-bread"] = Nueva("banana-bread", CortarBizcocho, TenedorYCuchillo, Rebanada),
        ["cookie-bizcocho"] = Nueva("cookie-bizcocho", CortarBizcocho, TenedorYCuchillo, Rebanada),
        ["juan-limon"] = Nueva("juan-limon", CortarBizcocho, TenedorYCuchillo, Rebanada),
        ["negro-borracho"] = Nueva("negro-borracho", CortarBizcocho, TenedorYCuchillo, Rebanada,
            "Un chorrito de sirope de dulce de leche por la parte de arriba"),
        ["lemon-pie"] = Nueva("lemon-pie", "Coge una tartaleta entera", TenedorYCuchillo, "La tartaleta, sobre el mantel"),
        ["cinnamon-roll"] = Nueva("cinnamon-roll", "Quita el film y calienta el rollo 30 segundos en el microondas, al máximo", TenedorYCuchillo,
            "El rollo, sobre el mantel", "Por último, la crema en rejilla y un toque de canela")
    };

    public static IEnumerable<PresentacionDibujada> Todas => PorReceta.Values;

    /// <summary>La presentación dibujada de la receta, o null si no tiene.</summary>
    public static PresentacionDibujada? De(Receta receta) => receta.Pasos
        .Select(p => CatalogoAnimaciones.RecetaDe(p.Animacion))
        .Where(clave => clave is not null)
        .Select(clave => PorReceta.GetValueOrDefault(clave!))
        .FirstOrDefault(p => p is not null);

    // Todas llevan la misma bandeja: solo cambian el primer paso, los cubiertos y la comida
    private static PresentacionDibujada Nueva(string receta, string antes, string cubiertos, params string[] comida) =>
        new($"presentacion-{receta}/montar",
        [
            antes,
            "Bandeja de madera, en vertical",
            "El mantel en el centro, apaisado",
            "Arriba, la servilleta blanca en rombo",
            cubiertos,
            .. comida
        ]);
}
