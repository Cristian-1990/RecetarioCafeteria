namespace RecetarioCafeteria.Back.Formacion.Puntos;

/// <summary>Cuánto dura una ronda de "El intruso" y cuánto vale cada cosa.</summary>
public static class ReglasIntruso
{
    public static readonly TimeSpan Duracion = TimeSpan.FromSeconds(100);

    public const int PorReceta = 100;
    public const int PorFallo = 25;

    /// <summary>Lo que quita del reloj cada carta errónea, además de los puntos.</summary>
    public static readonly TimeSpan TiempoPorFallo = TimeSpan.FromSeconds(5);

    public const int MinimoIntrusos = 3;
    public const int MaximoIntrusos = 8;

    /// <summary>Más cartas no se leen en un móvil.</summary>
    public const int MaximoCartas = 20;

    /// <summary>Cuántas cartas erróneas salen: 3 en el primer nivel y una más en cada uno, mientras quepan.</summary>
    public static int Intrusos(int nivel, int ingredientes) =>
        Math.Min(MinimoIntrusos + nivel - 1, Math.Clamp(MaximoCartas - ingredientes, MinimoIntrusos, MaximoIntrusos));
}
