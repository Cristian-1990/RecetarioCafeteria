using RecetarioCafeteria.Back.Animaciones;
using RecetarioCafeteria.Back.Formacion.Models;
using RecetarioCafeteria.Back.Models;
using RecetarioCafeteria.Back.Services.Recetas;

namespace RecetarioCafeteria.Back.Formacion.Recetas;

public class LectorRecetas(IRecetaService recetas) : ILectorRecetas
{
    public async Task<IReadOnlyList<RecetaLeida>> GetAllAsync() =>
        (await recetas.GetAllAsync()).Select(Leer).OrderBy(r => r.Tipo).ThenBy(r => r.Titulo).ToList();

    private static RecetaLeida Leer(Receta receta)
    {
        var pasos = receta.Pasos.OrderBy(p => p.Fase).ThenBy(p => p.Orden).ToList();
        var dibujos = pasos.Select(p => CatalogoAnimaciones.RecetaDe(p.Animacion)).FirstOrDefault(r => r is not null);

        // Las nueces de la masa y las de decorar son el mismo ingrediente para el juego
        var ingredientes = receta.Ingredientes
            .Select(i => new IngredienteLeido(
                NombreIngrediente.Clave(i.Nombre), NombreIngrediente.Corto(i.Nombre),
                CatalogoAnimaciones.DibujoIngrediente(dibujos, i.Nombre), NombreIngrediente.EsOpcional(i.Nombre)))
            .OrderBy(i => i.Opcional)
            .DistinctBy(i => i.Clave)
            .ToList();

        var textos = new[] { receta.Titulo, receta.NotaFinal }
            .Concat(receta.Ingredientes.Select(i => i.Nombre))
            .Concat(receta.Pasos.SelectMany(p => new[] { p.Descripcion, p.Consejo }))
            .Concat(receta.Utensilios).Concat(receta.MiseEnPlace);

        return new RecetaLeida(
            receta.Id, receta.Titulo, receta.FotoUrl, Tipo(receta.Categoria), ingredientes, Leer(pasos),
            textos.OfType<string>().SelectMany(NombreIngrediente.Palabras).ToHashSet(),
            PresentacionesDibujadas.De(receta));
    }

    // La animación cambia menos que el texto del paso. Si falta o se repite, manda el texto
    private static List<PasoLeido> Leer(List<Paso> pasos) => pasos
        .Select(p =>
        {
            var animacion = CatalogoAnimaciones.Existe(p.Animacion) ? p.Animacion : null;
            var clave = animacion is not null && pasos.Count(o => o.Animacion == animacion) == 1 ? animacion : p.Descripcion;
            return new PasoLeido(clave, p.Descripcion, string.IsNullOrWhiteSpace(p.Consejo) ? null : p.Consejo, animacion);
        })
        .ToList();

    private static TipoReceta Tipo(CategoriaReceta categoria) => categoria switch
    {
        CategoriaReceta.Bebidas or CategoriaReceta.Cafe => TipoReceta.Bebida,
        CategoriaReceta.Salados => TipoReceta.Salado,
        _ => TipoReceta.Reposteria
    };
}
