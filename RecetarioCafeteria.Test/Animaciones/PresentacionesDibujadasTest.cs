using System.Runtime.CompilerServices;
using FluentAssertions;
using RecetarioCafeteria.Back.Animaciones;
using RecetarioCafeteria.Back.Models;
using RecetarioCafeteria.Back.Seed;

namespace RecetarioCafeteria.Test.Animaciones;

[TestFixture]
public class PresentacionesDibujadasTest
{
    [Test]
    public void De_CarrotCake_DiceDondeVaCadaCosa()
    {
        var receta = RecetasAnimadas.Todas().Single(r => r.Titulo == "Carrot cake");

        var presentacion = PresentacionesDibujadas.De(receta);

        presentacion!.Clave.Should().Be("presentacion-carrot-cake/montar");
        presentacion.Colocacion.Should().HaveCount(6);
        presentacion.Colocacion[0].Should().Contain("vertical");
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
        PresentacionesDibujadas.De(RecetasAnimadas.Todas().Single(r => r.Titulo == "Lemon pie")).Should().BeNull();
        PresentacionesDibujadas.De(new Receta { Titulo = "Carrot cake" }).Should().BeNull();
    }

    [Test]
    public void Todas_EstanDibujadasEnJavaScript()
    {
        foreach (var presentacion in PresentacionesDibujadas.Todas)
        {
            var (archivo, animacion) = (presentacion.Clave.Split('/')[0], presentacion.Clave.Split('/')[1]);
            File.ReadAllText(Path.Combine(CarpetaJs(), $"{archivo}.js")).Should().Contain($" {animacion}:{{f:");
        }
    }

    private static string CarpetaJs([CallerFilePath] string esteArchivo = "") =>
        Path.Combine(Path.GetDirectoryName(esteArchivo)!, "..", "..", "RecetarioCafeteria.Blazor", "wwwroot", "js", "animaciones");
}
