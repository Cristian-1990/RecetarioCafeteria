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
    private const string PlatoNegro = "En el plato negro";
    private const string SalYLima = "Sal del Himalaya y lima al lado";
    private const string CerrarMollete = "Cierra el mollete";
    private const string Patatas = "Patatas al lado";
    private const string Palillo = "Pincha un palillo largo";

    private static readonly Dictionary<string, PresentacionDibujada> PorReceta = new()
    {
        ["carrot-cake"] = Nueva("carrot-cake", "Marca la tarta en cruz", "Divide un cuarto en 3", "Media nuez encima"),
        ["cheesecake"] = Nueva("cheesecake", "Marca la tarta en cruz", "Divide un cuarto en 3"),
        ["banana-bread"] = Nueva("banana-bread", "Corta en 8 rebanadas", "Sírvela tumbada"),
        ["cookie-bizcocho"] = Nueva("cookie-bizcocho", "Corta en 8 rebanadas", "Sírvela tumbada"),
        ["juan-limon"] = Nueva("juan-limon", "Corta en 8 rebanadas", "Sírvela tumbada"),
        ["negro-borracho"] = Nueva("negro-borracho", "Corta en 10 rebanadas", "Sírvela tumbada", "Sirope de dulce de leche encima"),
        ["lemon-pie"] = Nueva("lemon-pie", "Una tartaleta entera"),
        ["cinnamon-roll"] = Nueva("cinnamon-roll", "Quita el film", "30 segundos al micro, al máximo", "Crema y canela"),

        // Salados: solo el emplatado y el toque final
        ["tostada-aguacate"] = EnPlato("aguacate", PlatoNegro, SalYLima),
        ["tostada-pesto-rosso"] = EnPlato("pesto", PlatoNegro, SalYLima),
        ["tostada-hummus"] = EnPlato("hummus", PlatoNegro, SalYLima),
        ["tostada-cacahuete"] = EnPlato("cacahuete", PlatoNegro, "Una junto a la otra"),
        ["tostada-bombay"] = EnPlato("bombay", "Aceite en el plato blanco", "La tostada encima", "Brotes alrededor"),
        ["croissant-cheesegg"] = EnPlato("cheesegg", PlatoNegro),
        ["relleno-jamon-tomate"] = EnBandeja("jamon", CerrarMollete, Patatas, Palillo),
        ["relleno-york-queso"] = EnBandeja("york", CerrarMollete, Patatas, Palillo),
        ["relleno-pavo-queso"] = EnBandeja("pavo", CerrarMollete, Patatas, Palillo),
        ["relleno-salmon-queso"] = EnBandeja("salmon", CerrarMollete, Patatas, Palillo),
        ["relleno-caprese"] = EnBandeja("caprese", CerrarMollete, Patatas, Palillo),
        ["relleno-atun-mayonesa"] = EnBandeja("atun", CerrarMollete, Patatas, Palillo),
        ["croissant-mixto"] = EnBandeja("mixto", "Cierra el croissant", Patatas, Palillo),
        ["croissant-plancha"] = EnBandeja("plancha", "Abierto, con la miga hacia arriba", "Mantequilla y mermelada al lado")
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

    private static PresentacionDibujada EnPlato(string comida, params string[] pasos) =>
        new($"presentacion-platos/{comida}", pasos);

    private static PresentacionDibujada EnBandeja(string comida, params string[] pasos) =>
        new($"presentacion-bandejas/{comida}", pasos);
}
