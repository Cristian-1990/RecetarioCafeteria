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

    /// <summary>Una lista vacía no significa "no lleva": puede que nadie los haya apuntado.</summary>
    public static bool AlergenosSinEspecificar(this Receta receta) => receta.Alergenos.Count == 0;

    /// <summary>Tiene los alérgenos apuntados y no está ninguno de los que se quieren evitar.</summary>
    public static bool SinNinguno(this Receta receta, IEnumerable<Alergeno> evitar) =>
        !receta.AlergenosSinEspecificar() && !receta.Alergenos.Intersect(evitar).Any();
}
