using FluentAssertions;
using Microsoft.EntityFrameworkCore;
using RecetarioCafeteria.Back.Formacion.Dto;
using RecetarioCafeteria.Back.Formacion.Entity;
using RecetarioCafeteria.Back.Formacion.Errors;
using RecetarioCafeteria.Back.Formacion.Models;
using RecetarioCafeteria.Back.Formacion.Puntos;
using RecetarioCafeteria.Back.Formacion.Recetas;
using RecetarioCafeteria.Back.Formacion.Services;
using RecetarioCafeteria.Back.Models;

namespace RecetarioCafeteria.Test.Formacion;

[TestFixture]
public class ElaboraServiceTest
{
    private AppFormacion _app = null!;

    [SetUp]
    public async Task SetUp() => _app = await AppFormacion.ArrancarAsync();

    [TearDown]
    public async Task TearDown() => await _app.DisposeAsync();

    private int Id(string titulo) => _app.Recetas.Single(r => r.Titulo == titulo).Id;

    private async Task<RecetaParaJugar> EmpezarAsync(string titulo) =>
        (await _app.ConAsync((IElaboraService s) => s.EmpezarAsync(Id(titulo)))).Value;

    private async Task<FichaRecetaResponse> FichaAsync(string titulo) =>
        (await _app.ConAsync((IFichaRecetaService s) => s.GetByIdAsync(Id(titulo)))).Value;

    private Task<CSharpFunctionalExtensions.UnitResult<RecetarioCafeteria.Back.Errors.Common.DomainError>> GuardarAsync(
        FichaRecetaResponse ficha, params IntrusoDto[] intrusos) =>
        _app.ConAsync((IFichaRecetaService s) => s.SaveAsync(ficha.Id, new GuardarFichaRequest(ficha.Ingredientes, ficha.Pasos, intrusos)));

    [TestFixture]
    public class CasosPositivos : ElaboraServiceTest
    {
        [Test]
        public async Task EmpezarAsync_MezclaCuatroIntrusos_YNoSacaLosOpcionales()
        {
            // Act
            var partida = await EmpezarAsync("Tostada de aguacate");

            // Assert
            partida.Despensa.Where(i => !i.Intruso).Select(i => i.Nombre).Should().BeEquivalentTo(
                "Pan de masa madre", "Aguacate", "Tomate cherry", "Queso feta", "Sésamo negro");
            partida.Despensa.Where(i => i.Intruso).Should().HaveCount(Intrusos.Automaticos)
                .And.NotContain(i => i.Nombre.Split(' ').Intersect(new[] { "Sal", "Lima" }).Any());
            partida.Pasos.Select(p => p.Titulo).First().Should().Be("Abre 3 tarrinas de aguacate");
            partida.Pasos.Select(p => p.Bloque).Should().OnlyHaveUniqueItems("sin revisar, vale el orden de la receta");
        }

        [Test]
        public async Task EmpezarAsync_JuntaElMismoIngredienteConVariosUsos() =>
            (await EmpezarAsync("Carrot cake")).Despensa.Where(i => !i.Intruso).Select(i => i.Nombre).Should().BeEquivalentTo(
                "Zanahoria", "Harina", "Azúcar", "Huevos", "Aceite de girasol", "Vainilla líquida", "Piel de naranja",
                "Levadura", "Canela", "Sal", "Pasas", "Nueces", "Queso de untar");

        [Test]
        public async Task EmpezarAsync_ConDosPasos_SoloEsLaDespensa() =>
            (await EmpezarAsync("Smoothie")).Pasos.Should().BeEmpty();

        [Test]
        public async Task TodasLasRecetas_TienenExplicaciones_EIntrusosQueNoSeNombranEnElla()
        {
            // Act
            var todas = await _app.ConAsync((ILectorRecetas l) => l.GetAllAsync());

            // Assert
            todas.Should().HaveCount(_app.Recetas.Count);
            foreach (var receta in todas)
            {
                Intrusos.Candidatos(receta, todas).Count.Should().BeGreaterThanOrEqualTo(ReglasIntruso.MaximoIntrusos, receta.Titulo);
                receta.Ingredientes.Where(i => !i.Opcional && Explicaciones.De(receta, i, null) is null)
                    .Select(i => $"{receta.Titulo}: {i.Nombre}").Should().BeEmpty();
                if (receta.Pasos.Count >= ElaboraService.MinimoPasos)
                    receta.Pasos.Where(p => Explicaciones.De(p, null) is null).Select(p => p.Clave).Should().BeEmpty();
            }

            // La mantequilla solo sale en los pasos, para el molde
            var tarta = todas.Single(r => r.Titulo == "Carrot cake");
            Intrusos.Candidatos(tarta, todas).Should().NotContain(c => c.Ingrediente.Nombre.StartsWith("Mantequilla"));
        }

        [Test]
        public async Task SaveAsync_CambiaExplicacionesOrdenEIntrusos()
        {
            // Arrange: los tres primeros pasos, en cualquier orden
            var ficha = await FichaAsync("Tostada de aguacate");
            ficha = ficha with
            {
                Ingredientes = ficha.Ingredientes.Select(i => i with { Texto = $" Mío: {i.Nombre} " }).ToList(),
                Pasos = ficha.Pasos.Select((p, i) => p with { OrdenImporta = i > 2 }).ToList()
            };

            // Act
            var guardado = await GuardarAsync(ficha, new IntrusoDto("Plátano", "Es dulce."), new IntrusoDto("", ""));
            await GuardarAsync(ficha, new IntrusoDto("Plátano", "Es dulce."));

            // Assert
            guardado.IsSuccess.Should().BeTrue();
            var partida = await EmpezarAsync("Tostada de aguacate");
            partida.Pasos.Select(p => p.Bloque).Should().Equal(1, 1, 1, 2, 3, 4);
            partida.Despensa.Single(i => i.Nombre == "Queso feta").Explicacion.Should().Be("Mío: Queso feta");
            partida.Despensa.Single(i => i.Intruso).Should().Match<IngredienteJuego>(i =>
                i.Nombre == "Plátano" && i.Explicacion == "Es dulce." && i.Dibujo == "tostada-cacahuete/platano");
            (await _app.ConAsync((IFichaRecetaService s) => s.GetAllAsync()))
                .Single(r => r.Revisada).Titulo.Should().Be("Tostada de aguacate");
        }

        [Test]
        public async Task SiLaRecetaSeEdita_LasExplicacionesSiguen()
        {
            // Arrange
            var ficha = await FichaAsync("Lemon pie");
            await GuardarAsync(ficha with { Ingredientes = ficha.Ingredientes.Select(i => i with { Texto = "Mío" }).ToList() });
            var receta = _app.Recetas.Single(r => r.Titulo == "Lemon pie");

            // Act: el recetario borra y vuelve a crear ingredientes y pasos, con otros Ids
            foreach (var ingrediente in receta.Ingredientes)
                ingrediente.Id += 500;
            receta.Ingredientes.Single(i => i.Nombre == "Huevos").Nombre = "Huevo";
            receta.Pasos[0].Descripcion = "Hornea las bases";

            // Assert
            var partida = await EmpezarAsync("Lemon pie");
            partida.Despensa.Where(i => !i.Intruso).Should().OnlyContain(i => i.Explicacion == "Mío");
            partida.Pasos[0].Explicacion.Should().Be(ficha.Pasos[0].Texto);
        }

        [Test]
        public async Task TerminarAsync_GuardaElIntento_YSumaAlContadorSinNombre()
        {
            // Arrange
            var trabajador = await _app.CrearAsync();
            var smoothie = Id("Smoothie");

            // Act
            foreach (var fallos in new[] { 3, 0, 1 })
                (await _app.ConAsync((IElaboraService s) => s.TerminarAsync(trabajador.Id, smoothie, fallos))).IsSuccess.Should().BeTrue();

            // Assert
            var contador = await _app.ConAsync((FormacionDbContext c) => c.ContadoresReceta.SingleAsync());
            contador.Should().BeEquivalentTo(new ContadorRecetaEntity
            {
                RecetaId = smoothie, Mes = TimeProvider.System.MesActual(), SinFallos = 1, ConFallos = 2
            });
            (await _app.ConAsync((FormacionDbContext c) => c.Elaboraciones.Select(e => e.Fallos).ToListAsync())).Should().Equal(3, 0, 1);
        }

        [Test]
        public async Task GetRondaAsync_TraeSoloLaCategoria_YExpertoLasMezclaTodas()
        {
            // Act
            var porTipo = new Dictionary<TipoReceta, IReadOnlyList<RecetaParaJugar>>();
            foreach (var tipo in Enum.GetValues<TipoReceta>())
                porTipo[tipo] = await _app.ConAsync((IElaboraService s) => s.GetRondaAsync(tipo));
            var experto = await _app.ConAsync((IElaboraService s) => s.GetRondaAsync(null));

            // Assert
            porTipo[TipoReceta.Salado].Select(r => r.Titulo).Should().Contain("Tostada de aguacate").And.NotContain("Carrot cake");
            porTipo.Values.Should().OnlyContain(r => r.Count > 1);
            experto.Select(r => r.Id).Should().OnlyHaveUniqueItems()
                .And.BeEquivalentTo(porTipo.Values.SelectMany(r => r).Select(r => r.Id));
            experto.Should().HaveCount(_app.Recetas.Count).And.OnlyContain(r => r.Presentacion != null, "al acertar se enseña cómo se sirve");
        }

        [Test]
        public async Task GetRondaAsync_PoneDelanteLosIntrusosDelEncargado()
        {
            // Arrange
            await GuardarAsync(await FichaAsync("Tostada de aguacate"), new IntrusoDto("Plátano", "Es dulce."));

            // Act
            var ronda = await _app.ConAsync((IElaboraService s) => s.GetRondaAsync(TipoReceta.Salado));

            // Assert
            ronda.Single(r => r.Titulo == "Tostada de aguacate").Despensa.Where(i => i.Intruso).Select(i => i.Nombre)
                .Should().HaveCount(ReglasIntruso.MaximoIntrusos).And.OnlyHaveUniqueItems().And.StartWith("Plátano");
        }
    }

    [TestFixture]
    public class CasosNegativos : ElaboraServiceTest
    {
        private static IEnumerable<TestCaseData> IntrusosMalos()
        {
            yield return new TestCaseData((object)new[] { new IntrusoDto("Rodajas de tomate cherry", "") }).SetName("Sí va en la receta");
            yield return new TestCaseData((object)new[] { new IntrusoDto("Lima", "") }).SetName("Es opcional en la receta");
            yield return new TestCaseData((object)new[] { new IntrusoDto("Huevo", ""), new IntrusoDto("Huevos", "") }).SetName("Repetido");
            yield return new TestCaseData((object)new[] { new IntrusoDto(" ", "Es dulce.") }).SetName("Con motivo y sin nombre");
            yield return new TestCaseData((object)new[] { new IntrusoDto("Huevo", new string('a', 201)) }).SetName("Motivo demasiado largo");
            yield return new TestCaseData((object)Enumerable.Range(0, 7).Select(i => new IntrusoDto($"Cosa {i}", "")).ToArray()).SetName("Siete intrusos");
        }

        [TestCaseSource(nameof(IntrusosMalos))]
        public async Task SaveAsync_IntrusosNoValidos_NoSeGuardan(IntrusoDto[] intrusos)
        {
            // Act
            var resultado = await GuardarAsync(await FichaAsync("Tostada de aguacate"), intrusos);

            // Assert
            resultado.Error.Should().BeOfType<RecetaJuegoError.Validation>();
            (await _app.ConAsync((FormacionDbContext c) => c.FichasReceta.AnyAsync())).Should().BeFalse();
        }

        [Test]
        public async Task RecetaQueNoExisteOSinIngredientes_NoSePuedeJugar()
        {
            // Arrange
            _app.Recetas.Add(new Receta { Id = 99, Titulo = "Vacía" });

            // Act y Assert
            foreach (var id in new[] { 99, 100 })
                (await _app.ConAsync((IElaboraService s) => s.EmpezarAsync(id))).Error.Should().BeOfType<RecetaJuegoError.NotFound>();
            (await _app.ConAsync((IElaboraService s) => s.GetRondaAsync(null))).Should().NotContain(r => r.Id == 99);
        }

        [Test]
        public async Task TerminarAsync_TrabajadorQueNoExiste_NoCuenta()
        {
            // Act
            var resultado = await _app.ConAsync((IElaboraService s) => s.TerminarAsync("nadie", 1, 0));

            // Assert
            resultado.IsFailure.Should().BeTrue();
            (await _app.ConAsync((FormacionDbContext c) => c.ContadoresReceta.AnyAsync())).Should().BeFalse();
        }
    }
}
