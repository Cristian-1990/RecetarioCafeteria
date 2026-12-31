using CSharpFunctionalExtensions;
using FluentAssertions;
using Microsoft.EntityFrameworkCore;
using RecetarioCafeteria.Back.Errors.Common;
using RecetarioCafeteria.Back.Formacion.Dto;
using RecetarioCafeteria.Back.Formacion.Entity;
using RecetarioCafeteria.Back.Formacion.Errors;
using RecetarioCafeteria.Back.Formacion.Models;
using RecetarioCafeteria.Back.Formacion.Services;

namespace RecetarioCafeteria.Test.Formacion;

/// <summary>Con Identity y SQLite de verdad: lo que importa es lo que acaba guardado.</summary>
[TestFixture]
public class TrabajadorServiceTest
{
    private AppFormacion _app = null!;

    [SetUp]
    public async Task SetUp() => _app = await AppFormacion.ArrancarAsync();

    [TearDown]
    public async Task TearDown() => await _app.DisposeAsync();

    private Task<Result<TrabajadorResponse, DomainError>> CrearAsync(string alias, string contrasena) =>
        _app.ConAsync((ITrabajadorService s) => s.CreateAsync(new CrearTrabajadorRequest(alias, contrasena)));

    /// <summary>Quitar el rol, desactivar o dar de baja: las tres formas de perder a un Admin.</summary>
    [TestFixture]
    public class PerderAUnAdmin : TrabajadorServiceTest
    {
        private static readonly Func<ITrabajadorService, string, Task<Result<TrabajadorResponse, DomainError>>>[] FormasDeQuitarlo =
        [
            (s, id) => s.UpdateAsync(id, new EditarTrabajadorRequest("Lucía", Rol.Encargado, Activo: true)),
            (s, id) => s.UpdateAsync(id, new EditarTrabajadorRequest("Lucía", Rol.Admin, Activo: false)),
            (s, id) => s.DeleteAsync(id)
        ];

        [Test]
        public async Task ElUltimoAdmin_NoSePuedeQuitar([Values(0, 1, 2)] int forma)
        {
            // Arrange: otro Admin desactivado no cuenta, porque no puede entrar
            var lucia = await _app.CrearAsync("Lucía", Rol.Admin);
            var marcos = await _app.CrearAsync("Marcos", Rol.Admin);
            await _app.ConAsync((ITrabajadorService s) =>
                s.UpdateAsync(marcos.Id, new EditarTrabajadorRequest("Marcos", Rol.Admin, Activo: false)));

            // Act
            var resultado = await _app.ConAsync((ITrabajadorService s) => FormasDeQuitarlo[forma](s, lucia.Id));

            // Assert
            resultado.Error.Should().Be(TrabajadorErrors.UltimoAdmin());
            (await _app.ConAsync((ITrabajadorService s) => s.GetByIdAsync(lucia.Id))).Value.Should().Be(lucia);
        }

        [Test]
        public async Task SiHayOtroAdmin_SiSePuedeQuitar([Values(0, 1, 2)] int forma)
        {
            var lucia = await _app.CrearAsync("Lucía", Rol.Admin);
            await _app.CrearAsync("Marcos", Rol.Admin);

            var resultado = await _app.ConAsync((ITrabajadorService s) => FormasDeQuitarlo[forma](s, lucia.Id));

            resultado.IsSuccess.Should().BeTrue();
        }
    }

    [TestFixture]
    public class CasosPositivos : TrabajadorServiceTest
    {
        [TestCase("Lucía")]
        [TestCase("María José")]
        [TestCase("Ñ. García-2")]
        public async Task CreateAsync_NombreNormal_EmpiezaActivoYDeAprendiz(string alias)
        {
            // Act
            var resultado = await CrearAsync($" {alias} ", AppFormacion.Clave);

            // Assert
            resultado.IsSuccess.Should().BeTrue();
            var guardados = await _app.ConAsync((ITrabajadorService s) => s.GetAllAsync());
            guardados.Should().Equal(new TrabajadorResponse(
                resultado.Value.Id, alias, NivelMaestria.Aprendiz, Rol.Trabajador, Activo: true, Bloqueado: false));
        }

        [Test]
        public async Task CreateAsync_GuardaLaHuellaYNoLaContrasena()
        {
            // Act
            await CrearAsync("Lucía", AppFormacion.Clave);
            await CrearAsync("Marcos", AppFormacion.Clave);

            // Assert
            var huellas = await _app.ConAsync((FormacionDbContext c) => c.Users.Select(u => u.PasswordHash!).ToListAsync());
            huellas.Should().OnlyHaveUniqueItems("dos contraseñas iguales no deben notarse en la base");
            huellas.Should().NotContain(h => h.Contains(AppFormacion.Clave));
        }

        [Test]
        public async Task UpdateAsync_CambiaNombreYActivo()
        {
            // Arrange
            var creada = await _app.CrearAsync();

            // Act
            var resultado = await _app.ConAsync((ITrabajadorService s) =>
                s.UpdateAsync(creada.Id, new EditarTrabajadorRequest("Lucía B.", Rol.Trabajador, Activo: false)));

            // Assert
            resultado.IsSuccess.Should().BeTrue();
            var guardada = await _app.ConAsync((ITrabajadorService s) => s.GetByIdAsync(creada.Id));
            guardada.Value.Should().Be(creada with { Alias = "Lucía B.", Activo = false });
        }
    }

    [TestFixture]
    public class CasosNegativos : TrabajadorServiceTest
    {
        [TestCase("")]
        [TestCase("L")]
        [TestCase("<b>Lucía</b>")]
        [TestCase("-Lucía")]
        [TestCase("Un nombre que pasa de treinta letras")]
        public async Task CreateAsync_NombreNoValido_NoGuarda(string alias)
        {
            // Act
            var resultado = await CrearAsync(alias, AppFormacion.Clave);

            // Assert
            resultado.Error.Should().BeOfType<TrabajadorError.Validation>();
            (await _app.ConAsync((ITrabajadorService s) => s.GetAllAsync())).Should().BeEmpty();
        }

        [Test]
        public async Task CreateAsync_NombreRepetido_AvisaEnEspanol()
        {
            // Arrange
            await _app.CrearAsync("Lucía");

            // Act
            var resultado = await CrearAsync("lucía", AppFormacion.Clave);

            // Assert
            resultado.Error.Message.Should().Be("Ya hay un trabajador con ese nombre.");
        }

        [TestCase("Corta1", "La contraseña debe tener al menos 8 caracteres.")]
        [TestCase("molinillo7", "La contraseña debe llevar alguna mayúscula.")]
        [TestCase("MOLINILLO7", "La contraseña debe llevar alguna minúscula.")]
        [TestCase("Molinillo", "La contraseña debe llevar algún número.")]
        public async Task CreateAsync_ContrasenaFloja_AvisaEnEspanol(string contrasena, string aviso)
        {
            // Act
            var resultado = await CrearAsync("Lucía", contrasena);

            // Assert
            resultado.Error.Message.Should().Be(aviso);
        }

        [Test]
        public async Task SiNoExiste_DevuelveNotFound()
        {
            // Act
            var edicion = await _app.ConAsync((ITrabajadorService s) =>
                s.UpdateAsync("nadie", new EditarTrabajadorRequest("Lucía", Rol.Trabajador, true)));
            var contrasena = await _app.ConAsync((ITrabajadorService s) => s.ResetPasswordAsync("nadie", AppFormacion.Clave));

            // Assert
            edicion.Error.Should().BeOfType<TrabajadorError.NotFound>();
            contrasena.Error.Should().BeOfType<TrabajadorError.NotFound>();
        }

        [Test]
        public void LaPeticionDeAlta_NoEnsenaLaContrasenaAlPasarlaATexto() =>
            new CrearTrabajadorRequest("Lucía", AppFormacion.Clave).ToString()
                .Should().NotContain(AppFormacion.Clave).And.NotContain("Lucía");
    }

    [Test]
    public async Task LasMigracionesEstanAlDia() =>
        (await _app.ConAsync((FormacionDbContext c) => Task.FromResult(c.Database.HasPendingModelChanges())))
            .Should().BeFalse("si cambia una entidad hay que crear su migración");

    [Test]
    public void LaBaseDeLaFormacion_VaJuntoALaDelRecetarioYEsOtroArchivo()
    {
        var carpeta = Path.Combine(Path.GetTempPath(), "datos");

        FormacionDbContext.ConexionJuntoA($"Data Source={Path.Combine(carpeta, "recetario.db")}")
            .Should().Be($"Data Source={Path.Combine(carpeta, "formacion.db")}");
    }
}
