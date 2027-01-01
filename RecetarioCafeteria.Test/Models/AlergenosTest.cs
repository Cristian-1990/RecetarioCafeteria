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

    [Test]
    public void SinNinguno_RevisadoYSinAlergenos_Vale()
    {
        var revisada = new Receta { AlergenosRevisados = true };

        revisada.AlergenosSinEspecificar().Should().BeFalse();
        revisada.SinNinguno([Alergeno.Gluten]).Should().BeTrue();
    }

    [Test]
    public void Trazas_DeLoQueSeEvita_NoValeYSaleAparte()
    {
        var receta = Con(Alergeno.Lacteos) with { Trazas = [Alergeno.Cacahuetes] };

        receta.SinNinguno([Alergeno.Cacahuetes]).Should().BeFalse("puede haber restos");
        receta.SoloEnTrazas([Alergeno.Cacahuetes]).Should().BeTrue();
        receta.SinNinguno([Alergeno.Gluten]).Should().BeTrue();
        receta.SoloEnTrazas([Alergeno.Lacteos, Alergeno.Cacahuetes]).Should().BeFalse("lleva lácteos: ni con aviso");
    }

    [Test]
    public void Trazas_SinAlergenosApuntados_SigueSinEspecificar() =>
        new Receta { Trazas = [Alergeno.Soja] }.AlergenosSinEspecificar().Should().BeTrue("nadie ha dicho que no lleve otros");

    [Test]
    public void SoloTrazas_NoRepiteLoQueYaLleva() =>
        (Con(Alergeno.Soja) with { Trazas = [Alergeno.Mostaza, Alergeno.Soja, Alergeno.Huevos] })
            .SoloTrazas().Should().Equal(Alergeno.Huevos, Alergeno.Mostaza);

    [TestCase(Alergeno.Lacteos, "Lácteos")]
    [TestCase(Alergeno.FrutosDeCascara, "Frutos de cáscara")]
    [TestCase(Alergeno.Gluten, "Gluten")]
    public void Nombre_SeLeeConTildes(Alergeno alergeno, string nombre) => alergeno.Nombre().Should().Be(nombre);
}
