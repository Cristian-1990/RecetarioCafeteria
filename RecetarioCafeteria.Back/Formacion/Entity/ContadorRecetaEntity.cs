using RecetarioCafeteria.Back.Formacion.Models;

namespace RecetarioCafeteria.Back.Formacion.Entity;

/// <summary>
/// Cuántas veces se completa cada receta, por mes y turno. No dice quién, así que se conserva aunque el
/// trabajador se dé de baja.
/// </summary>
public class ContadorRecetaEntity
{
    public int RecetaId { get; set; }
    public DateOnly Mes { get; set; }
    public Turno Turno { get; set; }
    public int SinFallos { get; set; }
    public int ConFallos { get; set; }
}
