using CSharpFunctionalExtensions;
using FluentAssertions;
using RecetarioCafeteria.Back.Errors.Common;
using RecetarioCafeteria.Back.Formacion.Dto;
using RecetarioCafeteria.Back.Formacion.Errors;
using RecetarioCafeteria.Back.Formacion.Models;
using RecetarioCafeteria.Back.Formacion.Services;

namespace RecetarioCafeteria.Test.Formacion;

[TestFixture]
public class PremioServiceTest
{
    private static readonly GuardarPremioRequest Cafe = new("1.º del mes", "Un café de especialidad", PeriodoPremio.Mensual);

    private AppFormacion _app = null!;

    [SetUp]
    public async Task SetUp() => _app = await AppFormacion.ArrancarAsync();

    [TearDown]
    public async Task TearDown() => await _app.DisposeAsync();

    private Task<IReadOnlyList<PremioResponse>> TodosAsync() => _app.ConAsync((IPremioService s) => s.GetAllAsync());

    private Task<Result<PremioResponse, DomainError>> GuardarAsync(int? id, GuardarPremioRequest request) =>
        _app.ConAsync((IPremioService s) => s.SaveAsync(id, request));

    [TestFixture]
    public class CasosPositivos : PremioServiceTest
    {
        [Test]
        public async Task GetAllAsync_AlEmpezar_NoPrometeNada() => (await TodosAsync()).Should().BeEmpty();

        [Test]
        public async Task SaveAsync_CreaYDespuesEdita()
        {
            // Act
            var creado = (await GuardarAsync(null, Cafe)).Value;
            await GuardarAsync(creado.Id, new GuardarPremioRequest(" Mejor racha ", " Un curso ", PeriodoPremio.Trimestral));

            // Assert
            (await TodosAsync()).Should().Equal(new PremioResponse(creado.Id, "Mejor racha", "Un curso", PeriodoPremio.Trimestral));
        }

        [Test]
        public async Task DeleteAsync_BorraSoloEse()
        {
            // Arrange
            var uno = (await GuardarAsync(null, Cafe)).Value;
            var otro = (await GuardarAsync(null, Cafe with { Titulo = "2.º del mes" })).Value;

            // Act
            var resultado = await _app.ConAsync((IPremioService s) => s.DeleteAsync(uno.Id));

            // Assert
            resultado.IsSuccess.Should().BeTrue();
            (await TodosAsync()).Should().Equal(otro);
        }

        [TestCase(2026, 12, 1, 30)]
        [TestCase(2026, 12, 30, 1)]
        [TestCase(2026, 12, 31, 0)]
        [TestCase(2028, 2, 28, 1, Description = "Bisiesto")]
        public void DiasParaCerrarElMes(int año, int mes, int dia, int esperados) =>
            new RelojFijo(new DateTimeOffset(año, mes, dia, 23, 0, 0, TimeSpan.Zero)).DiasParaCerrarElMes().Should().Be(esperados);

        private sealed class RelojFijo(DateTimeOffset ahora) : TimeProvider
        {
            public override TimeZoneInfo LocalTimeZone => TimeZoneInfo.Utc;
            public override DateTimeOffset GetUtcNow() => ahora;
        }
    }

    [TestFixture]
    public class CasosNegativos : PremioServiceTest
    {
        private static IEnumerable<TestCaseData> Malos()
        {
            yield return new TestCaseData(Cafe with { Titulo = " " }).SetName("Sin quién lo gana");
            yield return new TestCaseData(Cafe with { Descripcion = "" }).SetName("Sin qué se lleva");
            yield return new TestCaseData(Cafe with { Titulo = new string('a', 41) }).SetName("Título demasiado largo");
            yield return new TestCaseData(Cafe with { Descripcion = new string('a', 121) }).SetName("Descripción demasiado larga");
            yield return new TestCaseData(Cafe with { Periodo = (PeriodoPremio)9 }).SetName("Con un periodo que no existe");
        }

        [TestCaseSource(nameof(Malos))]
        public async Task SaveAsync_NoValido_NoSeGuarda(GuardarPremioRequest malo)
        {
            // Act
            var resultado = await GuardarAsync(null, malo);

            // Assert
            resultado.Error.Should().BeOfType<PremioError.Validation>();
            (await TodosAsync()).Should().BeEmpty();
        }

        [Test]
        public async Task PremioQueYaNoExiste()
        {
            // Act y Assert
            (await GuardarAsync(99, Cafe)).Error.Should().BeOfType<PremioError.NotFound>();
            (await _app.ConAsync((IPremioService s) => s.DeleteAsync(99))).Error.Should().BeOfType<PremioError.NotFound>();
        }
    }
}
