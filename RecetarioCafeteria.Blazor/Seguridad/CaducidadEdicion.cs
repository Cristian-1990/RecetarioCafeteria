using Microsoft.AspNetCore.Components.Authorization;
using Microsoft.AspNetCore.Components.Server;
using Microsoft.AspNetCore.Identity;
using RecetarioCafeteria.Back.Formacion.Entity;
using RecetarioCafeteria.Blazor.Formacion.Seguridad;

namespace RecetarioCafeteria.Blazor.Seguridad;

/// <summary>
/// Las cookies solo se comprueban al cargar la página, y una tablet puede pasar días sin recargar. Esto
/// revisa cada minuto, en las pantallas que siguen abiertas, la entrada con PIN y la del trabajador. Si
/// una de las dos ya no vale, la pantalla se queda sin permisos hasta que se vuelve a cargar.
/// </summary>
public class CaducidadEdicion(ILoggerFactory loggerFactory, IServiceScopeFactory scopes)
    : RevalidatingServerAuthenticationStateProvider(loggerFactory)
{
    public const string Claim = "caduca";

    private readonly DateTimeOffset _abierta = DateTimeOffset.UtcNow;

    protected override TimeSpan RevalidationInterval => TimeSpan.FromMinutes(1);

    protected override async Task<bool> ValidateAuthenticationStateAsync(AuthenticationState state, CancellationToken cancellationToken)
    {
        var pin = state.User.FindFirst(Claim);
        var trabajador = state.User.Trabajador();
        if (pin is null && trabajador is null)
            return false;

        if (pin is not null && !(long.TryParse(pin.Value, out var caduca) && DateTimeOffset.UtcNow.ToUnixTimeSeconds() < caduca))
            return false;

        if (trabajador is null)
            return true;

        if (DateTimeOffset.UtcNow - _abierta >= AccesoFormacion.Duracion)
            return false;

        // El sello cambia al desactivar al trabajador o al cambiarle el rol o la contraseña
        await using var scope = scopes.CreateAsyncScope();
        var signInManager = scope.ServiceProvider.GetRequiredService<SignInManager<TrabajadorEntity>>();
        return await signInManager.ValidateSecurityStampAsync(new(trabajador)) is not null;
    }
}
