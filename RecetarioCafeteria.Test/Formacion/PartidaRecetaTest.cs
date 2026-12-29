using FluentAssertions;
using RecetarioCafeteria.Back.Formacion.Dto;
using RecetarioCafeteria.Back.Formacion.Recetas;

namespace RecetarioCafeteria.Test.Formacion;

[TestFixture]
public class PartidaRecetaTest
{
    private const int Pan = 0, Queso = 1, Platano = 2;

    // Abrir y cortar se pueden hacer en cualquier orden; después, tostar y servir
    private static PartidaReceta Nueva() => new(new RecetaParaJugar(1, "Tostada", "",
        [new("Pan", null, false, "Es la base."), new("Queso", null, false, null), new("Plátano", null, true, "Aquí no va.")],
        [Paso("Abrir", 1), Paso("Cortar", 1), Paso("Tostar", 2), Paso("Servir", 3)]));

    private static PasoJuego Paso(string titulo, int bloque) => new(titulo, null, null, null, bloque);

    private static PartidaReceta ConDespensaLista()
    {
        var partida = Nueva();
        partida.Tocar(Pan);
        partida.Tocar(Queso);
        partida.Comprobar();
        return partida;
    }

    [TestFixture]
    public class CasosPositivos : PartidaRecetaTest
    {
        [TestCase(new[] { 0, 1, 2, 3 })]
        [TestCase(new[] { 1, 0, 2, 3 }, Description = "Abrir y cortar valen en cualquier orden")]
        public void TodoBien_TerminaSinFallos(int[] orden)
        {
            // Arrange
            var partida = ConDespensaLista();

            // Act
            var aciertos = orden.Select(partida.Hacer).ToList();

            // Assert
            aciertos.Should().AllBeEquivalentTo(true);
            partida.Terminada.Should().BeTrue();
            partida.Fallos.Should().Be(0);
        }

        [Test]
        public void TocarDosVeces_QuitaElIngrediente()
        {
            // Arrange
            var partida = Nueva();

            // Act
            partida.Tocar(Platano);
            partida.Tocar(Platano);

            // Assert
            partida.Elegidos.Should().Be(0);
        }

        [Test]
        public void SinPasosQueOrdenar_TerminaConLaDespensa()
        {
            // Arrange
            var partida = new PartidaReceta(new RecetaParaJugar(1, "Smoothie", "", [new("Zumo", null, false, null)], []));

            // Act
            partida.Tocar(0);
            partida.Comprobar();

            // Assert
            partida.Terminada.Should().BeTrue();
        }
    }

    [TestFixture]
    public class CasosNegativos : PartidaRecetaTest
    {
        [Test]
        public void Comprobar_CuentaElIntrusoYElOlvidado_YDejaCorregir()
        {
            // Arrange
            var partida = Nueva();
            partida.Tocar(Pan);
            partida.Tocar(Platano);

            // Act
            partida.Comprobar();

            // Assert
            partida.Fallos.Should().Be(2);
            partida.DespensaLista.Should().BeFalse();
            partida.Marca(Pan).Should().Be(MarcaIngrediente.Bien);
            partida.Con(MarcaIngrediente.Sobra).Should().ContainSingle(i => i.Nombre == "Plátano");
            partida.Con(MarcaIngrediente.Falta).Should().ContainSingle(i => i.Nombre == "Queso");

            partida.Tocar(Platano);
            partida.Tocar(Queso);
            partida.Comprobar();
            partida.DespensaLista.Should().BeTrue();
            partida.Fallos.Should().Be(2);
        }

        [Test]
        public void DosFallosSeguidos_DanLaPista_YAlAcertarSeQuita()
        {
            // Arrange
            var partida = ConDespensaLista();

            // Act y Assert
            partida.Hacer(3).Should().BeFalse();
            partida.Pista.Should().BeNull();
            partida.Hacer(2).Should().BeFalse();
            partida.Pista!.Titulo.Should().Be("Abrir");
            partida.Hacer(0).Should().BeTrue();
            partida.Pista.Should().BeNull();
            partida.Fallos.Should().Be(2);
        }

        [Test]
        public void SinLaDespensa_NoSePuedenHacerPasos()
        {
            // Arrange
            var partida = Nueva();

            // Act y Assert
            partida.Hacer(0).Should().BeFalse();
            partida.Fallos.Should().Be(0);
        }
    }
}
