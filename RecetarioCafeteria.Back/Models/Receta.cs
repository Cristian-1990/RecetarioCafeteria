namespace RecetarioCafeteria.Back.Models;

public record Receta
{
    public int Id { get; set; }
    public string Titulo { get; set; } = string.Empty;
    public CategoriaReceta Categoria { get; set; }
    // Solo la elaboración es mano de obra: en el horno y en la espera (enfriar, reposar) no hay nadie trabajando
    public int MinutosElaboracion { get; set; }
    public int MinutosHorneado { get; set; }
    // Se guarda aparte: no suma en el total
    public int MinutosEspera { get; set; }
    public int TiempoMinutos => MinutosElaboracion + MinutosHorneado;
    public int Raciones { get; set; } = 4;
    // Solo en algunas recetas se dejan cambiar las raciones al consultarla
    public bool RacionesModificables { get; set; }
    public string FotoUrl { get; set; } = string.Empty;
    public List<Ingrediente> Ingredientes { get; set; } = [];
    public List<Paso> Pasos { get; set; } = [];
    public List<Alergeno> Alergenos { get; set; } = [];
    // Lo que avisan las etiquetas con "puede contener": no lo lleva, pero puede haber restos
    public List<Alergeno> Trazas { get; set; } = [];
    // Alguien ha mirado las etiquetas: si además no hay alérgenos apuntados, es que no lleva ninguno
    public bool AlergenosRevisados { get; set; }
    public List<string> Utensilios { get; set; } = [];
    public List<string> MiseEnPlace { get; set; } = [];
    public string? NotaFinal { get; set; }
    public int UltimoPasoIndice { get; set; }
    // Sube en 1 con cada edición; sirve para detectar que otra tablet la cambió antes
    public int Version { get; set; }
}
