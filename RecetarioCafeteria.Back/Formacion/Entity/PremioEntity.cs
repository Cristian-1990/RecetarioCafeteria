using RecetarioCafeteria.Back.Formacion.Models;

namespace RecetarioCafeteria.Back.Formacion.Entity;

public class PremioEntity
{
    public int Id { get; set; }

    /// <summary>Quién lo gana, por ejemplo "1.º del mes".</summary>
    public string Titulo { get; set; } = string.Empty;

    /// <summary>Qué se lleva, por ejemplo "Un café de especialidad".</summary>
    public string Descripcion { get; set; } = string.Empty;

    public PeriodoPremio Periodo { get; set; }
}
