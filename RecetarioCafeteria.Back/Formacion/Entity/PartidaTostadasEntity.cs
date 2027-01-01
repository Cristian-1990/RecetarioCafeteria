namespace RecetarioCafeteria.Back.Formacion.Entity;

/// <summary>Una partida de tostadas terminada por un trabajador. Se borra con él.</summary>
public class PartidaTostadasEntity
{
    public int Id { get; set; }
    public string TrabajadorId { get; set; } = string.Empty;
    public TrabajadorEntity Trabajador { get; set; } = null!;

    /// <summary>El día en el local, no en UTC: el tope del ranking es por día.</summary>
    public DateOnly Dia { get; set; }

    public int Puntos { get; set; }
    public int Servidas { get; set; }
}
