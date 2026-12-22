using System.Text.RegularExpressions;

namespace RecetarioCafeteria.Back.Validators.Common;

/// <summary>
/// Rutas de foto admitidas: imágenes de la propia app (/images/...). Una dirección externa o con
/// comillas y paréntesis podría colar estilos en la página, porque MudCardMedia la mete en un style.
/// </summary>
public static partial class RutaFoto
{
    public const string Ayuda = "La foto tiene que estar en la carpeta images, por ejemplo /images/carrotcake.png. Si no tienes, deja el campo vacío";

    public static bool EsValida(string? ruta) => ruta is not null && ruta.Length <= 200 && Patron().IsMatch(ruta);

    [GeneratedRegex(@"\A/?images/[\p{L}\p{N} _.\-]+\.(png|jpe?g|webp|gif)\z", RegexOptions.IgnoreCase | RegexOptions.CultureInvariant)]
    private static partial Regex Patron();
}
