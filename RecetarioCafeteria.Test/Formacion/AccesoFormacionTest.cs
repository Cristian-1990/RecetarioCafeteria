using System.Net;
using System.Security.Claims;
using FluentAssertions;
using Microsoft.AspNetCore.Components.Authorization;
using Microsoft.AspNetCore.Identity;
using Microsoft.Extensions.DependencyInjection;
using Microsoft.Extensions.Logging.Abstractions;
using RecetarioCafeteria.Back.Formacion.Dto;
using RecetarioCafeteria.Back.Formacion.Entity;
using RecetarioCafeteria.Back.Formacion.Models;
using RecetarioCafeteria.Back.Formacion.Services;
using RecetarioCafeteria.Blazor.Formacion.Seguridad;
using RecetarioCafeteria.Blazor.Seguridad;

namespace RecetarioCafeteria.Test.Formacion;

/// <summary>Entra por HTTP de verdad, con cookies, como lo haría una tablet o un móvil.</summary>
[TestFixture]
public class AccesoFormacionTest
{
    private const string Rechazado = "/formacion/entrar?error=datos&volver=%2Fformacion";
    private const string Bloqueado = "/formacion/entrar?error=bloqueado&volver=%2Fformacion";

    private AppFormacion _app = null!;
    private HttpClient _navegador = null!;
    private TrabajadorResponse _lucia = null!;

    [SetUp]
    public async Task SetUp()
    {
        _app = await AppFormacion.ArrancarAsync();
        _navegador = _app.Navegador();
        _lucia = await _app.CrearAsync();
    }

    [TearDown]
    public async Task TearDown()
    {
        _navegador.Dispose();
        await _app.DisposeAsync();
    }

    private async Task<bool> PuedeAsync(string pagina) =>
        (await _navegador.GetAsync(pagina)).StatusCode == HttpStatusCode.OK;

    private Task DesactivarAsync() => _app.ConAsync((ITrabajadorService s) =>
        s.UpdateAsync(_lucia.Id, new EditarTrabajadorRequest(_lucia.Alias, _lucia.Rol, Activo: false)));

    [TestFixture]
    public class CasosPositivos : AccesoFormacionTest
    {
        [TestCase("Lucía")]
        [TestCase(" lucía ")]
        public async Task ConSuContrasena_EntraEnLaFormacion(string nombre)
        {
            // Act
            var destino = await AppFormacion.EntrarAsync(_navegador, nombre, AppFormacion.Clave);

            // Assert
            destino.Should().Be("/formacion");
            (await PuedeAsync("/jugar")).Should().BeTrue();
        }

        [Test]
        public async Task ConLasDosEntradas_ValenLasDosALaVez()
        {
            // Act
            await AppFormacion.PonerPinAsync(_navegador);
            await AppFormacion.EntrarAsync(_navegador, "Lucía", AppFormacion.Clave);

            // Assert
            (await PuedeAsync("/usuarios")).Should().BeTrue();
            (await PuedeAsync("/jugar")).Should().BeTrue();
        }

        [Test]
        public async Task AlSalir_SeCierraSoloLaSesionDelTrabajador()
        {
            // Arrange
            await AppFormacion.PonerPinAsync(_navegador);
            await AppFormacion.EntrarAsync(_navegador, "Lucía", AppFormacion.Clave);

            // Act
            await AppFormacion.EnviarAsync(_navegador, "/formacion/sesion/salir");

            // Assert
            (await PuedeAsync("/jugar")).Should().BeFalse();
            (await PuedeAsync("/usuarios")).Should().BeTrue();
        }

        [TestCase(Rol.Trabajador, false, false)]
        [TestCase(Rol.Encargado, true, false)]
        [TestCase(Rol.Admin, true, true)]
        public async Task CadaRol_AbreLoSuyoYLoDeLosAnteriores(Rol rol, bool edita, bool gestionaUsuarios)
        {
            // Arrange
            await _app.CrearAsync("Marcos", rol);

            // Act
            await AppFormacion.EntrarAsync(_navegador, "Marcos", AppFormacion.Clave);

            // Assert
            (await PuedeAsync("/jugar")).Should().BeTrue();
            (await PuedeAsync("/editar")).Should().Be(edita);
            (await PuedeAsync("/sin-politica")).Should().Be(edita, "olvidar la política no puede abrir la página a todos");
            (await PuedeAsync("/usuarios")).Should().Be(gestionaUsuarios);
        }

        [Test]
        public async Task CambiarLaContrasena_QuitaElBloqueoYLaAntiguaDejaDeValer()
        {
            // Arrange
            for (var i = 0; i < AccesoFormacion.IntentosAntesDeBloquear; i++)
                await AppFormacion.EntrarAsync(_navegador, "Lucía", "Equivocada1");

            // Act
            var cambio = await _app.ConAsync((ITrabajadorService s) => s.ResetPasswordAsync(_lucia.Id, "Cafetera9"));

            // Assert
            cambio.IsSuccess.Should().BeTrue();
            (await AppFormacion.EntrarAsync(_navegador, "Lucía", AppFormacion.Clave)).Should().Be(Rechazado);
            (await AppFormacion.EntrarAsync(_navegador, "Lucía", "Cafetera9")).Should().Be("/formacion");
        }
    }

    [TestFixture]
    public class CasosNegativos : AccesoFormacionTest
    {
        [Test]
        public async Task UnTrabajador_NoPuedeEditarRecetasYSeLeExplica()
        {
            // Act
            await AppFormacion.EntrarAsync(_navegador, "Lucía", AppFormacion.Clave);
            var respuesta = await _navegador.GetAsync("/editar");

            // Assert
            respuesta.StatusCode.Should().Be(HttpStatusCode.Redirect);
            respuesta.Headers.Location!.OriginalString.Should().Be("/formacion/entrar?error=permiso&volver=%2Feditar");
        }

        [TestCase("/editar")]
        [TestCase("/usuarios")]
        public async Task SinEntrar_SePideElUsuario(string pagina)
        {
            var respuesta = await _navegador.GetAsync(pagina);

            respuesta.Headers.Location!.PathAndQuery.Should().Be($"/formacion/entrar?volver={Uri.EscapeDataString(pagina)}");
        }

        [Test]
        public async Task ConElPin_SoloSeGestionanUsuarios()
        {
            // Act
            await AppFormacion.PonerPinAsync(_navegador);

            // Assert
            (await PuedeAsync("/usuarios")).Should().BeTrue();
            (await PuedeAsync("/editar")).Should().BeFalse();
        }

        [Test]
        public async Task AlCambiarElRol_SeCierraLaSesionAbierta()
        {
            // Arrange
            var marcos = await _app.CrearAsync("Marcos", Rol.Encargado);
            await AppFormacion.EntrarAsync(_navegador, "Marcos", AppFormacion.Clave);

            // Act
            await _app.ConAsync((ITrabajadorService s) =>
                s.UpdateAsync(marcos.Id, new EditarTrabajadorRequest("Marcos", Rol.Trabajador, Activo: true)));

            // Assert
            (await PuedeAsync("/editar")).Should().BeFalse();
            (await PuedeAsync("/jugar")).Should().BeFalse();
        }

        [Test]
        public async Task ConElPin_NoSeJuegaComoTrabajador()
        {
            // Act
            await AppFormacion.PonerPinAsync(_navegador);
            var respuesta = await _navegador.GetAsync("/jugar");

            // Assert
            respuesta.Headers.Location!.PathAndQuery.Should().Be("/formacion/entrar?volver=%2Fjugar");
        }

        [Test]
        public async Task AlQuintoFallo_SeBloqueaAunqueLaContrasenaSeaBuena()
        {
            // Act
            var respuestas = new List<string>();
            for (var i = 0; i < AccesoFormacion.IntentosAntesDeBloquear; i++)
                respuestas.Add(await AppFormacion.EntrarAsync(_navegador, "Lucía", "Equivocada1"));
            var conLaBuena = await AppFormacion.EntrarAsync(_navegador, "Lucía", AppFormacion.Clave);

            // Assert
            respuestas.Should().Equal(Rechazado, Rechazado, Rechazado, Rechazado, Bloqueado);
            conLaBuena.Should().Be(Bloqueado);
            var lucia = await _app.ConAsync((ITrabajadorService s) => s.GetByIdAsync(_lucia.Id));
            lucia.Value.Bloqueado.Should().BeTrue();
        }

        [Test]
        public async Task SiLaNuevaContrasenaNoVale_SeConservaLaAnterior()
        {
            // Act
            var cambio = await _app.ConAsync((ITrabajadorService s) => s.ResetPasswordAsync(_lucia.Id, "corta"));

            // Assert
            cambio.IsFailure.Should().BeTrue();
            (await AppFormacion.EntrarAsync(_navegador, "Lucía", AppFormacion.Clave)).Should().Be("/formacion");
        }

        [Test]
        public async Task Desactivado_RecibeElMismoAvisoQueUnDesconocido()
        {
            // Arrange
            await DesactivarAsync();

            // Act
            var desactivada = await AppFormacion.EntrarAsync(_navegador, "Lucía", AppFormacion.Clave);
            var desconocido = await AppFormacion.EntrarAsync(_navegador, "Nadie", AppFormacion.Clave);

            // Assert
            desactivada.Should().Be(Rechazado).And.Be(desconocido);
        }

        [Test]
        public async Task AlDesactivar_SeCierraLaSesionAbierta()
        {
            // Arrange
            await AppFormacion.EntrarAsync(_navegador, "Lucía", AppFormacion.Clave);

            // Act
            await DesactivarAsync();

            // Assert
            (await PuedeAsync("/jugar")).Should().BeFalse();
        }

        [Test]
        public async Task SinElCodigoDelFormulario_NoSeEntra()
        {
            // Act
            var respuesta = await _navegador.PostAsync("/formacion/sesion/entrar", new FormUrlEncodedContent(
                new Dictionary<string, string> { ["nombre"] = "Lucía", ["contrasena"] = AppFormacion.Clave }));

            // Assert
            respuesta.Headers.Location!.OriginalString.Should().Be("/formacion/entrar?error=caducado");
        }

        [Test]
        public async Task LaContrasena_NuncaSaleEnLosRegistros()
        {
            // Act
            await AppFormacion.EntrarAsync(_navegador, "Lucía", AppFormacion.Clave);
            await AppFormacion.EntrarAsync(_navegador, "Lucía", "Equivocada1");

            // Assert
            _app.Registros.Should().NotBeEmpty();
            _app.Registros.Should().NotContain(r => r.Contains(AppFormacion.Clave) || r.Contains("Equivocada1"));
        }

        [TestCase("https://otra.web")]
        [TestCase("//otra.web")]
        public void Destino_NuncaSaleDeLaApp(string volver) =>
            AccesoFormacion.Destino(volver).Should().StartWith("/").And.NotContain("otra.web");
    }

    /// <summary>La revisión de cada minuto en una pantalla que sigue abierta.</summary>
    [TestFixture]
    public class PantallaAbierta : AccesoFormacionTest
    {
        private sealed class Revision(IServiceScopeFactory scopes) : CaducidadEdicion(NullLoggerFactory.Instance, scopes)
        {
            public Task<bool> SigueAsync(params ClaimsIdentity[] identidades) => ValidateAuthenticationStateAsync(
                new AuthenticationState(new ClaimsPrincipal(identidades)), CancellationToken.None);
        }

        private Revision _revision = null!;
        private ClaimsIdentity _trabajadora = null!;

        [SetUp]
        public async Task Preparar()
        {
            _revision = new Revision(_app.Servicios.GetRequiredService<IServiceScopeFactory>());
            var principal = await _app.ConAsync(async (SignInManager<TrabajadorEntity> s) =>
                await s.CreateUserPrincipalAsync((await s.UserManager.FindByIdAsync(_lucia.Id))!));
            _trabajadora = principal.Identities.Single();
        }

        [TearDown]
        public void Cerrar() => ((IDisposable)_revision).Dispose();

        private static ClaimsIdentity PinQueCaduca(int minutos) => new(
            [new Claim(CaducidadEdicion.Claim, DateTimeOffset.UtcNow.AddMinutes(minutos).ToUnixTimeSeconds().ToString())], "Cookies");

        [Test]
        public async Task MientrasValen_SigueAbierta()
        {
            (await _revision.SigueAsync(_trabajadora)).Should().BeTrue();
            (await _revision.SigueAsync(PinQueCaduca(5))).Should().BeTrue();
            (await _revision.SigueAsync(PinQueCaduca(5), _trabajadora)).Should().BeTrue();
        }

        [Test]
        public async Task SiElPinCaducaOFaltaTodo_SeCierra()
        {
            (await _revision.SigueAsync(PinQueCaduca(-1))).Should().BeFalse();
            (await _revision.SigueAsync(PinQueCaduca(-1), _trabajadora)).Should().BeFalse();
            (await _revision.SigueAsync(new ClaimsIdentity())).Should().BeFalse();
        }

        [Test]
        public async Task SiSeDesactivaAlTrabajador_SeCierra()
        {
            await DesactivarAsync();

            (await _revision.SigueAsync(_trabajadora)).Should().BeFalse();
        }
    }
}
