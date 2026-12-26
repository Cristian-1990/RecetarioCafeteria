namespace RecetarioCafeteria.Back.Models;

public record Paso
{
    public int Id { get; set; }
    public int Orden { get; set; } //Orden relativo a su propia Fase, no global
    public string Descripcion { get; set; } = string.Empty;
    public FasePaso Fase { get; set; }
    public string? Consejo { get; set; }
    // Clave de CatalogoAnimaciones ("ice-matcha/batir"). Vacía: el paso se ve solo con texto
    public string? Animacion { get; set; }
}
