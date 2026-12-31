using RecetarioCafeteria.Back.Formacion.Models;

namespace RecetarioCafeteria.Back.Formacion.Entity;

/// <summary>
/// Cómo se responde cada pregunta, por mes, turno y modo. No dice quién respondió, así que se conserva
/// aunque el trabajador se dé de baja.
/// </summary>
public class ContadorPreguntaEntity
{
    public int PreguntaId { get; set; }
    public DateOnly Mes { get; set; }
    public Turno Turno { get; set; }

    /// <summary>Va aparte porque en el repaso no hay reloj y su tiempo estropearía la media del test.</summary>
    public ModoJuego Modo { get; set; }

    public int Respuestas { get; set; }
    public int Aciertos { get; set; }

    /// <summary>Suma de todos los tiempos: la media es esto entre Respuestas.</summary>
    public long MilisegundosTotales { get; set; }
}
