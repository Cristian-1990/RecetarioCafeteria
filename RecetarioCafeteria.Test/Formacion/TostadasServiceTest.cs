using FluentAssertions;
using Microsoft.EntityFrameworkCore;
using RecetarioCafeteria.Back.Formacion.Dto;
using RecetarioCafeteria.Back.Formacion.Entity;
using RecetarioCafeteria.Back.Formacion.Recetas;
using RecetarioCafeteria.Back.Formacion.Seed;
using RecetarioCafeteria.Back.Formacion.Services;

namespace RecetarioCafeteria.Test.Formacion;

[TestFixture]
public class TostadasServiceTest
{
    private AppFormacion _app = null!;

    [SetUp]
    public async Task SetUp()
    {
        _app = await AppFormacion.ArrancarAsync();
        await SembrarAsync();
    }

    [TearDown]
    public async Task TearDown() => await _app.DisposeAsync();

    private Task<bool> SembrarAsync() => EnBaseAsync(TostadasIniciales.SembrarAsync);

    private Task<bool> EnBaseAsync(Func<FormacionDbContext, Task> accion) => _app.ConAsync(async (FormacionDbContext c) =>
    {
        await accion(c);
        return true;
    });

    private Task<JuegoTostadasResponse> JuegoAsync() => _app.ConAsync((ITostadasService s) => s.GetJuegoAsync());

    [TestFixture]
    public class CasosPositivos : TostadasServiceTest
    {
        [Test]
        public async Task GetJuegoAsync_TraeLasCapasEnElOrdenDeMontaje()
        {
            var aguacate = (await JuegoAsync()).Recetas.Single(r => r.Nombre == "Tostada de aguacate");

            aguacate.Capas.Select(c => c.Nombre).Should().Equal("Aguacate", "Cherry", "Queso feta", "Sésamo negro");
        }

        [Test]
        public async Task GetJuegoAsync_TodasLlevanMasaMadreYElPanDeMoldeEsElOtroPan()
        {
            var juego = await JuegoAsync();

            juego.Recetas.Should().HaveCount(5).And.OnlyContain(r => r.Pan.Nombre == "Pan de masa madre" && r.Pan.EsPan);
            juego.Ingredientes.Where(i => i.EsPan).Select(i => i.Nombre).Should().Equal("Pan de masa madre", "Pan de molde");
        }

        [Test]
        public async Task GetJuegoAsync_SiempreHayTresIntrusosNuevosParaLaSiguienteComanda()
        {
            // Sin contar los panes: 3 para esta comanda y otros 3 distintos para la siguiente
            var juego = await JuegoAsync();

            juego.Recetas.Should().OnlyContain(r => juego.Ingredientes.Count(i => !i.EsPan && !r.Capas.Contains(i)) >= 6);
        }

        [Test]
        public async Task GetJuegoAsync_TraeLosTiemposDelPrototipo() =>
            (await JuegoAsync()).Ajustes.Should().Be(new AjustesTostadasResponse(
                TimeSpan.FromSeconds(3.6), TimeSpan.FromSeconds(5.6), TimeSpan.FromSeconds(7.5), TimeSpan.FromSeconds(42), 1, 1));

        [Test]
        public async Task GetJuegoAsync_UsaLosTiemposGuardados()
        {
            await EnBaseAsync(c => c.AjustesTostadas.ExecuteUpdateAsync(a => a.SetProperty(x => x.Paciencia, 60)));

            (await JuegoAsync()).Ajustes.Paciencia.Should().Be(TimeSpan.FromMinutes(1));
        }

        [Test]
        public async Task GetJuegoAsync_NoTraeLasDesactivadas()
        {
            await EnBaseAsync(c => c.RecetasTostada.Where(r => r.Nombre == "Tostada Bombay")
                .ExecuteUpdateAsync(r => r.SetProperty(x => x.Activa, false)));

            (await JuegoAsync()).Recetas.Should().HaveCount(4).And.NotContain(r => r.Nombre == "Tostada Bombay");
        }

        [Test]
        public async Task SembrarAsync_OtraVez_NoDeshaceLoDelEncargado()
        {
            // Arrange
            await EnBaseAsync(c => c.RecetasTostada.Where(r => r.Nombre == "Tostada de hummus").ExecuteDeleteAsync());

            // Act
            await SembrarAsync();

            // Assert
            var juego = await JuegoAsync();
            juego.Recetas.Should().HaveCount(4);
            juego.Ingredientes.Should().HaveCount(26);
        }

        [Test]
        public async Task TostadasIniciales_CoincidenConElRecetario()
        {
            var recetario = await _app.ConAsync((ILectorRecetas l) => l.GetAllAsync());

            foreach (var tostada in (await JuegoAsync()).Recetas)
            {
                var real = recetario.Single(r => r.Titulo == tostada.Nombre);
                var reales = real.Ingredientes.Select(i => NombreIngrediente.Clave(i.Nombre)).ToList();
                foreach (var ingrediente in tostada.Capas.Append(tostada.Pan))
                    reales.Should().Contain(r => r.Contains(NombreIngrediente.Clave(ingrediente.Nombre)),
                        $"{ingrediente.Nombre} tiene que estar en {real.Titulo}");
            }
        }
    }

    [TestFixture]
    public class CasosNegativos : TostadasServiceTest
    {
        [Test]
        public async Task GetJuegoAsync_SinNadaGuardado_NoFallaYUsaLosTiemposDelPrototipo()
        {
            await EnBaseAsync(async c =>
            {
                await c.RecetasTostada.ExecuteDeleteAsync();
                await c.IngredientesTostada.ExecuteDeleteAsync();
                await c.AjustesTostadas.ExecuteDeleteAsync();
            });

            var juego = await JuegoAsync();

            juego.Recetas.Should().BeEmpty();
            juego.Ajustes.Quemado.Should().Be(TimeSpan.FromSeconds(7.5));
        }

        [Test]
        public async Task BorrarUnIngredienteQueEstaEnUnaReceta_NoSePuede()
        {
            var borrar = () => EnBaseAsync(c => c.IngredientesTostada.Where(i => i.Nombre == "Aguacate").ExecuteDeleteAsync());

            await borrar.Should().ThrowAsync<Microsoft.Data.Sqlite.SqliteException>();
        }
    }
}
