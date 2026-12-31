using Microsoft.EntityFrameworkCore;
using RecetarioCafeteria.Back.Formacion.Entity;

namespace RecetarioCafeteria.Back.Formacion.Seed;

/// <summary>
/// Las cinco tostadas de la carta y los ingredientes para empezar a jugar. Se cargan una sola vez: después
/// manda lo que cambie el encargado. La sal y la lima no están porque van al lado del plato, no encima.
/// </summary>
public static class TostadasIniciales
{
    private const string MasaMadre = "Pan de masa madre";

    private static readonly (string Nombre, string Dibujo)[] Panes = [(MasaMadre, "tostadas-juego/pan"), ("Pan de molde", "tostadas-juego/panmolde")];

    private static readonly (string Nombre, string Dibujo)[] Ingredientes =
    [
        ("Aguacate", "tostadas-juego/aguacate"), ("Cherry", "tostadas-juego/cherry"),
        ("Queso feta", "tostadas-juego/feta"), ("Queso lonchas", "tostadas-juego/queso"),
        ("Jamón", "tostadas-juego/jamon"), ("Tomate", "tostadas-juego/tomate"),
        ("Aceite", "tostadas-juego/aceite"), ("Huevo", "tostadas-juego/huevo"),
        ("Mermelada", "tostadas-juego/mermelada"), ("Mantequilla", "tostadas-juego/mantequilla"),
        ("Sésamo negro", "tostada-aguacate/sesamo"), ("Pesto rosso", "tostada-pesto-rosso/pesto"),
        ("Tajín", "tostada-pesto-rosso/tajin"), ("Hummus", "tostada-hummus/hummus"),
        ("Arándanos", "tostada-hummus/arandanos"), ("Rúcula", "tostada-hummus/rucula"),
        ("Pimentón", "tostada-hummus/pimenton"), ("Crema de cacahuete", "tostada-cacahuete/cacahuete"),
        ("Plátano", "tostada-cacahuete/platano"), ("Leche condensada", "tostada-cacahuete/condensada"),
        ("Amapola", "tostada-cacahuete/amapola"), ("Queso crema", "tostada-bombay/crema"),
        ("Salsa Bombay", "tostada-bombay/salsa"), ("Brotes", "tostada-bombay/brotes")
    ];

    private static readonly (string Nombre, string[] Capas)[] Recetas =
    [
        ("Tostada de aguacate", ["Aguacate", "Cherry", "Queso feta", "Sésamo negro"]),
        ("Tostada de pesto rosso", ["Aguacate", "Pesto rosso", "Tajín", "Sésamo negro"]),
        ("Tostada de hummus", ["Hummus", "Arándanos", "Queso feta", "Rúcula", "Pimentón", "Aceite"]),
        ("Tostada de crema de cacahuete", ["Crema de cacahuete", "Plátano", "Leche condensada", "Amapola"]),
        ("Tostada Bombay", ["Queso crema", "Aguacate", "Huevo", "Salsa Bombay", "Tajín", "Sésamo negro", "Aceite", "Brotes"])
    ];

    public static async Task SembrarAsync(FormacionDbContext context)
    {
        // La fila de los ajustes no se borra nunca: si está, esto ya se cargó
        if (await context.AjustesTostadas.AnyAsync())
            return;

        var ingredientes = Panes.Select(p => new IngredienteTostadaEntity { Nombre = p.Nombre, Dibujo = p.Dibujo, EsPan = true })
            .Concat(Ingredientes.Select(i => new IngredienteTostadaEntity { Nombre = i.Nombre, Dibujo = i.Dibujo }))
            .ToDictionary(i => i.Nombre);

        context.IngredientesTostada.AddRange(ingredientes.Values);
        context.RecetasTostada.AddRange(Recetas.Select(r => new RecetaTostadaEntity
        {
            Nombre = r.Nombre,
            Pan = ingredientes[MasaMadre],
            Capas = r.Capas.Select((nombre, i) => new CapaTostadaEntity { Orden = i + 1, Ingrediente = ingredientes[nombre] }).ToList()
        }));
        context.AjustesTostadas.Add(new AjustesTostadasEntity());
        await context.SaveChangesAsync();
    }
}
