using FluentAssertions;
using Microsoft.JSInterop;
using RecetarioCafeteria.Blazor.Services;

namespace RecetarioCafeteria.Test.Blazor;

[TestFixture]
public class ProgresoLocalTest
{
    /// <summary>localStorage de mentira, uno por tablet.</summary>
    private sealed class TabletFalsa(bool bloqueado = false) : IJSRuntime
    {
        private readonly Dictionary<string, string?> _guardado = [];

        public ValueTask<TValue> InvokeAsync<TValue>(string identifier, object?[]? args)
        {
            if (bloqueado) throw new JSException("localStorage bloqueado");
            var clave = (string)args![0]!;
            switch (identifier)
            {
                case "localStorage.getItem": return ValueTask.FromResult((TValue)(object?)_guardado.GetValueOrDefault(clave)!);
                case "localStorage.setItem": _guardado[clave] = (string?)args[1]; break;
                case "localStorage.removeItem": _guardado.Remove(clave); break;
            }
            return ValueTask.FromResult(default(TValue)!);
        }

        public ValueTask<TValue> InvokeAsync<TValue>(string identifier, CancellationToken cancellationToken, object?[]? args) =>
            InvokeAsync<TValue>(identifier, args);
    }

    [Test]
    public async Task DosTabletsConLaMismaReceta_NoSePisan()
    {
        var barra = new TabletFalsa();
        var cocina = new TabletFalsa();

        await barra.GuardarProgresoAsync(1, 3);
        await cocina.GuardarProgresoAsync(1, 2);

        (await barra.LeerProgresoAsync(1)).Should().Be(3);
        (await cocina.LeerProgresoAsync(1)).Should().Be(2);
        (await barra.LeerProgresoAsync(2)).Should().Be(0);
    }

    [Test]
    public async Task GuardarCero_BorraElProgreso()
    {
        var tablet = new TabletFalsa();
        await tablet.GuardarProgresoAsync(1, 3);
        await tablet.GuardarProgresoAsync(1, 0);

        (await tablet.LeerProgresoAsync(1)).Should().Be(0);
    }

    [Test]
    public async Task NavegadorQueNoDejaGuardar_NoRompeLaReceta()
    {
        var tablet = new TabletFalsa(bloqueado: true);

        await tablet.GuardarProgresoAsync(1, 3);

        (await tablet.LeerProgresoAsync(1)).Should().Be(0);
    }
}
