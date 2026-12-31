namespace RecetarioCafeteria.Back.Formacion.Entity;

/// <summary>
/// Lo que el encargado ha escrito para una receta del juego. La receta está en otra base de datos: aquí solo
/// se guarda su Id. Que exista la ficha quiere decir que está revisada.
/// </summary>
public class FichaRecetaEntity
{
    public int RecetaId { get; set; }
    public List<ExplicacionIngredienteEntity> Ingredientes { get; set; } = [];
    public List<ExplicacionPasoEntity> Pasos { get; set; } = [];

    /// <summary>Vacía: los elige la app entre los ingredientes de otras recetas.</summary>
    public List<IntrusoEntity> Intrusos { get; set; } = [];
}

/// <summary>Para qué sirve un ingrediente en una receta.</summary>
public class ExplicacionIngredienteEntity
{
    public int RecetaId { get; set; }
    public string Clave { get; set; } = string.Empty;
    public string Texto { get; set; } = string.Empty;
}

/// <summary>Por qué va un paso donde va.</summary>
public class ExplicacionPasoEntity
{
    public int RecetaId { get; set; }
    public string Clave { get; set; } = string.Empty;
    public string Texto { get; set; } = string.Empty;

    /// <summary>Los pasos seguidos que lo tienen a false se pueden hacer en cualquier orden entre ellos.</summary>
    public bool OrdenImporta { get; set; } = true;
}

/// <summary>Un ingrediente que no va en la receta y se cuela en la despensa.</summary>
public class IntrusoEntity
{
    public int Id { get; set; }
    public int RecetaId { get; set; }
    public string Nombre { get; set; } = string.Empty;
    public string Motivo { get; set; } = string.Empty;
}
