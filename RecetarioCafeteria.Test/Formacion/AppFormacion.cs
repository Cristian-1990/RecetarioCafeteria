using System.Collections.Concurrent;
using System.Net;
using Microsoft.AspNetCore.Antiforgery;
using Microsoft.AspNetCore.Builder;
using Microsoft.AspNetCore.Hosting;
using Microsoft.AspNetCore.Http;
using Microsoft.AspNetCore.Identity;
using Microsoft.Data.Sqlite;
using Microsoft.EntityFrameworkCore;
using Microsoft.Extensions.Configuration;
using Microsoft.Extensions.DependencyInjection;
using Microsoft.Extensions.Logging;
using Moq;
using RecetarioCafeteria.Back.Formacion.Dto;
using RecetarioCafeteria.Back.Formacion.Entity;
using RecetarioCafeteria.Back.Formacion.Models;
using RecetarioCafeteria.Back.Formacion.Services;
using RecetarioCafeteria.Back.Models;
using RecetarioCafeteria.Back.Seed;
using RecetarioCafeteria.Back.Services.Recetas;
using RecetarioCafeteria.Blazor.Formacion.Seguridad;
using RecetarioCafeteria.Blazor.Seguridad;

namespace RecetarioCafeteria.Test.Formacion;

/// <summary>
/// App pequeña con la seguridad de verdad (PIN y trabajadores), una base temporal y tres páginas de
/// mentira: una por cada permiso.
/// </summary>
public sealed class AppFormacion : IAsyncDisposable
{
    public const string Pin = "135790";
    public const string Clave = "Molinillo7";

    private readonly string _carpeta;
    private readonly WebApplication _app;

    public ConcurrentQueue<string> Registros { get; } = [];

    /// <summary>El recetario, con las recetas animadas de verdad. Es de mentira para ver que nunca se le pide escribir.</summary>
    public Mock<IRecetaService> Recetario { get; } = new(MockBehavior.Strict);

    public List<Receta> Recetas { get; } = RecetasAnimadas.Todas().Select((r, i) => r with { Id = i + 1 }).ToList();
    public IServiceProvider Servicios => _app.Services;

    private AppFormacion()
    {
        Recetario.Setup(r => r.GetAllAsync()).ReturnsAsync(() => Recetas);
        _carpeta = Directory.CreateTempSubdirectory("formacion-test-").FullName;

        var builder = WebApplication.CreateSlimBuilder(new WebApplicationOptions { ContentRootPath = _carpeta });
        builder.WebHost.UseUrls("http://127.0.0.1:0"); // Puerto libre cualquiera
        builder.Configuration.AddInMemoryCollection(new Dictionary<string, string?> { ["Edicion:Pin"] = Pin });
        builder.Logging.ClearProviders().SetMinimumLevel(LogLevel.Trace).AddProvider(new Apuntador(Registros));
        builder.Services.AddAntiforgery();
        builder.AddAccesoEdicion();
        builder.AddFormacion($"Data Source={Path.Combine(_carpeta, "formacion.db")}");
        builder.Services.AddSingleton(Recetario.Object);
        // Así se nota al momento que un trabajador ya no vale, sin esperar un minuto
        builder.Services.Configure<SecurityStampValidatorOptions>(o => o.ValidationInterval = TimeSpan.Zero);

        _app = builder.Build();
        _app.UseAuthentication();
        _app.UseTrabajador();
        _app.UseAuthorization();
        _app.UseRateLimiter();
        _app.MapAccesoEdicion();
        _app.MapAccesoFormacion();
        _app.MapGet("/ficha", (HttpContext context, IAntiforgery antiforgery) => antiforgery.GetAndStoreTokens(context).RequestToken);
        _app.MapGet("/editar", () => "editar").RequireAuthorization(Politicas.Encargado);
        _app.MapGet("/sin-politica", () => "sin política").RequireAuthorization();
        _app.MapGet("/usuarios", () => "usuarios").RequireAuthorization(Politicas.Admin);
        _app.MapGet("/jugar", () => "jugar").RequireAuthorization(AccesoFormacion.Politica);
    }

    public static async Task<AppFormacion> ArrancarAsync()
    {
        var app = new AppFormacion();
        await using (var scope = app.Servicios.CreateAsyncScope())
            await scope.ServiceProvider.GetRequiredService<FormacionDbContext>().Database.MigrateAsync();
        await app._app.StartAsync();
        return app;
    }

    public async Task<T> ConAsync<TServicio, T>(Func<TServicio, Task<T>> accion) where TServicio : notnull
    {
        await using var scope = Servicios.CreateAsyncScope();
        return await accion(scope.ServiceProvider.GetRequiredService<TServicio>());
    }

    public async Task<TrabajadorResponse> CrearAsync(string alias = "Lucía", Rol rol = Rol.Trabajador)
    {
        var resultado = await ConAsync((ITrabajadorService s) => s.CreateAsync(new CrearTrabajadorRequest(alias, Clave, rol)));
        return resultado.Value;
    }

    /// <summary>Un navegador nuevo, con sus propias cookies.</summary>
    public HttpClient Navegador() => new(new HttpClientHandler { AllowAutoRedirect = false, CookieContainer = new CookieContainer() })
    {
        BaseAddress = new Uri(_app.Urls.First())
    };

    /// <summary>Envía un formulario y devuelve a dónde manda la respuesta.</summary>
    public static async Task<string> EnviarAsync(HttpClient navegador, string ruta, params (string Campo, string Valor)[] campos)
    {
        var datos = campos.ToDictionary(c => c.Campo, c => c.Valor);
        datos["__RequestVerificationToken"] = await navegador.GetStringAsync("/ficha");
        var respuesta = await navegador.PostAsync(ruta, new FormUrlEncodedContent(datos));
        return respuesta.Headers.Location!.OriginalString;
    }

    public static Task<string> EntrarAsync(HttpClient navegador, string nombre, string contrasena) =>
        EnviarAsync(navegador, "/formacion/sesion/entrar", ("nombre", nombre), ("contrasena", contrasena));

    public static Task<string> PonerPinAsync(HttpClient navegador) =>
        EnviarAsync(navegador, "/acceso/entrar", ("pin", Pin));

    public async ValueTask DisposeAsync()
    {
        await _app.DisposeAsync();
        SqliteConnection.ClearAllPools();
        Directory.Delete(_carpeta, recursive: true);
    }

    private sealed class Apuntador(ConcurrentQueue<string> registros) : ILoggerProvider, ILogger
    {
        public ILogger CreateLogger(string categoryName) => this;
        public IDisposable? BeginScope<TState>(TState state) where TState : notnull => null;
        public bool IsEnabled(LogLevel logLevel) => true;
        public void Dispose() { }

        public void Log<TState>(LogLevel logLevel, EventId eventId, TState state, Exception? exception,
            Func<TState, Exception?, string> formatter) => registros.Enqueue($"{formatter(state, exception)} {exception}");
    }
}
