using System.Net;
using System.Text.Json.Nodes;
using FluentAssertions;
using Microsoft.AspNetCore.Builder;
using Microsoft.AspNetCore.Hosting;
using Microsoft.Extensions.DependencyInjection;
using Moq;
using RecetarioCafeteria.Back.Models;
using RecetarioCafeteria.Back.Services.Recetas;
using RecetarioCafeteria.Blazor.Endpoints;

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
        _app = builder.Build();
        _app.MapRecetasApi();
        await _app.StartAsync();
        _cliente = new HttpClient { BaseAddress = new Uri(_app.Urls.First()) };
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
                "id": 7, "titulo": "Ice matcha", "categoria": "Bebidas", "raciones": 1,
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
    public async Task SinRecetas_DevuelveListaVacia()
    {
        _servicio.Setup(s => s.GetAllAsync()).ReturnsAsync([]);

        (await _cliente.GetStringAsync("/api/recetas")).Should().Be("[]");
    }

    [Test]
    public async Task SoloLectura_NoAdmiteEscribir()
    {
        var respuesta = await _cliente.PostAsync("/api/recetas", new StringContent("{}"));

        respuesta.StatusCode.Should().Be(HttpStatusCode.MethodNotAllowed);
    }
}
