using FluentAssertions;
using Microsoft.AspNetCore.Hosting;
using Microsoft.Extensions.FileProviders;
using Moq;
using RecetarioCafeteria.Blazor.Services;

namespace RecetarioCafeteria.Test.Blazor;

[TestFixture]
public class FotosLigerasTest
{
    private string _raiz = null!;
    private PhysicalFileProvider _archivos = null!;
    private FotosLigeras _fotos = null!;

    [SetUp]
    public void SetUp()
    {
        _raiz = Directory.CreateTempSubdirectory("fotos-test-").FullName;
        Directory.CreateDirectory(Path.Combine(_raiz, "images", "ligeras"));
        File.WriteAllText(Path.Combine(_raiz, "images", "ligeras", "Bizcocho de Cookies.webp"), "");
        _archivos = new PhysicalFileProvider(_raiz);
        _fotos = new FotosLigeras(Mock.Of<IWebHostEnvironment>(e => e.WebRootFileProvider == _archivos));
    }

    [TearDown]
    public void TearDown()
    {
        _archivos.Dispose();
        Directory.Delete(_raiz, recursive: true);
    }

    [TestCase("/images/Bizcocho de Cookies.png")]
    [TestCase("images/Bizcocho de Cookies.png")]
    public void ConVersionLigera_UsaLaLigera(string foto) =>
        _fotos.Ruta(foto).Should().StartWith("/images/ligeras/Bizcocho de Cookies.webp?v=");

    [Test]
    public void SiLaFotoCambia_CambiaLaRuta()
    {
        var foto = Path.Combine(_raiz, "images", "mollete.webp");
        File.WriteAllText(foto, "antes");
        File.SetLastWriteTimeUtc(foto, new DateTime(2026, 1, 1, 0, 0, 0, DateTimeKind.Utc));
        var antes = _fotos.Ruta("/images/mollete.webp");

        File.SetLastWriteTimeUtc(foto, new DateTime(2026, 1, 2, 0, 0, 0, DateTimeKind.Utc));

        antes.Should().StartWith("/images/mollete.webp?v=");
        _fotos.Ruta("/images/mollete.webp").Should().StartWith("/images/mollete.webp?v=").And.NotBe(antes);
    }

    [Test]
    public void SinVersionLigera_DejaLaOriginal() =>
        _fotos.Ruta("/images/nueva.png").Should().Be("/images/nueva.png");
}
