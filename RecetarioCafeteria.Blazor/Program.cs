using Microsoft.EntityFrameworkCore;
using RecetarioCafeteria.Back.Entity;
using RecetarioCafeteria.Back.Formacion.Entity;
using RecetarioCafeteria.Back.Formacion.Seed;
using RecetarioCafeteria.Back.Infrastructure;
using RecetarioCafeteria.Back.Models;
using RecetarioCafeteria.Back.Repositories.Presentaciones.Base;
using RecetarioCafeteria.Back.Repositories.Recetas.Base;
using RecetarioCafeteria.Back.Seed;
using RecetarioCafeteria.Back.Services.Copias;
using RecetarioCafeteria.Back.Services.Presentaciones;
using RecetarioCafeteria.Back.Services.Recetas;
using RecetarioCafeteria.Back.Validators.Common;
using RecetarioCafeteria.Back.Validators.Presentaciones;
using RecetarioCafeteria.Back.Validators.Recetas;
using RecetarioCafeteria.Blazor.Components;
using RecetarioCafeteria.Blazor.Endpoints;
using RecetarioCafeteria.Blazor.Formacion.Seguridad;
using RecetarioCafeteria.Blazor.Seguridad;
using MudBlazor.Services;
using Serilog;
using RecetarioCafeteria.Blazor.Services;

// Logger de arranque: captura también los errores que puedan ocurrir antes de
// que WebApplication.CreateBuilder termine de construir el host.
Log.Logger = new LoggerConfiguration()
    .MinimumLevel.Information()
    .WriteTo.Console()
    .WriteTo.File(
        Path.Combine(AppContext.BaseDirectory, "logs", "log-.txt"),
        rollingInterval: RollingInterval.Day,
        retainedFileCountLimit: 30)
    .CreateLogger();

try
{
    Log.Information("Arrancando RecetarioCafeteria");

    var builder = WebApplication.CreateBuilder(args);

    // Serilog sustituye al logging por defecto; captura también los mensajes
    // de arranque/parada que ya emite ASP.NET Core (Microsoft.Hosting.Lifetime).
    builder.Host.UseSerilog();

    // Add services to the container.
    builder.Services.AddRazorComponents()
        .AddInteractiveServerComponents();
    builder.Services.AddMudServices();
    builder.AddAccesoEdicion();

    builder.Services.AddScoped<TemaSettingsService>();
    builder.Services.AddSingleton<FotosLigeras>();

    // Configurar la base de datos
    var connectionString = Environment.ExpandEnvironmentVariables(
        builder.Configuration.GetConnectionString("RecetarioDb")!);

    // Registrar dependencias del Back
    var provider = DependenciesProvider.BuildServiceProvider(connectionString);
    builder.Services.AddSingleton(provider.GetService<IRecetaRepository>()!);
    builder.Services.AddScoped<IRecetaService, RecetaService>();
    builder.Services.AddScoped<IValidador<Receta>, RecetaValidador>();
    builder.Services.AddSingleton(provider.GetService<IPresentacionRepository>()!);
    builder.Services.AddScoped<IPresentacionService, PresentacionService>();
    builder.Services.AddScoped<IValidador<Presentacion>, PresentacionValidador>();

    // Copia de seguridad diaria de la base de datos
    builder.Services.AddSingleton(new CopiaSeguridad(connectionString, builder.Configuration["Copias:Carpeta"]));
    builder.Services.AddHostedService<CopiaDiaria>();

    // Formación: el juego de los trabajadores, con su propia base de datos
    var conexionFormacion = builder.Configuration.GetConnectionString("FormacionDb") is { Length: > 0 } otra
        ? Environment.ExpandEnvironmentVariables(otra)
        : FormacionDbContext.ConexionJuntoA(connectionString);
    builder.AddFormacion(conexionFormacion);
    builder.Services.AddSingleton(new CopiaSeguridad(conexionFormacion, builder.Configuration["Copias:Carpeta"], "formacion-"));

    var app = builder.Build();

    // Sembrar recetas de ejemplo si la base está vacía (no debe tumbar el arranque si falla)
    try
    {
        using var seedContext = new AppDbContext(connectionString);
        await RecetaSeeder.SeedAsync(seedContext);

        // Opcional: mete las recetas animadas en una base que ya tiene recetas (ver README)
        if (app.Configuration.GetValue<bool>("Siembra:RecetasAnimadas"))
            await RecetaSeeder.AñadirAnimadasAsync(seedContext);
    }
    catch (Exception ex)
    {
        app.Logger.LogError(ex, "No se pudo sembrar las recetas de ejemplo");
    }

    // Crear o poner al día la base de la formación. Si falla, el recetario tiene que arrancar igual
    try
    {
        await using var scope = app.Services.CreateAsyncScope();
        var formacion = scope.ServiceProvider.GetRequiredService<FormacionDbContext>();
        await formacion.Database.MigrateAsync();
        await BancoInicial.SembrarAsync(formacion);
        await TostadasIniciales.SembrarAsync(formacion);
    }
    catch (Exception ex)
    {
        app.Logger.LogError(ex, "No se pudo preparar la base de datos de la formación");
    }

    // Configure the HTTP request pipeline.
    if (!app.Environment.IsDevelopment())
    {
        app.UseExceptionHandler("/Error", createScopeForErrors: true);
        // The default HSTS value is 30 days. You may want to change this for production scenarios, see https://aka.ms/aspnetcore-hsts.
        app.UseHsts();
    }
    app.UseStatusCodePagesWithReExecute("/not-found", createScopeForStatusCodePages: true);
    app.UseHttpsRedirection();
    app.AvisarSiFaltaHttps();

    app.UseAuthentication();
    app.UseTrabajador();
    app.UseAuthorization();
    app.UseRateLimiter();
    app.UseAntiforgery();

    app.MapStaticAssets();
    app.MapAccesoEdicion();
    app.MapAccesoFormacion();
    app.MapRecetasApi();
    app.MapRazorComponents<App>()
        .AddInteractiveServerRenderMode();

    app.Run();
}
catch (Exception ex)
{
    Log.Fatal(ex, "RecetarioCafeteria ha terminado de forma inesperada durante el arranque");
    // Sin esto el proceso acaba con 0 ("todo bien") y nadie lo reinicia
    Environment.ExitCode = 1;
}
finally
{
    Log.Information("Cerrando RecetarioCafeteria");
    Log.CloseAndFlush();
}
