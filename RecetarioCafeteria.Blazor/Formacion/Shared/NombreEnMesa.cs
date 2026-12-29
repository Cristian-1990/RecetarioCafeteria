namespace RecetarioCafeteria.Blazor.Formacion.Shared;

/// <summary>Las etiquetas de los alimentos de la mesa.</summary>
public static class NombreEnMesa
{
    private const int PalabraLarga = 10;

    /// <summary>Una palabra no se parte: si es larga ("Mantequilla"), va algo más pequeña para no pisar a la de al lado.</summary>
    public static string? Clase(string nombre) => nombre.Split(' ').Any(p => p.Length >= PalabraLarga) ? "larga" : null;
}
