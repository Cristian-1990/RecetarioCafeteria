using FluentAssertions;
using RecetarioCafeteria.Back.Seguridad;

namespace RecetarioCafeteria.Test.Seguridad;

[TestFixture]
public class PinEdicionTest
{
    [TestCase(null)]
    [TestCase("")]
    [TestCase("      ")]
    [TestCase("12345")]
    public void SinPinValido_LaEdicionQuedaCerrada(string? configurado)
    {
        var pin = new PinEdicion(configurado);

        pin.Configurado.Should().BeFalse();
        pin.EsCorrecto(configurado).Should().BeFalse();
    }

    [TestCase("246810", true)]
    [TestCase(" 246810 ", true)]
    [TestCase("246811", false)]
    [TestCase("24681", false)]
    [TestCase("", false)]
    [TestCase(null, false)]
    public void EsCorrecto_SoloAceptaElPinConfigurado(string? intento, bool esperado)
    {
        new PinEdicion("246810").EsCorrecto(intento).Should().Be(esperado);
    }

    [TestCase("/recetas/1/editar", "/recetas/1/editar")]
    [TestCase("/", "/")]
    [TestCase("//otra-web.com", "/recetas")]
    [TestCase("/\\otra-web.com", "/recetas")]
    [TestCase("https://otra-web.com", "/recetas")]
    [TestCase("/\t/otra-web.com", "/recetas")]
    [TestCase("", "/recetas")]
    [TestCase(null, "/recetas")]
    public void RutaSegura_NoSaleDeLaAplicacion(string? ruta, string esperada)
    {
        PinEdicion.RutaSegura(ruta).Should().Be(esperada);
    }
}
