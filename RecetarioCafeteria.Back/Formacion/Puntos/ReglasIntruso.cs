namespace RecetarioCafeteria.Back.Formacion.Puntos;

/// <summary>Cuánto dura una ronda de "El intruso" y cuánto vale cada cosa.</summary>
public static class ReglasIntruso
{
    public static readonly TimeSpan Duracion = TimeSpan.FromSeconds(100);

    public const int PorReceta = 100;
    public const int PorFallo = 25;

    /// <summary>Con estos fallos en la misma receta se señala lo que falta, para que nadie se quede atascado.</summary>
    public const int FallosParaPista = 2;
}
