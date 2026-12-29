namespace RecetarioCafeteria.Back.Formacion.Recetas;

/// <summary>El sitio de un ingrediente en la mesa, en tanto por ciento de su ancho y su alto.</summary>
/// <param name="Giro">En grados.</param>
public record SitioMesa(double X, double Y, double Ancho, double Alto, int Giro);

/// <summary>
/// Esparce los ingredientes por la mesa: movidos y girados, pero sin que ninguno tape a otro ni se salga.
/// </summary>
public static class MesaIngredientes
{
    private const int GiroMaximo = 24;

    public static IReadOnlyList<SitioMesa> Repartir(int cuantos, Random azar)
    {
        if (cuantos <= 0)
            return [];

        var porFila = cuantos switch { <= 9 => 3, <= 16 => 4, _ => 5 };
        var filas = (int)Math.Ceiling(cuantos / (double)porFila);
        var alto = 100.0 / filas;

        // Parte de su hueco que ocupa cada uno. Lo que sobra es lo que se puede mover: con muchos, menos
        var tamano = filas <= 3 ? .78 : .88;

        // Las filas no llevan todas los mismos: así no se ve una cuadrícula
        var cuenta = Enumerable.Range(0, filas).Select(f => cuantos * (f + 1) / filas - cuantos * f / filas).ToArray();
        if (porFila == 3 && filas > 1 && cuenta.Distinct().Count() == 1)
        {
            var origen = azar.Next(filas);
            cuenta[origen]--;
            cuenta[(origen + 1) % filas]++;
        }

        var sitios = new List<SitioMesa>();
        for (var fila = 0; fila < filas; fila++)
        {
            var ancho = 100.0 / cuenta[fila];
            for (var i = 0; i < cuenta[fila]; i++)
                sitios.Add(new SitioMesa(
                    (i + Hueco() * (1 - tamano)) * ancho,
                    (fila + Hueco() * (1 - tamano)) * alto,
                    ancho * tamano, alto * tamano, azar.Next(-GiroMaximo, GiroMaximo + 1)));
        }

        return sitios;

        // Sin llegar a los bordes de su hueco, para que quede aire entre dos vecinos
        double Hueco() => .15 + azar.NextDouble() * .7;
    }
}
