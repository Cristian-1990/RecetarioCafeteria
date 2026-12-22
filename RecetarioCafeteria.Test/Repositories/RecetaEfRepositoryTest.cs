using RecetarioCafeteria.Back.Errors.Recetas;
using RecetarioCafeteria.Back.Models;
using RecetarioCafeteria.Back.Repositories.Presentaciones.EfCore;
using RecetarioCafeteria.Back.Repositories.Recetas.EfCore;
using FluentAssertions;

namespace RecetarioCafeteria.Test.Repositories;

[TestFixture]
public class RecetaEfRepositoryTest
{
    private string _dbPath;
    private string _connectionString;
    private RecetaEfRepository _repository;

    [SetUp]
    public void Setup()
    {
        // Base de datos temporal única por test
        _dbPath = Path.Combine(Path.GetTempPath(), $"recetario_test_{Guid.NewGuid()}.db");
        _connectionString = $"Data Source={_dbPath}";
        _repository = new RecetaEfRepository(_connectionString);
    }

    [TearDown]
    public void TearDown()
    {
        // Fuerza a SQLite a soltar el archivo antes de borrarlo
        Microsoft.Data.Sqlite.SqliteConnection.ClearAllPools();

        if (File.Exists(_dbPath))
            File.Delete(_dbPath);
    }

    private static Receta RecetaValida() => new()
    {
        Titulo = "Café con leche",
        Categoria = CategoriaReceta.Cafe,
        TiempoMinutos = 5,
        FotoUrl = "cafe-con-leche.jpg",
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
    public async Task CreateAsync_GuardaReceta()
    {
        // Arrange
        var receta = RecetaValida();

        // Act
        var resultado = await _repository.CreateAsync(receta);

        // Assert
        resultado.IsSuccess.Should().BeTrue();
        resultado.Value.Id.Should().BeGreaterThan(0);
    }

    [Test]
    public async Task GetByIdAsync_RecetaExiste_LaDevuelve()
    {
        // Arrange
        var creada = await _repository.CreateAsync(RecetaValida());

        // Act
        var resultado = await _repository.GetByIdAsync(creada.Value.Id);

        // Assert
        resultado.IsSuccess.Should().BeTrue();
        resultado.Value.Titulo.Should().Be("Café con leche");
        resultado.Value.Ingredientes.Should().HaveCount(2);
        resultado.Value.Pasos.Should().HaveCount(2);
    }

    [Test]
    public async Task GetByIdAsync_RecetaNoExiste_DevuelveNotFound()
    {
        // Act
        var resultado = await _repository.GetByIdAsync(999);

        // Assert
        resultado.IsFailure.Should().BeTrue();
        resultado.Error.Should().BeOfType<RecetaError.NotFound>();
    }

    [Test]
    public async Task GetAllAsync_DevuelveTodas()
    {
        // Arrange
        await _repository.CreateAsync(RecetaValida());
        await _repository.CreateAsync(RecetaValida() with { Titulo = "Té verde", Categoria = CategoriaReceta.Bebidas });

        // Act
        var recetas = await _repository.GetAllAsync();

        // Assert
        recetas.Should().HaveCount(2);
    }

    [Test]
    public async Task UpdateAsync_ModificaReceta()
    {
        // Arrange
        var creada = await _repository.CreateAsync(RecetaValida());
        var modificada = creada.Value with { TiempoMinutos = 10 };

        // Act
        var resultado = await _repository.UpdateAsync(creada.Value.Id, modificada);

        // Assert
        resultado.IsSuccess.Should().BeTrue();
        resultado.Value.TiempoMinutos.Should().Be(10);
    }

    [Test]
    public async Task UpdateAsync_OtraTabletGuardoAntes_NoPisaSusCambios()
    {
        // Arrange: dos tablets abren la misma receta
        var creada = await _repository.CreateAsync(RecetaValida());
        var tabletA = (await _repository.GetByIdAsync(creada.Value.Id)).Value;
        var tabletB = (await _repository.GetByIdAsync(creada.Value.Id)).Value;
        await _repository.UpdateAsync(creada.Value.Id, tabletA with { NotaFinal = "Nota de A" });

        // Act
        var resultado = await _repository.UpdateAsync(creada.Value.Id, tabletB with { TiempoMinutos = 99 });

        // Assert
        resultado.Error.Should().BeOfType<RecetaError.Conflicto>();
        var final = (await _repository.GetByIdAsync(creada.Value.Id)).Value;
        final.NotaFinal.Should().Be("Nota de A");
        final.TiempoMinutos.Should().Be(5);
    }

    [Test]
    public async Task UpdateAsync_GuardadosALaVez_SoloEntraUno()
    {
        var creada = (await _repository.CreateAsync(RecetaValida())).Value;

        var resultados = await Task.WhenAll(Enumerable.Range(1, 8).Select(i =>
            Task.Run(() => _repository.UpdateAsync(creada.Id, creada with { TiempoMinutos = 100 + i }))));

        resultados.Count(r => r.IsSuccess).Should().Be(1);
    }

    [Test]
    public async Task GuardarProgresoAsync_NoBloqueaUnaEdicionAbierta()
    {
        // Que alguien avance pasos en la barra no debe contar como un cambio de la receta
        var abierta = (await _repository.CreateAsync(RecetaValida())).Value;
        await _repository.GuardarProgresoAsync(abierta.Id, 1);

        var resultado = await _repository.UpdateAsync(abierta.Id, abierta with { TiempoMinutos = 7 });

        resultado.IsSuccess.Should().BeTrue();
    }

    [Test]
    public async Task BaseDeDatosAntigua_AñadeVersionSinPerderDatos()
    {
        // Arrange: se quita la columna para simular una base creada antes de este cambio
        var creada = (await _repository.CreateAsync(RecetaValida())).Value;
        using (var conexion = new Microsoft.Data.Sqlite.SqliteConnection(_connectionString))
        {
            conexion.Open();
            using var comando = conexion.CreateCommand();
            comando.CommandText = "ALTER TABLE Recetas DROP COLUMN Version; ALTER TABLE Presentaciones DROP COLUMN Version;";
            comando.ExecuteNonQuery();
        }

        // Act
        var receta = await new RecetaEfRepository(_connectionString).GetByIdAsync(creada.Id);

        // Assert
        receta.Value.Titulo.Should().Be("Café con leche");
        receta.Value.Ingredientes.Should().HaveCount(2);
        receta.Value.Version.Should().Be(0);
    }

    [Test]
    public async Task DeleteAsync_EliminaReceta()
    {
        // Arrange
        var creada = await _repository.CreateAsync(RecetaValida());

        // Act
        var resultado = await _repository.DeleteAsync(creada.Value.Id);

        // Assert
        resultado.IsSuccess.Should().BeTrue();
        var comprobar = await _repository.GetByIdAsync(creada.Value.Id);
        comprobar.IsFailure.Should().BeTrue();
    }

    [Test]
    public async Task DeleteAsync_NoCambiaElIdDeLasDemasRecetas()
    {
        // Arrange: dos recetas, la segunda con presentación
        var primera = await _repository.CreateAsync(RecetaValida());
        var segunda = await _repository.CreateAsync(RecetaValida() with { Titulo = "Carrot cake" });

        var presentacionRepository = new PresentacionEfRepository(_connectionString);
        await presentacionRepository.CreateAsync(new Presentacion
        {
            RecetaId = segunda.Value.Id,
            FotoUrl = "carrot-cake-frosting.jpg",
            Pasos = [new PasoPresentacion { Orden = 1, Descripcion = "Cubrir con el frosting" }]
        });

        // Act
        await _repository.DeleteAsync(primera.Value.Id);

        // Assert
        var receta = await _repository.GetByIdAsync(segunda.Value.Id);
        receta.IsSuccess.Should().BeTrue();
        receta.Value.Titulo.Should().Be("Carrot cake");

        var presentacion = await presentacionRepository.GetByRecetaIdAsync(segunda.Value.Id);
        presentacion.IsSuccess.Should().BeTrue();
    }

    [Test]
    public async Task UpdateAsync_TrasBorrarOtraReceta_NoMachacaLaEquivocada()
    {
        // Arrange: una tablet tiene abierta "Tres" mientras otra borra "Uno"
        var uno = await _repository.CreateAsync(RecetaValida() with { Titulo = "Uno" });
        await _repository.CreateAsync(RecetaValida() with { Titulo = "Dos" });
        var tres = await _repository.CreateAsync(RecetaValida() with { Titulo = "Tres" });
        await _repository.CreateAsync(RecetaValida() with { Titulo = "Cuatro" });
        await _repository.DeleteAsync(uno.Value.Id);

        // Act
        var resultado = await _repository.UpdateAsync(tres.Value.Id, tres.Value with { Titulo = "Tres corregida" });

        // Assert
        resultado.IsSuccess.Should().BeTrue();
        var recetas = (await _repository.GetAllAsync()).ToList();
        recetas.Select(r => r.Titulo).Should().Equal("Dos", "Tres corregida", "Cuatro");
        recetas.Should().OnlyContain(r => r.Ingredientes.Count == 2 && r.Pasos.Count == 2);
    }

    [Test]
    public async Task CreateAsync_TrasBorrarLaUltima_NoReutilizaSuId()
    {
        // Si se reutilizara, una tablet con la receta borrada abierta guardaría encima de la nueva
        var borrada = await _repository.CreateAsync(RecetaValida());
        await _repository.DeleteAsync(borrada.Value.Id);

        var nueva = await _repository.CreateAsync(RecetaValida() with { Titulo = "Nueva" });

        nueva.Value.Id.Should().NotBe(borrada.Value.Id);
        var resultado = await _repository.UpdateAsync(borrada.Value.Id, borrada.Value);
        resultado.Error.Should().BeOfType<RecetaError.NotFound>();
    }

    [Test]
    public async Task GetByCategoriaAsync_DevuelveSoloLaCategoriaIndicada()
    {
        // Arrange
        await _repository.CreateAsync(RecetaValida());
        await _repository.CreateAsync(RecetaValida() with { Titulo = "Té verde", Categoria = CategoriaReceta.Bebidas });

        // Act
        var resultado = await _repository.GetByCategoriaAsync(CategoriaReceta.Cafe);

        // Assert
        resultado.Should().HaveCount(1);
        resultado.First().Titulo.Should().Be("Café con leche");
    }
}
