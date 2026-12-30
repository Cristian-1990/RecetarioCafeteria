using System.Security.Claims;
using RecetarioCafeteria.Back.Formacion.Models;
using RecetarioCafeteria.Blazor.Formacion.Seguridad;

namespace RecetarioCafeteria.Blazor.Seguridad;

/// <summary>
/// Permisos según el rol del usuario. Cada uno incluye los roles superiores, igual que en CafeStock.
/// Para jugar en la formación basta con ser trabajador: <see cref="AccesoFormacion.Politica"/>.
/// </summary>
public static class Politicas
{
    /// <summary>Cambiar recetas, presentaciones y el contenido de la formación: Encargado y Admin.</summary>
    public const string Encargado = "Encargado";

    /// <summary>
    /// Gestionar usuarios: solo Admin. También vale el PIN, como llave de emergencia para nombrar al primer
    /// Admin o para cambiarle la contraseña a quien la haya olvidado.
    /// </summary>
    public const string Admin = "Admin";

    /// <summary>Tener puesto el PIN de emergencia.</summary>
    public const string Pin = "Pin";

    public static bool EsAlMenos(this ClaimsPrincipal usuario, Rol rol) =>
        Enum.TryParse<Rol>(usuario.Trabajador()?.FindFirst(ClaimTypes.Role)?.Value, out var suyo) && suyo >= rol;

    public static bool TienePin(this ClaimsPrincipal usuario) => usuario.HasClaim(c => c.Type == CaducidadEdicion.Claim);
}
