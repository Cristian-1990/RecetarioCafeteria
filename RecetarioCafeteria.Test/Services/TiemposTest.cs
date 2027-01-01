using FluentAssertions;
using Microsoft.Data.Sqlite;
using RecetarioCafeteria.Back.Entity;
using RecetarioCafeteria.Back.Models;
using RecetarioCafeteria.Back.Repositories.Recetas.EfCore;
using RecetarioCafeteria.Back.Seed;
using RecetarioCafeteria.Back.Services.Recetas;

namespace RecetarioCafeteria.Test.Services;

[TestFixture]
public class TiemposTest
{
    private string _dbPath;
    private string _connectionString;

    [SetUp]
    public void Setup()
    {
        _dbPath = Path.Combine(Path.GetTempPath(), $"recetario_test_{Guid.NewGuid()}.db");
        _connectionString = $"Data Source={_dbPath}";
    }

    [TearDown]
    public void TearDown()
    {
        SqliteConnection.ClearAllPools();
        if (File.Exists(_dbPath))
            File.Delete(_dbPath);
    }

    [TestCase(0, "0 min")]
    [TestCase(45, "45 min")]
    [TestCase(120, "2 h")]
    [TestCase(210, "3 h 30 min")]
    [TestCase(1830, "30 h 30 min")]
    public void Texto_PasaAHoras(int minutos, string esperado) => Tiempos.Texto(minutos).Should().Be(esperado);

    [Test]
    public void Desglose_SoloSiHayHorneadoOEspera()
    {
        Tiempos.Desglose(new Receta { MinutosElaboracion = 5 }).Should().BeNull();
        Tiempos.Desglose(new Receta { MinutosElaboracion = 65, MinutosHorneado = 25 })!.Replace('\u00A0', ' ')
            .Should().Be("Elaboración 1 h 5 min · Horneado 25 min");
        Tiempos.Desglose(new Receta { MinutosElaboracion = 40, MinutosHorneado = 40, MinutosEspera = 120 })!.Replace('\u00A0', ' ')
            .Should().Be("Elaboración 40 min · Horneado 40 min · Espera aparte 2 h");
    }

    // Confirmados por la cafetería: con ellos se calcula la mano de obra del escandallo
    [TestCase("Carrot cake", 20, 90, 60)]
    [TestCase("Lemon pie", 35, 25, 0)]
    [TestCase("Cheesecake", 20, 40, 120)]
    [TestCase("Negro borracho", 12, 38, 120)]
    [TestCase("Cookie bizcocho", 12, 48, 120)]
    [TestCase("Juan de limón", 12, 48, 120)]
    [TestCase("Banana bread", 22, 48, 10)]
    [TestCase("Cinnamon roll", 105, 15, 1710)]
    [TestCase("Tostada de aguacate", 5, 0, 0)]
    [TestCase("Tostada de pesto rosso", 5, 0, 0)]
    [TestCase("Tostada de hummus", 5, 0, 0)]
    [TestCase("Tostada de crema de cacahuete", 5, 0, 0)]
    [TestCase("Tostada Bombay", 8, 0, 0)]
    [TestCase("Tostada con tomate", 5, 0, 0)]
    [TestCase("Cheesegg", 10, 0, 0)]
    [TestCase("Milkshake", 4, 0, 0)]
    [TestCase("Ice matcha", 3, 0, 0)]
    [TestCase("Matcha latte", 4, 0, 0)]
    [TestCase("Roibos latte", 3, 0, 0)]
    [TestCase("Chai latte", 3, 0, 0)]
    [TestCase("Capuchino canela", 3, 0, 0)]
    [TestCase("Capuchino chocolate", 3, 0, 0)]
    [TestCase("Capuchino sappore", 3, 0, 0)]
    [TestCase("Chocolate caliente", 3, 0, 0)]
    [TestCase("Ice capuchino", 3, 0, 0)]
    [TestCase("Ice choco", 2, 0, 0)]
    [TestCase("Ice latte", 2, 0, 0)]
    [TestCase("Ice caramel latte", 2, 0, 0)]
    [TestCase("Smoothie", 2, 0, 0)]
    [TestCase("Chai latte frío", 3, 0, 0)]
    [TestCase("Colacao frío", 3, 0, 0)]
    [TestCase("Matchashake", 3, 0, 0)]
    [TestCase("Frappe latte", 3, 0, 0)]
    [TestCase("Espresso tonic", 3, 0, 0)]
    [TestCase("Shakerato", 3, 0, 0)]
    [TestCase("Relleno de jamón con tomate", 5, 0, 0)]
    [TestCase("Relleno de york y queso", 5, 0, 0)]
    [TestCase("Relleno de pavo y queso crema", 5, 0, 0)]
    [TestCase("Relleno de salmón y queso crema", 5, 0, 0)]
    [TestCase("Relleno caprese", 5, 0, 0)]
    [TestCase("Relleno de atún con mayonesa", 5, 0, 0)]
    [TestCase("Croissant mixto", 5, 0, 0)]
    [TestCase("Croissant a la plancha", 5, 0, 0)]
    public void RecetasAnimadas_TienenLosTiemposConfirmados(string titulo, int elaboracion, int horneado, int espera)
    {
        var receta = RecetasAnimadas.Todas().Single(r => r.Titulo == titulo);

        (receta.MinutosElaboracion, receta.MinutosHorneado, receta.MinutosEspera).Should().Be((elaboracion, horneado, espera));
        receta.TiempoMinutos.Should().Be(elaboracion + horneado, "la espera no suma");
    }

    // Los dos nombres que han tenido antes. El que es al gusto es nuevo: nunca se ha llamado de otra forma
    [TestCase("irope")]
    [TestCase("irope saborizante")]
    public async Task BaseDeDatosAntigua_LosSiropesDeSaborPasanASaborizantes(string antes)
    {
        await using (var contexto = new AppDbContext(_connectionString))
            await RecetaSeeder.SeedAsync(contexto);
        await EjecutarAsync($"""
            UPDATE Ingredientes SET Nombre = replace(Nombre, 'Saborizante', 'S{antes}') WHERE Nombre NOT LIKE 'Saborizante al gusto%';
            UPDATE Pasos SET Consejo = replace(Consejo, 'saborizante', 's{antes}'), Descripcion = replace(Descripcion, 'el saborizante', 'el sirope');
            """);

        // Dos veces, como al volver a arrancar: no se repite la palabra
        await new RecetaEfRepository(_connectionString).GetAllAsync();
        var recetas = (await new RecetaEfRepository(_connectionString).GetAllAsync()).ToList();

        var esperadas = RecetasAnimadas.Todas();
        recetas.SelectMany(r => r.Ingredientes).Select(i => i.Nombre).Should()
            .BeEquivalentTo(esperadas.SelectMany(r => r.Ingredientes).Select(i => i.Nombre));
        recetas.SelectMany(r => r.Pasos).Select(p => p.Consejo).Should()
            .BeEquivalentTo(esperadas.SelectMany(r => r.Pasos).Select(p => p.Consejo));
        recetas.SelectMany(r => r.Pasos).Select(p => p.Descripcion).Should()
            .BeEquivalentTo(esperadas.SelectMany(r => r.Pasos).Select(p => p.Descripcion));
        recetas.Single(r => r.Titulo == "Milkshake").Ingredientes.Select(i => i.Nombre).Should()
            .Contain(["Sirope de chocolate", "Saborizante de vainilla"]);
    }

    [Test]
    public async Task BaseDeDatosAntigua_ElBananaBreadPasaASerVegano()
    {
        await using (var contexto = new AppDbContext(_connectionString))
            await RecetaSeeder.SeedAsync(contexto);
        await EjecutarAsync("""
            UPDATE Ingredientes SET Nombre = 'Mantequilla para el molde', Unidad = 0 WHERE Nombre = 'Aceite para el molde';
            UPDATE Recetas SET Alergenos = 'Gluten,FrutosDeCascara,Lacteos', NotaFinal = 'Salen 8 raciones.' WHERE Titulo = 'Banana bread';
            UPDATE Pasos SET Consejo = replace(Consejo, 'con aceite y', 'con mantequilla y') WHERE Animacion = 'banana-bread/engrasar';
            """);

        var recetas = (await new RecetaEfRepository(_connectionString).GetAllAsync()).ToList();

        var bananaBread = recetas.Single(r => r.Titulo == "Banana bread");
        var esperada = RecetasAnimadas.Todas().Single(r => r.Titulo == "Banana bread");
        bananaBread.Alergenos.Should().Equal(esperada.Alergenos).And.NotContain(Alergeno.Lacteos);
        bananaBread.NotaFinal.Should().Be(esperada.NotaFinal);
        bananaBread.Ingredientes.Select(i => (i.Nombre, i.Unidad)).Should().BeEquivalentTo(esperada.Ingredientes.Select(i => (i.Nombre, i.Unidad)));
        bananaBread.Pasos.Select(p => p.Consejo).Should().BeEquivalentTo(esperada.Pasos.Select(p => p.Consejo));
        recetas.Single(r => r.Titulo == "Juan de limón").Ingredientes.Should().Contain(i => i.Nombre == "Mantequilla para el molde");
    }

    [Test]
    public async Task BaseDeDatosAntigua_LasBebidasConColacaoLlevanGluten()
    {
        string[] conColacao = ["Milkshake", "Ice capuchino", "Shakerato"];
        await using (var contexto = new AppDbContext(_connectionString))
            await RecetaSeeder.SeedAsync(contexto);
        // Como estaban antes, y con un alérgeno apuntado a mano en el ice capuchino
        await EjecutarAsync("""
            UPDATE Recetas SET Alergenos = 'Lacteos' WHERE Titulo = 'Milkshake';
            UPDATE Recetas SET Alergenos = 'Lacteos,Soja' WHERE Titulo = 'Ice capuchino';
            UPDATE Recetas SET Alergenos = '' WHERE Titulo = 'Shakerato';
            PRAGMA user_version = 0;
            """);

        var repositorio = new RecetaEfRepository(_connectionString);
        var recetas = (await repositorio.GetAllAsync()).ToList();

        recetas.Single(r => r.Titulo == "Milkshake").Alergenos.Should().Equal(Alergeno.Gluten, Alergeno.Lacteos);
        recetas.Single(r => r.Titulo == "Ice capuchino").Alergenos.Should().Equal(Alergeno.Gluten, Alergeno.Lacteos, Alergeno.Soja);
        recetas.Single(r => r.Titulo == "Shakerato").Alergenos.Should().Equal(Alergeno.Gluten);
        foreach (var esperada in RecetasAnimadas.Todas().Where(r => !conColacao.Contains(r.Titulo)))
            recetas.Single(r => r.Titulo == esperada.Titulo).Alergenos.Should().Equal(esperada.Alergenos, esperada.Titulo);

        // Si se cambia de marca y se quita a mano, no vuelve en el siguiente arranque
        var milkshake = recetas.Single(r => r.Titulo == "Milkshake");
        await repositorio.UpdateAsync(milkshake.Id, milkshake with { Alergenos = [Alergeno.Lacteos] });
        (await new RecetaEfRepository(_connectionString).GetByIdAsync(milkshake.Id)).Value.Alergenos.Should().Equal(Alergeno.Lacteos);
    }

    [Test]
    public async Task BaseDeDatosAntigua_ApuntaTrazasYRevisadosUnaSolaVez()
    {
        await using (var contexto = new AppDbContext(_connectionString))
            await RecetaSeeder.SeedAsync(contexto);
        // Una base de antes, sin las columnas, y con un ingrediente añadido al smoothie que nadie ha mirado
        await EjecutarAsync("""
            ALTER TABLE Recetas DROP COLUMN Trazas;
            ALTER TABLE Recetas DROP COLUMN AlergenosRevisados;
            INSERT INTO Ingredientes (Nombre, Cantidad, Unidad, RecetaId) SELECT 'Yogur', 1, 0, Id FROM Recetas WHERE Titulo = 'Smoothie';
            PRAGMA user_version = 1;
            """);

        var repositorio = new RecetaEfRepository(_connectionString);
        var recetas = (await repositorio.GetAllAsync()).ToList();

        foreach (var esperada in RecetasAnimadas.Todas())
        {
            var receta = recetas.Single(r => r.Titulo == esperada.Titulo);
            receta.Trazas.Should().Equal(esperada.Trazas, esperada.Titulo);
            receta.Alergenos.Should().Equal(esperada.Alergenos, esperada.Titulo);
            receta.AlergenosRevisados.Should().Be(esperada.AlergenosRevisados && esperada.Titulo != "Smoothie", esperada.Titulo);
        }

        // Lo que se edite después se guarda y no se pisa en el siguiente arranque
        var milkshake = recetas.Single(r => r.Titulo == "Milkshake");
        var tonic = recetas.Single(r => r.Titulo == "Espresso tonic");
        await repositorio.UpdateAsync(milkshake.Id, milkshake with { Trazas = [] });
        await repositorio.UpdateAsync(tonic.Id, tonic with { AlergenosRevisados = false });
        var despues = (await new RecetaEfRepository(_connectionString).GetAllAsync()).ToList();
        despues.Single(r => r.Id == milkshake.Id).Trazas.Should().BeEmpty();
        despues.Single(r => r.Id == tonic.Id).AlergenosRevisados.Should().BeFalse();
    }

    [Test]
    public async Task BaseDeDatosAntigua_SeparaLosTiemposUnaSolaVez()
    {
        // Una base de antes: solo con el total, el cinnamon roll con sus textos viejos y una receta propia
        await using (var contexto = new AppDbContext(_connectionString))
            await RecetaSeeder.SeedAsync(contexto);
        var repositorio = new RecetaEfRepository(_connectionString);
        var propia = (await repositorio.CreateAsync(new Receta { Titulo = "Propia", NotaFinal = "Intacta" })).Value;
        await EjecutarAsync("""
            ALTER TABLE Recetas DROP COLUMN MinutosElaboracion;
            ALTER TABLE Recetas DROP COLUMN MinutosHorneado;
            ALTER TABLE Recetas DROP COLUMN MinutosEspera;
            UPDATE Recetas SET TiempoMinutos = 77;
            UPDATE Recetas SET Titulo = 'Carrot de la casa' WHERE Titulo = 'Carrot cake';
            UPDATE Pasos SET Descripcion = 'Al horno 17 minutos',
                Consejo = 'Saca solo 1 o 2 al día, según se pidan. Descongélalos unos minutos y al horno, a 180 °C.'
                WHERE Animacion = 'cinnamon-roll/hornear';
            """);

        var recetas = (await new RecetaEfRepository(_connectionString).GetAllAsync()).ToList();

        recetas.Should().HaveCount(RecetasAnimadas.Todas().Count + 1);
        var antigua = recetas.Single(r => r.Id == propia.Id);
        (antigua.MinutosElaboracion, antigua.MinutosHorneado, antigua.MinutosEspera, antigua.NotaFinal).Should().Be((77, 0, 0, "Intacta"));
        var carrot = recetas.Single(r => r.Titulo == "Carrot de la casa");
        (carrot.MinutosElaboracion, carrot.MinutosHorneado, carrot.MinutosEspera).Should().Be((20, 90, 60));
        var esperado = RecetasAnimadas.Todas().Single(r => r.Titulo == "Cinnamon roll");
        recetas.Single(r => r.Titulo == "Cinnamon roll").Pasos.Select(p => (p.Descripcion, p.Consejo))
            .Should().BeEquivalentTo(esperado.Pasos.Select(p => (p.Descripcion, p.Consejo)));

        // Lo que se edite después no se pisa en el siguiente arranque
        await repositorio.UpdateAsync(carrot.Id, carrot with { MinutosElaboracion = 50 });
        (await new RecetaEfRepository(_connectionString).GetByIdAsync(carrot.Id)).Value.MinutosElaboracion.Should().Be(50);
    }

    private async Task EjecutarAsync(string sql)
    {
        await using var conexion = new SqliteConnection(_connectionString);
        await conexion.OpenAsync();
        var comando = conexion.CreateCommand();
        comando.CommandText = sql;
        await comando.ExecuteNonQueryAsync();
    }
}
