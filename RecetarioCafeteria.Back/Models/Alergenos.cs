namespace RecetarioCafeteria.Back.Models;

/// <summary>Cómo se leen los alérgenos en pantalla y qué recetas quedan al quitar algunos.</summary>
public static class Alergenos
{
    public static string Nombre(this Alergeno alergeno) => alergeno switch
    {
        Alergeno.FrutosDeCascara => "Frutos de cáscara",
        Alergeno.Crustaceos => "Crustáceos",
        Alergeno.Lacteos => "Lácteos",
        Alergeno.Sesamo => "Sésamo",
        _ => alergeno.ToString()
    };

    /// <summary>Una lista vacía solo significa "no lleva" si alguien ha mirado las etiquetas.</summary>
    public static bool AlergenosSinEspecificar(this Receta receta) => receta.Alergenos.Count == 0 && !receta.AlergenosRevisados;

    /// <summary>Las trazas que no están ya entre los alérgenos que lleva.</summary>
    public static IReadOnlyList<Alergeno> SoloTrazas(this Receta receta) => receta.Trazas.Except(receta.Alergenos).Order().ToList();

    /// <summary>Tiene los alérgenos apuntados y no está ninguno de los que se quieren evitar, ni como traza.</summary>
    public static bool SinNinguno(this Receta receta, IReadOnlyCollection<Alergeno> evitar) =>
        receta.NoLleva(evitar) && !receta.Trazas.Intersect(evitar).Any();

    /// <summary>No lleva lo que se quiere evitar, pero puede tener trazas: no se puede dar por buena sin avisar.</summary>
    public static bool SoloEnTrazas(this Receta receta, IReadOnlyCollection<Alergeno> evitar) =>
        receta.NoLleva(evitar) && receta.Trazas.Intersect(evitar).Any();

    public static string EnTexto(this IEnumerable<Alergeno> alergenos) => string.Join(", ", alergenos.Order().Select(a => a.Nombre().ToLower()));

    private static bool NoLleva(this Receta receta, IEnumerable<Alergeno> evitar) =>
        !receta.AlergenosSinEspecificar() && !receta.Alergenos.Intersect(evitar).Any();
}
