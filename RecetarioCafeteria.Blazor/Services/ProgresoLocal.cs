using Microsoft.JSInterop;
using Serilog;

namespace RecetarioCafeteria.Blazor.Services;

/// <summary>
/// Paso por el que va cada receta, guardado en el navegador de esta tablet: así dos personas con la misma
/// receta no se pisan. Solo se puede usar desde OnAfterRenderAsync o eventos, porque necesita JavaScript.
/// </summary>
public static class ProgresoLocal
{
    private static string Clave(int recetaId) => $"recetario.progreso.{recetaId}";

    public static async Task<int> LeerProgresoAsync(this IJSRuntime js, int recetaId)
    {
        try
        {
            return int.TryParse(await js.InvokeAsync<string?>("localStorage.getItem", Clave(recetaId)), out var paso) ? paso : 0;
        }
        catch (Exception ex) when (ex is JSException or JSDisconnectedException)
        {
            Log.Warning(ex, "No se pudo leer el progreso de la receta {Id}", recetaId);
            return 0;
        }
    }

    /// <summary>Si el navegador no deja guardar, se sigue cocinando igual: solo se pierde el "continuar donde lo dejaste".</summary>
    public static async Task GuardarProgresoAsync(this IJSRuntime js, int recetaId, int paso)
    {
        try
        {
            if (paso <= 0)
                await js.InvokeVoidAsync("localStorage.removeItem", Clave(recetaId));
            else
                await js.InvokeVoidAsync("localStorage.setItem", Clave(recetaId), paso.ToString());
        }
        catch (Exception ex) when (ex is JSException or JSDisconnectedException)
        {
            Log.Warning(ex, "No se pudo guardar el progreso de la receta {Id}", recetaId);
        }
    }
}
