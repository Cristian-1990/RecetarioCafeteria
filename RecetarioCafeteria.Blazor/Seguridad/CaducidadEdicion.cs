using Microsoft.AspNetCore.Components.Authorization;
using Microsoft.AspNetCore.Components.Server;

namespace RecetarioCafeteria.Blazor.Seguridad;

/// <summary>
/// La cookie solo se comprueba al cargar la página, y una tablet puede pasar días sin
/// recargar. Esto revisa cada minuto la caducidad en las pantallas que siguen abiertas.
/// </summary>
public class CaducidadEdicion(ILoggerFactory loggerFactory) : RevalidatingServerAuthenticationStateProvider(loggerFactory)
{
    public const string Claim = "caduca";

    protected override TimeSpan RevalidationInterval => TimeSpan.FromMinutes(1);

    protected override Task<bool> ValidateAuthenticationStateAsync(AuthenticationState state, CancellationToken cancellationToken) =>
        Task.FromResult(long.TryParse(state.User.FindFirst(Claim)?.Value, out var caduca)
            && DateTimeOffset.UtcNow.ToUnixTimeSeconds() < caduca);
}
