using FluentAssertions;
using RecetarioCafeteria.Back.Models;

namespace RecetarioCafeteria.Test.Models;

[TestFixture]
public class AlergenosTest
{
    private static Receta Con(params Alergeno[] alergenos) => new() { Alergenos = [.. alergenos] };

    [Test]
    public void SinNinguno_NoLlevaLoQueSeEvita_Vale() =>
        Con(Alergeno.Lacteos).SinNinguno([Alergeno.Gluten]).Should().BeTrue();

    [Test]
    public void SinNinguno_LlevaUnoDeVarios_NoVale() =>
        Con(Alergeno.Lacteos, Alergeno.Huevos).SinNinguno([Alergeno.Gluten, Alergeno.Huevos]).Should().BeFalse();

    [Test]
    public void SinNinguno_NadieLosHaApuntado_NoVale() =>
        Con().SinNinguno([Alergeno.Gluten]).Should().BeFalse("vacío no significa que no lleve");

    [TestCase(Alergeno.Lacteos, "Lácteos")]
    [TestCase(Alergeno.FrutosDeCascara, "Frutos de cáscara")]
    [TestCase(Alergeno.Gluten, "Gluten")]
    public void Nombre_SeLeeConTildes(Alergeno alergeno, string nombre) => alergeno.Nombre().Should().Be(nombre);
}
