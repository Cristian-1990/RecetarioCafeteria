using RecetarioCafeteria.Back.Models;

namespace RecetarioCafeteria.Back.Services.Recetas;

/// <summary>Recalcula la cantidad de un ingrediente para otro número de raciones.</summary>
public static class CalculoRaciones
{
    public const int Maximo = 1_000;

    /// <summary>
    /// Redondea a algo que se pueda pesar en la barra: 83 g en vez de 83,3333 g. Las cantidades
    /// pequeñas conservan decimales, porque en 1,5 g de levadura sí se nota.
    /// </summary>
    public static decimal Escalar(Ingrediente ingrediente, int racionesReceta, int raciones)
    {
        if (racionesReceta < 1 || raciones < 1 || raciones == racionesReceta)
            return ingrediente.Cantidad;

        var cantidad = ingrediente.Cantidad * raciones / racionesReceta;
        var decimales = cantidad switch
        {
            // Medio huevo sigue siendo medio huevo aunque sean muchos
            >= 10 => ingrediente.Unidad == UnidadMedida.Unidades ? 1 : 0,
            >= 1 => 1,
            _ => 2
        };

        // Un ingrediente nunca desaparece por el redondeo
        return Math.Max(Math.Round(cantidad, decimales, MidpointRounding.AwayFromZero), Math.Min(ingrediente.Cantidad, 0.01m));
    }
}
