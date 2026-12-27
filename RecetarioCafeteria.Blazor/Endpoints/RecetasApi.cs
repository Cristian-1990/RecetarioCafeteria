using RecetarioCafeteria.Back.Models;
using RecetarioCafeteria.Back.Services.Recetas;

namespace RecetarioCafeteria.Blazor.Endpoints;

/// <summary>
/// Lo que CafeStock necesita de cada receta para calcular su coste (escandallo). Es un contrato
/// entre las dos apps: quitar o renombrar un campo de aquí rompe CafeStock.
/// </summary>
public record RecetaApi(int Id, string Titulo, string Categoria, int Raciones,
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
    }

    // Los enums van por nombre: el número depende del orden en que estén declarados
    private static RecetaApi AApi(Receta receta) => new(
        receta.Id,
        receta.Titulo,
        receta.Categoria.ToString(),
        receta.Raciones,
        receta.MinutosElaboracion,
        receta.MinutosHorneado,
        receta.MinutosEspera,
        receta.Ingredientes.Select(i => new IngredienteApi(i.Nombre, i.Cantidad, i.Unidad.ToString())).ToList());
}
