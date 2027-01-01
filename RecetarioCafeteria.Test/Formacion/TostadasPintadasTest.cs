using System.Runtime.CompilerServices;
using System.Text.RegularExpressions;
using FluentAssertions;
using RecetarioCafeteria.Back.Formacion.Entity;
using RecetarioCafeteria.Back.Formacion.Seed;
using RecetarioCafeteria.Back.Formacion.Services;
using RecetarioCafeteria.Blazor.Formacion.Shared;

namespace RecetarioCafeteria.Test.Formacion;

[TestFixture]
public class TostadasPintadasTest
{
    [Test]
    public async Task TodosLosIngredientes_TienenSuDibujoPintadoYSuCapa()
    {
        await using var app = await AppFormacion.ArrancarAsync();
        await app.ConAsync(async (FormacionDbContext c) =>
        {
            await TostadasIniciales.SembrarAsync(c);
            return true;
        });
        var ingredientes = (await app.ConAsync((ITostadasService s) => s.GetJuegoAsync())).Ingredientes;
        var js = await File.ReadAllTextAsync(Dibujos());

        ingredientes.Should().HaveCount(26);
        foreach (var ingrediente in ingredientes)
        {
            js.Should().Contain($"    {ingrediente.Dibujo!.Split('/')[1]}: `", $"{ingrediente.Nombre} sale en la estantería");
            if (!ingrediente.EsPan)
                TostadaPintada.Capas.Should().ContainKey(ingrediente.Dibujo, $"{ingrediente.Nombre} se pone encima del pan");
        }
    }

    [Test]
    public void LosDegradados_NoSeLlamanIgualEnDosDibujos()
    {
        // En una misma página salen muchos dibujos: con nombres repetidos, uno cogería los colores de otro
        var textos = TostadaPintada.Capas.Values.Concat(TostadaPintada.EnLaBombay.Values)
            .Concat([
                TostadaPintada.Generica, TostadaPintada.PanPalido, TostadaPintada.PanDorado, TostadaPintada.PanPasado,
                TostadaPintada.PlatoNegro, TostadaPintada.PlatoBlanco, TostadaPintada.AceiteEnElPlato,
                TostadaPintada.BrotesEnElPlato, File.ReadAllText(Dibujos())
            ]).ToList();
        var nombres = textos.SelectMany(t => Regex.Matches(t, "id=\"([^\"]+)\"").Select(m => m.Groups[1].Value)).ToList();
        var usados = textos.SelectMany(t => Regex.Matches(t, @"url\(#([^)]+)\)").Select(m => m.Groups[1].Value));

        nombres.Should().NotBeEmpty().And.OnlyHaveUniqueItems();
        usados.Should().BeSubsetOf(nombres);
    }

    private static string Dibujos([CallerFilePath] string esteArchivo = "") =>
        Path.Combine(Path.GetDirectoryName(esteArchivo)!, "..", "..", "RecetarioCafeteria.Blazor", "wwwroot", "js", "animaciones", "tostadas-pintadas.js");
}
