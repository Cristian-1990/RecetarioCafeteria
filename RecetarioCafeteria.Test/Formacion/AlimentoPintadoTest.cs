using System.Runtime.CompilerServices;
using System.Text.RegularExpressions;
using FluentAssertions;
using RecetarioCafeteria.Back.Formacion.Dto;
using RecetarioCafeteria.Back.Formacion.Recetas;
using RecetarioCafeteria.Back.Seed;
using RecetarioCafeteria.Blazor.Formacion.Shared;

namespace RecetarioCafeteria.Test.Formacion;

[TestFixture]
public class AlimentoPintadoTest
{
    [Test]
    public void TodosLosIngredientesDeLasRecetas_TienenSuDibujoPintado()
    {
        var nombres = RecetasAnimadas.Todas().SelectMany(r => r.Ingredientes)
            .Select(i => NombreIngrediente.Corto(i.Nombre)).Distinct().ToList();

        nombres.Should().NotBeEmpty();
        foreach (var nombre in nombres)
        {
            var dibujo = AlimentoPintado.De(new IngredienteJuego(nombre, null, false, null));
            dibujo.Should().NotBeNull($"«{nombre}» sale en los juegos");
            var partes = dibujo!.Split('/');
            File.ReadAllText(Js(partes[0])).Should().Contain($"    {partes[1]}: `", $"«{nombre}» usa {dibujo}");
        }
    }

    [Test]
    public void AlimentoNuevo_SigueConElDibujoDeSuReceta() =>
        AlimentoPintado.De(new IngredienteJuego("Pistacho", "tarta/pistacho", false, null)).Should().Be("tarta/pistacho");

    [Test]
    public void LosDegradados_NoSeLlamanIgualEnDosDibujos()
    {
        // Pueden salir a la vez con los de las tostadas
        var js = File.ReadAllText(Js("alimentos-pintados")) + File.ReadAllText(Js("tostadas-pintadas"));
        var nombres = Regex.Matches(js, "id=\"([^\"]+)\"").Select(m => m.Groups[1].Value).ToList();

        nombres.Should().NotBeEmpty().And.OnlyHaveUniqueItems();
        Regex.Matches(js, @"url\(#([^)]+)\)").Select(m => m.Groups[1].Value).Should().BeSubsetOf(nombres);
    }

    private static string Js(string archivo, [CallerFilePath] string esteArchivo = "") =>
        Path.Combine(Path.GetDirectoryName(esteArchivo)!, "..", "..", "RecetarioCafeteria.Blazor", "wwwroot", "js", "animaciones", archivo + ".js");
}
