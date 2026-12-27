using System.Net;
using System.Text.Json.Nodes;
using FluentAssertions;
using Microsoft.AspNetCore.Builder;
using Microsoft.AspNetCore.Hosting;
using Microsoft.Extensions.DependencyInjection;
using Moq;
using RecetarioCafeteria.Back.Models;
using RecetarioCafeteria.Back.Seed;
using RecetarioCafeteria.Back.Services.Recetas;
using RecetarioCafeteria.Blazor.Endpoints;
using RecetarioCafeteria.Blazor.Services;

namespace RecetarioCafeteria.Test.Blazor;

/// <summary>Pide las recetas por HTTP de verdad, como hará CafeStock.</summary>
[TestFixture]
public class RecetasApiTest
{
    private Mock<IRecetaService> _servicio;
    private WebApplication _app;
    private HttpClient _cliente;

    [SetUp]
    public async Task Setup()
    {
        _servicio = new Mock<IRecetaService>();
        var builder = WebApplication.CreateSlimBuilder();
        builder.WebHost.UseUrls("http://127.0.0.1:0"); // Puerto libre cualquiera
        builder.Services.AddSingleton(_servicio.Object);
        builder.Services.AddSingleton<FotosLigeras>();
        _app = builder.Build();
        _app.MapRecetasApi();
        await _app.StartAsync();
        _cliente = new HttpClient(new HttpClientHandler { AllowAutoRedirect = false }) { BaseAddress = new Uri(_app.Urls.First()) };
    }

    [TearDown]
    public async Task TearDown()
    {
        _cliente.Dispose();
        await _app.DisposeAsync();
    }

    [Test]
    public async Task Recetas_DevuelveExactamenteElContratoConCafeStock()
    {
        _servicio.Setup(s => s.GetAllAsync()).ReturnsAsync(
        [
            new Receta
            {
                Id = 7,
                Titulo = "Ice matcha",
                Categoria = CategoriaReceta.Bebidas,
                Raciones = 1,
                MinutosElaboracion = 3,
                MinutosHorneado = 15,
                MinutosEspera = 30,
                NotaFinal = "No sale en la API",
                Ingredientes =
                [
                    new Ingrediente { Id = 31, Nombre = "Matcha ceremonial", Cantidad = 1.2m, Unidad = UnidadMedida.Gramos },
                    new Ingrediente { Id = 32, Nombre = "Leche", Cantidad = 240, Unidad = UnidadMedida.Mililitros }
                ]
            }
        ]);

        var json = JsonNode.Parse(await _cliente.GetStringAsync("/api/recetas"));

        var esperado = JsonNode.Parse("""
            [{
                "id": 7, "titulo": "Ice matcha", "categoria": "Bebidas", "subgrupo": "Bebidas sin café", "raciones": 1,
                "minutosElaboracion": 3, "minutosHorneado": 15, "minutosEspera": 30,
                "ingredientes": [
                    { "nombre": "Matcha ceremonial", "cantidad": 1.2, "unidad": "Gramos" },
                    { "nombre": "Leche", "cantidad": 240, "unidad": "Mililitros" }
                ]
            }]
            """);
        JsonNode.DeepEquals(json, esperado).Should().BeTrue("la respuesta fue {0}", json);
    }

    [Test]
    public async Task Subgrupo_EsElMismoQueSeVeEnRecetas()
    {
        var recetas = RecetasAnimadas.Todas().ToList();
        _servicio.Setup(s => s.GetAllAsync()).ReturnsAsync(recetas);

        var json = JsonNode.Parse(await _cliente.GetStringAsync("/api/recetas"))!.AsArray();

        string? De(string titulo) => (string?)json.Single(r => (string?)r!["titulo"] == titulo)!["subgrupo"];
        De("Ice latte").Should().Be("Bebidas con café");
        De("Banana bread").Should().Be("Bizcochos");
        De("Cinnamon roll").Should().BeNull("en el Recetario tampoco está en ningún grupo");
        json.Count(r => (string?)r!["subgrupo"] == "Tostadas especiales").Should().Be(5);
    }

    [Test]
    public async Task SinRecetas_DevuelveListaVacia()
    {
        _servicio.Setup(s => s.GetAllAsync()).ReturnsAsync([]);

        (await _cliente.GetStringAsync("/api/recetas")).Should().Be("[]");
    }

    [TestCase("/images/ice-latte.webp", "/images/ice-latte.webp")]
    [TestCase("images/Limón y nata.png", "/images/Lim%C3%B3n%20y%20nata.png")]
    public async Task Foto_LlevaALaImagenDeLaReceta(string guardada, string esperada)
    {
        _servicio.Setup(s => s.GetAllAsync()).ReturnsAsync([new Receta { Id = 7, FotoUrl = guardada }]);

        var respuesta = await _cliente.GetAsync("/api/recetas/7/foto");

        respuesta.StatusCode.Should().Be(HttpStatusCode.Redirect);
        respuesta.Headers.Location!.OriginalString.Should().Be(esperada);
    }

    [TestCase(8, "/images/ice-latte.webp", TestName = "La receta no existe")]
    [TestCase(7, "", TestName = "No tiene foto")]
    [TestCase(7, "https://otra.web/foto.png", TestName = "Foto de fuera")]
    public async Task Foto_SiNoHay_Devuelve404(int id, string guardada)
    {
        _servicio.Setup(s => s.GetAllAsync()).ReturnsAsync([new Receta { Id = 7, FotoUrl = guardada }]);

        (await _cliente.GetAsync($"/api/recetas/{id}/foto")).StatusCode.Should().Be(HttpStatusCode.NotFound);
    }

    [Test]
    public async Task SoloLectura_NoAdmiteEscribir()
    {
        var respuesta = await _cliente.PostAsync("/api/recetas", new StringContent("{}"));

        respuesta.StatusCode.Should().Be(HttpStatusCode.MethodNotAllowed);
    }
}
