using Microsoft.JSInterop;

namespace RecetarioCafeteria.Blazor.Services;

/// <summary>
/// Tema visual elegido en ESTE navegador (localStorage). Scoped, una instancia
/// por circuito, para que una tablet que cambie de tema no lo cambie en las demás. Aplica el tema poniendo
/// <c>data-tema</c> en &lt;html&gt; (app.css redefine las variables) y avisa con <see cref="TemaCambiado"/> para que
/// MainLayout cambie también el tema de MudBlazor. Un script en App.razor lo aplica antes de pintar, sin parpadeo.
/// </summary>
public class TemaSettingsService
{
    private const string StorageKey = "recetario.tema";

    private readonly IJSRuntime _jsRuntime;
    private bool _initialized;

    /// <summary>Id del tema puesto. Siempre uno de <see cref="TemaRecetario.Todos"/>.</summary>
    public string Actual { get; private set; } = TemaRecetario.Todos[0].Id;

    public TemaVisual Tema => TemaRecetario.Buscar(Actual);

    public event Action<string>? TemaCambiado;

    public TemaSettingsService(IJSRuntime jsRuntime)
    {
        _jsRuntime = jsRuntime;
    }

    /// <summary>Lee el tema guardado. SOLO desde OnAfterRenderAsync (no hay JS durante el prerender).</summary>
    public async Task InitializeAsync()
    {
        if (_initialized) return;

        var guardado = await _jsRuntime.InvokeAsync<string?>("localStorage.getItem", StorageKey);
        Actual = TemaRecetario.Buscar(guardado).Id;
        _initialized = true;

        // El script de App.razor ya ha puesto lo guardado; si no era un tema de la app, hay que corregirlo
        if (!string.IsNullOrEmpty(guardado) && guardado != Actual)
            await _jsRuntime.InvokeVoidAsync("document.documentElement.setAttribute", "data-tema", Actual);
        TemaCambiado?.Invoke(Actual);
    }

    public async Task SetAsync(string id)
    {
        Actual = TemaRecetario.Buscar(id).Id;
        await _jsRuntime.InvokeVoidAsync("localStorage.setItem", StorageKey, Actual);
        await _jsRuntime.InvokeVoidAsync("document.documentElement.setAttribute", "data-tema", Actual);
        TemaCambiado?.Invoke(Actual);
    }
}
