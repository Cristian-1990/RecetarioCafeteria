using CSharpFunctionalExtensions;
using FluentAssertions;
using Microsoft.EntityFrameworkCore;
using RecetarioCafeteria.Back.Errors.Common;
using RecetarioCafeteria.Back.Formacion.Dto;
using RecetarioCafeteria.Back.Formacion.Entity;
using RecetarioCafeteria.Back.Formacion.Errors;
using RecetarioCafeteria.Back.Formacion.Seed;
using RecetarioCafeteria.Back.Formacion.Services;

namespace RecetarioCafeteria.Test.Formacion;

[TestFixture]
public class PreguntaServiceTest
{
    private static readonly GuardarPreguntaRequest Buena =
        new(1, "¿Sale aguado?", ["Muele más fino", "Más grueso", "Más agua", "Nada"], 0, "El agua pasa demasiado rápido.", Activa: true);

    /// <summary>Las del primer lote, que son las que ya tenía una base de antes.</summary>
    private const int Ejemplos = 23;

    private AppFormacion _app = null!;

    [SetUp]
    public async Task SetUp()
    {
        _app = await AppFormacion.ArrancarAsync();
        await SembrarAsync();
    }

    [TearDown]
    public async Task TearDown() => await _app.DisposeAsync();

    private Task<bool> SembrarAsync() => _app.ConAsync(async (FormacionDbContext c) =>
    {
        await BancoInicial.SembrarAsync(c);
        return true;
    });

    private Task<IReadOnlyList<PreguntaResponse>> TodasAsync() => _app.ConAsync((IPreguntaService s) => s.GetAllAsync());

    private Task<Result<PreguntaResponse, DomainError>> GuardarAsync(int? id, GuardarPreguntaRequest request) =>
        _app.ConAsync((IPreguntaService s) => s.SaveAsync(id, request));

    private Task<Result<CategoriaResponse, DomainError>> GuardarCategoriaAsync(int? id, string nombre) =>
        _app.ConAsync((IPreguntaService s) => s.SaveCategoriaAsync(id, nombre));

    [TestFixture]
    public class CasosPositivos : PreguntaServiceTest
    {
        [Test]
        public async Task BancoInicial_TraeLas83UnaSolaVezYTodasSonValidas()
        {
            // Act
            await SembrarAsync();

            // Assert
            var todas = await TodasAsync();
            todas.Should().HaveCount(83);
            todas.Select(p => p.Categoria.Nombre).Distinct().Should()
                .BeEquivalentTo("Espresso", "Ajustes", "Leche", "Latte art", "Servicio", "Recetas", "Limpieza",
                    "Tostadas", "Repostería", "Café técnico", "Filtros");
            todas.Select(p => p.Texto).Should().OnlyHaveUniqueItems();
            todas.Where(p => p.Id > Ejemplos).GroupBy(p => p.Categoria.Nombre)
                .Should().HaveCount(6).And.OnlyContain(g => g.Count() == 10);
            foreach (var p in todas)
                (await GuardarAsync(p.Id, new GuardarPreguntaRequest(p.Categoria.Id, p.Texto, p.Opciones, p.Correcta, p.Explicacion, p.Activa)))
                    .IsSuccess.Should().BeTrue(p.Texto);
        }

        [Test]
        public async Task BancoInicial_BaseDeAntes_AñadeLasContrastadasSinTocarLoDelEncargado()
        {
            // Arrange: como la dejaba la versión anterior, con una pregunta y una categoría cambiadas por el encargado
            await _app.ConAsync(async (FormacionDbContext c) =>
            {
                await c.Preguntas.Where(p => p.Id > Ejemplos).ExecuteDeleteAsync();
                await c.Categorias.Where(x => !c.Preguntas.Any(p => p.CategoriaId == x.Id)).ExecuteDeleteAsync();
                return await c.Database.ExecuteSqlRawAsync("PRAGMA user_version = 0");
            });
            var mia = (await TodasAsync())[0];
            await GuardarAsync(mia.Id, Buena with { CategoriaId = mia.Categoria.Id });
            await GuardarCategoriaAsync(mia.Categoria.Id, "Expreso de la casa");

            // Act
            await SembrarAsync();
            await SembrarAsync();

            // Assert
            var todas = await TodasAsync();
            todas.Should().HaveCount(83);
            todas.Single(p => p.Id == mia.Id).Should().BeEquivalentTo(new { Buena.Texto, Categoria = new { Nombre = "Expreso de la casa" } });
        }

        [Test]
        public async Task SaveAsync_CreaYDespuesEdita()
        {
            // Act
            var creada = (await GuardarAsync(null, Buena)).Value;
            var editada = await GuardarAsync(creada.Id, Buena with { CategoriaId = 2, Texto = " Otra ", Correcta = 3, Activa = false });

            // Assert
            editada.IsSuccess.Should().BeTrue();
            var guardada = (await TodasAsync()).Single(p => p.Id == creada.Id);
            guardada.Should().BeEquivalentTo(new { Texto = "Otra", Buena.Opciones, Correcta = 3, Activa = false });
            guardada.Categoria.Id.Should().Be(2);
        }

        [Test]
        public async Task SaveCategoriaAsync_CreaYCambiaElNombre()
        {
            // Act
            var creada = (await GuardarCategoriaAsync(null, " Té ")).Value;
            var cambiada = await GuardarCategoriaAsync(creada.Id, "Tés e infusiones");

            // Assert
            cambiada.Value.Should().Be(creada with { Nombre = "Tés e infusiones" });
            (await _app.ConAsync((IPreguntaService s) => s.GetCategoriasAsync())).Should().HaveCount(12);
        }
    }

    [TestFixture]
    public class CasosNegativos : PreguntaServiceTest
    {
        private static IEnumerable<TestCaseData> Malas()
        {
            yield return new TestCaseData(Buena with { Texto = " " }).SetName("Sin pregunta");
            yield return new TestCaseData(Buena with { Opciones = ["a", "b", "c"] }).SetName("Con tres respuestas");
            yield return new TestCaseData(Buena with { Opciones = ["a", "b", "c", " "] }).SetName("Con una respuesta vacía");
            yield return new TestCaseData(Buena with { Opciones = ["a", "b", "c", "A "] }).SetName("Con dos respuestas iguales");
            yield return new TestCaseData(Buena with { Correcta = 4 }).SetName("Sin correcta");
            yield return new TestCaseData(Buena with { Explicacion = "" }).SetName("Sin explicación");
            yield return new TestCaseData(Buena with { Texto = new string('a', 301) }).SetName("Demasiado larga");
        }

        [TestCaseSource(nameof(Malas))]
        public async Task SaveAsync_NoValida_NoSeGuarda(GuardarPreguntaRequest mala)
        {
            // Act
            var resultado = await GuardarAsync(null, mala);

            // Assert
            resultado.Error.Should().BeOfType<PreguntaError.Validation>();
            (await TodasAsync()).Should().HaveCount(83);
        }

        [Test]
        public async Task SaveAsync_CategoriaOPreguntaQueNoExisten()
        {
            // Act y Assert
            (await GuardarAsync(null, Buena with { CategoriaId = 99 })).Error.Should().BeOfType<PreguntaError.CategoriaNotFound>();
            (await GuardarAsync(999, Buena)).Error.Should().BeOfType<PreguntaError.NotFound>();
        }

        [TestCase("")]
        [TestCase("   ")]
        [TestCase("espresso", Description = "Ya existe, aunque cambien las mayúsculas")]
        [TestCase("Una categoría con un nombre larguísimo")]
        public async Task SaveCategoriaAsync_NombreQueNoVale(string nombre) =>
            (await GuardarCategoriaAsync(null, nombre)).Error.Should().BeOfType<PreguntaError.Validation>();
    }
}
