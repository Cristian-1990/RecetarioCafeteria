using System.Security.Claims;
using Microsoft.AspNetCore.Antiforgery;
using Microsoft.AspNetCore.Authentication;
using Microsoft.AspNetCore.Identity;
using Microsoft.AspNetCore.Mvc;
using Microsoft.EntityFrameworkCore;
using RecetarioCafeteria.Back.Formacion.Dto;
using RecetarioCafeteria.Back.Formacion.Entity;
using RecetarioCafeteria.Back.Formacion.Errors;
using RecetarioCafeteria.Back.Formacion.Recetas;
using RecetarioCafeteria.Back.Formacion.Repositories;
using RecetarioCafeteria.Back.Formacion.Services;
using RecetarioCafeteria.Back.Formacion.Validators;
using RecetarioCafeteria.Back.Seguridad;
using RecetarioCafeteria.Back.Validators.Common;
using Serilog;

namespace RecetarioCafeteria.Blazor.Formacion.Seguridad;

/// <summary>
/// Entrada de los usuarios con nombre y contraseña. Lo que puede hacer cada uno lo dice su rol. Va con su
/// propia cookie, aparte de la del PIN: saber el PIN no deja jugar en nombre de nadie.
/// </summary>
public static class AccesoFormacion
{
    /// <summary>Permiso de las páginas del trabajador, con cualquier rol. Los demás permisos están en <see cref="Politicas"/>.</summary>
    public const string Politica = "Trabajador";

    public const string PaginaEntrar = "/formacion/entrar";
    public const string PaginaInicio = "/formacion";

    public const int IntentosAntesDeBloquear = 5;

    public static readonly TimeSpan Bloqueo = TimeSpan.FromMinutes(15);

    /// <summary>Una jornada: en una tablet compartida la sesión no se queda abierta para el día siguiente.</summary>
    public static readonly TimeSpan Duracion = TimeSpan.FromHours(8);

    public static void AddFormacion(this WebApplicationBuilder builder, string conexion)
    {
        builder.Services.AddDbContext<FormacionDbContext>(options => options.UseSqlite(conexion));
        builder.Services.AddScoped<ITrabajadorService, TrabajadorService>();
        builder.Services.AddScoped<IValidador<string>, AliasValidador>();
        builder.Services.AddScoped<IPreguntaRepository, PreguntaRepository>();
        builder.Services.AddScoped<IPreguntaService, PreguntaService>();
        builder.Services.AddScoped<IValidador<GuardarPreguntaRequest>, PreguntaValidador>();
        builder.Services.AddScoped<IIntentoRepository, IntentoRepository>();
        builder.Services.AddScoped<ITestService, TestService>();
        builder.Services.AddScoped<IProgresoService, ProgresoService>();
        builder.Services.AddScoped<IPremioRepository, PremioRepository>();
        builder.Services.AddScoped<IPremioService, PremioService>();
        builder.Services.AddScoped<IValidador<GuardarPremioRequest>, PremioValidador>();
        builder.Services.AddScoped<ILectorRecetas, LectorRecetas>();
        builder.Services.AddScoped<IFichaRecetaRepository, FichaRecetaRepository>();
        builder.Services.AddScoped<IFichaRecetaService, FichaRecetaService>();
        builder.Services.AddScoped<IValidador<GuardarFichaRequest>, FichaRecetaValidador>();
        builder.Services.AddScoped<IElaboracionRepository, ElaboracionRepository>();
        builder.Services.AddScoped<IElaboraService, ElaboraService>();
        builder.Services.AddScoped<ITostadasRepository, TostadasRepository>();
        builder.Services.AddScoped<ITostadasService, TostadasService>();
        builder.Services.AddScoped<ITostadasEditorService, TostadasEditorService>();
        builder.Services.AddScoped<IValidador<GuardarTostadaRequest>, TostadaValidador>();
        builder.Services.AddSingleton(TimeProvider.System);
        builder.Services.AddScoped<IUserConfirmation<TrabajadorEntity>, SoloActivos>();

        // AddIdentityCore y no AddIdentity: este último pondría su cookie como la principal de toda la app
        // y el PIN de edición dejaría de funcionar.
        builder.Services.AddIdentityCore<TrabajadorEntity>(options =>
            {
                options.Password.RequiredLength = 8;
                options.Password.RequireDigit = true;
                options.Password.RequireLowercase = true;
                options.Password.RequireUppercase = true;
                options.Password.RequireNonAlphanumeric = false;
                options.Lockout.MaxFailedAccessAttempts = IntentosAntesDeBloquear;
                options.Lockout.DefaultLockoutTimeSpan = Bloqueo;
                options.SignIn.RequireConfirmedAccount = true; // Lo decide SoloActivos
                options.User.AllowedUserNameCharacters = string.Empty; // Lo comprueba AliasValidador, que admite tildes
            })
            .AddEntityFrameworkStores<FormacionDbContext>()
            .AddErrorDescriber<ErroresIdentityEnEspanol>()
            .AddClaimsPrincipalFactory<SesionConRol>()
            .AddSignInManager()
            .AddDefaultTokenProviders();

        // Quien no puede abrir una página va a la entrada con usuario, no a la del PIN
        builder.Services.AddAuthentication(options =>
        {
            options.DefaultChallengeScheme = IdentityConstants.ApplicationScheme;
            options.DefaultForbidScheme = IdentityConstants.ApplicationScheme;
        }).AddIdentityCookies();
        builder.Services.ConfigureApplicationCookie(options =>
        {
            options.Cookie.Name = "recetario.formacion";
            options.LoginPath = PaginaEntrar;
            options.ReturnUrlParameter = "volver";
            options.ExpireTimeSpan = Duracion;
            options.SlidingExpiration = false;
            // Ha entrado, pero su rol no llega: se le explica y puede entrar con otro usuario
            options.Events.OnRedirectToAccessDenied = context =>
            {
                var pagina = Uri.EscapeDataString(context.Request.Path + context.Request.QueryString);
                context.Response.Redirect($"{PaginaEntrar}?error=permiso&volver={pagina}");
                return Task.CompletedTask;
            };
        });

        // Cada cuánto se mira si han desactivado al trabajador o le han cambiado la contraseña
        builder.Services.Configure<SecurityStampValidatorOptions>(options => options.ValidationInterval = TimeSpan.FromMinutes(1));

        builder.Services.AddAuthorizationBuilder().AddPolicy(Politica, policy => policy
            .AddAuthenticationSchemes(IdentityConstants.ApplicationScheme)
            .RequireAssertion(context => context.User.Trabajador() is not null));
    }

    /// <summary>La identidad de trabajador de quien navega, o null si no ha entrado como tal.</summary>
    public static ClaimsIdentity? Trabajador(this ClaimsPrincipal usuario) => usuario.Identities
        .FirstOrDefault(i => i.IsAuthenticated && i.AuthenticationType == IdentityConstants.ApplicationScheme);

    public static string? TrabajadorId(this ClaimsPrincipal usuario) =>
        usuario.Trabajador()?.FindFirst(ClaimTypes.NameIdentifier)?.Value;

    /// <summary>
    /// UseAuthentication solo lee la cookie principal, la del PIN. Esto suma la del trabajador. Si la base
    /// de la formación falla, se sigue sin trabajador: las recetas tienen que poder consultarse igual.
    /// </summary>
    public static void UseTrabajador(this WebApplication app) => app.Use(async (context, next) =>
    {
        try
        {
            var trabajador = await context.AuthenticateAsync(IdentityConstants.ApplicationScheme);
            if (trabajador.Succeeded)
            {
                if (context.User.Identity?.IsAuthenticated == true)
                    context.User.AddIdentities(trabajador.Principal.Identities);
                else
                    context.User = trabajador.Principal;
            }
        }
        catch (Exception ex) when (ex is not OperationCanceledException)
        {
            Log.Error(ex, "No se pudo comprobar la sesión del trabajador");
        }

        await next(context);
    });

    public static void MapAccesoFormacion(this WebApplication app)
    {
        // Como en AccesoEdicion: un formulario caducado vuelve a la entrada en vez de dar un error 500
        var sesion = app.MapGroup("/formacion/sesion").DisableAntiforgery().AddEndpointFilter(async (context, next) =>
        {
            var antiforgery = context.HttpContext.RequestServices.GetRequiredService<IAntiforgery>();
            return await antiforgery.IsRequestValidAsync(context.HttpContext)
                ? await next(context)
                : Results.LocalRedirect($"{PaginaEntrar}?error=caducado");
        });

        sesion.MapPost("/entrar", async (HttpContext context, SignInManager<TrabajadorEntity> signInManager,
            [FromForm] string? nombre, [FromForm] string? contrasena, [FromForm] string? volver) =>
        {
            var destino = Destino(volver);
            var resultado = await signInManager.PasswordSignInAsync(
                nombre?.Trim() ?? string.Empty, contrasena ?? string.Empty, isPersistent: true, lockoutOnFailure: true);
            if (resultado.Succeeded)
                return Results.LocalRedirect(destino);

            Log.Warning("Entrada a la formación rechazada desde {Ip}", context.Connection.RemoteIpAddress);

            // El mismo aviso si falla el nombre, la contraseña o está desactivado: no se dan pistas
            var error = resultado.IsLockedOut ? "bloqueado" : "datos";
            return Results.LocalRedirect($"{PaginaEntrar}?error={error}&volver={Uri.EscapeDataString(destino)}");
        });

        sesion.MapPost("/salir", async (HttpContext context) =>
        {
            await context.SignOutAsync(IdentityConstants.ApplicationScheme);
            return Results.LocalRedirect(PaginaEntrar);
        });
    }

    /// <summary>A dónde ir después de entrar: solo a páginas de esta misma app.</summary>
    public static string Destino(string? volver) =>
        string.IsNullOrEmpty(volver) ? PaginaInicio : PinEdicion.RutaSegura(volver);

    private sealed class SoloActivos : IUserConfirmation<TrabajadorEntity>
    {
        public Task<bool> IsConfirmedAsync(UserManager<TrabajadorEntity> manager, TrabajadorEntity user) =>
            Task.FromResult(user.Activo);
    }
}
