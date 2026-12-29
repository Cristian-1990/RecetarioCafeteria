namespace RecetarioCafeteria.Back.Formacion.Entity;

/// <summary>
/// Una tostada del juego. Tiene tabla propia porque el recetario guarda el orden de montaje dentro del texto
/// de los pasos, y aquí hace falta ingrediente a ingrediente.
/// </summary>
public class RecetaTostadaEntity
{
    public int Id { get; set; }

    public string Nombre { get; set; } = string.Empty;

    /// <summary>Sale en las partidas.</summary>
    public bool Activa { get; set; } = true;

    public int PanId { get; set; }
    public IngredienteTostadaEntity Pan { get; set; } = null!;

    /// <summary>Lo que va encima del pan.</summary>
    public List<CapaTostadaEntity> Capas { get; set; } = [];
}

public class CapaTostadaEntity
{
    public int RecetaId { get; set; }

    /// <summary>1 es lo primero que se pone encima del pan.</summary>
    public int Orden { get; set; }

    public int IngredienteId { get; set; }
    public IngredienteTostadaEntity Ingrediente { get; set; } = null!;
}
