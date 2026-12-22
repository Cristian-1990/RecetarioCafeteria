namespace RecetarioCafeteria.Back.Validators.Common;

/// <summary>Topes amplios para el uso normal, que evitan guardar textos o listas gigantes.</summary>
public static class LimitesTexto
{
    public const int Titulo = 120;
    public const int Texto = 2_000;
    public const int Lista = 100;

    public static void Comprobar(List<string> errores, string nombre, IEnumerable<string?> textos)
    {
        if (textos.Any(t => t?.Length > Texto))
            errores.Add($"Hay un texto demasiado largo en {nombre} (máximo {Texto} caracteres)");
    }

    public static void ComprobarLista(List<string> errores, string nombre, IReadOnlyCollection<object?> lista)
    {
        if (lista.Count > Lista)
            errores.Add($"Hay demasiados elementos en {nombre} (máximo {Lista})");
    }
}
