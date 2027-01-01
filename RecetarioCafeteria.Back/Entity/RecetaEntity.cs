using RecetarioCafeteria.Back.Models;

namespace RecetarioCafeteria.Back.Entity;

public class RecetaEntity
{
    public int Id { get; set; }
    public string Titulo { get; set; } = string.Empty;
    public CategoriaReceta Categoria { get; set; }
    // El total. Se sigue guardando para que una versión anterior de la app pueda abrir esta base
    public int TiempoMinutos { get; set; }
    public int MinutosElaboracion { get; set; }
    public int MinutosHorneado { get; set; }
    public int MinutosEspera { get; set; }
    public int Raciones { get; set; } = 4;
    // Solo en algunas recetas se dejan cambiar las raciones al consultarla
    public bool RacionesModificables { get; set; }
    public string FotoUrl { get; set; } = string.Empty;
    public List<IngredienteEntity> Ingredientes { get; set; } = [];
    public List<PasoEntity> Pasos { get; set; } = [];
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
