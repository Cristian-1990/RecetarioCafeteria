namespace RecetarioCafeteria.Back.Formacion.Entity;

public class PreguntaEntity
{
    public int Id { get; set; }
    public int CategoriaId { get; set; }
    public CategoriaEntity Categoria { get; set; } = null!;
    public string Texto { get; set; } = string.Empty;
    public List<string> Opciones { get; set; } = [];

    /// <summary>Posición de la opción correcta, de 0 a 3.</summary>
    public int Correcta { get; set; }

    public string Explicacion { get; set; } = string.Empty;

    /// <summary>Si no está activa no sale en los tests. No se borra: hay respuestas y contadores que son suyos.</summary>
    public bool Activa { get; set; } = true;
}
