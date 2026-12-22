using Microsoft.AspNetCore.Hosting.Server;
using Microsoft.AspNetCore.Hosting.Server.Features;
using Serilog;

namespace RecetarioCafeteria.Blazor.Seguridad;

public static class AvisoSinHttps
{
    /// <summary>
    /// UseHttpsRedirection solo funciona si hay un puerto HTTPS. Sin él, la app arranca igual y el PIN
    /// viaja sin cifrar, así que se deja dicho en el log al arrancar.
    /// </summary>
    public static void AvisarSiFaltaHttps(this WebApplication app)
    {
        if (app.Environment.IsDevelopment()) return;

        app.Lifetime.ApplicationStarted.Register(() =>
        {
            var direcciones = app.Services.GetRequiredService<IServer>().Features.Get<IServerAddressesFeature>()?.Addresses;
            if (direcciones?.Any(d => d.StartsWith("https://", StringComparison.OrdinalIgnoreCase)) != true)
                Log.Warning("No hay HTTPS configurado: el PIN de edición viaja sin cifrar por la red. Mira \"Servir por HTTPS\" en el README");
        });
    }
}
