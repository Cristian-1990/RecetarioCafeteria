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
    public void TostadasEspeciales_TieneLasCuatroTostadas() =>
        TitulosDe("Tostadas especiales").Should().HaveCount(4)
            .And.Contain(t => t.Contains("aguacate")).And.Contain(t => t.Contains("pesto rosso")).And.Contain(t => t.Contains("hummus")).And.Contain(t => t.Contains("cacahuete"));

    [Test]
    public void RecetaSinDibujos_NoEntraEnNingunGrupo()
    {
        var receta = new Receta { Titulo = "Relleno a mano", Categoria = CategoriaReceta.Salados, Pasos = [new Paso { Orden = 1, Descripcion = "Abrir" }] };

        GruposRecetas.Todos.Should().NotContain(g => g.Contiene(receta));
    }
}
