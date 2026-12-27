using RecetarioCafeteria.Back.Models;
using RecetarioCafeteria.Back.Validators.Recetas;
using FluentAssertions;

namespace RecetarioCafeteria.Test.Validators;

[TestFixture]
public class RecetaValidadorTest
{
    private RecetaValidador _validador;

    [SetUp]
    public void Setup()
    {
        _validador = new RecetaValidador();
    }

    private static Receta RecetaValida() => new()
    {
        Titulo = "Café con leche",
        Categoria = CategoriaReceta.Cafe,
        MinutosElaboracion = 5,
        Ingredientes =
        [
            new Ingrediente { Nombre = "Café", Cantidad = 10, Unidad = UnidadMedida.Gramos },
            new Ingrediente { Nombre = "Leche", Cantidad = 100, Unidad = UnidadMedida.Mililitros }
        ],
        Pasos =
        [
            new Paso { Orden = 1, Descripcion = "Moler el café", Fase = FasePaso.Preparacion },
            new Paso { Orden = 1, Descripcion = "Calentar la leche", Fase = FasePaso.Elaboracion }
        ]
    };

    [Test]
    public void Validar_RecetaValida_DevuelveSuccess()
    {
        // Arrange
        var receta = RecetaValida();

        // Act
        var resultado = _validador.Validar(receta);

        // Assert
        resultado.IsSuccess.Should().BeTrue();
    }

    [TestCase("")]
    [TestCase("   ")]
    public void Validar_SinTitulo_DevuelveFailure(string titulo) =>
        _validador.Validar(RecetaValida() with { Titulo = titulo }).IsFailure.Should().BeTrue();

    [TestCase(-5, 4, false)]
    [TestCase(20_000, 4, false)]
    [TestCase(5, 0, false)]
    [TestCase(0, 1, true)]
    public void Validar_TiempoYRaciones_TienenLimites(int minutos, int raciones, bool valida) =>
        _validador.Validar(RecetaValida() with { MinutosElaboracion = minutos, Raciones = raciones }).IsSuccess.Should().Be(valida);

    [Test]
    public void Validar_HorneadoYEspera_TambienTienenLimites()
    {
        _validador.Validar(RecetaValida() with { MinutosHorneado = -1 }).IsFailure.Should().BeTrue();
        _validador.Validar(RecetaValida() with { MinutosEspera = 20_000 }).IsFailure.Should().BeTrue();
        _validador.Validar(RecetaValida() with { MinutosHorneado = 15, MinutosEspera = 1710 }).IsSuccess.Should().BeTrue();
    }

    [Test]
    public void Validar_TextosOListasGigantes_DevuelveFailure()
    {
        _validador.Validar(RecetaValida() with { Titulo = new string('a', 121) }).IsFailure.Should().BeTrue();
        _validador.Validar(RecetaValida() with { NotaFinal = new string('a', 2_001) }).IsFailure.Should().BeTrue();
        _validador.Validar(RecetaValida() with { Utensilios = Enumerable.Repeat("Bol", 101).ToList() }).IsFailure.Should().BeTrue();
    }

    [TestCase(0)]
    [TestCase(-1)]
    public void Validar_CantidadIngredienteInvalida_DevuelveFailure(decimal cantidad)
    {
        // Arrange
        var receta = RecetaValida();
        receta.Ingredientes[0].Cantidad = cantidad;

        // Act
        var resultado = _validador.Validar(receta);

        // Assert
        resultado.IsFailure.Should().BeTrue();
    }

    [TestCase(100_000, true)]
    [TestCase(int.MaxValue, false)]
    public void Validar_CantidadIngrediente_TieneMaximo(decimal cantidad, bool valida)
    {
        var receta = RecetaValida();
        receta.Ingredientes[0].Cantidad = cantidad;

        _validador.Validar(receta).IsSuccess.Should().Be(valida);
    }

    [Test]
    public void Validar_OrdenDuplicadoEnMismaFase_DevuelveFailure()
    {
        // Arrange
        var receta = RecetaValida();
        receta.Pasos.Add(new Paso { Orden = 1, Descripcion = "Servir", Fase = FasePaso.Preparacion });

        // Act
        var resultado = _validador.Validar(receta);

        // Assert
        resultado.IsFailure.Should().BeTrue();
    }

    [Test]
    public void Validar_SinPasoDePreparacion_DevuelveFailure()
    {
        // Arrange
        var receta = RecetaValida();
        receta.Pasos = receta.Pasos.Where(p => p.Fase != FasePaso.Preparacion).ToList();

        // Act
        var resultado = _validador.Validar(receta);

        // Assert
        resultado.IsFailure.Should().BeTrue();
    }

    [Test]
    public void Validar_SinPasoDeElaboracion_DevuelveFailure()
    {
        // Arrange
        var receta = RecetaValida();
        receta.Pasos = receta.Pasos.Where(p => p.Fase != FasePaso.Elaboracion).ToList();

        // Act
        var resultado = _validador.Validar(receta);

        // Assert
        resultado.IsFailure.Should().BeTrue();
    }
}
