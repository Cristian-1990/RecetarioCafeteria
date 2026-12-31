using System.Globalization;
using System.Text;
using System.Text.RegularExpressions;

namespace RecetarioCafeteria.Back.Formacion.Recetas;

/// <summary>
/// En el recetario un ingrediente lleva también la medida o el uso ("Cucharadas de azúcar blanco",
/// "Nueces para decorar, muy picadas"). En el juego solo interesa qué es: "Azúcar blanco", "Nueces".
/// </summary>
public static partial class NombreIngrediente
{
    // No dicen de qué ingrediente se trata, así que no sirven para saber si dos se parecen
    private static readonly HashSet<string> SinPeso =
    [
        .. "de del la el los las un una y o en a al con sin para por tipo muy hasta negro blanco polvo líquida natural caliente"
            .Split(' ').Select(Raiz)
    ];

    // "Saborizante de chai" se llamaba "Sirope de chai" y "Sirope saborizante de chai". Los tres dan la misma clave:
    // lo que haya escrito el encargado sigue valiendo
    private static readonly string Saborizante = Raiz("saborizante");
    private static readonly string Sirope = Raiz("sirope");

    // Con otro nombre, es lo mismo o casi: uno no puede ser intruso del otro
    private static readonly Dictionary<string, string> Iguales = new()
    {
        [Raiz("espresso")] = Raiz("café"),
        [Raiz("colacao")] = Raiz("cacao"),
        [Raiz("chocolate")] = Raiz("cacao"),
        [Raiz("panela")] = Raiz("azúcar"),
        [Saborizante] = Sirope
    };

    public static bool EsOpcional(string nombre) => nombre.Contains("opcional", StringComparison.OrdinalIgnoreCase);

    public static string Corto(string nombre)
    {
        var corto = Uso().Split(nombre)[0].Trim();
        corto = Medida().Replace(corto, string.Empty);
        return corto.Length == 0 ? nombre : char.ToUpper(corto[0]) + corto[1..];
    }

    /// <summary>Con lo que se reconoce un ingrediente: "Huevo para pintar" y "Huevos" dan la misma clave.</summary>
    public static string Clave(string nombre) =>
        string.Join(' ', Trocear(Corto(nombre).Split(" en ")[0]).Select(p => p == Saborizante ? Sirope : p).Distinct());

    /// <summary>Las palabras que dicen de qué se habla, para buscar parecidos.</summary>
    public static IEnumerable<string> Palabras(string texto) =>
        Trocear(texto).Where(p => p.Length > 1 && !SinPeso.Contains(p)).Select(p => Iguales.GetValueOrDefault(p, p));

    private static IEnumerable<string> Trocear(string texto)
    {
        var letras = texto.Normalize(NormalizationForm.FormD)
            .Where(c => CharUnicodeInfo.GetUnicodeCategory(c) != UnicodeCategory.NonSpacingMark)
            .Select(c => char.IsLetterOrDigit(c) ? char.ToLowerInvariant(c) : ' ');
        return string.Concat(letras).Split(' ', StringSplitOptions.RemoveEmptyEntries).Select(Raiz);
    }

    // Quita el plural: "limones" y "limón" acaban en "limon"; "tomates" y "tomate", en "tomat"
    private static string Raiz(string palabra)
    {
        var raiz = palabra.Normalize(NormalizationForm.FormD)
            .Where(c => CharUnicodeInfo.GetUnicodeCategory(c) != UnicodeCategory.NonSpacingMark);
        var texto = string.Concat(raiz);
        if (texto.Length > 3 && texto.EndsWith('s'))
            texto = texto[..^1];
        return texto.Length > 3 && texto.EndsWith('e') ? texto[..^1] : texto;
    }

    [GeneratedRegex(@",|\(| para ")]
    private static partial Regex Uso();

    [GeneratedRegex(@"^(rebanada|tarrina|rodaja|loncha|cucharada|pizca|toque|punta|trozo|tarro|bloque|paquete|bolsa|lata|tableta)s?( pequeños?| colmada)? de ",
        RegexOptions.IgnoreCase)]
    private static partial Regex Medida();
}
