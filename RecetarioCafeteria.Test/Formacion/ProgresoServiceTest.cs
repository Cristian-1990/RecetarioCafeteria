using FluentAssertions;
using Microsoft.EntityFrameworkCore;
using RecetarioCafeteria.Back.Formacion.Dto;
using RecetarioCafeteria.Back.Formacion.Entity;
using RecetarioCafeteria.Back.Formacion.Errors;
using RecetarioCafeteria.Back.Formacion.Models;
using RecetarioCafeteria.Back.Formacion.Seed;
using RecetarioCafeteria.Back.Formacion.Services;

namespace RecetarioCafeteria.Test.Formacion;

[TestFixture]
public class ProgresoServiceTest
{
    private static readonly DateOnly EsteMes = TimeProvider.System.MesActual();
    private static readonly DateTime Hoy = new(2026, 1, 1, 12, 0, 0, DateTimeKind.Utc);

    private AppFormacion _app = null!;
    private string _lucia = null!;

    [SetUp]
    public async Task SetUp()
    {
        _app = await AppFormacion.ArrancarAsync();
        await _app.ConAsync(async (FormacionDbContext c) =>
        {
            await BancoInicial.SembrarAsync(c);
            return true;
        });
        _lucia = (await _app.CrearAsync()).Id;
    }

    [TearDown]
    public async Task TearDown() => await _app.DisposeAsync();

    /// <summary>Guarda un test ya jugado.</summary>
    /// <param name="falladas">Ids de las preguntas que falló.</param>
    private Task<int> JugadoAsync(string trabajadorId, int puntos = 500, int aciertos = 5, int racha = 2, DateOnly? mes = null,
        ModoJuego modo = ModoJuego.Test, int minuto = 0, bool terminado = true, params int[] falladas) =>
        _app.ConAsync((FormacionDbContext c) =>
        {
            c.Intentos.Add(new IntentoEntity
            {
                TrabajadorId = trabajadorId, Modo = modo, Mes = mes ?? EsteMes, InicioUtc = Hoy,
                FinUtc = terminado ? Hoy.AddMinutes(minuto) : null, Puntos = puntos, Aciertos = aciertos, MejorRacha = racha,
                Respuestas = falladas.Select(id => new RespuestaEntity { PreguntaId = id, CategoriaId = 1, Acierto = false }).ToList()
            });
            return c.SaveChangesAsync();
        });

    private Task<RankingResponse> RankingAsync(string trabajadorId) =>
        _app.ConAsync((IProgresoService s) => s.GetRankingAsync(trabajadorId));

    private async Task<PerfilResponse> PerfilAsync() =>
        (await _app.ConAsync((IProgresoService s) => s.GetPerfilAsync(_lucia))).Value;

    [TestFixture]
    public class CasosPositivos : ProgresoServiceTest
    {
        [Test]
        public async Task Ranking_CuentaElMejorTestYNoLaSuma()
        {
            // Arrange
            var marcos = (await _app.CrearAsync("Marcos")).Id;
            await JugadoAsync(marcos, puntos: 900);
            await JugadoAsync(marcos, puntos: 900);
            await JugadoAsync(_lucia, puntos: 1700);
            await JugadoAsync(_lucia, puntos: 100);

            // Act
            var ranking = await RankingAsync(_lucia);

            // Assert
            ranking.Mes.Should().Be(EsteMes);
            ranking.Podio.Should().Equal(new PuestoResponse(1, "Lucía", 1700, true), new PuestoResponse(2, "Marcos", 900, false));
            ranking.Mio.Should().Be(ranking.Podio[0]);
        }

        [Test]
        public async Task Ranking_SoloEnsenaElPodioYMiPuesto()
        {
            // Arrange: Lucía queda la quinta de seis
            foreach (var (alias, puntos) in new[] { ("Ana", 900), ("Bea", 800), ("Carlos", 700), ("Diego", 600), ("Elena", 100) })
                await JugadoAsync((await _app.CrearAsync(alias)).Id, puntos);
            await JugadoAsync(_lucia, puntos: 500);

            // Act
            var ranking = await RankingAsync(_lucia);

            // Assert
            ranking.Podio.Select(p => p.Alias).Should().Equal("Ana", "Bea", "Carlos");
            ranking.Mio.Should().Be(new PuestoResponse(5, "Lucía", 500, true));
        }

        [Test]
        public async Task Ranking_EnUnEmpateVaDelanteQuienLoHizoAntes()
        {
            // Arrange
            var marcos = (await _app.CrearAsync("Marcos")).Id;
            await JugadoAsync(_lucia, puntos: 900, minuto: 5);
            await JugadoAsync(marcos, puntos: 900, minuto: 1);

            // Act y Assert
            (await RankingAsync(_lucia)).Podio.Select(p => p.Alias).Should().Equal("Marcos", "Lucía");
        }

        [Test]
        public async Task Perfil_ResumeLosTestsDeTodosLosMeses()
        {
            // Arrange
            await JugadoAsync(_lucia, puntos: 1200, aciertos: 8, racha: 4, mes: EsteMes.AddMonths(-3));
            await JugadoAsync(_lucia, puntos: 700, aciertos: 6, racha: 6);

            // Act
            var perfil = await PerfilAsync();

            // Assert
            perfil.Should().BeEquivalentTo(new { Tests = 2, MejorMarca = 1200, MejorRacha = 6, MasAciertos = 8 });
            perfil.Insignias.Where(i => i.Conseguida).Select(i => i.Nombre).Should().Equal("Primer test", "Racha de 5");
        }

        [Test]
        public async Task Perfil_LasTresMasFalladasSumanTestsYRepasos()
        {
            // Arrange
            await JugadoAsync(_lucia, falladas: [1, 2, 3, 4]);
            await JugadoAsync(_lucia, modo: ModoJuego.Repaso, falladas: [3, 4]);
            await JugadoAsync(_lucia, terminado: false, falladas: [4]);
            await JugadoAsync((await _app.CrearAsync("Marcos")).Id, falladas: [2]);

            // Act
            var falladas = (await PerfilAsync()).MasFalladas;

            // Assert
            falladas.Select(f => f.Veces).Should().Equal(3, 2, 1);
            var cuarta = (await _app.ConAsync((IPreguntaService s) => s.GetAllAsync())).Single(p => p.Id == 4);
            falladas[0].Should().Be(new FalloResponse(cuarta.Texto, cuarta.Opciones[cuarta.Correcta], cuarta.Explicacion, 3));
        }

        [Test]
        public async Task Perfil_TestPerfectoYRepasoDanSuInsignia()
        {
            // Arrange
            await JugadoAsync(_lucia, aciertos: 10, racha: 10);
            await JugadoAsync(_lucia, modo: ModoJuego.Repaso);

            // Act y Assert
            (await PerfilAsync()).Insignias.Should().HaveCount(4).And.OnlyContain(i => i.Conseguida);
        }
    }

    [TestFixture]
    public class CasosNegativos : ProgresoServiceTest
    {
        [Test]
        public async Task Ranking_NoCuentaRepasosNiOtrosMesesNiLoDejadoAMedias()
        {
            // Arrange
            await JugadoAsync(_lucia, modo: ModoJuego.Repaso);
            await JugadoAsync(_lucia, mes: EsteMes.AddMonths(-1));
            await JugadoAsync(_lucia, terminado: false);

            // Act
            var ranking = await RankingAsync(_lucia);

            // Assert
            ranking.Podio.Should().BeEmpty();
            ranking.Mio.Should().BeNull();
        }

        [Test]
        public async Task Ranking_QuienEstaDesactivadoNoSale()
        {
            // Arrange
            await JugadoAsync(_lucia);
            await _app.ConAsync((FormacionDbContext c) => c.Users.ExecuteUpdateAsync(s => s.SetProperty(t => t.Activo, false)));

            // Act y Assert
            (await RankingAsync(_lucia)).Podio.Should().BeEmpty();
        }

        [Test]
        public async Task Perfil_UnRepasoPerfectoNoCuentaComoTest()
        {
            // Arrange
            await JugadoAsync(_lucia, puntos: 0, aciertos: 10, racha: 10, modo: ModoJuego.Repaso);

            // Act
            var perfil = await PerfilAsync();

            // Assert
            perfil.Should().BeEquivalentTo(new { Tests = 0, MejorMarca = 0, MejorRacha = 0, MasAciertos = 0 });
            perfil.Insignias.Where(i => i.Conseguida).Select(i => i.Nombre).Should().Equal("Repaso hecho");
        }

        [Test]
        public async Task Perfil_LasPreguntasRetiradasNoSalen()
        {
            // Arrange
            await JugadoAsync(_lucia, falladas: [1, 2]);
            await _app.ConAsync((FormacionDbContext c) =>
                c.Preguntas.Where(p => p.Id == 1).ExecuteUpdateAsync(s => s.SetProperty(p => p.Activa, false)));

            // Act y Assert
            (await PerfilAsync()).MasFalladas.Should().ContainSingle();
        }

        [Test]
        public async Task Perfil_DeAlguienQueNoExiste() =>
            (await _app.ConAsync((IProgresoService s) => s.GetPerfilAsync("nadie"))).Error.Should().BeOfType<TrabajadorError.NotFound>();
    }
}
