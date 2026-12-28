using System.Runtime.CompilerServices;
using FluentAssertions;
using RecetarioCafeteria.Back.Animaciones;
using RecetarioCafeteria.Back.Models;
using RecetarioCafeteria.Back.Seed;

namespace RecetarioCafeteria.Test.Animaciones;

[TestFixture]
public class PresentacionesDibujadasTest
{
    [TestCase("Carrot cake", "carrot-cake", "un cuarto en 3", false, "nuez")]
    [TestCase("Cheesecake", "cheesecake", "un cuarto en 3", false, "punta hacia abajo")]
    [TestCase("Banana bread", "banana-bread", "en 8", true, "tumbada")]
    [TestCase("Cookie bizcocho", "cookie-bizcocho", "en 8", true, "tumbada")]
    [TestCase("Juan de limón", "juan-limon", "en 8", true, "tumbada")]
    [TestCase("Negro borracho", "negro-borracho", "en 8", true, "sirope de dulce de leche")]
    [TestCase("Lemon pie", "lemon-pie", "tartaleta entera", true, "tartaleta")]
    [TestCase("Cinnamon roll", "cinnamon-roll", "30 segundos en el microondas", true, "canela")]
    public void De_CadaReceta_DiceComoSeCortaYDondeVaCadaCosa(string titulo, string clave, string primero, bool cuchillo, string ultimo)
    {
        var presentacion = PresentacionesDibujadas.De(RecetasAnimadas.Todas().Single(r => r.Titulo == titulo));

        presentacion!.Clave.Should().Be($"presentacion-{clave}/montar");
        presentacion.Colocacion[0].Should().Contain(primero);
        presentacion.Colocacion.Any(l => l.Contains("cuchillo")).Should().Be(cuchillo);
        presentacion.Colocacion[^1].Should().Contain(ultimo);
    }

    [Test]
    public void De_CarrotCakeConOtroTitulo_LaSigueEncontrando()
    {
        var receta = RecetasAnimadas.Todas().Single(r => r.Titulo == "Carrot cake");
        receta.Titulo = "Tarta de zanahoria";

        PresentacionesDibujadas.De(receta).Should().NotBeNull();
    }

    [Test]
    public void De_RecetaSinDibujoDePresentacion_EsNull()
    {
        PresentacionesDibujadas.De(RecetasAnimadas.Todas().Single(r => r.Titulo == "Ice matcha")).Should().BeNull();
        PresentacionesDibujadas.De(new Receta { Titulo = "Carrot cake" }).Should().BeNull();
    }

    [Test]
    public void Todas_EstanDibujadasEnJavaScript()
    {
        foreach (var presentacion in PresentacionesDibujadas.Todas)
        {
            var (archivo, animacion) = (presentacion.Clave.Split('/')[0], presentacion.Clave.Split('/')[1]);
            File.ReadAllText(Path.Combine(CarpetaJs(), $"{archivo}.js")).Should().Contain($" {animacion}:");
        }
    }

    private static string CarpetaJs([CallerFilePath] string esteArchivo = "") =>
        Path.Combine(Path.GetDirectoryName(esteArchivo)!, "..", "..", "RecetarioCafeteria.Blazor", "wwwroot", "js", "animaciones");
}
