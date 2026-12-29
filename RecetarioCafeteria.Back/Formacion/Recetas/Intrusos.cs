using RecetarioCafeteria.Back.Formacion.Dto;
using RecetarioCafeteria.Back.Formacion.Entity;
using RecetarioCafeteria.Back.Formacion.Puntos;

namespace RecetarioCafeteria.Back.Formacion.Recetas;

/// <summary>Los ingredientes que se cuelan en la despensa sin ir en la receta.</summary>
public static class Intrusos
{
    public const int Automaticos = 4;

    /// <summary>Los que haya escrito el encargado o, si no hay, unos al azar de otras recetas.</summary>
    public static IEnumerable<IngredienteJuego> Para(
        RecetaLeida receta, IReadOnlyList<RecetaLeida> todas, IReadOnlyList<IntrusoEntity> escritos)
    {
        if (escritos.Count > 0)
        {
            var dibujos = todas.SelectMany(r => r.Ingredientes).Where(i => i.Dibujo is not null)
                .DistinctBy(i => i.Clave).ToDictionary(i => i.Clave, i => i.Dibujo);
            return escritos.Select(i => new IngredienteJuego(
                i.Nombre, dibujos.GetValueOrDefault(NombreIngrediente.Clave(i.Nombre)), true,
                i.Motivo.Length > 0 ? i.Motivo : null));
        }

        return AlAzar(receta, todas).Take(Automaticos);
    }

    /// <summary>Los de una ronda, que cada nivel usa más: primero los del encargado y después otros al azar.</summary>
    public static IEnumerable<IngredienteJuego> ParaRonda(
        RecetaLeida receta, IReadOnlyList<RecetaLeida> todas, IReadOnlyList<IntrusoEntity> escritos)
    {
        var suyos = Para(receta, todas, escritos);
        return suyos.Concat(AlAzar(receta, todas))
            .DistinctBy(i => NombreIngrediente.Clave(i.Nombre))
            .Take(ReglasIntruso.MaximoIntrusos);
    }

    // Primero los de recetas parecidas: un mollete en un batido no engaña a nadie
    private static IEnumerable<IngredienteJuego> AlAzar(RecetaLeida receta, IReadOnlyList<RecetaLeida> todas) =>
        Candidatos(receta, todas)
            .OrderBy(c => c.Origen.Tipo != receta.Tipo).ThenBy(_ => Random.Shared.Next())
            .Select(c => new IngredienteJuego(c.Ingrediente.Nombre, c.Ingrediente.Dibujo, true, $"Aquí no va. Es de «{c.Origen.Titulo}»."));

    /// <summary>
    /// Ingredientes de otras recetas que no se parecen a nada de lo que se nombra en esta. Se mira también el
    /// texto de los pasos: ahí sale, por ejemplo, la mantequilla del molde.
    /// </summary>
    public static IReadOnlyList<(IngredienteLeido Ingrediente, RecetaLeida Origen)> Candidatos(
        RecetaLeida receta, IReadOnlyList<RecetaLeida> todas) =>
        todas.Where(r => r.Id != receta.Id)
            .OrderBy(r => r.Tipo != receta.Tipo)
            .SelectMany(r => r.Ingredientes.Select(i => (Ingrediente: i, Origen: r)))
            .Where(c => !NombreIngrediente.Palabras(c.Ingrediente.Nombre).Any(receta.Palabras.Contains))
            .DistinctBy(c => c.Ingrediente.Clave)
            .ToList();
}
