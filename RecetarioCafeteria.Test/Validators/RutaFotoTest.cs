using FluentAssertions;
using RecetarioCafeteria.Back.Models;
using RecetarioCafeteria.Back.Validators.Common;
using RecetarioCafeteria.Back.Validators.Presentaciones;

namespace RecetarioCafeteria.Test.Validators;

[TestFixture]
public class RutaFotoTest
{
    [TestCase("/images/carrotcake.png")]
    [TestCase("images/lemon.PNG")]
    [TestCase("/images/Bizcocho de Cookies.png")]
    [TestCase("/images/piña-colada.webp")]
    public void EsValida_ImagenDeLaApp_DevuelveTrue(string ruta) => RutaFoto.EsValida(ruta).Should().BeTrue();

    [TestCase(null)]
    [TestCase("")]
    [TestCase("https://example.com/foto.png")]
    [TestCase("//example.com/images/foto.png")]
    [TestCase("/images/../appsettings.png")]
    [TestCase("/images/x.svg")]
    [TestCase("/images/a.png');position:fixed;inset:0;x:url('/images/b.png")]
    [TestCase("/images/a.png\n")]
    public void EsValida_OtraCosa_DevuelveFalse(string? ruta) => RutaFoto.EsValida(ruta).Should().BeFalse();

    [TestCase("", true)]
    [TestCase("https://example.com/foto.png", false)]
    public void PresentacionValidador_SoloAceptaFotosDeLaApp(string ruta, bool valida)
    {
        var presentacion = new Presentacion { FotoUrl = ruta, Pasos = [new PasoPresentacion { Orden = 1, Descripcion = "Decorar" }] };

        new PresentacionValidador().Validar(presentacion).IsSuccess.Should().Be(valida);
    }
}
