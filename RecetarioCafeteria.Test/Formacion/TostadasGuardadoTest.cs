using CSharpFunctionalExtensions;
using FluentAssertions;
using Microsoft.EntityFrameworkCore;
using RecetarioCafeteria.Back.Errors.Common;
using RecetarioCafeteria.Back.Formacion.Dto;
using RecetarioCafeteria.Back.Formacion.Entity;
using RecetarioCafeteria.Back.Formacion.Errors;
using RecetarioCafeteria.Back.Formacion.Models;
using RecetarioCafeteria.Back.Formacion.Seed;
using RecetarioCafeteria.Back.Formacion.Services;
using RecetarioCafeteria.Back.Formacion.Tostadas;

namespace RecetarioCafeteria.Test.Formacion;

/// <summary>Lo que queda guardado después de jugar y lo que cambia el encargado.</summary>
[TestFixture]
public class TostadasGuardadoTest
{
    private static readonly DateOnly EsteMes = TimeProvider.System.MesActual();

    private AppFormacion _app = null!;
    private string _lucia = null!;

    [SetUp]
    public async Task SetUp()
    {
        _app = await AppFormacion.ArrancarAsync();
        await EnBaseAsync(TostadasIniciales.SembrarAsync);
        _lucia = (await _app.CrearAsync()).Id;
    }

    [TearDown]
    public async Task TearDown() => await _app.DisposeAsync();

    private Task<bool> EnBaseAsync(Func<FormacionDbContext, Task> accion) => _app.ConAsync(async (FormacionDbContext c) =>
    {
        await accion(c);
        return true;
    });

    /// <summary>Juega de verdad: sirve las que se piden, cada una con el pan dorado, y deja quemar la siguiente.</summary>
    private async Task<PartidaTostadas> JugadaAsync(int servidas, bool conUnFallo = false)
    {
        var partida = new PartidaTostadas(await _app.ConAsync((ITostadasService s) => s.GetJuegoAsync()), new Random(3));
        for (var i = 0; i <= servidas; i++)
        {
            partida.Avanzar(TimeSpan.FromSeconds(2));
            var receta = partida.Comandas[0]!.Receta;
            if (conUnFallo && i == 0)
                partida.TocarIngrediente(receta.Capas[0].Id);
            partida.TocarIngrediente(receta.Pan.Id);
            partida.Avanzar(TimeSpan.FromSeconds(i == servidas ? 8 : 4));
            partida.TocarTostadora(0);
            foreach (var capa in receta.Capas)
                partida.TocarIngrediente(capa.Id);
        }

        partida.Fin.Should().Be(FinPartida.PanQuemado);
        partida.Servidas.Should().Be(servidas);
        return partida;
    }

    private async Task<Result<FinTostadasResponse, DomainError>> TerminarAsync(string trabajadorId, PartidaTostadas partida) =>
        await _app.ConAsync((ITostadasService s) => s.TerminarAsync(trabajadorId, partida));

    private Task<int> ConTestAsync(string trabajadorId, int puntos) => _app.ConAsync((FormacionDbContext c) =>
    {
        c.Intentos.Add(new IntentoEntity
        {
            TrabajadorId = trabajadorId, Modo = ModoJuego.Test, Mes = EsteMes, FinUtc = DateTime.UtcNow, Puntos = puntos
        });
        return c.SaveChangesAsync();
    });

    private Task<int> OtroDiaAsync(string trabajadorId, DateOnly dia, int servidas) => _app.ConAsync((FormacionDbContext c) =>
    {
        c.PartidasTostadas.Add(new PartidaTostadasEntity { TrabajadorId = trabajadorId, Dia = dia, Servidas = servidas });
        return c.SaveChangesAsync();
    });

    private Task<RankingResponse> RankingAsync() => _app.ConAsync((IProgresoService s) => s.GetRankingAsync(_lucia));

    private Task<IReadOnlyList<TostadaEditableResponse>> TodasAsync() => _app.ConAsync((ITostadasEditorService s) => s.GetAllAsync());

    private Task<UnitResult<DomainError>> GuardarAsync(int? id, GuardarTostadaRequest request) =>
        _app.ConAsync((ITostadasEditorService s) => s.SaveAsync(id, request));

    [TestFixture]
    public class CasosPositivos : TostadasGuardadoTest
    {
        [Test]
        public async Task LaBajaDeUnTrabajador_BorraSusPartidas_YConservaLosContadoresSinNombre()
        {
            // Arrange
            var marcos = (await _app.CrearAsync("Marcos")).Id;
            await TerminarAsync(_lucia, await JugadaAsync(1, conUnFallo: true));
            await TerminarAsync(marcos, await JugadaAsync(1));

            // Act
            var baja = await _app.ConAsync((ITrabajadorService s) => s.DeleteAsync(_lucia));

            // Assert
            baja.IsSuccess.Should().BeTrue();
            (await _app.ConAsync((FormacionDbContext c) => c.PartidasTostadas.Select(p => p.TrabajadorId).ToListAsync()))
                .Should().Equal(marcos);
            (await _app.ConAsync((FormacionDbContext c) => c.ContadoresTostadas.SumAsync(p => p.Partidas))).Should().Be(2);
        }

        [Test]
        public async Task TerminarAsync_GuardaElRecordYSoloCambiaSiMejora()
        {
            var buena = await JugadaAsync(3);
            var primera = (await TerminarAsync(_lucia, buena)).Value;
            var segunda = (await TerminarAsync(_lucia, await JugadaAsync(1))).Value;

            primera.Should().Be(new FinTostadasResponse(buena.Puntos, true, 15));
            segunda.Should().Be(new FinTostadasResponse(buena.Puntos, false, 20));
            (await _app.ConAsync((IProgresoService s) => s.GetPerfilAsync(_lucia))).Value.MejorTostadas.Should().Be(buena.Puntos);
        }

        [Test]
        public async Task TerminarAsync_SumaLosContadoresDeTodos()
        {
            var marcos = (await _app.CrearAsync("Marcos")).Id;
            var una = await JugadaAsync(2, conUnFallo: true);
            await TerminarAsync(_lucia, una);
            await TerminarAsync(marcos, una);

            var resumen = await _app.ConAsync((ITostadasEditorService s) => s.GetResumenAsync());
            resumen.Partidas.Should().Be(2);
            resumen.PuntuacionMedia.Should().Be(una.Puntos);
            resumen.PanesQuemados.Should().Be(2);
            resumen.MejorRacha.Should().Be(1);
            resumen.Errores.Should().ContainSingle().Which.Veces.Should().Be(2);
        }

        [Test]
        public async Task Ranking_SumaComoMucho20AlDia()
        {
            await ConTestAsync(_lucia, 1000);
            await OtroDiaAsync(_lucia, EsteMes, 9);
            await OtroDiaAsync(_lucia, EsteMes.AddDays(1), 2);
            await OtroDiaAsync(_lucia, EsteMes.AddDays(1), 1);
            await OtroDiaAsync(_lucia, EsteMes.AddDays(-1), 9);

            var ranking = await RankingAsync();

            ranking.Mio!.Puntos.Should().Be(1000 + 20 + 15, "lo del mes pasado no cuenta");
            ranking.MisTostadas.Should().Be(35);
        }

        [Test]
        public async Task BorrarAlTrabajador_BorraSusPartidasYDejaLosContadores()
        {
            await TerminarAsync(_lucia, await JugadaAsync(1, conUnFallo: true));

            await EnBaseAsync(c => c.Users.Where(t => t.Id == _lucia).ExecuteDeleteAsync());

            (await _app.ConAsync((FormacionDbContext c) => c.PartidasTostadas.CountAsync())).Should().Be(0);
            (await _app.ConAsync((FormacionDbContext c) => c.ContadoresTostadas.CountAsync())).Should().Be(1);
            (await _app.ConAsync((FormacionDbContext c) => c.ContadoresErrorTostada.CountAsync())).Should().Be(1);
        }

        [Test]
        public async Task SaveAsync_CambiaElOrdenYElNombreSinTocarElPan()
        {
            var antes = (await TodasAsync())[0];
            var alReves = antes.Capas.Reverse().Select(c => c.Id).ToList();

            (await GuardarAsync(antes.Id, new GuardarTostadaRequest(" Tostada verde ", false, alReves))).IsSuccess.Should().BeTrue();

            var despues = (await TodasAsync()).Single(t => t.Id == antes.Id);
            despues.Nombre.Should().Be("Tostada verde");
            despues.Activa.Should().BeFalse();
            despues.Pan.Should().Be("Pan de masa madre");
            despues.Capas.Select(c => c.Id).Should().Equal(alReves);
        }

        [Test]
        public async Task SaveAsync_NuevaConUnIngredienteNuevo_SaleEnElJuego()
        {
            var cebolla = (await _app.ConAsync((ITostadasEditorService s) => s.CreateIngredienteAsync(" cebolla "))).Value;
            (await GuardarAsync(null, new GuardarTostadaRequest("Tostada de cebolla", true, [cebolla.Id]))).IsSuccess.Should().BeTrue();

            var receta = (await _app.ConAsync((ITostadasService s) => s.GetJuegoAsync())).Recetas.Single(r => r.Nombre == "Tostada de cebolla");
            receta.Pan.Nombre.Should().Be("Pan de masa madre");
            receta.Capas.Should().Equal(new IngredienteTostadaResponse(cebolla.Id, "Cebolla", null, false));
        }

        [Test]
        public async Task ActivarAsync_LaQuitaDeLasPartidas()
        {
            var id = (await TodasAsync())[0].Id;
            await _app.ConAsync((ITostadasEditorService s) => s.ActivarAsync(id, false));

            (await _app.ConAsync((ITostadasService s) => s.GetJuegoAsync())).Recetas.Should().NotContain(r => r.Id == id);
        }

        [Test]
        public async Task GetSugerenciasAsync_SaladosDelRecetarioQueNoEstan()
        {
            var sugerencias = await _app.ConAsync((ITostadasEditorService s) => s.GetSugerenciasAsync());

            sugerencias.Should().Contain("Relleno de jamón con tomate").And.NotContain("Tostada Bombay");
        }
    }

    [TestFixture]
    public class CasosNegativos : TostadasGuardadoTest
    {
        [Test]
        public async Task Ranking_SinNingunTest_LasTostadasNoCuentan()
        {
            await TerminarAsync(_lucia, await JugadaAsync(2));

            (await RankingAsync()).Mio.Should().BeNull();
        }

        [Test]
        public async Task TerminarAsync_TrabajadorQueYaNoEsta_NoGuardaNada()
        {
            var resultado = await TerminarAsync("nadie", await JugadaAsync(1));

            resultado.IsFailure.Should().BeTrue();
            (await _app.ConAsync((FormacionDbContext c) => c.ContadoresTostadas.CountAsync())).Should().Be(0);
        }

        [Test]
        public async Task SaveAsync_DatosQueNoValen()
        {
            var todas = await TodasAsync();
            var capa = todas[0].Capas[0].Id;
            var pan = (await _app.ConAsync((ITostadasService s) => s.GetJuegoAsync())).Ingredientes.First(i => i.EsPan).Id;
            GuardarTostadaRequest[] malas =
            [
                new(" ", true, [capa]), new(new string('a', 61), true, [capa]), new("Nueva", true, []), new("Nueva", true, [capa, capa]),
                new("Nueva", true, Enumerable.Range(1, 9).ToList()), new("Nueva", true, [pan]), new("Nueva", true, [9999]),
                new(todas[1].Nombre.ToUpper(), true, [capa])
            ];

            foreach (var mala in malas)
                (await GuardarAsync(null, mala)).Error.Should().BeOfType<TostadasError.Validation>($"no vale {mala}");
            (await GuardarAsync(9999, new GuardarTostadaRequest("Nueva", true, [capa]))).Error.Should().BeOfType<TostadasError.NotFound>();
            (await TodasAsync()).Should().HaveCount(todas.Count);
        }

        [TestCase("")]
        [TestCase("AGUACATES")]
        public async Task CreateIngredienteAsync_VacioORepetido(string nombre) =>
            (await _app.ConAsync((ITostadasEditorService s) => s.CreateIngredienteAsync(nombre))).IsFailure.Should().BeTrue();
    }
}
