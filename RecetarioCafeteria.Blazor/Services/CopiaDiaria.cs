using RecetarioCafeteria.Back.Services.Copias;

namespace RecetarioCafeteria.Blazor.Services;

/// <summary>
/// Hace la copia de cada base de datos al arrancar y, después, mira cada hora si falta la del día.
/// Un fallo solo se apunta en el log: nunca corta el uso de la app.
/// </summary>
public class CopiaDiaria(IEnumerable<CopiaSeguridad> copias, ILogger<CopiaDiaria> logger) : BackgroundService
{
    private static readonly TimeSpan Espera = TimeSpan.FromHours(1);

    protected override async Task ExecuteAsync(CancellationToken stoppingToken)
    {
        using var reloj = new PeriodicTimer(Espera);
        try
        {
            do
            {
                foreach (var copia in copias)
                    await CopiarAsync(copia, stoppingToken);
            } while (await reloj.WaitForNextTickAsync(stoppingToken));
        }
        catch (OperationCanceledException) when (stoppingToken.IsCancellationRequested)
        {
            // La app se está cerrando
        }
    }

    private async Task CopiarAsync(CopiaSeguridad copia, CancellationToken stoppingToken)
    {
        try
        {
            var ruta = await copia.CopiarSiFaltaAsync(DateOnly.FromDateTime(DateTime.Now), stoppingToken);
            if (ruta is not null)
                logger.LogInformation("Copia de seguridad guardada en {Ruta}", ruta);
        }
        catch (Exception ex) when (ex is not OperationCanceledException)
        {
            logger.LogError(ex, "No se pudo hacer la copia de seguridad de hoy. Se volverá a intentar en una hora");
        }
    }
}
