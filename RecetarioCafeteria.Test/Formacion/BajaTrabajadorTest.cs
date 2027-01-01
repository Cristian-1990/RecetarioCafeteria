using FluentAssertions;
using Microsoft.EntityFrameworkCore;
using RecetarioCafeteria.Back.Formacion.Dto;
using RecetarioCafeteria.Back.Formacion.Entity;
using RecetarioCafeteria.Back.Formacion.Errors;
using RecetarioCafeteria.Back.Formacion.Models;
using RecetarioCafeteria.Back.Formacion.Seed;
using RecetarioCafeteria.Back.Formacion.Services;

namespace RecetarioCafeteria.Test.Formacion;

/// <summary>Tras una baja no puede quedar en la base ningún dato unido a esa persona.</summary>
[TestFixture]
public class BajaTrabajadorTest
{
    private const string Alias = "Lucía";

    private AppFormacion _app = null!;
    private TrabajadorResponse _lucia = null!;
    private TrabajadorResponse _marcos = null!;

    [SetUp]
    public async Task SetUp()
    {
        _app = await AppFormacion.ArrancarAsync();
        await _app.ConAsync(async (FormacionDbContext c) =>
        {
            await BancoInicial.SembrarAsync(c);
            return true;
        });
        _lucia = await _app.CrearAsync(Alias);
        _marcos = await _app.CrearAsync("Marcos");
    }

    [TearDown]
    public async Task TearDown() => await _app.DisposeAsync();

    /// <summary>Un test entero, un repaso a medias y una receta.</summary>
    private async Task JugarAsync(string id)
    {
        foreach (var (modo, preguntas) in new[] { (ModoJuego.Test, 10), (ModoJuego.Repaso, 2) })
        {
            var partida = (await _app.ConAsync((ITestService s) => s.EmpezarAsync(id, modo))).Value;
            foreach (var pregunta in partida.Preguntas.Take(preguntas))
                (await ResponderAsync(id, partida.IntentoId, pregunta)).IsSuccess.Should().BeTrue();
        }

        (await _app.ConAsync((IElaboraService s) => s.TerminarAsync(id, recetaId: 1, fallos: 0))).IsSuccess.Should().BeTrue();
    }

    private Task<CSharpFunctionalExtensions.Result<MarcadorResponse, RecetarioCafeteria.Back.Errors.Common.DomainError>> ResponderAsync(
        string id, int intento, PreguntaResponse pregunta) =>
        _app.ConAsync((ITestService s) => s.ResponderAsync(id,
            new ResponderRequest(intento, pregunta.Id, pregunta.Correcta, TimeSpan.FromSeconds(5))));

    private Task<CSharpFunctionalExtensions.Result<TrabajadorResponse, RecetarioCafeteria.Back.Errors.Common.DomainError>> DarDeBajaAsync(string id) =>
        _app.ConAsync((ITrabajadorService s) => s.DeleteAsync(id));

    /// <summary>
    /// Mira todas las tablas que haya, también las que se añadan en el futuro, y devuelve en cuáles aparece
    /// alguno de los textos.
    /// </summary>
    private Task<List<string>> TablasConAsync(params string[] textos) => _app.ConAsync(async (FormacionDbContext c) =>
    {
        var tablas = await c.Database.SqlQueryRaw<string>("SELECT name AS Value FROM sqlite_master WHERE type = 'table'").ToListAsync();
        await c.Database.OpenConnectionAsync();
        var encontradas = new List<string>();
        foreach (var tabla in tablas)
        {
            await using var comando = c.Database.GetDbConnection().CreateCommand();
            comando.CommandText = $"SELECT * FROM \"{tabla}\"";
            await using var lector = await comando.ExecuteReaderAsync();
            while (await lector.ReadAsync())
                for (var i = 0; i < lector.FieldCount; i++)
                    if (textos.Any(t => lector.GetValue(i).ToString()!.Contains(t, StringComparison.OrdinalIgnoreCase)))
                        encontradas.Add(tabla);
        }

        return encontradas.Distinct().Order().ToList();
    });

    private Task<List<int>> FilasAsync() => _app.ConAsync(async (FormacionDbContext c) => new List<int>
    {
        await c.Users.CountAsync(), await c.Intentos.CountAsync(), await c.Respuestas.CountAsync(), await c.Elaboraciones.CountAsync()
    });

    [TestFixture]
    public class CasosPositivos : BajaTrabajadorTest
    {
        [Test]
        public async Task DeleteAsync_NoDejaRastroEnNingunaTabla_NiTocaALosDemas()
        {
            // Arrange
            await JugarAsync(_lucia.Id);
            await JugarAsync(_marcos.Id);
            (await TablasConAsync(_lucia.Id, Alias)).Should().Equal("Elaboraciones", "Intentos", "Trabajadores");
            (await FilasAsync()).Should().Equal(2, 4, 24, 2);

            // Act
            var resultado = await DarDeBajaAsync(_lucia.Id);

            // Assert
            resultado.Value.Alias.Should().Be(Alias);
            (await TablasConAsync(_lucia.Id, Alias)).Should().BeEmpty();
            (await FilasAsync()).Should().Equal([1, 2, 12, 1], "solo queda lo de Marcos");
            (await TablasConAsync(_marcos.Id)).Should().Equal("Elaboraciones", "Intentos", "Trabajadores");
        }

        [Test]
        public async Task DeleteAsync_ConservaLosContadoresSinNombre()
        {
            // Arrange
            await JugarAsync(_lucia.Id);
            var preguntas = await _app.ConAsync((FormacionDbContext c) => c.ContadoresPregunta.AsNoTracking().ToListAsync());
            var recetas = await _app.ConAsync((FormacionDbContext c) => c.ContadoresReceta.AsNoTracking().ToListAsync());

            // Act
            await DarDeBajaAsync(_lucia.Id);

            // Assert
            preguntas.Sum(p => p.Respuestas).Should().Be(12);
            recetas.Should().ContainSingle(r => r.SinFallos == 1);
            (await _app.ConAsync((FormacionDbContext c) => c.ContadoresPregunta.ToListAsync())).Should().BeEquivalentTo(preguntas);
            (await _app.ConAsync((FormacionDbContext c) => c.ContadoresReceta.ToListAsync())).Should().BeEquivalentTo(recetas);
        }

        [Test]
        public async Task DeleteAsync_SaleDelRanking_YSuNombreQuedaLibre()
        {
            // Arrange
            await JugarAsync(_lucia.Id);

            // Act
            await DarDeBajaAsync(_lucia.Id);

            // Assert
            (await _app.ConAsync((IProgresoService s) => s.GetRankingAsync(_marcos.Id))).Podio.Should().BeEmpty();
            var nueva = await _app.CrearAsync(Alias);
            (await _app.ConAsync((IProgresoService s) => s.GetPerfilAsync(nueva.Id))).Value.Tests.Should().Be(0);
        }
    }

    [TestFixture]
    public class CasosNegativos : BajaTrabajadorTest
    {
        [Test]
        public async Task ConLaSesionAbierta_DejaDePoderEntrar()
        {
            // Arrange
            using var navegador = _app.Navegador();
            await AppFormacion.EntrarAsync(navegador, Alias, AppFormacion.Clave);
            (await navegador.GetAsync("/jugar")).IsSuccessStatusCode.Should().BeTrue();

            // Act
            await DarDeBajaAsync(_lucia.Id);

            // Assert
            (await navegador.GetAsync("/jugar")).IsSuccessStatusCode.Should().BeFalse();
            (await AppFormacion.EntrarAsync(navegador, Alias, AppFormacion.Clave)).Should().Contain("error=datos");
        }

        [Test]
        public async Task ConUnTestAMedias_LoQueSigaHaciendoNoSeGuarda()
        {
            // Arrange
            var partida = (await _app.ConAsync((ITestService s) => s.EmpezarAsync(_lucia.Id, ModoJuego.Test))).Value;
            await DarDeBajaAsync(_lucia.Id);

            // Act
            var respuesta = await ResponderAsync(_lucia.Id, partida.IntentoId, partida.Preguntas[0]);
            var otroTest = await _app.ConAsync((ITestService s) => s.EmpezarAsync(_lucia.Id, ModoJuego.Test));
            var receta = await _app.ConAsync((IElaboraService s) => s.TerminarAsync(_lucia.Id, 1, 0));

            // Assert
            new[] { respuesta.IsFailure, otroTest.IsFailure, receta.IsFailure }.Should().AllBeEquivalentTo(true);
            (await TablasConAsync(_lucia.Id, Alias)).Should().BeEmpty();
        }

        [Test]
        public async Task SiNoExiste_DevuelveNotFound() =>
            (await DarDeBajaAsync("nadie")).Error.Should().BeOfType<TrabajadorError.NotFound>();
    }
}
