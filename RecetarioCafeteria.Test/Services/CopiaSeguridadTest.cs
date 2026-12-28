using FluentAssertions;
using Microsoft.Data.Sqlite;
using RecetarioCafeteria.Back.Models;
using RecetarioCafeteria.Back.Repositories.Recetas.EfCore;
using RecetarioCafeteria.Back.Services.Copias;

namespace RecetarioCafeteria.Test.Services;

[TestFixture]
public class CopiaSeguridadTest
{
    private static readonly DateOnly Hoy = new(2026, 12, 22);

    private string _carpeta = null!;
    private string _conexion = null!;
    private CopiaSeguridad _copias = null!;

    [SetUp]
    public void SetUp()
    {
        _carpeta = Directory.CreateTempSubdirectory("copias-test-").FullName;
        _conexion = $"Data Source={Path.Combine(_carpeta, "recetario.db")};Pooling=False";
        _copias = new CopiaSeguridad(_conexion);
    }

    [TearDown]
    public void TearDown()
    {
        SqliteConnection.ClearAllPools();
        Directory.Delete(_carpeta, recursive: true);
    }

    private async Task CrearRecetaAsync(string titulo) =>
        (await new RecetaEfRepository(_conexion).CreateAsync(new Receta { Titulo = titulo })).IsSuccess.Should().BeTrue();

    [Test]
    public async Task Copia_SePuedeAbrirYTieneLasRecetas()
    {
        await CrearRecetaAsync("Carrot Cake");

        var ruta = await _copias.CopiarSiFaltaAsync(Hoy);

        ruta.Should().Be(Path.Combine(_carpeta, "copias-recetario", "recetario-2026-12-22.db"));
        var recetas = await new RecetaEfRepository($"Data Source={ruta};Pooling=False").GetAllAsync();
        recetas.Select(r => r.Titulo).Should().Equal("Carrot Cake");
    }

    [Test]
    public async Task DosBasesEnLaMismaCarpeta_NoSeBorranLasCopias()
    {
        await CrearRecetaAsync("Carrot Cake");
        var formacion = new CopiaSeguridad(_conexion, prefijo: "formacion-");
        await formacion.CopiarSiFaltaAsync(Hoy.AddDays(-1));

        for (var i = 0; i <= CopiaSeguridad.CopiasGuardadas; i++)
            await _copias.CopiarSiFaltaAsync(Hoy.AddDays(i));

        var copias = Directory.GetFiles(_copias.Carpeta).Select(Path.GetFileName).ToList();
        copias.Should().Contain("formacion-2026-12-21.db");
        copias.Count(c => c!.StartsWith("recetario-")).Should().Be(CopiaSeguridad.CopiasGuardadas);
    }

    [Test]
    public async Task ElMismoDia_NoRepiteLaCopia()
    {
        await CrearRecetaAsync("Una");
        await _copias.CopiarSiFaltaAsync(Hoy);

        (await _copias.CopiarSiFaltaAsync(Hoy)).Should().BeNull();
        (await _copias.CopiarSiFaltaAsync(Hoy.AddDays(1))).Should().NotBeNull();
    }

    [Test]
    public async Task Guarda14Copias_YRespetaLosDemasArchivos()
    {
        await CrearRecetaAsync("Una");
        Directory.CreateDirectory(_copias.Carpeta);
        var ajeno = Path.Combine(_copias.Carpeta, "recetario-antes-de-navidad.db");
        await File.WriteAllTextAsync(ajeno, "mío");

        for (var i = 0; i < 17; i++)
            await _copias.CopiarSiFaltaAsync(Hoy.AddDays(i));

        File.Exists(ajeno).Should().BeTrue();
        var copias = Directory.GetFiles(_copias.Carpeta).Where(f => f != ajeno).Select(Path.GetFileName).Order().ToList();
        copias.Should().HaveCount(CopiaSeguridad.CopiasGuardadas);
        copias.First().Should().Be("recetario-2026-12-25.db");
        copias.Last().Should().Be("recetario-2027-01-07.db");
    }

    [Test]
    public async Task SiNoHayBase_FallaSinCrearUnaVaciaNiDejarRestos()
    {
        var copiar = () => _copias.CopiarSiFaltaAsync(Hoy);

        await copiar.Should().ThrowAsync<SqliteException>();
        Directory.GetFiles(_carpeta, "*", SearchOption.AllDirectories).Should().BeEmpty();
    }

    [Test]
    public async Task CarpetaConfigurada_SeUsaEsa()
    {
        await CrearRecetaAsync("Una");
        var usb = Path.Combine(_carpeta, "usb");

        var ruta = await new CopiaSeguridad(_conexion, usb).CopiarSiFaltaAsync(Hoy);

        Path.GetDirectoryName(ruta).Should().Be(usb);
    }
}
