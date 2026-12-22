namespace RecetarioCafeteria.Back.Entity;

public class PresentacionEntity
{
    public int Id { get; set; }
    public string FotoUrl { get; set; } = string.Empty;
    public List<PasoPresentacionEntity> Pasos { get; set; } = [];

    public int RecetaId { get; set; }
    public RecetaEntity Receta { get; set; } = null!;
    // Sube en 1 con cada edición; sirve para detectar que otra tablet la cambió antes
    public int Version { get; set; }
}
