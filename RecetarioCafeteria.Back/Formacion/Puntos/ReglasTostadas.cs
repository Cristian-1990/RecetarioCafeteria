namespace RecetarioCafeteria.Back.Formacion.Puntos;

/// <summary>Cuánto vale cada cosa en el juego de tostadas. Los tiempos no están aquí: se guardan en la base.</summary>
public static class ReglasTostadas
{
    public const int PorCapa = 20;
    public const int PorSacarElPan = 10;
    public const int PorPanDorado = 30;
    public const int PorServir = 100;
    public const int MaximoPorRapidez = 60;
    public const int PorServirDorada = 30;

    /// <summary>Lo que quita cada error. La partida sigue, y los puntos no bajan de 0.</summary>
    public const int PorFallo = 25;

    /// <summary>Ingredientes que sobran en cada comanda. Uno es siempre el otro pan.</summary>
    public const int Intrusos = 4;

    /// <summary>Con más capas no cabría todo en la pantalla de un móvil.</summary>
    public const int MaximoCapas = 8;

    /// <summary>Cada tostada servida quita esto a la paciencia del siguiente cliente, hasta el mínimo.</summary>
    public static readonly TimeSpan MenosPaciencia = TimeSpan.FromSeconds(1.5);
    public static readonly TimeSpan PacienciaMinima = TimeSpan.FromSeconds(22);

    public const int RankingPorTostada = 5;
    public const int MaximoRankingPorDia = 20;

    /// <summary>Puntos de una tostada servida. Con <paramref name="queda"/> a 1, el cliente no ha esperado nada.</summary>
    public static int Servir(double queda, bool dorada) =>
        PorServir + (int)Math.Round(MaximoPorRapidez * Math.Clamp(queda, 0, 1), MidpointRounding.AwayFromZero)
                  + (dorada ? PorServirDorada : 0);

    /// <summary>Lo que suman al ranking del mes las tostadas servidas en un día.</summary>
    public static int Ranking(int servidasEnElDia) => Math.Min(servidasEnElDia * RankingPorTostada, MaximoRankingPorDia);
}
