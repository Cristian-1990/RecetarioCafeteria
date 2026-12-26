using System.Globalization;
using System.Text;

namespace RecetarioCafeteria.Back.Animaciones;

/// <summary>Una animación que se puede elegir para un paso. La clave es "receta/paso", por ejemplo "ice-matcha/batir".</summary>
public sealed record AnimacionDePaso(string Clave, string Nombre);

/// <summary>
/// Animaciones y dibujos que tiene la app. Los dibujos están en wwwroot/js/animaciones, en un archivo por
/// receta con el mismo nombre que su clave; aquí está la lista, para el desplegable y para no guardar claves
/// que no existen.
/// </summary>
public static class CatalogoAnimaciones
{
    private sealed record Dibujo(string Clave, params string[] Palabras);

    private sealed record Receta(
        string Clave,
        string Nombre,
        (string Clave, string Nombre)[] Pasos,
        Dibujo[] Ingredientes,
        Dibujo[] Utensilios);

    // El dibujo de un ingrediente o utensilio se busca por su nombre. Gana el primero que encaje.
    private static readonly Receta[] Recetas =
    [
        new("ice-matcha", "Ice matcha",
            Pasos:
            [
                ("hielo", "Poner los hielos"),
                ("colar", "Colar el matcha"),
                ("agua", "Añadir el agua caliente"),
                ("batir", "Batir el matcha"),
                ("leche", "Echar la leche"),
                ("verter", "Verter el matcha"),
                ("pajita", "Poner la pajita")
            ],
            Ingredientes: [new("hielo", "hielo"), new("matcha", "matcha"), new("agua", "agua"), new("leche", "leche")],
            Utensilios:
            [
                new("vaso", "vaso"), new("bol", "bol"), new("colador", "colador"),
                new("batidor", "batidor"), new("bascula", "bascula"), new("pajita", "pajita")
            ]),
        new("tostada-aguacate", "Tostada de aguacate",
            Pasos:
            [
                ("abrir", "Abrir las tarrinas de aguacate"),
                ("cortar", "Cortar el tomate cherry"),
                ("tostar", "Tostar el pan"),
                ("untar", "Untar el aguacate"),
                ("tomates", "Poner el tomate"),
                ("feta", "Desmigar el queso feta"),
                ("emplatar", "Pasar al plato"),
                ("sesamo", "Espolvorear el sésamo"),
                ("aparte", "Sal y lima aparte")
            ],
            Ingredientes:
            [
                new("pan", "pan", "masa madre"), new("aguacate", "aguacate"), new("cherry", "cherry", "tomate"),
                new("feta", "feta", "queso"), new("sesamo", "sesamo"), new("sal", "sal"), new("lima", "lima")
            ],
            Utensilios:
            [
                new("tabla", "tabla"), new("cuchillo", "cuchillo"), new("tostadora", "tostadora"),
                new("cuchara", "cuchara"), new("plato", "plato"), new("cuenco", "recipiente", "cuenco")
            ])
    ];

    public static IReadOnlyList<AnimacionDePaso> Todas { get; } =
    [
        .. Recetas.SelectMany(r => r.Pasos.Select(p => new AnimacionDePaso($"{r.Clave}/{p.Clave}", $"{r.Nombre}: {p.Nombre}")))
    ];

    public static bool Existe(string? clave) => Todas.Any(a => a.Clave == clave);

    public static string? Nombre(string? clave) => Todas.FirstOrDefault(a => a.Clave == clave)?.Nombre;

    /// <summary>De "ice-matcha/batir" saca "ice-matcha". Null si la animación no existe.</summary>
    public static string? RecetaDe(string? clave) => Existe(clave) ? clave!.Split('/')[0] : null;

    public static string? DibujoIngrediente(string? receta, string nombre) => Buscar(receta, nombre, r => r.Ingredientes);

    public static string? DibujoUtensilio(string? receta, string nombre) => Buscar(receta, nombre, r => r.Utensilios);

    /// <summary>Todos los dibujos sueltos, como "ice-matcha/hielo".</summary>
    public static IEnumerable<string> Dibujos =>
        Recetas.SelectMany(r => r.Ingredientes.Concat(r.Utensilios).Select(d => $"{r.Clave}/{d.Clave}")).Distinct();

    private static string? Buscar(string? receta, string nombre, Func<Receta, Dibujo[]> lista)
    {
        if (Recetas.FirstOrDefault(r => r.Clave == receta) is not { } encontrada)
            return null;

        var texto = $" {Normalizar(nombre)} ";
        var dibujo = lista(encontrada).FirstOrDefault(d => d.Palabras.Any(p =>
            texto.Contains($" {p} ") || texto.Contains($" {p}s ") || texto.Contains($" {p}es ")));
        return dibujo is null ? null : $"{encontrada.Clave}/{dibujo.Clave}";
    }

    // "Báscula  Digital" -> "bascula digital"
    private static string Normalizar(string texto)
    {
        var letras = texto.Normalize(NormalizationForm.FormD)
            .Where(c => CharUnicodeInfo.GetUnicodeCategory(c) != UnicodeCategory.NonSpacingMark)
            .Select(c => char.IsLetterOrDigit(c) ? char.ToLowerInvariant(c) : ' ');
        return string.Join(' ', string.Concat(letras).Split(' ', StringSplitOptions.RemoveEmptyEntries));
    }
}
