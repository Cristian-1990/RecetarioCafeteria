using FluentAssertions;
using RecetarioCafeteria.Back.Models;

namespace RecetarioCafeteria.Test.Models;

[TestFixture]
public class BusquedaTest
{
    [TestCase("limon", true)]
    [TestCase(" LIMÓN ", true)]
    [TestCase("juan de", true)]
    [TestCase("", true)]
    [TestCase(null, true)]
    [TestCase("queso", false)]
    public void TituloContiene_NoMiraTildesNiMayusculas(string? texto, bool sale) =>
        new Receta { Titulo = "Juan de limón" }.TituloContiene(texto).Should().Be(sale);
}
