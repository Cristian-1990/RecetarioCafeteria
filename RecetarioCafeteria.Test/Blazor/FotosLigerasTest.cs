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
        _fotos.Ruta(foto).Should().Be("/images/ligeras/Bizcocho de Cookies.webp");

    [Test]
    public void SinVersionLigera_DejaLaOriginal() =>
        _fotos.Ruta("/images/nueva.png").Should().Be("/images/nueva.png");
}
