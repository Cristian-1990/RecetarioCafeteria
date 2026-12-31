using RecetarioCafeteria.Back.Formacion.Models;

namespace RecetarioCafeteria.Back.Formacion.Entity;

/// <summary>Un test o un repaso de un trabajador. Se borra con él.</summary>
public class IntentoEntity
{
    public int Id { get; set; }
    public string TrabajadorId { get; set; } = string.Empty;
    public TrabajadorEntity Trabajador { get; set; } = null!;
    public ModoJuego Modo { get; set; }

    /// <summary>Día 1 del mes en el que se empezó.</summary>
    public DateOnly Mes { get; set; }

    public DateTime InicioUtc { get; set; }

    /// <summary>Vacío si lo dejó a medias.</summary>
    public DateTime? FinUtc { get; set; }

    public int Aciertos { get; set; }
    public int Puntos { get; set; }
    public int Racha { get; set; }
    public int MejorRacha { get; set; }
    public List<RespuestaEntity> Respuestas { get; set; } = [];
}
