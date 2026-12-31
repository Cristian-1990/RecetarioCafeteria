using FluentAssertions;
using RecetarioCafeteria.Back.Formacion.Dto;
using RecetarioCafeteria.Back.Formacion.Puntos;
using RecetarioCafeteria.Back.Formacion.Tostadas;

namespace RecetarioCafeteria.Test.Formacion;

[TestFixture]
public class PartidaTostadasTest
{
    private static readonly IngredienteTostadaResponse Pan = new(1, "Pan de masa madre", null, true);
    private static readonly IngredienteTostadaResponse Molde = new(2, "Pan de molde", null, true);
    private static readonly IngredienteTostadaResponse Jamon = new(3, "Jamón", null, false);
    private static readonly IngredienteTostadaResponse Queso = new(4, "Queso", null, false);
    private static readonly IngredienteTostadaResponse Huevo = new(5, "Huevo", null, false);
    private static readonly RecetaTostadaResponse Mixta = new(7, "Tostada mixta", Pan, [Jamon, Queso]);

    private static readonly AjustesTostadasResponse Ajustes = new(
        TimeSpan.FromSeconds(3.6), TimeSpan.FromSeconds(5.6), TimeSpan.FromSeconds(7.5), TimeSpan.FromSeconds(42), 1, 1);

    // El huevo y 9 más: sobra para que los intrusos roten
    private static readonly IReadOnlyList<IngredienteTostadaResponse> Todos =
        [Pan, Molde, Jamon, Queso, Huevo, .. Enumerable.Range(10, 9).Select(i => new IngredienteTostadaResponse(i, $"Otro {i}", null, false))];

    private static PartidaTostadas Nueva(AjustesTostadasResponse? ajustes = null, params RecetaTostadaResponse[] recetas) =>
        new(new JuegoTostadasResponse(recetas.Length == 0 ? [Mixta] : recetas, Todos, ajustes ?? Ajustes), new Random(5));

    private static PartidaTostadas ConComanda(AjustesTostadasResponse? ajustes = null, params RecetaTostadaResponse[] recetas)
    {
        var partida = Nueva(ajustes, recetas);
        Pasar(partida, 1);
        return partida;
    }

    private static PartidaTostadas ConPan(double segundos = 4)
    {
        var partida = ConComanda();
        Tostar(partida, segundos);
        return partida;
    }

    private static void Pasar(PartidaTostadas partida, double segundos)
    {
        for (var i = 0; i < Math.Round(segundos * 10); i++)
            partida.Avanzar(TimeSpan.FromMilliseconds(100));
    }

    private static void Tostar(PartidaTostadas partida, double segundos)
    {
        partida.TocarIngrediente(Pan.Id);
        Pasar(partida, segundos);
        partida.TocarTostadora(0);
    }

    private static void ServirUna(PartidaTostadas partida)
    {
        Tostar(partida, 4);
        foreach (var capa in partida.Comandas[0]!.Receta.Capas)
            partida.TocarIngrediente(capa.Id);
        Pasar(partida, 2);
    }

    private static List<int> Intrusos(PartidaTostadas partida)
    {
        var receta = partida.Comandas[0]!.Receta;
        return partida.Estanteria.Select(h => h.Ingrediente).OfType<IngredienteTostadaResponse>()
            .Where(i => i.Id != receta.Pan.Id && receta.Capas.All(c => c.Id != i.Id)).Select(i => i.Id).ToList();
    }

    [TestFixture]
    public class CasosPositivos : PartidaTostadasTest
    {
        [Test]
        public void Servir_EnOrdenYConElPanDorado_SumaTodo()
        {
            var partida = ConPan();
            partida.TocarIngrediente(Jamon.Id);
            partida.TocarIngrediente(Queso.Id);

            // 10 + 30 del pan, 2 capas de 20, y al servir 100 + 54 de rapidez (quedan 37,8 de 42 s) + 30
            partida.Puntos.Should().Be(40 + 40 + 184);
            partida.Servidas.Should().Be(1);
            partida.MejorRacha.Should().Be(1);
            partida.Errores.Should().Be(0);
            partida.Comandas[0].Should().BeNull();
        }

        [TestCase(2, PuntoPan.Palido, 10)]
        [TestCase(3.6, PuntoPan.Dorado, 40)]
        [TestCase(5.6, PuntoPan.Dorado, 40)]
        [TestCase(6, PuntoPan.Pasado, 10)]
        public void SacarElPan_SegunElMomento(double segundos, PuntoPan punto, int puntos)
        {
            var partida = ConPan(segundos);

            partida.Comandas[0]!.Pan.Should().Be(punto);
            partida.Puntos.Should().Be(puntos);
            partida.Errores.Should().Be(0);
            partida.Lecciones.Should().HaveCount(punto is PuntoPan.Dorado ? 0 : 1);
        }

        [Test]
        public void Estanteria_LaRecetaYCuatroQueSobranConElPanDeMolde()
        {
            var partida = ConComanda();
            for (var i = 0; i < 20; i++)
            {
                partida.Estanteria.Select(h => h.Ingrediente?.Id).Should().Contain([Pan.Id, Jamon.Id, Queso.Id]);
                Intrusos(partida).Should().HaveCount(4).And.OnlyHaveUniqueItems().And.Contain(Molde.Id);
                ServirUna(partida);
            }
        }

        [Test]
        public void Estanteria_LosIntrusosNoSeRepitenDeUnaComandaAOtra()
        {
            var partida = ConComanda();
            for (var i = 0; i < 20; i++)
            {
                var antes = Intrusos(partida).Where(id => id != Molde.Id).ToList();
                ServirUna(partida);
                Intrusos(partida).Should().NotIntersectWith(antes);
            }
        }

        [Test]
        public void Estanteria_CambiaDeSitioYCadaUnoTieneSuHueco()
        {
            var partida = ConComanda();
            var antes = partida.Estanteria.Select(h => h.Ingrediente?.Id).ToList();
            ServirUna(partida);

            partida.Estanteria.Select(h => h.Ingrediente?.Id).Should().NotEqual(antes);
            partida.Estanteria.Count.Should().Be(8, "son 7 ingredientes en filas de 4");
            partida.Estanteria.Should().OnlyContain(h => Math.Abs(h.X) <= 1 && Math.Abs(h.Y) <= 1 && Math.Abs(h.Giro) <= 10);
        }

        [Test]
        public void Servir_AcortaLaPacienciaHastaElMinimo()
        {
            var partida = ConComanda();
            ServirUna(partida);
            partida.Comandas[0]!.Paciencia.Should().Be(TimeSpan.FromSeconds(40.5));

            for (var i = 0; i < 20; i++)
                ServirUna(partida);
            partida.Comandas[0]!.Paciencia.Should().Be(ReglasTostadas.PacienciaMinima);
        }

        [Test]
        public void SiguienteComanda_LlegaTrasUnaPausaYNoRepiteReceta()
        {
            var partida = ConComanda(null, Mixta, new RecetaTostadaResponse(8, "Tostada de huevo", Pan, [Huevo]));
            var antes = partida.Comandas[0]!.Receta.Id;
            Tostar(partida, 4);
            foreach (var capa in partida.Comandas[0]!.Receta.Capas)
                partida.TocarIngrediente(capa.Id);

            partida.Estanteria.Should().BeEmpty();
            Pasar(partida, 2);
            partida.Comandas[0]!.Receta.Id.Should().NotBe(antes);
        }

        [Test]
        public void Servida_SeQuedaEnLaBarraHastaQueLlegaOtroCliente()
        {
            var partida = ConPan();
            partida.RecienServidas.Should().Equal([null]);
            partida.TocarIngrediente(Jamon.Id);
            partida.TocarIngrediente(Queso.Id);

            Pasar(partida, 1.9);
            partida.RecienServidas[0]!.Puestas.Should().Be(2);

            Pasar(partida, .1);
            partida.RecienServidas[0].Should().BeNull();
            partida.Comandas[0].Should().NotBeNull();
        }

        [Test]
        public void Terminar_CierraElServicioConSusPuntos()
        {
            var partida = ConPan();
            partida.Terminar();

            partida.Fin.Should().Be(FinPartida.Terminado);
            partida.Puntos.Should().Be(40);
            partida.Avanzar(TimeSpan.FromSeconds(1)).Should().BeFalse();
        }

        [Test]
        public void DosComandasYDosTostadoras_CadaPanVaASuComanda()
        {
            var partida = ConComanda(Ajustes with { ComandasSimultaneas = 2, Tostadoras = 2 });
            partida.TocarIngrediente(Pan.Id);
            partida.TocarIngrediente(Pan.Id);
            partida.TocarIngrediente(Pan.Id);
            partida.Tostadoras.Should().NotContainNulls();
            Pasar(partida, 4);

            partida.TocarTostadora(0);
            partida.Elegir(1);
            partida.TocarTostadora(1);

            partida.Comandas.Should().OnlyContain(c => c!.Pan == PuntoPan.Dorado);
            partida.Errores.Should().Be(0);
        }

        [Test]
        public void DobleToque_NoEsUnError()
        {
            var partida = ConPan();
            partida.TocarIngrediente(Jamon.Id);
            partida.TocarIngrediente(Jamon.Id);

            partida.Errores.Should().Be(0);
            partida.Comandas[0]!.Puestas.Should().Be(1);
        }

        [TestCase(0, 0)]
        [TestCase(3, 15)]
        [TestCase(4, 20)]
        [TestCase(50, 20)]
        public void Ranking_ComoMucho20AlDia(int servidas, int puntos) => ReglasTostadas.Ranking(servidas).Should().Be(puntos);
    }

    [TestFixture]
    public class CasosNegativos : PartidaTostadasTest
    {
        [Test]
        public void IngredienteQueNoLleva_EsUnErrorConSuLeccion()
        {
            var partida = ConPan();
            // Hasta que el huevo salga de intruso
            while (Intrusos(partida).All(i => i != Huevo.Id))
            {
                foreach (var capa in Mixta.Capas)
                    partida.TocarIngrediente(capa.Id);
                Pasar(partida, 2);
                Tostar(partida, 4);
            }

            partida.TocarIngrediente(Huevo.Id);

            partida.Errores.Should().Be(1);
            partida.Lecciones.Should().Equal("La tostada mixta no lleva huevo. Lleva: pan → jamón → queso.");
            partida.Fallos.Should().Contain(new KeyValuePair<(int, int), int>((Mixta.Id, Huevo.Id), 1));
        }

        [Test]
        public void MalOrden_EsUnErrorYNoSePone()
        {
            var partida = ConPan();
            partida.TocarIngrediente(Queso.Id);

            partida.Errores.Should().Be(1);
            partida.Comandas[0]!.Puestas.Should().Be(0);
            partida.Aviso.Texto.Should().NotContain("amón", "jugando de memoria sería regalar la respuesta");
        }

        [Test]
        public void IngredienteAntesQueElPan_EsUnError()
        {
            var partida = ConComanda();
            partida.TocarIngrediente(Jamon.Id);

            partida.Errores.Should().Be(1);
        }

        [Test]
        public void PanDeMolde_EsUnErrorYNoSeTuesta()
        {
            var partida = ConComanda();
            partida.TocarIngrediente(Molde.Id);

            partida.Errores.Should().Be(1);
            partida.Tostadoras[0].Should().BeNull();
            partida.Lecciones.Should().Equal("Las tostadas llevan pan de masa madre, no pan de molde.");
        }

        [Test]
        public void MuchosErrores_NoAcabanLaPartidaNiRepitenLeccion()
        {
            var partida = ConComanda();
            for (var i = 0; i < 10; i++)
                partida.TocarIngrediente(Molde.Id);

            partida.Fin.Should().BeNull();
            partida.Puntos.Should().Be(0, "no bajan de 0");
            partida.Lecciones.Should().ContainSingle();
            partida.Fallos[(Mixta.Id, Molde.Id)].Should().Be(10);
        }

        [Test]
        public void UnError_Resta25()
        {
            var partida = ConPan();
            partida.TocarIngrediente(Queso.Id);

            partida.Puntos.Should().Be(40 - 25);
            partida.Aviso.Texto.Should().EndWith("−25");
        }

        [Test]
        public void NoSacarElPan_LoQuemaYAcabaLaPartida()
        {
            var partida = ConComanda();
            partida.TocarIngrediente(Pan.Id);
            Pasar(partida, 7.4);
            partida.Fin.Should().BeNull();

            Pasar(partida, .1);

            partida.Fin.Should().Be(FinPartida.PanQuemado);
            partida.Lecciones[0].Should().StartWith("Se quemó el pan");
            partida.Avanzar(TimeSpan.FromSeconds(1)).Should().BeFalse();
        }

        [Test]
        public void ClienteQueSeCansa_EsUnErrorYSuPanNoSeQuema()
        {
            var partida = ConComanda();
            Pasar(partida, 38);
            partida.TocarIngrediente(Pan.Id);
            Pasar(partida, 5);

            partida.Errores.Should().Be(1);
            partida.Tostadoras[0].Should().BeNull();
            partida.Fin.Should().BeNull();
        }

        [Test]
        public void UnError_CortaLaRacha()
        {
            var partida = ConComanda();
            ServirUna(partida);
            ServirUna(partida);
            partida.TocarIngrediente(Molde.Id);
            ServirUna(partida);

            partida.Servidas.Should().Be(3);
            partida.MejorRacha.Should().Be(2);
        }

        [Test]
        public void SinComanda_TocarNoHaceNada()
        {
            var partida = Nueva();
            partida.TocarIngrediente(Molde.Id);
            partida.TocarTostadora(0);

            partida.Errores.Should().Be(0);
            partida.Puntos.Should().Be(0);
        }

        [Test]
        public void SinRecetas_NoSePuedeEmpezar()
        {
            var crear = () => new PartidaTostadas(new JuegoTostadasResponse([], Todos, Ajustes));

            crear.Should().Throw<ArgumentException>();
        }
    }
}
