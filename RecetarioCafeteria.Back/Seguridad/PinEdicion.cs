using System.Security.Cryptography;
using System.Text;

namespace RecetarioCafeteria.Back.Seguridad;

/// <summary>
/// PIN único que protege las páginas que crean, cambian o borran recetas. Si no está
/// configurado, o es demasiado corto, la edición queda cerrada para todos.
/// </summary>
public class PinEdicion
{
    public const int LongitudMinima = 6;

    private readonly byte[]? _hash;

    public PinEdicion(string? pin)
    {
        pin = pin?.Trim();
        if (pin is { Length: >= LongitudMinima })
            _hash = Hash(pin);
    }

    public bool Configurado => _hash is not null;

    public bool EsCorrecto(string? intento) =>
        _hash is not null
        && !string.IsNullOrWhiteSpace(intento)
        && CryptographicOperations.FixedTimeEquals(_hash, Hash(intento.Trim()));

    /// <summary>
    /// Devuelve la ruta solo si es de esta misma aplicación; así un enlace manipulado no
    /// puede mandar a otra web después de escribir el PIN.
    /// </summary>
    public static string RutaSegura(string? ruta)
    {
        const string porDefecto = "/recetas";
        if (string.IsNullOrEmpty(ruta) || ruta[0] != '/' || ruta.Any(char.IsControl))
            return porDefecto;
        return ruta.Length > 1 && (ruta[1] is '/' or '\\') ? porDefecto : ruta;
    }

    private static byte[] Hash(string texto) => SHA256.HashData(Encoding.UTF8.GetBytes(texto));
}
