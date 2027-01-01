using System.Runtime.CompilerServices;
using FluentAssertions;
using RecetarioCafeteria.Back.Animaciones;
using RecetarioCafeteria.Back.Models;
using RecetarioCafeteria.Back.Seed;

namespace RecetarioCafeteria.Test.Animaciones;

[TestFixture]
public class PresentacionesDibujadasTest
{
    [TestCase("Carrot cake", "carrot-cake", "en cruz", "nuez")]
    [TestCase("Cheesecake", "cheesecake", "en cruz", "un cuarto en 3")]
    [TestCase("Banana bread", "banana-bread", "en 8", "tumbada")]
    [TestCase("Cookie bizcocho", "cookie-bizcocho", "en 8", "tumbada")]
    [TestCase("Juan de limón", "juan-limon", "en 8", "tumbada")]
    [TestCase("Negro borracho", "negro-borracho", "en 10", "dulce de leche")]
    [TestCase("Lemon pie", "lemon-pie", "tartaleta entera", "tartaleta entera")]
    [TestCase("Cinnamon roll", "cinnamon-roll", "film", "canela")]
    public void De_CadaReceta_DiceLoImprescindible(string titulo, string clave, string primero, string ultimo)
    {
        var presentacion = PresentacionesDibujadas.De(RecetasAnimadas.Todas().Single(r => r.Titulo == titulo));

        presentacion!.Clave.Should().Be($"presentacion-{clave}/montar");
        presentacion.Pasos[0].Should().Contain(primero);
        presentacion.Pasos[^1].Should().Contain(ultimo);
    }

    [Test]
    public void TodasLasRecetas_TienenSuPresentacion()
    {
        var claves = RecetasAnimadas.Todas().Select(r => PresentacionesDibujadas.De(r)?.Clave).ToList();

        claves.Should().HaveCount(43).And.OnlyHaveUniqueItems().And.NotContainNulls();
    }

    [Test]
    public void BebidasFrias_TodasAcabanConPajita()
    {
        var bebidas = RecetasAnimadas.Todas()
            .Where(r => r.Categoria.EsBebida() && r.Temperatura() == TemperaturaBebida.Frio).ToList();

        bebidas.Should().HaveCount(13);
        bebidas.Should().OnlyContain(r => PresentacionesDibujadas.De(r)!.Pasos.Last().ToLower().Contains("pajita"));
    }

    [TestCase("Matcha latte", "matchalatte")]
    [TestCase("Roibos latte", "roiboslatte")]
    [TestCase("Chai latte", "chailatte")]
    [TestCase("Capuchino canela", "capuchinocanela")]
    [TestCase("Capuchino chocolate", "capuchinochocolate")]
    [TestCase("Capuchino sappore", "capuchinosappore")]
    [TestCase("Chocolate caliente", "chocolatecaliente")]
    public void BebidasCalientes_VanEnSuPlatoYSinPajita(string titulo, string dibujo)
    {
        var presentacion = PresentacionesDibujadas.De(RecetasAnimadas.Todas().Single(r => r.Titulo == titulo));

        presentacion!.Clave.Should().Be($"presentacion-bebidas/{dibujo}");
        presentacion.Pasos.Should().Contain(p => p.Contains("plato")).And.NotContain(p => p.Contains("ajita"));
    }

    [Test]
    public void Salados_TodosTienenPresentacionYCadaUnoLaSuya()
    {
        var salados = RecetasAnimadas.Todas().Where(r => r.Categoria == CategoriaReceta.Salados).ToList();

        var claves = salados.Select(r => PresentacionesDibujadas.De(r)?.Clave).ToList();

        claves.Should().HaveCount(15).And.OnlyHaveUniqueItems().And.NotContainNulls();
    }

    [TestCase("Tostada de hummus", "presentacion-platos/hummus", "lima")]
    [TestCase("Tostada Bombay", "presentacion-platos/bombay", "Brotes")]
    [TestCase("Tostada con tomate", "presentacion-bandejas/tomate", "sal del Himalaya")]
    [TestCase("Relleno caprese", "presentacion-bandejas/caprese", "palillo largo")]
    [TestCase("Croissant mixto", "presentacion-bandejas/mixto", "palillo largo")]
    [TestCase("Croissant a la plancha", "presentacion-bandejas/plancha", "mermelada")]
    public void Salados_AcabanConElToqueFinal(string titulo, string clave, string toque)
    {
        var presentacion = PresentacionesDibujadas.De(RecetasAnimadas.Todas().Single(r => r.Titulo == titulo));

        presentacion!.Clave.Should().Be(clave);
        presentacion.Pasos[^1].Should().Contain(toque);
    }

    [Test]
    public void Todas_TienenTresLineasCortasComoMucho_SinRepetirLoQueSeVe()
    {
        foreach (var presentacion in PresentacionesDibujadas.Todas)
        {
            presentacion.Pasos.Should().HaveCountLessThanOrEqualTo(3);
            presentacion.Pasos.Should().OnlyContain(p => p.Length <= 35);
            string.Join(' ', presentacion.Pasos).ToLowerInvariant().Should().NotContainAny("servilleta", "mantel", "bandeja", "tenedor", "cuchillo");
        }
    }

    [Test]
    public void De_CarrotCakeConOtroTitulo_LaSigueEncontrando()
    {
        var receta = RecetasAnimadas.Todas().Single(r => r.Titulo == "Carrot cake");
        receta.Titulo = "Tarta de zanahoria";

        PresentacionesDibujadas.De(receta).Should().NotBeNull();
    }

    [Test]
    public void De_RecetaSinDibujoDePresentacion_EsNull()
    {
        PresentacionesDibujadas.De(new Receta { Titulo = "Carrot cake" }).Should().BeNull();
    }

    [Test]
    public void Todas_EstanDibujadasEnJavaScript()
    {
        foreach (var presentacion in PresentacionesDibujadas.Todas)
        {
            var (archivo, animacion) = (presentacion.Clave.Split('/')[0], presentacion.Clave.Split('/')[1]);
            File.ReadAllText(Path.Combine(CarpetaJs(), $"{archivo}.js")).Should().Contain($" {animacion}:");
        }
    }

    /// <summary>En la barra de El intruso se ven enteros y con una porción delante, no solo la ración.</summary>
    [TestCase("banana-bread")]
    [TestCase("cookie-bizcocho")]
    [TestCase("juan-limon")]
    [TestCase("negro-borracho")]
    [TestCase("carrot-cake")]
    [TestCase("cheesecake")]
    [TestCase("lemon-pie")]
    public void BizcochosYTartas_TienenSuDibujoParaLaBarra(string clave) =>
        File.ReadAllText(Path.Combine(CarpetaJs(), $"presentacion-{clave}.js")).Should().Contain(" mostrador:");

    private static string CarpetaJs([CallerFilePath] string esteArchivo = "") =>
        Path.Combine(Path.GetDirectoryName(esteArchivo)!, "..", "..", "RecetarioCafeteria.Blazor", "wwwroot", "js", "animaciones");
}
