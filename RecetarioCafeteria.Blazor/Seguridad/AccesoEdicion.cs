using System.Security.Claims;
using System.Threading.RateLimiting;
using Microsoft.AspNetCore.Antiforgery;
using Microsoft.AspNetCore.Authentication;
using Microsoft.AspNetCore.Authentication.Cookies;
using Microsoft.AspNetCore.Authorization;
using Microsoft.AspNetCore.Components.Authorization;
using Microsoft.AspNetCore.Mvc;
using RecetarioCafeteria.Back.Formacion.Models;
using RecetarioCafeteria.Back.Seguridad;
using Serilog;

namespace RecetarioCafeteria.Blazor.Seguridad;

/// <summary>
/// Entrada con el PIN de emergencia: solo abre la gestión de usuarios (ver <see cref="Politicas"/>).
/// Consultar recetas sigue abierto a todos.
/// </summary>
public static class AccesoEdicion
{
    private const string LimiteIntentos = "pin";

    public static readonly TimeSpan Duracion = TimeSpan.FromHours(2);

    public static void AddAccesoEdicion(this WebApplicationBuilder builder)
    {
        builder.Services.AddSingleton(new PinEdicion(builder.Configuration["Edicion:Pin"]));

        builder.Services.AddAuthentication(CookieAuthenticationDefaults.AuthenticationScheme)
            .AddCookie(options =>
            {
                options.Cookie.Name = "recetario.edicion";
                options.Cookie.SameSite = SameSiteMode.Strict;
                options.LoginPath = "/acceso";
                options.ReturnUrlParameter = "volver";
                options.ExpireTimeSpan = Duracion;
                options.SlidingExpiration = false;
            });
        builder.Services.AddAuthorization(options =>
        {
            options.AddPolicy(Politicas.Encargado, p => p.RequireAssertion(c => c.User.EsAlMenos(Rol.Encargado)));
            options.AddPolicy(Politicas.Admin, p => p.RequireAssertion(c => c.User.EsAlMenos(Rol.Admin) || c.User.TienePin()));
            options.AddPolicy(Politicas.Pin, p => p.RequireAssertion(c => c.User.TienePin()));
            // Un [Authorize] a secas no puede bastar con "haber entrado": un trabajador no edita recetas
            options.DefaultPolicy = options.GetPolicy(Politicas.Encargado)!;
        });
        builder.Services.AddCascadingAuthenticationState();
        builder.Services.AddScoped<AuthenticationStateProvider, CaducidadEdicion>();

        // Frena a quien pruebe números al azar: 5 intentos por minuto y dispositivo
        builder.Services.AddRateLimiter(options =>
        {
            options.AddPolicy(LimiteIntentos, context => RateLimitPartition.GetFixedWindowLimiter(
                context.Connection.RemoteIpAddress?.ToString() ?? "desconocido",
                _ => new FixedWindowRateLimiterOptions { PermitLimit = 5, Window = TimeSpan.FromMinutes(1) }));
            options.OnRejected = (context, _) =>
            {
                Log.Warning("Demasiados intentos de PIN desde {Ip}", context.HttpContext.Connection.RemoteIpAddress);
                context.HttpContext.Response.Redirect("/acceso?error=espera");
                return ValueTask.CompletedTask;
            };
        });
    }

    public static void MapAccesoEdicion(this WebApplication app)
    {
        // La validación antiforgery se hace aquí y no en el middleware para que un formulario
        // caducado vuelva a la pantalla del PIN en vez de acabar en un error 500.
        var acceso = app.MapGroup("/acceso").DisableAntiforgery().AddEndpointFilter(async (context, next) =>
        {
            var antiforgery = context.HttpContext.RequestServices.GetRequiredService<IAntiforgery>();
            return await antiforgery.IsRequestValidAsync(context.HttpContext)
                ? await next(context)
                : Results.LocalRedirect("/acceso?error=caducado");
        });

        acceso.MapPost("/entrar", async (
            HttpContext context, PinEdicion pinEdicion, [FromForm] string? pin, [FromForm] string? volver) =>
        {
            var destino = PinEdicion.RutaSegura(volver);
            if (!pinEdicion.EsCorrecto(pin))
            {
                Log.Warning("PIN de edición incorrecto desde {Ip}", context.Connection.RemoteIpAddress);
                return Results.LocalRedirect($"/acceso?error=pin&volver={Uri.EscapeDataString(destino)}");
            }

            var caduca = DateTimeOffset.UtcNow.Add(Duracion);
            var identidad = new ClaimsIdentity(
                [new Claim(ClaimTypes.Name, "Edición"), new Claim(CaducidadEdicion.Claim, caduca.ToUnixTimeSeconds().ToString())],
                CookieAuthenticationDefaults.AuthenticationScheme);
            await context.SignInAsync(new ClaimsPrincipal(identidad));
            return Results.LocalRedirect(destino);
        }).RequireRateLimiting(LimiteIntentos);

        acceso.MapPost("/salir", async (HttpContext context) =>
        {
            await context.SignOutAsync();
            return Results.LocalRedirect("/recetas");
        });
    }
}
