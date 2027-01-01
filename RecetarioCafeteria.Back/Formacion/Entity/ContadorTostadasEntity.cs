using RecetarioCafeteria.Back.Formacion.Models;

namespace RecetarioCafeteria.Back.Formacion.Entity;

/// <summary>
/// Cómo van las partidas de tostadas, por mes y turno. No dice quién, así que se conserva aunque el
/// trabajador se dé de baja.
/// </summary>
public class ContadorTostadasEntity
{
    public DateOnly Mes { get; set; }
    public Turno Turno { get; set; }
    public int Partidas { get; set; }

    /// <summary>Con las partidas, da la media.</summary>
    public int PuntosTotales { get; set; }

    /// <summary>La mejor racha de tostadas servidas sin fallos.</summary>
    public int MejorRacha { get; set; }

    public int PanesQuemados { get; set; }
    public int PanesPalidos { get; set; }
}

/// <summary>Veces que se ha tocado mal un ingrediente en una receta, por mes y turno. Tampoco dice quién.</summary>
public class ContadorErrorTostadaEntity
{
    public int RecetaId { get; set; }
    public int IngredienteId { get; set; }
    public DateOnly Mes { get; set; }
    public Turno Turno { get; set; }
    public int Veces { get; set; }
}
