using RecetarioCafeteria.Back.Formacion.Models;

namespace RecetarioCafeteria.Back.Formacion.Puntos;

/// <summary>
/// Cuánto vale cada acierto y qué nivel sale de un test. Va aparte de las preguntas y de los tests para
/// poder cambiar los premios sin tocarlos.
/// </summary>
public static class ReglasPuntos
{
    public const int PorAcierto = 100;
    public const int MaximoPorRapidez = 50;

    public static readonly TimeSpan TiempoPorPregunta = TimeSpan.FromSeconds(20);

    /// <param name="racha">Aciertos seguidos, contando el de ahora.</param>
    public static decimal Multiplicador(int racha) => racha switch
    {
        >= 5 => 2m,
        >= 3 => 1.5m,
        _ => 1m
    };

    /// <summary>Puntos de un acierto. Fallar no resta: vale 0 y corta la racha.</summary>
    public static int Acierto(TimeSpan tiempo, int racha)
    {
        var queda = Math.Clamp(1 - (decimal)(tiempo / TiempoPorPregunta), 0, 1);
        return (int)Math.Round((PorAcierto + MaximoPorRapidez * queda) * Multiplicador(racha), MidpointRounding.AwayFromZero);
    }

    public static NivelMaestria Nivel(int aciertos) => aciertos switch
    {
        >= 10 => NivelMaestria.MaestroDeBarra,
        >= 7 => NivelMaestria.BaristaExperto,
        >= 4 => NivelMaestria.Barista,
        _ => NivelMaestria.Aprendiz
    };
}
