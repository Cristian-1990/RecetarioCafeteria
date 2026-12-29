using FluentAssertions;
using RecetarioCafeteria.Back.Formacion.Dto;
using RecetarioCafeteria.Back.Formacion.Puntos;
using RecetarioCafeteria.Back.Formacion.Recetas;

namespace RecetarioCafeteria.Test.Formacion;

[TestFixture]
public class PartidaIntrusoTest
{
    private const string Pan = "Pan", Platano = "Plátano", Queso = "Queso";

    private static RecetaParaJugar Receta(int id) => new(id, $"Receta {id}", "",
        [new("Pan", null, false, null), new("Plátano", null, true, null), new("Queso", null, false, null)], []);

    private static PartidaIntruso Nueva(int recetas = 2) => new(Enumerable.Range(1, recetas).Select(Receta).ToList());

    // Las cartas salen mezcladas: se buscan por su nombre
    private static int Carta(PartidaIntruso partida, string nombre) =>
        partida.Cartas.Select(c => c.Nombre).ToList().IndexOf(nombre);

    private static bool Probar(PartidaIntruso partida, params string[] ingredientes)
    {
        foreach (var ingrediente in ingredientes)
            partida.Tocar(Carta(partida, ingrediente));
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
    public class Niveles : PartidaIntrusoTest
    {
        private static RecetaParaJugar ConIntrusos(int ingredientes) => new(1, "Receta", "",
            Enumerable.Range(0, ingredientes).Select(i => new IngredienteJuego($"Sí {i}", null, false, null))
                .Concat(Enumerable.Range(0, ReglasIntruso.MaximoIntrusos).Select(i => new IngredienteJuego($"No {i}", null, true, null)))
                .ToList(), []);

        [Test]
        public void CadaRecetaAcertada_AnadeUnaCartaErronea_HastaElMaximo()
        {
            // Arrange
            var partida = new PartidaIntruso([ConIntrusos(4)]);

            // Act
            var erroneas = new List<int>();
            for (var i = 0; i < 7; i++)
            {
                erroneas.Add(partida.Cartas.Count(c => c.Intruso));
                Probar(partida, "Sí 0", "Sí 1", "Sí 2", "Sí 3").Should().BeTrue();
                partida.Seguir();
            }

            // Assert
            erroneas.Should().Equal(3, 4, 5, 6, 7, 8, 8);
            partida.Nivel.Should().Be(8);
        }

        [Test]
        public void EnElPrimerNivel_SalenLosPrimerosIntrusos()
        {
            var partida = new PartidaIntruso([ConIntrusos(4)]);
            partida.Cartas.Where(c => c.Intruso).Select(c => c.Nombre).Should().BeEquivalentTo("No 0", "No 1", "No 2");
        }

        [TestCase(12, 8)]
        [TestCase(16, 4)]
        [TestCase(20, 3)]
        public void ConMuchosIngredientes_NoSalenMasCartasDeLasQueCaben(int ingredientes, int intrusos) =>
            ReglasIntruso.Intrusos(nivel: 10, ingredientes).Should().Be(intrusos);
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
            partida.Descartado(Carta(partida, Platano)).Should().BeTrue();
            partida.Elegido(Carta(partida, Pan)).Should().BeTrue("lo que estaba bien se queda");

            partida.Tocar(Carta(partida, Platano));
            partida.Elegido(Carta(partida, Platano)).Should().BeFalse();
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
            partida.Pista(Carta(partida, Queso)).Should().BeFalse();

            // Act
            partida.Probar();

            // Assert
            partida.Pista(Carta(partida, Queso)).Should().BeTrue();
            partida.Pista(Carta(partida, Pan)).Should().BeFalse();
            partida.Pista(Carta(partida, Platano)).Should().BeFalse();
        }

        [Test]
        public void AlAcabarElTiempo_YaNoSePuedeJugar()
        {
            // Arrange
            var partida = Nueva();
            partida.Tocar(Carta(partida, Pan));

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
