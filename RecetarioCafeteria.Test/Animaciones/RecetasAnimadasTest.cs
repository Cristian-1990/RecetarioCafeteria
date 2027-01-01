using System.Runtime.CompilerServices;
using System.Text.RegularExpressions;
using FluentAssertions;
using Microsoft.Data.Sqlite;
using RecetarioCafeteria.Back.Animaciones;
using RecetarioCafeteria.Back.Entity;
using RecetarioCafeteria.Back.Models;
using RecetarioCafeteria.Back.Repositories.Recetas.EfCore;
using RecetarioCafeteria.Back.Seed;
using RecetarioCafeteria.Back.Validators.Common;
using RecetarioCafeteria.Back.Validators.Recetas;

namespace RecetarioCafeteria.Test.Animaciones;

[TestFixture]
public class RecetasAnimadasTest
{
    private string _dbPath;
    private string _connectionString;
    private RecetaEfRepository _repository;

    [SetUp]
    public void Setup()
    {
        _dbPath = Path.Combine(Path.GetTempPath(), $"recetario_test_{Guid.NewGuid()}.db");
        _connectionString = $"Data Source={_dbPath}";
        _repository = new RecetaEfRepository(_connectionString);
    }

    [TearDown]
    public void TearDown()
    {
        SqliteConnection.ClearAllPools();
        if (File.Exists(_dbPath))
            File.Delete(_dbPath);
    }

    private static Receta Receta(string? animacion = null) => new()
    {
        Titulo = "Ice matcha de prueba",
        Ingredientes = [new Ingrediente { Nombre = "Leche", Cantidad = 100, Unidad = UnidadMedida.Mililitros }],
        Pasos =
        [
            new Paso { Orden = 1, Descripcion = "Poner hielos", Fase = FasePaso.Preparacion, Animacion = animacion },
            new Paso { Orden = 1, Descripcion = "Servir", Fase = FasePaso.Elaboracion }
        ]
    };

    [Test]
    public async Task CrearYEditar_GuardanLaAnimacion()
    {
        var creada = (await _repository.CreateAsync(Receta("ice-matcha/batir"))).Value;
        var leida = (await _repository.GetByIdAsync(creada.Id)).Value;
        leida.Pasos.Select(p => p.Animacion).Should().Equal("ice-matcha/batir", null);

        var cambiada = leida with { Pasos = [leida.Pasos[0] with { Animacion = null }, leida.Pasos[1] with { Animacion = "ice-matcha/servir" }] };
        (await _repository.UpdateAsync(creada.Id, cambiada)).IsSuccess.Should().BeTrue();

        (await _repository.GetByIdAsync(creada.Id)).Value.Pasos.Select(p => p.Animacion).Should().Equal(null, "ice-matcha/servir");
    }

    [Test]
    public async Task BaseDeDatosAntigua_AñadeAnimacionSinPerderDatos()
    {
        var creada = (await _repository.CreateAsync(Receta())).Value;
        await using (var conexion = new SqliteConnection(_connectionString))
        {
            await conexion.OpenAsync();
            var comando = conexion.CreateCommand();
            comando.CommandText = """ALTER TABLE "Pasos" DROP COLUMN "Animacion";""";
            await comando.ExecuteNonQueryAsync();
        }

        var receta = (await new RecetaEfRepository(_connectionString).GetByIdAsync(creada.Id)).Value;

        receta.Should().BeEquivalentTo(creada);
        receta.Pasos.Should().HaveCount(2).And.OnlyContain(p => p.Animacion == null);
    }

    [Test]
    public async Task RacionesModificables_SeGuardaYEnUnaBaseAntiguaEmpiezaApagado()
    {
        var creada = (await _repository.CreateAsync(Receta() with { RacionesModificables = true })).Value;
        (await _repository.GetByIdAsync(creada.Id)).Value.RacionesModificables.Should().BeTrue();

        await _repository.UpdateAsync(creada.Id, creada with { RacionesModificables = false });
        (await _repository.GetByIdAsync(creada.Id)).Value.RacionesModificables.Should().BeFalse();

        await using (var conexion = new SqliteConnection(_connectionString))
        {
            await conexion.OpenAsync();
            var comando = conexion.CreateCommand();
            comando.CommandText = """ALTER TABLE "Recetas" DROP COLUMN "RacionesModificables";""";
            await comando.ExecuteNonQueryAsync();
        }

        var antigua = (await new RecetaEfRepository(_connectionString).GetByIdAsync(creada.Id)).Value;
        antigua.Titulo.Should().Be(creada.Titulo);
        antigua.RacionesModificables.Should().BeFalse();
    }

    [TestCase(null, true)]
    [TestCase("", true)]
    [TestCase("ice-matcha/batir", true)]
    [TestCase("ice-matcha/no-existe", false)]
    [TestCase("../../otro/batir", false)]
    public void Validar_SoloAdmiteAnimacionesDelCatalogo(string? animacion, bool valida) =>
        new RecetaValidador().Validar(Receta(animacion)).IsSuccess.Should().Be(valida);

    [Test]
    public async Task Siembra_BaseVacia_SoloTieneLasRecetasAnimadas()
    {
        await using var contexto = new AppDbContext(_connectionString);
        await RecetaSeeder.SeedAsync(contexto);

        var titulos = (await _repository.GetAllAsync()).Select(r => r.Titulo);
        titulos.Should().BeEquivalentTo(RecetasAnimadas.Todas().Select(r => r.Titulo));
    }

    [Test]
    public void RecetasAnimadas_TienenPortadaYElArchivoExiste()
    {
        foreach (var receta in RecetasAnimadas.Todas())
        {
            RutaFoto.EsValida(receta.FotoUrl).Should().BeTrue($"{receta.Titulo} necesita portada");
            File.Exists(Path.Combine(CarpetaJs(), "..", "..", receta.FotoUrl.TrimStart('/'))).Should().BeTrue($"falta {receta.FotoUrl}");
        }
    }

    [Test]
    public async Task AñadirAnimadas_NoTocaLoQueHayNiSeRepite()
    {
        // Una receta propia con el mismo nombre no se confunde con la animada
        var titulo = RecetasAnimadas.Todas()[0].Titulo;
        var propia = (await _repository.CreateAsync(Receta() with { Titulo = titulo })).Value;

        for (var i = 0; i < 2; i++)
        {
            await using var contexto = new AppDbContext(_connectionString);
            await RecetaSeeder.AñadirAnimadasAsync(contexto);
        }

        (await _repository.GetAllAsync()).Should().HaveCount(1 + RecetasAnimadas.Todas().Count);
        (await _repository.GetByIdAsync(propia.Id)).Value.Should().BeEquivalentTo(propia);
    }

    [Test]
    public void RecetasAnimadas_SonValidasYTodoTieneDibujo()
    {
        foreach (var receta in RecetasAnimadas.Todas())
        {
            new RecetaValidador().Validar(receta).IsSuccess.Should().BeTrue(receta.Titulo);
            receta.AlergenosSinEspecificar().Should().BeFalse(receta.Titulo);
            receta.Trazas.Should().NotIntersectWith(receta.Alergenos, receta.Titulo);
            receta.Pasos.Should().OnlyContain(p => CatalogoAnimaciones.Existe(p.Animacion));

            var clave = CatalogoAnimaciones.RecetaDe(receta.Pasos[0].Animacion);
            receta.Ingredientes.Should().OnlyContain(i => CatalogoAnimaciones.DibujoIngrediente(clave, i.Nombre) != null);
            receta.Utensilios.Should().OnlyContain(u => CatalogoAnimaciones.DibujoUtensilio(clave, u) != null);

            // Se usan todas las animaciones de la receta, una vez cada una
            var delCatalogo = CatalogoAnimaciones.Todas.Select(a => a.Clave).Where(c => CatalogoAnimaciones.RecetaDe(c) == clave);
            receta.Pasos.Select(p => p.Animacion).Should().BeEquivalentTo(delCatalogo);
        }
    }

    [TestCase("Leche de avena", "ice-matcha/leche")]
    [TestCase("HIELOS", "ice-matcha/hielo")]
    [TestCase("Aguacate", null)]
    [TestCase("Canela", null)]
    public void DibujoIngrediente_SeBuscaPorPalabrasEnteras(string nombre, string? dibujo) =>
        CatalogoAnimaciones.DibujoIngrediente("ice-matcha", nombre).Should().Be(dibujo);

    [TestCase("Azúcar", "carrot-cake/azucar", false)]
    [TestCase("Azúcar para la crema", "carrot-cake/glas", true)]
    [TestCase("Piel de naranja, masa", "carrot-cake/naranja", false)]
    [TestCase("Piel de naranja, crema", "carrot-cake/naranja", true)]
    [TestCase("Nueces para la masa", "carrot-cake/nueces", false)]
    [TestCase("Nueces para decorar", "carrot-cake/mitades", true)]
    public void CarrotCake_DistingueLaMasaDeLaCrema(string nombre, string dibujo, bool aparte)
    {
        CatalogoAnimaciones.DibujoIngrediente("carrot-cake", nombre).Should().Be(dibujo);
        CatalogoAnimaciones.VaAparte("carrot-cake", nombre).Should().Be(aparte);
    }

    [TestCase("croissant-mixto", true)]
    [TestCase("croissant-plancha", true)]
    [TestCase("croissant-cheesegg", false)]
    public void Croissant_SeSirveEnBandejaMenosElCheeseggQueVaEnPlatoNegro(string clave, bool bandeja)
    {
        var croissant = RecetasAnimadas.Todas().Single(r => r.FotoUrl == $"/images/{clave}.webp");

        croissant.Utensilios.Contains("Bandeja ovalada de madera").Should().Be(bandeja);
        croissant.Utensilios.Contains("Tenedor").Should().Be(bandeja);
        croissant.Utensilios.Contains("Salamandra").Should().Be(bandeja);
        croissant.Utensilios.Contains("Plato negro").Should().Be(!bandeja);
        croissant.Ingredientes.Any(i => i.Nombre.StartsWith("Patatas")).Should().Be(clave == "croissant-mixto");
    }

    [TestCase("tostada-bombay")]
    [TestCase("croissant-cheesegg")]
    public void HuevoAlMicro_DiceLaPotencia(string clave) =>
        RecetasAnimadas.Todas().SelectMany(r => r.Pasos).Single(p => p.Animacion == $"{clave}/huevo")
            .Consejo.Should().Contain("100 %");

    [Test]
    public void TostadaBombay_LlevaUnaRebanadaYPlatoClaro()
    {
        var bombay = RecetasAnimadas.Todas().Single(r => r.Titulo == "Tostada Bombay");

        bombay.Ingredientes.Single(i => i.Nombre.StartsWith("Rebanada")).Cantidad.Should().Be(1);
        bombay.Ingredientes.Single(i => i.Nombre == "Aguacate").Cantidad.Should().Be(0.5m);
        bombay.Utensilios.Should().Contain("Plato blanco y gris claro").And.NotContain("Plato negro");
        CatalogoAnimaciones.DibujoUtensilio("tostada-bombay", "Cuchillo de punta redonda").Should().Be("tostada-bombay/untador");
        CatalogoAnimaciones.DibujoUtensilio("tostada-bombay", "Cuchillo para el aguacate").Should().Be("tostada-bombay/cuchillo");
        // El pan se tuesta lo primero, y el aceite va en el plato antes que la tostada
        bombay.Pasos.First().Animacion.Should().Be("tostada-bombay/tostar");
        bombay.Pasos.Last().Consejo.Should().StartWith("Riega un poco de aceite en el plato");
    }

    [TestCase("tostada-aguacate")]
    [TestCase("tostada-pesto-rosso")]
    [TestCase("tostada-hummus")]
    [TestCase("tostada-cacahuete")]
    public void Tostada_SeSirveEnSuPlatoSinBandeja(string clave)
    {
        var tostada = RecetasAnimadas.Todas().Single(r => r.FotoUrl == $"/images/{clave}.webp");

        tostada.Utensilios.Should().Contain(["Tostador", "Cuchillo de punta redonda", "Plato negro"]);
        tostada.Utensilios.Should().NotContain(u => u.Contains("Bandeja") || u.Contains("Tabla") || u.Contains("Servilleta") || u.Contains("Mantel") || u.Contains("Tenedor"));
        CatalogoAnimaciones.DibujoUtensilio(clave, "Tostador").Should().Be($"{clave}/tostador");
        CatalogoAnimaciones.DibujoUtensilio(clave, "Cuchillo de punta redonda").Should().Be($"{clave}/untador");
    }

    [Test]
    public void RellenoDeYorkYQueso_NoLlevaTomate()
    {
        var relleno = RecetasAnimadas.Todas().Single(r => r.Titulo == "Relleno de york y queso");

        relleno.Ingredientes.Should().NotContain(i => i.Nombre.Contains("omate"));
        relleno.Pasos.Should().NotContain(p => p.Consejo!.Contains("omate") || p.Animacion!.Contains("tomate"));
    }

    [TestCase("relleno-jamon-tomate")]
    [TestCase("relleno-york-queso")]
    [TestCase("relleno-pavo-queso")]
    [TestCase("relleno-salmon-queso")]
    [TestCase("relleno-caprese")]
    [TestCase("relleno-atun-mayonesa")]
    public void Relleno_SeSirveEnLaBandejaConPatatasServilletaYCuchillo(string clave)
    {
        var relleno = RecetasAnimadas.Todas().Single(r => r.Pasos[^1].Animacion == $"{clave}/servir");

        relleno.Ingredientes.Should().Contain(i => i.Nombre == "Mollete").And.Contain(i => i.Nombre.StartsWith("Patatas fritas de bolsa"));
        relleno.Utensilios.Should().Contain(["Bandeja ovalada de madera", "Mantel de papel de periódico", "Servilleta", "Cuchillo de mesa"]);
        relleno.Utensilios.Should().NotContain(u => u.Contains("Tenedor"));
        // El aceite va en el pan recién tostado, antes que el relleno
        relleno.Pasos[1].Animacion.Should().Be($"{clave}/tostar");
        relleno.Pasos[1].Consejo.Should().Contain("aceite en las dos caras interiores");
        relleno.Ingredientes.Should().Contain(i => i.Nombre.StartsWith("Aceite"));
        CatalogoAnimaciones.DibujoUtensilio(clave, "Cuchillo de mesa").Should().Be($"{clave}/cuchilloMesa");
        CatalogoAnimaciones.DibujoUtensilio(clave, "Tostador").Should().Be($"{clave}/tostador");
        CatalogoAnimaciones.DibujoUtensilio(clave, "Cuchillo de sierra").Should().Be($"{clave}/sierra");
    }

    [TestCase("carrot-cake", false)]
    [TestCase("cheesecake", false)]
    [TestCase("lemon-pie", true)]
    [TestCase("negro-borracho", true)]
    [TestCase("cookie-bizcocho", true)]
    [TestCase("juan-limon", true)]
    [TestCase("banana-bread", true)]
    [TestCase("cinnamon-roll", true)]
    public void Comida_SeSirveEnLaBandejaDeMadera(string receta, bool cuchillo)
    {
        var comida = RecetasAnimadas.Todas().Single(r => r.Pasos[^1].Animacion == $"{receta}/servir");

        comida.Utensilios.Should().Contain(["Bandeja ovalada de madera", "Servilleta", "Tenedor"]);
        comida.Utensilios.Contains("Cuchillo de mesa").Should().Be(cuchillo);
        CatalogoAnimaciones.DibujoUtensilio(receta, "Bandeja ovalada de madera").Should().Be($"{receta}/bandeja");
        if (cuchillo)
            CatalogoAnimaciones.DibujoUtensilio(receta, "Cuchillo de mesa").Should().Be($"{receta}/cuchilloMesa");
    }

    [TestCase("carrot-cake", "Crema y decoración")]
    [TestCase("negro-borracho", "Relleno y decoración")]
    [TestCase("juan-limon", "Cobertura")]
    [TestCase("banana-bread", "Para decorar")]
    [TestCase("cinnamon-roll", "Relleno y crema")]
    [TestCase("cheesecake", null)]
    public void TituloAparte_SoloLoTienenLasRecetasConIngredientesAparte(string receta, string? titulo) =>
        CatalogoAnimaciones.TituloAparte(receta).Should().Be(titulo);

    [Test]
    public void CinnamonRoll_SeCalientaSinFilmJustoAntesDeServir()
    {
        var receta = RecetasAnimadas.Todas().Single(r => r.Titulo == "Cinnamon roll");

        receta.Pasos[^2].Animacion.Should().Be("cinnamon-roll/calentar");
        receta.Pasos[^2].Consejo.Should().Contain("30 segundos en el microondas");
        receta.Pasos[^1].Animacion.Should().Be("cinnamon-roll/servir");
        CatalogoAnimaciones.DibujoUtensilio("cinnamon-roll", "Microondas").Should().Be("cinnamon-roll/micro");
    }

    [TestCase("Bloque de helado de nata", "milkshake/helado", false)]
    [TestCase("Nata en spray", "milkshake/nata", false)]
    [TestCase("Sirope de chocolate", "milkshake/chocolate", false)]
    [TestCase("Saborizante de vainilla", "milkshake/sirope", true)]
    public void Milkshake_DistingueLosSiropesYSoloEnseñaLosMlDelSabor(string nombre, string dibujo, bool enseñaCantidad)
    {
        CatalogoAnimaciones.DibujoIngrediente("milkshake", nombre).Should().Be(dibujo);
        CatalogoAnimaciones.EnseñaCantidad("milkshake", nombre).Should().Be(enseñaCantidad);
    }

    [TestCase("Blendtec", "smoothie/licuadora")]
    [TestCase("Jarra de la Blendtec", "smoothie/jarra")]
    public void Smoothie_DistingueLaBlendtecDeSuJarra(string nombre, string dibujo) =>
        CatalogoAnimaciones.DibujoUtensilio("smoothie", nombre).Should().Be(dibujo);

    [TestCase("Saborizante de chocolate", "ice-capuchino/chocolate", true)]
    [TestCase("Café", "ice-capuchino/cafe", true)]
    [TestCase("Leche", "ice-capuchino/leche", true)]
    [TestCase("Cacao en polvo", "ice-capuchino/cacao", false)]
    public void IceCapuchino_EnseñaLosMlDeLoQueVaEnLaJarra(string nombre, string dibujo, bool enseñaCantidad)
    {
        CatalogoAnimaciones.DibujoIngrediente("ice-capuchino", nombre).Should().Be(dibujo);
        CatalogoAnimaciones.EnseñaCantidad("ice-capuchino", nombre).Should().Be(enseñaCantidad);
    }

    [TestCase("Doble espresso", "frappe-latte/cafe", true)]
    [TestCase("Leche", "frappe-latte/leche", true)]
    [TestCase("Cucharadas de azúcar moreno", "frappe-latte/azucar", false)]
    public void FrappeLatte_EnseñaLosMlDelCafeYDeLaLeche(string nombre, string dibujo, bool enseñaCantidad)
    {
        CatalogoAnimaciones.DibujoIngrediente("frappe-latte", nombre).Should().Be(dibujo);
        CatalogoAnimaciones.EnseñaCantidad("frappe-latte", nombre).Should().Be(enseñaCantidad);
    }

    [TestCase("Saborizante de chai", "chai-latte-frio/sirope", false)]
    [TestCase("Leche", "chai-latte-frio/leche", true)]
    [TestCase("Canela en polvo", "chai-latte-frio/canela", false)]
    public void ChaiLatteFrio_SoloEnseñaLosMlDeLaLeche(string nombre, string dibujo, bool enseñaCantidad)
    {
        CatalogoAnimaciones.DibujoIngrediente("chai-latte-frio", nombre).Should().Be(dibujo);
        CatalogoAnimaciones.EnseñaCantidad("chai-latte-frio", nombre).Should().Be(enseñaCantidad);
    }

    [TestCase("Hielos", "ice-latte/hielo", false)]
    [TestCase("Leche, hasta 4/5 del vaso", "ice-latte/leche", false)]
    [TestCase("Doble espresso", "ice-latte/cafe", true)]
    public void IceLatte_EnseñaLosMlDelEspresso(string nombre, string dibujo, bool enseñaCantidad)
    {
        CatalogoAnimaciones.DibujoIngrediente("ice-latte", nombre).Should().Be(dibujo);
        CatalogoAnimaciones.EnseñaCantidad("ice-latte", nombre).Should().Be(enseñaCantidad);
    }

    [TestCase("Chocolate rallado", "ice-choco/chocolate", true)]
    [TestCase("Agua caliente", "ice-choco/agua", true)]
    [TestCase("Leche, hasta 4/5 del vaso", "ice-choco/leche", false)]
    public void IceChoco_EnseñaLosGramosYElAgua(string nombre, string dibujo, bool enseñaCantidad)
    {
        CatalogoAnimaciones.DibujoIngrediente("ice-choco", nombre).Should().Be(dibujo);
        CatalogoAnimaciones.EnseñaCantidad("ice-choco", nombre).Should().Be(enseñaCantidad);
    }

    [TestCase("Leche", "colacao-frio/leche", true)]
    [TestCase("Cucharadas de Colacao", "colacao-frio/colacao", false)]
    [TestCase("Punta de azúcar blanco", "colacao-frio/azucar", false)]
    public void ColacaoFrio_EnseñaLosMl(string nombre, string dibujo, bool enseñaCantidad)
    {
        CatalogoAnimaciones.DibujoIngrediente("colacao-frio", nombre).Should().Be(dibujo);
        CatalogoAnimaciones.EnseñaCantidad("colacao-frio", nombre).Should().Be(enseñaCantidad);
    }

    [TestCase("Matcha ceremonial", "matcha-latte/matcha")]
    [TestCase("Agua caliente", "matcha-latte/agua")]
    [TestCase("Leche (fresca)", "matcha-latte/leche")]
    public void MatchaLatte_EnseñaLasCantidades(string nombre, string dibujo)
    {
        CatalogoAnimaciones.DibujoIngrediente("matcha-latte", nombre).Should().Be(dibujo);
        CatalogoAnimaciones.EnseñaCantidad("matcha-latte", nombre).Should().BeTrue();
    }

    [TestCase("roibos-latte", "Cucharadas de roibos, colmadas", "roibos", false)]
    [TestCase("roibos-latte", "Leche (fresca)", "leche", true)]
    [TestCase("chai-latte", "Saborizante de chai", "sirope", true)]
    [TestCase("chai-latte", "Canela en polvo", "canela", false)]
    [TestCase("capuchino-canela", "Doble espresso (para el grande)", "cafe", true)]
    [TestCase("capuchino-canela", "Leche (para el grande)", "leche", true)]
    [TestCase("capuchino-chocolate", "Chocolate 70 %", "chocolate", false)]
    [TestCase("capuchino-chocolate", "Colacao", "colacao", false)]
    [TestCase("capuchino-sappore", "Saborizante al gusto (para el grande)", "sirope", true)]
    [TestCase("chocolate-caliente", "Chocolate rallado, y un poco para decorar", "chocolate", true)]
    [TestCase("chocolate-caliente", "Leche", "leche", true)]
    public void BebidasCalientes_EnseñanSoloLoQueSeMide(string receta, string nombre, string dibujo, bool enseñaCantidad)
    {
        CatalogoAnimaciones.DibujoIngrediente(receta, nombre).Should().Be($"{receta}/{dibujo}");
        CatalogoAnimaciones.EnseñaCantidad(receta, nombre).Should().Be(enseñaCantidad);
    }

    /// <summary>Los capuchinos se hacen en dos tamaños: se guarda el grande y los pasos dicen los dos.</summary>
    [TestCase("Capuchino canela")]
    [TestCase("Capuchino chocolate")]
    [TestCase("Capuchino sappore")]
    public void Capuchinos_DicenLasCantidadesDelSimpleYDelGrande(string titulo)
    {
        var receta = RecetasAnimadas.Todas().Single(r => r.Titulo == titulo);

        receta.Ingredientes.Single(i => i.Nombre.StartsWith("Leche")).Cantidad.Should().Be(300);
        receta.Pasos.Should().Contain(p => p.Animacion!.EndsWith("/cafe") && p.Consejo!.Contains("1 espresso") && p.Consejo!.Contains("2 espressos"));
        receta.Pasos.Should().Contain(p => p.Animacion!.EndsWith("/cremar") && p.Consejo!.Contains("150 ml") && p.Consejo!.Contains("300 ml"));
    }

    [TestCase("Trozo de helado de nata", "matchashake/helado", false)]
    [TestCase("Saborizante de matcha", "matchashake/sirope", true)]
    [TestCase("Leche", "matchashake/leche", true)]
    public void Matchashake_EnseñaLosMl(string nombre, string dibujo, bool enseñaCantidad)
    {
        CatalogoAnimaciones.DibujoIngrediente("matchashake", nombre).Should().Be(dibujo);
        CatalogoAnimaciones.EnseñaCantidad("matchashake", nombre).Should().Be(enseñaCantidad);
    }

    [TestCase("Leche, hasta 4/5 del vaso", "ice-caramel-latte/leche", false)]
    [TestCase("Saborizante salted caramel", "ice-caramel-latte/sirope", true)]
    [TestCase("Doble espresso", "ice-caramel-latte/cafe", true)]
    public void IceCaramelLatte_EnseñaLosMl(string nombre, string dibujo, bool enseñaCantidad)
    {
        CatalogoAnimaciones.DibujoIngrediente("ice-caramel-latte", nombre).Should().Be(dibujo);
        CatalogoAnimaciones.EnseñaCantidad("ice-caramel-latte", nombre).Should().Be(enseñaCantidad);
    }

    [TestCase("Tónica, hasta 4/5 del vaso", "espresso-tonic/tonica", false)]
    [TestCase("Rodaja de naranja", "espresso-tonic/naranja", false)]
    [TestCase("Doble espresso", "espresso-tonic/cafe", true)]
    public void EspressoTonic_EnseñaLosMl(string nombre, string dibujo, bool enseñaCantidad)
    {
        CatalogoAnimaciones.DibujoIngrediente("espresso-tonic", nombre).Should().Be(dibujo);
        CatalogoAnimaciones.EnseñaCantidad("espresso-tonic", nombre).Should().Be(enseñaCantidad);
    }

    [TestCase("Cucharadas de azúcar blanco", "shakerato/azucar", false)]
    [TestCase("Doble espresso", "shakerato/cafe", true)]
    [TestCase("Cacao en polvo", "shakerato/cacao", false)]
    public void Shakerato_EnseñaLosMl(string nombre, string dibujo, bool enseñaCantidad)
    {
        CatalogoAnimaciones.DibujoIngrediente("shakerato", nombre).Should().Be(dibujo);
        CatalogoAnimaciones.EnseñaCantidad("shakerato", nombre).Should().Be(enseñaCantidad);
    }

    [TestCase("cheesecake", "Galletas digestive", "galletas", false)]
    [TestCase("cheesecake", "Mantequilla", "mantequilla", false)]
    [TestCase("cheesecake", "Queso crema tipo Philadelphia", "queso", false)]
    [TestCase("cheesecake", "Vainilla líquida", "vainilla", false)]
    [TestCase("cheesecake", "Leche condensada", "condensada", false)]
    [TestCase("cheesecake", "Huevos", "huevos", false)]
    [TestCase("cheesecake", "Nata líquida", "nata", false)]
    [TestCase("cheesecake", "Dulce de leche", "dulce", false)]
    [TestCase("negro-borracho", "Azúcar glas para decorar", "glas", true)]
    [TestCase("negro-borracho", "Azúcar para el almíbar", "azucar", true)]
    [TestCase("negro-borracho", "Brandy", "brandy", true)]
    [TestCase("negro-borracho", "Agua", "agua", true)]
    [TestCase("negro-borracho", "Dulce de leche", "dulce", true)]
    [TestCase("negro-borracho", "Chocolate 70 %", "chocolate", false)]
    [TestCase("negro-borracho", "Harina", "harina", false)]
    [TestCase("negro-borracho", "Levadura", "levadura", false)]
    [TestCase("negro-borracho", "Pizca de sal", "sal", false)]
    [TestCase("negro-borracho", "Aceite", "aceite", false)]
    [TestCase("negro-borracho", "Yogur natural", "yogur", false)]
    [TestCase("negro-borracho", "Huevos", "huevos", false)]
    [TestCase("negro-borracho", "Azúcar", "azucar", false)]
    [TestCase("negro-borracho", "Mantequilla para el molde", "mantequilla", false)]
    [TestCase("tostada-pesto-rosso", "Rebanadas de pan de masa madre", "pan", false)]
    [TestCase("tostada-pesto-rosso", "Pesto rosso", "pesto", false)]
    [TestCase("tostada-pesto-rosso", "Tajín", "tajin", false)]
    [TestCase("tostada-pesto-rosso", "Sésamo negro", "sesamo", false)]
    [TestCase("tostada-pesto-rosso", "Tarro pequeño de sal del Himalaya", "sal", false)]
    [TestCase("tostada-pesto-rosso", "Trozo de lima", "lima", false)]
    [TestCase("tostada-tomate", "Mollete", "mollete", false)]
    [TestCase("tostada-tomate", "Tomate rallado", "tomate", false)]
    [TestCase("tostada-tomate", "Aceite (monodosis)", "aceite", false)]
    [TestCase("tostada-tomate", "Sal (monodosis)", "sal", false)]
    [TestCase("tostada-tomate", "Tarro pequeño de sal del Himalaya", "himalaya", false)]
    [TestCase("tostada-hummus", "Hummus", "hummus", false)]
    [TestCase("tostada-hummus", "Rúcula", "rucula", false)]
    [TestCase("tostada-hummus", "Arándanos", "arandanos", false)]
    [TestCase("tostada-hummus", "Queso feta", "feta", false)]
    [TestCase("tostada-hummus", "Pimentón", "pimenton", false)]
    [TestCase("tostada-hummus", "Aceite", "aceite", false)]
    [TestCase("tostada-cacahuete", "Crema de cacahuete", "cacahuete", false)]
    [TestCase("tostada-cacahuete", "Rodajas de plátano", "platano", false)]
    [TestCase("tostada-cacahuete", "Leche condensada", "condensada", false)]
    [TestCase("tostada-cacahuete", "Semillas de amapola", "amapola", false)]
    [TestCase("tostada-bombay", "Rebanada de pan de masa madre", "pan", false)]
    [TestCase("tostada-bombay", "Queso crema", "crema", false)]
    [TestCase("tostada-bombay", "Huevo", "huevo", false)]
    [TestCase("tostada-bombay", "Aguacate", "aguacate", false)]
    [TestCase("tostada-bombay", "Salsa Bombay", "salsa", false)]
    [TestCase("tostada-bombay", "Pizca de sal", "sal", false)]
    [TestCase("tostada-bombay", "Tajín", "tajin", false)]
    [TestCase("tostada-bombay", "Sésamo negro", "sesamo", false)]
    [TestCase("tostada-bombay", "Brotes de micromezclum", "brotes", false)]
    [TestCase("tostada-bombay", "Aceite", "aceite", false)]
    [TestCase("croissant-mixto", "Croissant", "croissant", false)]
    [TestCase("croissant-mixto", "Lonchas de jamón york", "york", false)]
    [TestCase("croissant-mixto", "Loncha de queso", "queso", false)]
    [TestCase("croissant-mixto", "Patatas fritas de bolsa", "patatas", false)]
    [TestCase("croissant-plancha", "Tarrina de mantequilla", "mantequilla", false)]
    [TestCase("croissant-plancha", "Tarrina de mermelada de melocotón", "mermelada", false)]
    [TestCase("croissant-cheesegg", "Croissants", "croissant", false)]
    [TestCase("croissant-cheesegg", "Lonchas de queso", "queso", false)]
    [TestCase("croissant-cheesegg", "Tarrina de aguacate", "aguacate", false)]
    [TestCase("croissant-cheesegg", "Huevo", "huevo", false)]
    [TestCase("croissant-cheesegg", "Pizca de sal", "sal", false)]
    [TestCase("croissant-cheesegg", "Salsa Bombay", "salsa", false)]
    [TestCase("croissant-cheesegg", "Tajín", "tajin", false)]
    [TestCase("croissant-cheesegg", "Sésamo negro", "sesamo", false)]
    [TestCase("relleno-jamon-tomate", "Mollete", "mollete", false)]
    [TestCase("relleno-jamon-tomate", "Tomate rallado", "tomate", false)]
    [TestCase("relleno-jamon-tomate", "Lonchas de jamón", "jamon", false)]
    [TestCase("relleno-jamon-tomate", "Aceite", "aceite", false)]
    [TestCase("relleno-jamon-tomate", "Patatas fritas de bolsa", "patatas", false)]
    [TestCase("relleno-jamon-tomate", "Toque de sal", "sal", false)]
    [TestCase("relleno-york-queso", "Lonchas de jamón york", "york", false)]
    [TestCase("relleno-york-queso", "Loncha de queso", "queso", false)]
    [TestCase("relleno-pavo-queso", "Queso de untar", "crema", false)]
    [TestCase("relleno-pavo-queso", "Lonchas de pavo", "pavo", false)]
    [TestCase("relleno-pavo-queso", "Toque de sal", "sal", false)]
    [TestCase("relleno-salmon-queso", "Paquete de salmón ahumado al vacío", "salmon", false)]
    [TestCase("relleno-salmon-queso", "Queso de untar", "crema", false)]
    [TestCase("relleno-salmon-queso", "Toque de sal", "sal", false)]
    [TestCase("relleno-caprese", "Lonchas de queso", "queso", false)]
    [TestCase("relleno-caprese", "Rodajas de tomate", "tomate", false)]
    [TestCase("relleno-caprese", "Rúcula", "rucula", false)]
    [TestCase("relleno-caprese", "Pesto rosso", "pesto", false)]
    [TestCase("relleno-atun-mayonesa", "Lata de atún", "atun", false)]
    [TestCase("relleno-atun-mayonesa", "Cucharada colmada de mayonesa", "mayonesa", false)]
    [TestCase("relleno-atun-mayonesa", "Aceite", "aceite", false)]
    [TestCase("cookie-bizcocho", "Harina", "harina", false)]
    [TestCase("cookie-bizcocho", "Levadura", "levadura", false)]
    [TestCase("cookie-bizcocho", "Pizca de sal", "sal", false)]
    [TestCase("cookie-bizcocho", "Aceite", "aceite", false)]
    [TestCase("cookie-bizcocho", "Vainilla líquida", "vainilla", false)]
    [TestCase("cookie-bizcocho", "Yogur", "yogur", false)]
    [TestCase("cookie-bizcocho", "Azúcar", "azucar", false)]
    [TestCase("cookie-bizcocho", "Huevos", "huevos", false)]
    [TestCase("cookie-bizcocho", "Tableta de chocolate", "chocolate", false)]
    [TestCase("juan-limon", "Limones, piel y zumo", "limones", false)]
    [TestCase("juan-limon", "Huevos", "huevos", false)]
    [TestCase("juan-limon", "Azúcar blanco", "azucar", false)]
    [TestCase("juan-limon", "Aceite", "aceite", false)]
    [TestCase("juan-limon", "Leche condensada", "leche", false)]
    [TestCase("juan-limon", "Harina", "harina", false)]
    [TestCase("juan-limon", "Cucharadas de amapola", "amapola", false)]
    [TestCase("juan-limon", "Levadura", "levadura", false)]
    [TestCase("juan-limon", "Pizca de sal", "sal", false)]
    [TestCase("juan-limon", "Mantequilla para el molde", "mantequilla", false)]
    [TestCase("juan-limon", "Azúcar glas", "glas", true)]
    [TestCase("juan-limon", "Zumo de limón", "zumo", true)]
    [TestCase("juan-limon", "Amapola para decorar", "amapola", true)]
    [TestCase("banana-bread", "Plátanos muy maduros", "platanos", false)]
    [TestCase("banana-bread", "Azúcar moreno", "moreno", false)]
    [TestCase("banana-bread", "Semillas de lino", "lino", false)]
    [TestCase("banana-bread", "Aceite", "aceite", false)]
    [TestCase("banana-bread", "Vainilla", "vainilla", false)]
    [TestCase("banana-bread", "Harina", "harina", false)]
    [TestCase("banana-bread", "Canela", "canela", false)]
    [TestCase("banana-bread", "Cucharada de amapola", "amapola", false)]
    [TestCase("banana-bread", "Cucharada de copos de avena", "avena", false)]
    [TestCase("banana-bread", "Levadura", "levadura", false)]
    [TestCase("banana-bread", "Pizca de sal", "sal", false)]
    [TestCase("banana-bread", "Nueces partidas", "nueces", false)]
    [TestCase("banana-bread", "Aceite para el molde", "aceite", false)]
    [TestCase("banana-bread", "Amapola para decorar", "amapola", true)]
    [TestCase("banana-bread", "Nueces para decorar, muy picadas", "picadas", true)]
    [TestCase("cinnamon-roll", "Harina de trigo", "trigo", false)]
    [TestCase("cinnamon-roll", "Harina de fuerza", "fuerza", false)]
    [TestCase("cinnamon-roll", "Azúcar", "azucar", false)]
    [TestCase("cinnamon-roll", "Pizca de sal", "sal", false)]
    [TestCase("cinnamon-roll", "Leche templada", "leche", false)]
    [TestCase("cinnamon-roll", "Vainilla", "vainilla", false)]
    [TestCase("cinnamon-roll", "Bloques pequeños de levadura fresca", "levadura", false)]
    [TestCase("cinnamon-roll", "Mantequilla en pomada", "pomada", false)]
    [TestCase("cinnamon-roll", "Huevos", "huevos", false)]
    [TestCase("cinnamon-roll", "Aceite para el bol", "aceite", false)]
    [TestCase("cinnamon-roll", "Mantequilla para el relleno, en pomada", "pomada", true)]
    [TestCase("cinnamon-roll", "Saborizante de chai", "chai", true)]
    [TestCase("cinnamon-roll", "Panela", "panela", true)]
    [TestCase("cinnamon-roll", "Canela, y un toque al servir", "canela", true)]
    [TestCase("cinnamon-roll", "Manzanas", "manzanas", true)]
    [TestCase("cinnamon-roll", "Huevo para pintar", "huevo", true)]
    [TestCase("cinnamon-roll", "Queso de untar", "queso", true)]
    [TestCase("cinnamon-roll", "Azúcar para la crema", "azucar", true)]
    [TestCase("cinnamon-roll", "Saborizante de galleta", "galleta", true)]
    public void Tartas_CadaIngredienteTieneSuDibujo(string receta, string nombre, string dibujo, bool aparte)
    {
        CatalogoAnimaciones.DibujoIngrediente(receta, nombre).Should().Be($"{receta}/{dibujo}");
        CatalogoAnimaciones.VaAparte(receta, nombre).Should().Be(aparte);
    }

    [Test]
    public void Catalogo_TodoEstaDibujadoEnJavaScript()
    {
        foreach (var grupo in CatalogoAnimaciones.Todas.Select(a => (a.Clave, Forma: @"'?:\{f:"))
                     .Concat(CatalogoAnimaciones.Dibujos.Select(d => (Clave: d, Forma: @"'?\s*[:=]")))
                     .GroupBy(x => x.Clave.Split('/')[0]))
        {
            var js = File.ReadAllText(Path.Combine(CarpetaJs(), $"{grupo.Key}.js"));
            foreach (var (clave, forma) in grupo)
                Regex.IsMatch(js, $@"[\s,.']{Regex.Escape(clave.Split('/')[1])}{forma}").Should().BeTrue($"{clave} tiene que estar en {grupo.Key}.js");
        }
    }

    /// <summary>Un degradado que falta no da error: la pieza sale negra o transparente.</summary>
    [Test]
    public void RecetasPintadas_TodosSusDegradadosExisten()
    {
        var piezas = File.ReadAllText(Path.Combine(CarpetaJs(), "tostada-pintada.js"));
        var definidos = Regex.Matches(piezas, @"(?:lineal|radial)\('(\w+)'").Select(m => m.Groups[1].Value).ToList();
        var usados = Directory.GetFiles(CarpetaJs(), "*.js")
            .SelectMany(f => Regex.Matches(File.ReadAllText(f), @"\bG\('(\w+)'\)|\bloncha\('(\w+)'|\bpliegues\([^,]+,'(\w+)'|\bgajo\('[^']+','(\w+)'|\btarrinaPlana\('(\w+)'"))
            .Select(m => m.Groups.Values.Skip(1).First(g => g.Success).Value).ToList();

        definidos.Should().NotBeEmpty().And.OnlyHaveUniqueItems();
        usados.Should().NotBeEmpty().And.BeSubsetOf(definidos);
    }

    [TestCase("Banana bread", 8)]
    [TestCase("Cookie bizcocho", 8)]
    [TestCase("Juan de limón", 8)]
    [TestCase("Negro borracho", 10)]
    public void Bizcochos_RacionesQueSalen(string titulo, int raciones) =>
        RecetasAnimadas.Todas().Single(r => r.Titulo == titulo).Raciones.Should().Be(raciones);

    private static string CarpetaJs([CallerFilePath] string esteArchivo = "") =>
        Path.Combine(Path.GetDirectoryName(esteArchivo)!, "..", "..", "RecetarioCafeteria.Blazor", "wwwroot", "js", "animaciones");
}
