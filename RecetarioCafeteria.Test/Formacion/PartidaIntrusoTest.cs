using FluentAssertions;
using RecetarioCafeteria.Back.Formacion.Dto;
using RecetarioCafeteria.Back.Formacion.Puntos;
using RecetarioCafeteria.Back.Formacion.Recetas;

namespace RecetarioCafeteria.Test.Formacion;

[TestFixture]
public class PartidaIntrusoTest
{
    private const int Pan = 0, Platano = 1, Queso = 2;

    private static RecetaParaJugar Receta(int id) => new(id, $"Receta {id}", "",
        [new("Pan", null, false, null), new("Plátano", null, true, null), new("Queso", null, false, null)], []);

    private static PartidaIntruso Nueva(int recetas = 2) => new(Enumerable.Range(1, recetas).Select(Receta).ToList());

    private static bool Probar(PartidaIntruso partida, params int[] ingredientes)
    {
        foreach (var ingrediente in ingredientes)
            partida.Tocar(ingrediente);
        return partida.Probar();
    }

    [TestFixture]
    public class CasosPositivos : PartidaIntrusoTest
    {
        [Test]
        public void Acertar_SumaPuntos_YAlSeguirSaleOtraReceta()
        {
            // Arrange
            var partida = Nueva();

            // Act y Assert
            Probar(partida, Pan, Queso).Should().BeTrue();
            partida.Should().Match<PartidaIntruso>(p => p.Acertada && p.Puntos == ReglasIntruso.PorReceta && p.Resueltas.Count == 1);

            partida.Seguir();
            partida.Receta.Id.Should().Be(2);
            partida.Should().Match<PartidaIntruso>(p => !p.Acertada && !p.HayElegidos && p.Fallos == 0);
        }

        [Test]
        public void LasRecetasNoSeAcaban_VuelvenAEmpezar()
        {
            // Arrange
            var partida = Nueva(recetas: 2);

            // Act
            var salen = new List<int>();
            for (var i = 0; i < 5; i++)
            {
                salen.Add(partida.Receta.Id);
                Probar(partida, Pan, Queso);
                partida.Seguir();
            }

            // Assert
            salen.Should().Equal(1, 2, 1, 2, 1);
            partida.Numero.Should().Be(5, "la misma receta otra vez es otra comanda");
        }

        [Test]
        public void MientrasSeVeLaPresentacion_ElTiempoNoCorre()
        {
            // Arrange
            var partida = Nueva();
            partida.Avanzar(TimeSpan.FromSeconds(10));
            Probar(partida, Pan, Queso);

            // Act
            partida.Avanzar(TimeSpan.FromSeconds(30)).Should().BeFalse();
            partida.Seguir();
            partida.Avanzar(TimeSpan.FromSeconds(5)).Should().BeTrue();

            // Assert
            partida.Queda.Should().Be(ReglasIntruso.Duracion - TimeSpan.FromSeconds(15));
        }

        [Test]
        public void Avanzar_SoloAvisaCuandoCambiaElSegundo()
        {
            var partida = Nueva();
            partida.Avanzar(TimeSpan.FromMilliseconds(100)).Should().BeFalse();
            partida.Avanzar(TimeSpan.FromMilliseconds(950)).Should().BeTrue();
        }
    }

    [TestFixture]
    public class CasosNegativos : PartidaIntrusoTest
    {
        [Test]
        public void Fallar_RestaPuntos_QuitaElIntruso_YDejaSeguir()
        {
            // Arrange
            var partida = Nueva();

            // Act
            Probar(partida, Pan, Platano).Should().BeFalse();

            // Assert
            partida.Should().Match<PartidaIntruso>(p => p.Puntos == -ReglasIntruso.PorFallo && p.Fallos == 1 && !p.Terminada && !p.Acertada);
            partida.Descartado(Platano).Should().BeTrue();
            partida.Elegido(Pan).Should().BeTrue("lo que estaba bien se queda");

            partida.Tocar(Platano);
            partida.Elegido(Platano).Should().BeFalse();
            Probar(partida, Queso).Should().BeTrue();
            partida.Puntos.Should().Be(ReglasIntruso.PorReceta - ReglasIntruso.PorFallo);
            partida.Resueltas.Single().Fallos.Should().Be(1);
        }

        [Test]
        public void ConDosFallos_SeSenalaLoQueFalta()
        {
            // Arrange
            var partida = Nueva();
            Probar(partida, Pan);
            partida.Pista(Queso).Should().BeFalse();

            // Act
            partida.Probar();

            // Assert
            partida.Pista(Queso).Should().BeTrue();
            partida.Pista(Pan).Should().BeFalse();
            partida.Pista(Platano).Should().BeFalse();
        }

        [Test]
        public void AlAcabarElTiempo_YaNoSePuedeJugar()
        {
            // Arrange
            var partida = Nueva();
            partida.Tocar(Pan);

            // Act
            partida.Avanzar(ReglasIntruso.Duracion + TimeSpan.FromSeconds(1)).Should().BeTrue();

            // Assert
            Probar(partida, Queso).Should().BeFalse();
            partida.Should().Match<PartidaIntruso>(p => p.Terminada && p.Queda == TimeSpan.Zero && p.Puntos == 0);
            partida.Avanzar(TimeSpan.FromSeconds(1)).Should().BeFalse();
        }

        [Test]
        public void SinElegirNada_ProbarNoEsUnFallo()
        {
            var partida = Nueva();
            partida.Probar().Should().BeFalse();
            partida.Fallos.Should().Be(0);
        }

        [Test]
        public void SinRecetas_NoSePuedeEmpezar() =>
            FluentActions.Invoking(() => new PartidaIntruso([])).Should().Throw<ArgumentException>();
    }
}
