using RecetarioCafeteria.Back.Models;

namespace RecetarioCafeteria.Back.Animaciones;

/// <summary>Recetas que se ven juntas dentro de una categoría, con la foto de portada del grupo.</summary>
public sealed record GrupoRecetas(string Titulo, CategoriaReceta Categoria, string Portada, string[] Claves)
{
    /// <summary>Se sabe por los dibujos de sus pasos ("clave/paso"), así que no hace falta guardar nada en la base de datos.</summary>
    public bool Contiene(Receta receta) =>
        receta.Categoria == Categoria && receta.Pasos.Any(p => p.Animacion is { } a && Claves.Contains(a.Split('/')[0]));
}

public static class GruposRecetas
{
    public static readonly IReadOnlyList<GrupoRecetas> Todos =
    [
        new("Rellenos", CategoriaReceta.Salados, "/images/relleno-jamon-tomate.webp",
            ["relleno-jamon-tomate", "relleno-york-queso", "relleno-pavo-queso", "relleno-salmon-queso", "relleno-caprese", "relleno-atun-mayonesa"]),
        new("Tostadas especiales", CategoriaReceta.Salados, "/images/tostada-aguacate.webp",
            ["tostada-aguacate", "tostada-pesto-rosso", "tostada-hummus", "tostada-cacahuete"])
    ];
}
