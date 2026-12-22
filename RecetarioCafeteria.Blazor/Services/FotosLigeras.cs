namespace RecetarioCafeteria.Blazor.Services;

/// <summary>
/// Cambia una foto por su versión ligera (/images/ligeras, mismo nombre en .webp) si existe. La ruta
/// guardada en la receta no cambia, y una foto sin versión ligera se sigue viendo como siempre.
/// </summary>
public class FotosLigeras(IWebHostEnvironment entorno)
{
    public string Ruta(string foto)
    {
        var ligera = $"images/ligeras/{Path.GetFileNameWithoutExtension(foto)}.webp";
        return entorno.WebRootFileProvider.GetFileInfo(ligera).Exists ? $"/{ligera}" : foto;
    }
}
