using FluentAssertions;
using RecetarioCafeteria.Back.Models;
using RecetarioCafeteria.Back.Services.Recetas;

namespace RecetarioCafeteria.Test.Services;

[TestFixture]
public class CalculoRacionesTest
{
    private static decimal Escalar(double cantidad, UnidadMedida unidad, int de, int a) =>
        CalculoRaciones.Escalar(new Ingrediente { Cantidad = (decimal)cantidad, Unidad = unidad }, de, a);

    [TestCase(200, 4, 10, 500)]
    [TestCase(200, 4, 2, 100)]
    [TestCase(250, 4, 3, 188)]
    [TestCase(250, 3, 1, 83)]
    [TestCase(2, 4, 3, 1.5)]
    [TestCase(1, 4, 1, 0.25)]
    public void Gramos_SeRecalculanYRedondean(double cantidad, int de, int a, double esperado) =>
        Escalar(cantidad, UnidadMedida.Gramos, de, a).Should().Be((decimal)esperado);

    [TestCase(3, 4, 2, 1.5)]
    [TestCase(3, 4, 14, 10.5)]
    public void Unidades_ConservanElMedio(double cantidad, int de, int a, double esperado) =>
        Escalar(cantidad, UnidadMedida.Unidades, de, a).Should().Be((decimal)esperado);

    [Test]
    public void MismasRaciones_NoTocaLaCantidadOriginal() =>
        Escalar(83.3333, UnidadMedida.Gramos, 4, 4).Should().Be(83.3333m);

    [Test]
    public void RecetaAntiguaSinRaciones_NoFalla() =>
        Escalar(200, UnidadMedida.Gramos, 0, 10).Should().Be(200);

    [Test]
    public void CantidadMinima_NuncaQuedaEnCero() =>
        Escalar(0.5, UnidadMedida.Gramos, 1000, 1).Should().Be(0.01m);

    [TestCase(4, UnidadMedida.Unidades, "4")]
    [TestCase(0.5, UnidadMedida.Unidades, "½")]
    [TestCase(1.5, UnidadMedida.Unidades, "1½")]
    [TestCase(0.33, UnidadMedida.Unidades, "⅓")]
    [TestCase(0.125, UnidadMedida.Unidades, "⅛")]
    [TestCase(20, UnidadMedida.Mililitros, "20 ml")]
    [TestCase(300, UnidadMedida.Gramos, "300 g")]
    public void TextoCorto_SeLeeDeUnVistazo(decimal cantidad, UnidadMedida unidad, string texto) =>
        CalculoRaciones.TextoCorto(cantidad, unidad).Should().Be(texto);
}
