namespace RecetarioCafeteria.Back.Formacion.Entity;

/// <summary>Una receta completada en el juego por un trabajador. Se borra con él.</summary>
public class ElaboracionEntity
{
    public int Id { get; set; }
    public string TrabajadorId { get; set; } = string.Empty;
    public int RecetaId { get; set; }
    public DateTime FechaUtc { get; set; }

    /// <summary>Con 0, la completó sin fallos.</summary>
    public int Fallos { get; set; }
}
