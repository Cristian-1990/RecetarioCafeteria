using FluentAssertions;
using RecetarioCafeteria.Back.Animaciones;
using RecetarioCafeteria.Back.Models;
using RecetarioCafeteria.Back.Seed;

namespace RecetarioCafeteria.Test.Animaciones;

[TestFixture]
public class GruposRecetasTest
{
    private static string[] TitulosDe(string grupo) =>
        RecetasAnimadas.Todas().Where(GruposRecetas.Todos.Single(g => g.Titulo == grupo).Contiene).Select(r => r.Titulo).ToArray();

    [Test]
    public void Rellenos_TieneTodosLosMolletes() =>
        TitulosDe("Rellenos").Should().HaveCount(6)
            .And.BeEquivalentTo(RecetasAnimadas.Todas().Where(r => r.Titulo.StartsWith("Relleno")).Select(r => r.Titulo));

    [Test]
    public void TostadasEspeciales_TieneLasSeisTostadas() =>
        TitulosDe("Tostadas especiales").Should().HaveCount(6)
            .And.Contain(t => t.Contains("aguacate")).And.Contain(t => t.Contains("pesto rosso")).And.Contain(t => t.Contains("hummus")).And.Contain(t => t.Contains("cacahuete")).And.Contain("Tostada Bombay").And.Contain("Tostada con tomate");

    [TestCase("Tostadas especiales", "Tostada de pesto rosso", "Pesto rosso")]
    [TestCase("Tostadas especiales", "Tostada Bombay", "Bombay")]
    [TestCase("Tostadas especiales", "Tostada con tomate", "Con tomate")]
    [TestCase("Rellenos", "Relleno caprese", "Caprese")]
    [TestCase("Croissants", "Croissant a la plancha", "A la plancha")]
    [TestCase("Croissants", "Cheesegg", "Cheesegg")]
    [TestCase("Rellenos", "Mollete de la casa", "Mollete de la casa")]
    public void NombreCorto_QuitaLoQueYaDiceElGrupo(string grupo, string titulo, string esperado) =>
        GruposRecetas.Todos.Single(g => g.Titulo == grupo).NombreCorto(new Receta { Titulo = titulo }).Should().Be(esperado);

    [Test]
    public void Croissants_TieneLosTres() =>
        TitulosDe("Croissants").Should().BeEquivalentTo("Croissant mixto", "Croissant a la plancha", "Cheesegg");

    [Test]
    public void Bizcochos_TieneLosCuatro() =>
        TitulosDe("Bizcochos").Should().BeEquivalentTo("Banana bread", "Cookie bizcocho", "Juan de limón", "Negro borracho");

    [Test]
    public void Tartas_TieneLasDos() =>
        TitulosDe("Tartas").Should().BeEquivalentTo("Carrot cake", "Cheesecake");

    [Test]
    public void Reposteria_LemonPieYCinnamonRollVanSueltos() =>
        RecetasAnimadas.Todas()
            .Where(r => r.Categoria == CategoriaReceta.Reposteria && !GruposRecetas.Todos.Any(g => g.Contiene(r)))
            .Select(r => r.Titulo).Should().BeEquivalentTo("Lemon pie", "Cinnamon roll");

    [Test]
    public void RecetaSinDibujos_NoEntraEnNingunGrupo()
    {
        var receta = new Receta { Titulo = "Relleno a mano", Categoria = CategoriaReceta.Salados, Pasos = [new Paso { Orden = 1, Descripcion = "Abrir" }] };

        GruposRecetas.Todos.Should().NotContain(g => g.Contiene(receta));
    }
}
