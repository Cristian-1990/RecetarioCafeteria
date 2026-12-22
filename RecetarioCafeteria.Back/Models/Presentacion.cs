namespace RecetarioCafeteria.Back.Models;

public record Presentacion
{
    public int Id { get; set; }
    public int RecetaId { get; set; }
    public string FotoUrl { get; set; } = string.Empty;
    public List<PasoPresentacion> Pasos { get; set; } = [];
    // Sube en 1 con cada edición; sirve para detectar que otra tablet la cambió antes
    public int Version { get; set; }
}
