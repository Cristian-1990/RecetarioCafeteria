using RecetarioCafeteria.Back.Models;

namespace RecetarioCafeteria.Back.Animaciones;

/// <summary>Recetas que se ven juntas dentro de una categoría, con la foto de portada del grupo.</summary>
public sealed record GrupoRecetas(string Titulo, CategoriaReceta Categoria, string Portada, string Prefijo, string[] Claves)
{
    /// <summary>Sin claves entra toda la categoría. Con claves, se sabe por los dibujos de sus pasos ("clave/paso"), así que no hace falta guardar nada en la base de datos.</summary>
    public bool Contiene(Receta receta) =>
        receta.Categoria == Categoria && (Claves.Length == 0 || receta.Pasos.Any(p => p.Animacion is { } a && Claves.Contains(a.Split('/')[0])));

    /// <summary>El título sin lo que ya dice el grupo: "Tostada de aguacate" queda en "Aguacate".</summary>
    public string NombreCorto(Receta receta)
    {
        var titulo = receta.Titulo;
        foreach (var inicio in new[] { $"{Prefijo} de ", $"{Prefijo} " })
            if (titulo.Length > inicio.Length && titulo.StartsWith(inicio, StringComparison.OrdinalIgnoreCase))
                return char.ToUpper(titulo[inicio.Length]) + titulo[(inicio.Length + 1)..];
        return titulo;
    }
}

public static class GruposRecetas
{
    public static readonly IReadOnlyList<GrupoRecetas> Todos =
    [
        new("Bebidas con café", CategoriaReceta.Cafe, "/images/ice-latte.webp", "", []),
        new("Bebidas sin café", CategoriaReceta.Bebidas, "/images/smoothie.webp", "", []),
        new("Bizcochos", CategoriaReceta.Reposteria, "/images/juan-limon.webp", "Bizcocho", ["banana-bread", "cookie-bizcocho", "juan-limon", "negro-borracho"]),
        new("Tartas", CategoriaReceta.Reposteria, "/images/carrot-cake.webp", "Tarta", ["carrot-cake", "cheesecake"]),
        new("Rellenos", CategoriaReceta.Salados, "/images/relleno-jamon-tomate.webp", "Relleno",
            ["relleno-jamon-tomate", "relleno-york-queso", "relleno-pavo-queso", "relleno-salmon-queso", "relleno-caprese", "relleno-atun-mayonesa"]),
        new("Tostadas especiales", CategoriaReceta.Salados, "/images/tostada-aguacate.webp", "Tostada",
            ["tostada-aguacate", "tostada-pesto-rosso", "tostada-hummus", "tostada-cacahuete", "tostada-bombay", "tostada-tomate"]),
        new("Croissants", CategoriaReceta.Salados, "/images/croissant-mixto.webp", "Croissant",
            ["croissant-mixto", "croissant-plancha", "croissant-cheesegg"])
    ];
}
