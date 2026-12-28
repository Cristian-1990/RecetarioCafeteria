using CSharpFunctionalExtensions;
using FluentAssertions;
using Microsoft.EntityFrameworkCore;
using RecetarioCafeteria.Back.Errors.Common;
using RecetarioCafeteria.Back.Formacion.Dto;
using RecetarioCafeteria.Back.Formacion.Entity;
using RecetarioCafeteria.Back.Formacion.Errors;
using RecetarioCafeteria.Back.Formacion.Models;
using RecetarioCafeteria.Back.Formacion.Repositories;
using RecetarioCafeteria.Back.Formacion.Seed;
using RecetarioCafeteria.Back.Formacion.Services;

namespace RecetarioCafeteria.Test.Formacion;

/// <summary>Con SQLite de verdad: lo que importa es lo que acaba guardado.</summary>
[TestFixture]
public class TestServiceTest
{
    private static readonly TimeSpan DiezSegundos = TimeSpan.FromSeconds(10);

    private AppFormacion _app = null!;
    private TrabajadorResponse _lucia = null!;

    [SetUp]
    public async Task SetUp()
    {
        _app = await AppFormacion.ArrancarAsync();
        await _app.ConAsync(async (FormacionDbContext c) =>
        {
            await BancoInicial.SembrarAsync(c);
            return true;
        });
        _lucia = await _app.CrearAsync();
    }

    [TearDown]
    public async Task TearDown() => await _app.DisposeAsync();

    private async Task<PartidaResponse> EmpezarAsync(ModoJuego modo = ModoJuego.Test, string? trabajadorId = null) =>
        (await _app.ConAsync((ITestService s) => s.EmpezarAsync(trabajadorId ?? _lucia.Id, modo))).Value;

    private Task<Result<MarcadorResponse, DomainError>> ResponderAsync(PartidaResponse partida, int indice, bool bien, string? trabajadorId = null)
    {
        var pregunta = partida.Preguntas[indice];
        var elegida = bien ? pregunta.Correcta : (pregunta.Correcta + 1) % 4;
        return _app.ConAsync((ITestService s) => s.ResponderAsync(trabajadorId ?? _lucia.Id,
            new ResponderRequest(partida.IntentoId, pregunta.Id, elegida, DiezSegundos)));
    }

    /// <summary>Juega un test entero acertando las primeras.</summary>
    private async Task<MarcadorResponse> JugarAsync(int aciertos, ModoJuego modo = ModoJuego.Test)
    {
        var partida = await EmpezarAsync(modo);
        MarcadorResponse marcador = null!;
        for (var i = 0; i < partida.Preguntas.Count; i++)
            marcador = (await ResponderAsync(partida, i, bien: i < aciertos)).Value;
        return marcador;
    }

    private async Task<NivelMaestria> NivelAsync() =>
        (await _app.ConAsync((ITrabajadorService s) => s.GetByIdAsync(_lucia.Id))).Value.Nivel;

    private Task<List<ContadorPreguntaEntity>> ContadoresAsync() =>
        _app.ConAsync((FormacionDbContext c) => c.ContadoresPregunta.ToListAsync());

    [TestFixture]
    public class CasosPositivos : TestServiceTest
    {
        [Test]
        public async Task EmpezarAsync_DaDiezPreguntasDistintasYActivas()
        {
            // Arrange: quedan justo 10 activas
            await _app.ConAsync((FormacionDbContext c) =>
                c.Preguntas.Where(p => p.Id > 10).ExecuteUpdateAsync(s => s.SetProperty(p => p.Activa, false)));

            // Act
            var partida = await EmpezarAsync();

            // Assert
            partida.Preguntas.Select(p => p.Id).Should().BeEquivalentTo(Enumerable.Range(1, 10));
        }

        [Test]
        public async Task TestEntero_GuardaElIntentoYSusRespuestas()
        {
            // Act
            var marcador = await JugarAsync(aciertos: 7);

            // Assert: 125 ×2, 188 ×2 (racha de 3) y 250 ×3 (racha de 5)
            marcador.Should().Be(new MarcadorResponse(false, 0, 1376, 7, 0, 7, true, NivelMaestria.BaristaExperto));
            var intento = await _app.ConAsync((FormacionDbContext c) => c.Intentos.Include(i => i.Respuestas).SingleAsync());
            intento.Should().BeEquivalentTo(new { TrabajadorId = _lucia.Id, Modo = ModoJuego.Test, Aciertos = 7, Puntos = 1376, MejorRacha = 7 });
            intento.FinUtc.Should().NotBeNull();
            intento.Respuestas.Should().HaveCount(10).And.OnlyContain(r => r.CategoriaId > 0 && r.Elegida != null && r.Milisegundos == 10_000);
        }

        [Test]
        public async Task SinResponder_CuentaComoFalloSinOpcion()
        {
            // Arrange
            var partida = await EmpezarAsync();

            // Act
            var resultado = await _app.ConAsync((ITestService s) => s.ResponderAsync(_lucia.Id,
                new ResponderRequest(partida.IntentoId, partida.Preguntas[0].Id, null, TimeSpan.FromSeconds(20))));

            // Assert
            resultado.Value.Acierto.Should().BeFalse();
            (await _app.ConAsync((FormacionDbContext c) => c.Respuestas.SingleAsync())).Elegida.Should().BeNull();
        }

        [Test]
        public async Task Fallar_CortaLaRachaPeroNoResta()
        {
            // Arrange
            var partida = await EmpezarAsync();
            await ResponderAsync(partida, 0, bien: true);
            var antes = (await ResponderAsync(partida, 1, bien: true)).Value;

            // Act
            var despues = (await ResponderAsync(partida, 2, bien: false)).Value;

            // Assert
            despues.Should().BeEquivalentTo(new { antes.Puntos, Racha = 0, MejorRacha = 2, Aciertos = 2 });
        }

        [Test]
        public async Task ElNivel_SubePeroNoBaja()
        {
            // Act y Assert
            await JugarAsync(aciertos: 10);
            (await NivelAsync()).Should().Be(NivelMaestria.MaestroDeBarra);
            await JugarAsync(aciertos: 0);
            (await NivelAsync()).Should().Be(NivelMaestria.MaestroDeBarra);
        }

        [Test]
        public async Task Repaso_NiPuntosNiNivel()
        {
            // Act
            var marcador = await JugarAsync(aciertos: 10, ModoJuego.Repaso);

            // Assert
            marcador.Puntos.Should().Be(0);
            (await NivelAsync()).Should().Be(NivelMaestria.Aprendiz);
            (await ContadoresAsync()).Should().HaveCount(10).And.OnlyContain(c => c.Modo == ModoJuego.Repaso);
        }

        [Test]
        public async Task Contadores_VanPorPreguntaMesYTurno()
        {
            // Arrange: dos personas del mismo turno y solo 10 preguntas, para que coincidan
            var marcos = await _app.CrearAsync("Marcos");
            await _app.ConAsync((FormacionDbContext c) =>
                c.Preguntas.Where(p => p.Id > 10).ExecuteUpdateAsync(s => s.SetProperty(p => p.Activa, false)));
            var deLucia = await EmpezarAsync();
            var deMarcos = await EmpezarAsync(trabajadorId: marcos.Id);
            var misma = deMarcos.Preguntas.ToList().FindIndex(p => p.Id == deLucia.Preguntas[0].Id);

            // Act
            await ResponderAsync(deLucia, 0, bien: true);
            await ResponderAsync(deMarcos, misma, bien: false, marcos.Id);

            // Assert
            var hoy = DateTime.Now;
            (await ContadoresAsync()).Should().ContainSingle().Which.Should().BeEquivalentTo(new
            {
                PreguntaId = deLucia.Preguntas[0].Id, Mes = new DateOnly(hoy.Year, hoy.Month, 1), Turno = Turno.Tarde,
                Respuestas = 2, Aciertos = 1, MilisegundosTotales = 20_000L
            });
        }

        [Test]
        public async Task Contadores_VariosALaVezNoSePisan()
        {
            // Arrange
            await _app.ConAsync((FormacionDbContext c) =>
                c.Preguntas.Where(p => p.Id > 10).ExecuteUpdateAsync(s => s.SetProperty(p => p.Activa, false)));
            var partidas = new List<PartidaResponse>();
            for (var i = 0; i < 8; i++)
                partidas.Add(await EmpezarAsync());

            // Act: ocho tablets responden la pregunta 1 a la vez
            var resultados = await Task.WhenAll(partidas.Select(p => Task.Run(() =>
                ResponderAsync(p, p.Preguntas.ToList().FindIndex(q => q.Id == 1), bien: true))));

            // Assert
            resultados.Should().OnlyContain(r => r.IsSuccess);
            (await ContadoresAsync()).Should().ContainSingle().Which.Respuestas.Should().Be(8);
        }

        [Test]
        public async Task AlBorrarAlTrabajador_SeVanSusTestsYQuedanLosContadores()
        {
            // Arrange
            await JugarAsync(aciertos: 5);

            // Act
            await _app.ConAsync((FormacionDbContext c) => c.Users.Where(u => u.Id == _lucia.Id).ExecuteDeleteAsync());

            // Assert
            (await _app.ConAsync((FormacionDbContext c) => c.Intentos.CountAsync())).Should().Be(0);
            (await _app.ConAsync((FormacionDbContext c) => c.Respuestas.CountAsync())).Should().Be(0);
            (await ContadoresAsync()).Should().HaveCount(10);
        }

        [Test]
        public async Task ElMes_EsElDeEspanaYNoElDeUtc()
        {
            // Arrange: 1 de julio a las 00:30 en España, todavía 30 de junio en UTC
            var reloj = new RelojFijo(new DateTimeOffset(2026, 6, 30, 22, 30, 0, TimeSpan.Zero));

            // Act
            await _app.ConAsync((FormacionDbContext c) =>
                new TestService(new PreguntaRepository(c), new IntentoRepository(c), reloj).EmpezarAsync(_lucia.Id, ModoJuego.Test));

            // Assert
            (await _app.ConAsync((FormacionDbContext c) => c.Intentos.SingleAsync())).Mes.Should().Be(new DateOnly(2026, 7, 1));
        }

        private sealed class RelojFijo(DateTimeOffset ahora) : TimeProvider
        {
            public override DateTimeOffset GetUtcNow() => ahora;
            public override TimeZoneInfo LocalTimeZone => TimeZoneInfo.FindSystemTimeZoneById("Europe/Madrid");
        }
    }

    [TestFixture]
    public class CasosNegativos : TestServiceTest
    {
        [Test]
        public async Task EmpezarAsync_ConMenosDeDiezPreguntas_Avisa()
        {
            // Arrange
            await _app.ConAsync((FormacionDbContext c) =>
                c.Preguntas.Where(p => p.Id > 9).ExecuteUpdateAsync(s => s.SetProperty(p => p.Activa, false)));

            // Act
            var resultado = await _app.ConAsync((ITestService s) => s.EmpezarAsync(_lucia.Id, ModoJuego.Test));

            // Assert
            resultado.Error.Should().BeOfType<TestError.FaltanPreguntas>();
        }

        [Test]
        public async Task ResponderAsync_DosVecesLaMisma_SoloCuentaUna()
        {
            // Arrange
            var partida = await EmpezarAsync();
            await ResponderAsync(partida, 0, bien: false);

            // Act
            var segunda = await ResponderAsync(partida, 0, bien: true);

            // Assert
            segunda.Error.Should().BeOfType<TestError.NotFound>();
            (await ContadoresAsync()).Should().ContainSingle().Which.Respuestas.Should().Be(1);
        }

        [Test]
        public async Task ResponderAsync_ElTestDeOtro_NoSePuede()
        {
            // Arrange
            var marcos = await _app.CrearAsync("Marcos");
            var partida = await EmpezarAsync();

            // Act
            var resultado = await ResponderAsync(partida, 0, bien: true, marcos.Id);

            // Assert
            resultado.Error.Should().BeOfType<TestError.NotFound>();
        }
    }
}
