using RecetarioCafeteria.Back.Animaciones;

namespace RecetarioCafeteria.Back.Models;

public static class Busqueda
{
    /// <summary>Busca sin mirar tildes ni mayúsculas: "limon" encuentra "Juan de limón". Sin texto, valen todas.</summary>
    public static bool TituloContiene(this Receta receta, string? texto) =>
        CatalogoAnimaciones.Normalizar(receta.Titulo).Contains(CatalogoAnimaciones.Normalizar(texto ?? string.Empty));
}
