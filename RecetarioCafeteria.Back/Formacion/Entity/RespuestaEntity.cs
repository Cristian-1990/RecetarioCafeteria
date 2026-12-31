namespace RecetarioCafeteria.Back.Formacion.Entity;

/// <summary>Una respuesta de un trabajador. Se borra con su intento.</summary>
public class RespuestaEntity
{
    public int Id { get; set; }
    public int IntentoId { get; set; }
    public int PreguntaId { get; set; }

    /// <summary>La categoría que tenía entonces, para saber los aciertos por categoría aunque luego cambie.</summary>
    public int CategoriaId { get; set; }

    /// <summary>Opción elegida, de 0 a 3. Vacía si se acabó el tiempo.</summary>
    public int? Elegida { get; set; }

    public bool Acierto { get; set; }
    public int Milisegundos { get; set; }
}
