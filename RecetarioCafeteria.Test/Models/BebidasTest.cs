using FluentAssertions;
using RecetarioCafeteria.Back.Models;
using RecetarioCafeteria.Back.Seed;

namespace RecetarioCafeteria.Test.Models;

[TestFixture]
public class BebidasTest
{
    private static string[] TitulosDe(CategoriaReceta categoria) =>
        RecetasAnimadas.Todas().Where(r => r.Categoria == categoria).Select(r => r.Titulo).ToArray();

    [Test]
    public void ConCafe_SonLasQueLlevanCafe() =>
        TitulosDe(CategoriaReceta.Cafe).Should().BeEquivalentTo(
            "Ice capuchino", "Frappe latte", "Ice latte", "Ice caramel latte", "Espresso tonic", "Shakerato");

    [Test]
    public void SinCafe_NingunaLlevaCafe()
    {
        var recetas = RecetasAnimadas.Todas().Where(r => r.Categoria == CategoriaReceta.Bebidas).ToArray();

        recetas.Should().HaveCount(7);
        recetas.SelectMany(r => r.Ingredientes).Should().NotContain(i => i.Nombre.Contains("espresso") || i.Nombre.Contains("Café"));
    }

    [Test]
    public void BebidasAnimadas_SonTodasFrias() =>
        RecetasAnimadas.Todas().Where(r => r.Categoria.EsBebida()).Should().OnlyContain(r => r.Temperatura() == TemperaturaBebida.Frio);

    [TestCase("Colacao frío", TemperaturaBebida.Frio)]
    [TestCase("CAFÉ CON HIELO", TemperaturaBebida.Frio)]
    [TestCase("Capuchino", TemperaturaBebida.Caliente)]
    [TestCase("Té verde especial", TemperaturaBebida.Caliente)]
    [TestCase("Chocolate caliente", TemperaturaBebida.Caliente)]
    public void Temperatura_SeSabePorElTitulo(string titulo, TemperaturaBebida esperada) =>
        new Receta { Titulo = titulo }.Temperatura().Should().Be(esperada);

    [TestCase(CategoriaReceta.Cafe, "Bebidas con café", true)]
    [TestCase(CategoriaReceta.Bebidas, "Bebidas sin café", true)]
    [TestCase(CategoriaReceta.Reposteria, "Repostería", false)]
    [TestCase(CategoriaReceta.Salados, "Salados", false)]
    public void Categoria_NombreYSiEsBebida(CategoriaReceta categoria, string nombre, bool bebida)
    {
        categoria.Nombre().Should().Be(nombre);
        categoria.EsBebida().Should().Be(bebida);
    }
}
