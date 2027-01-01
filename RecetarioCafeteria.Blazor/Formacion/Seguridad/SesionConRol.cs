using System.Security.Claims;
using Microsoft.AspNetCore.Identity;
using Microsoft.Extensions.Options;
using RecetarioCafeteria.Back.Formacion.Entity;

namespace RecetarioCafeteria.Blazor.Formacion.Seguridad;

/// <summary>Escribe el rol en la sesión al entrar, para no tener que preguntarlo a la base en cada página.</summary>
public class SesionConRol(UserManager<TrabajadorEntity> userManager, IOptions<IdentityOptions> opciones)
    : UserClaimsPrincipalFactory<TrabajadorEntity>(userManager, opciones)
{
    protected override async Task<ClaimsIdentity> GenerateClaimsAsync(TrabajadorEntity user)
    {
        var identidad = await base.GenerateClaimsAsync(user);
        identidad.AddClaim(new Claim(ClaimTypes.Role, user.Rol.ToString()));
        return identidad;
    }
}
