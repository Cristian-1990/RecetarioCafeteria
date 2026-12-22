using FluentAssertions;
using RecetarioCafeteria.Back.Models;
using RecetarioCafeteria.Back.Repositories.Presentaciones.EfCore;
using RecetarioCafeteria.Back.Repositories.Recetas.EfCore;

namespace RecetarioCafeteria.Test.Repositories;

/// <summary>Con la base de datos caída, guardar o borrar devuelve un error en vez de lanzar una excepción.</summary>
[TestFixture]
public class BaseCaidaTest
{
    private static readonly string Conexion = $"Data Source={Path.Combine(Path.GetTempPath(), $"no-existe-{Guid.NewGuid()}", "x.db")}";

    [Test]
    public async Task Recetas_DevuelvenFailure()
    {
        var repository = new RecetaEfRepository(Conexion);

        (await repository.CreateAsync(new Receta())).IsFailure.Should().BeTrue();
        (await repository.UpdateAsync(1, new Receta())).IsFailure.Should().BeTrue();
        (await repository.DeleteAsync(1)).IsFailure.Should().BeTrue();
    }

    [Test]
    public async Task Presentaciones_DevuelvenFailure()
    {
        var repository = new PresentacionEfRepository(Conexion);

        (await repository.CreateAsync(new Presentacion())).IsFailure.Should().BeTrue();
        (await repository.UpdateAsync(1, new Presentacion())).IsFailure.Should().BeTrue();
    }
}
