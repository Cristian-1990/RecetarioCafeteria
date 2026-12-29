namespace RecetarioCafeteria.Blazor.Formacion.Shared;

/// <summary>Las etiquetas de los alimentos de la mesa.</summary>
public static class NombreEnMesa
{
    private const int PalabraLarga = 9;

    /// <summary>«Micromezclum» no cabe en una carta de móvil: se le dice por dónde partirse, y solo se parte si hace falta.</summary>
    public static string Texto(string nombre) => nombre.Replace("micromezclum", "micro\u00ADmezclum");

    /// <summary>Una palabra no se parte: si es larga ("Mantequilla"), va algo más pequeña para no pisar a la de al lado.</summary>
    public static string? Clase(string nombre) => nombre.Split(' ').Any(p => p.Length >= PalabraLarga) ? "larga" : null;
}
