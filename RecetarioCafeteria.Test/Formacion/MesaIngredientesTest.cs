using FluentAssertions;
using RecetarioCafeteria.Back.Formacion.Recetas;

namespace RecetarioCafeteria.Test.Formacion;

[TestFixture]
public class MesaIngredientesTest
{
    [Test]
    public void Repartir_NingunoTapaAOtroNiSeSaleDeLaMesa([Range(1, 24)] int cuantos)
    {
        for (var semilla = 0; semilla < 20; semilla++)
        {
            // Act
            var sitios = MesaIngredientes.Repartir(cuantos, new Random(semilla));

            // Assert
            sitios.Should().HaveCount(cuantos);
            sitios.Should().OnlyContain(s => s.X >= 0 && s.Y >= 0 && s.X + s.Ancho <= 100.001 && s.Y + s.Alto <= 100.001);
            foreach (var (uno, i) in sitios.Select((s, i) => (s, i)))
                sitios.Skip(i + 1).Should().NotContain(otro =>
                    uno.X < otro.X + otro.Ancho && otro.X < uno.X + uno.Ancho && uno.Y < otro.Y + otro.Alto && otro.Y < uno.Y + uno.Alto);
        }
    }

    [Test]
    public void Repartir_CadaVezSalenEnOtroSitio()
    {
        var azar = new Random(1);
        MesaIngredientes.Repartir(8, azar).Should().NotEqual(MesaIngredientes.Repartir(8, azar));
    }

    [Test]
    public void Repartir_SinIngredientes_DejaLaMesaVacia() =>
        MesaIngredientes.Repartir(0, new Random()).Should().BeEmpty();
}
