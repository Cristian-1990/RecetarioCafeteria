using FluentAssertions;
using RecetarioCafeteria.Back.Formacion.Models;
using RecetarioCafeteria.Back.Formacion.Puntos;
using RecetarioCafeteria.Back.Formacion.Services;
using RecetarioCafeteria.Blazor.Formacion.Shared;

namespace RecetarioCafeteria.Test.Formacion;

[TestFixture]
public class ReglasPuntosTest
{
    [TestCase(0, 1, 150)]
    [TestCase(10, 1, 125)]
    [TestCase(20, 1, 100)]
    [TestCase(25, 1, 100, Description = "Nunca menos de 100 por acertar")]
    [TestCase(10, 2, 125)]
    [TestCase(10, 3, 188, Description = "Tercera seguida: por 1,5")]
    [TestCase(10, 4, 188)]
    [TestCase(10, 5, 250, Description = "Quinta seguida: por 2")]
    [TestCase(0, 10, 300)]
    public void Acierto_SumaRapidezYRacha(double segundos, int racha, int esperado) =>
        ReglasPuntos.Acierto(TimeSpan.FromSeconds(segundos), racha).Should().Be(esperado);

    [TestCase(0, NivelMaestria.Aprendiz)]
    [TestCase(3, NivelMaestria.Aprendiz)]
    [TestCase(4, NivelMaestria.Barista)]
    [TestCase(6, NivelMaestria.Barista)]
    [TestCase(7, NivelMaestria.BaristaExperto)]
    [TestCase(9, NivelMaestria.BaristaExperto)]
    [TestCase(10, NivelMaestria.MaestroDeBarra)]
    public void Nivel_SegunLosAciertos(int aciertos, NivelMaestria esperado) =>
        ReglasPuntos.Nivel(aciertos).Should().Be(esperado);

    [Test]
    public void ElV60_TieneUnPasoPorPregunta() => V60.UltimoPaso.Should().Be(TestService.PreguntasPorTest);
}
