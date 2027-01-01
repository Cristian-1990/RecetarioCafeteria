using FluentAssertions;
using RecetarioCafeteria.Back.Animaciones;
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
            "Ice capuchino", "Frappe latte", "Ice latte", "Ice caramel latte", "Espresso tonic", "Shakerato",
            "Capuchino canela", "Capuchino chocolate", "Capuchino sappore");

    [Test]
    public void SinCafe_NingunaLlevaCafe()
    {
        var recetas = RecetasAnimadas.Todas().Where(r => r.Categoria == CategoriaReceta.Bebidas).ToArray();

        recetas.Should().HaveCount(11);
        recetas.SelectMany(r => r.Ingredientes).Should().NotContain(i => i.Nombre.Contains("espresso") || i.Nombre.Contains("Café"));
    }

    [TestCase(CategoriaReceta.Cafe, CategoriaReceta.Bebidas, "Bebidas")]
    [TestCase(CategoriaReceta.Bebidas, CategoriaReceta.Bebidas, "Bebidas")]
    [TestCase(CategoriaReceta.Reposteria, CategoriaReceta.Reposteria, "Repostería")]
    [TestCase(CategoriaReceta.Salados, CategoriaReceta.Salados, "Salados")]
    public void Principal_LasDosDeBebidasVanJuntas(CategoriaReceta categoria, CategoriaReceta principal, string nombre)
    {
        categoria.Principal().Should().Be(principal);
        categoria.NombrePrincipal().Should().Be(nombre);
    }

    [TestCase(CategoriaReceta.Cafe, "Bebidas con café")]
    [TestCase(CategoriaReceta.Bebidas, "Bebidas sin café")]
    public void BebidaEscritaAMano_EntraEnSuGrupo(CategoriaReceta categoria, string grupo) =>
        GruposRecetas.Todos.Single(g => g.Contiene(new Receta { Titulo = "Manchado", Categoria = categoria })).Titulo.Should().Be(grupo);

    [Test]
    public void BebidasAnimadas_LasCalientes() =>
        RecetasAnimadas.Todas().Where(r => r.Categoria.EsBebida() && r.Temperatura() == TemperaturaBebida.Caliente)
            .Select(r => r.Titulo).Should().Equal("Matcha latte", "Roibos latte", "Chai latte", "Capuchino canela", "Capuchino chocolate", "Capuchino sappore", "Chocolate caliente");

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
