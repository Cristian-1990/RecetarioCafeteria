using RecetarioCafeteria.Back.Animaciones;
using RecetarioCafeteria.Back.Models;
using RecetarioCafeteria.Back.Services.Recetas;
using RecetarioCafeteria.Back.Validators.Common;
using RecetarioCafeteria.Blazor.Services;

namespace RecetarioCafeteria.Blazor.Endpoints;

/// <summary>
/// Lo que CafeStock necesita de cada receta para calcular su coste (escandallo). Es un contrato
/// entre las dos apps: quitar o renombrar un campo de aquí rompe CafeStock.
/// </summary>
public record RecetaApi(int Id, string Titulo, string Categoria, string? Subgrupo, int Raciones,
    int MinutosElaboracion, int MinutosHorneado, int MinutosEspera, IReadOnlyList<IngredienteApi> Ingredientes);

// Sin el Id del ingrediente: cambia cada vez que se edita la receta y no sirve para enlazar.
public record IngredienteApi(string Nombre, decimal Cantidad, string Unidad);

/// <summary>Recetas en solo lectura para otras apps. Sin PIN, igual que consultarlas en la web.</summary>
public static class RecetasApi
{
    public static void MapRecetasApi(this WebApplication app)
    {
        app.MapGet("/api/recetas", async (IRecetaService servicio) =>
            (await servicio.GetAllAsync()).Select(AApi));

        // La foto se pide por receta y no por su ruta: así CafeStock no depende de dónde se guardan.
        app.MapGet("/api/recetas/{id:int}/foto", async (int id, IRecetaService servicio, FotosLigeras fotos) =>
        {
            var receta = (await servicio.GetAllAsync()).FirstOrDefault(r => r.Id == id);
            if (receta is null || !RutaFoto.EsValida(receta.FotoUrl))
                return Results.NotFound();

            // Hay nombres con espacios y tildes: PathAndQuery los deja escritos como pide una dirección web
            var ruta = fotos.Ruta(receta.FotoUrl).TrimStart('/');
            return Results.LocalRedirect(new Uri($"http://localhost/{ruta}").PathAndQuery);
        });
    }

    // Los enums van por nombre: el número depende del orden en que estén declarados
    private static RecetaApi AApi(Receta receta) => new(
        receta.Id,
        receta.Titulo,
        receta.Categoria.ToString(),
        GruposRecetas.Todos.FirstOrDefault(g => g.Contiene(receta))?.Titulo,
        receta.Raciones,
        receta.MinutosElaboracion,
        receta.MinutosHorneado,
        receta.MinutosEspera,
        receta.Ingredientes.Select(i => new IngredienteApi(i.Nombre, i.Cantidad, i.Unidad.ToString())).ToList());
}
