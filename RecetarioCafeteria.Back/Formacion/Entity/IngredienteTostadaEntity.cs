namespace RecetarioCafeteria.Back.Formacion.Entity;

/// <summary>Un ingrediente de la estantería del juego de tostadas. No es el del recetario: ese no se toca.</summary>
public class IngredienteTostadaEntity
{
    public int Id { get; set; }

    public string Nombre { get; set; } = string.Empty;

    /// <summary>Dibujo de wwwroot/js/animaciones, por ejemplo "tostada-hummus/rucula". Sin dibujo sale uno genérico con el nombre.</summary>
    public string? Dibujo { get; set; }

    /// <summary>Es un pan. El que no sea el de la receta sale siempre en la estantería, para que haya que elegir bien.</summary>
    public bool EsPan { get; set; }
}
