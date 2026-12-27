namespace RecetarioCafeteria.Blazor.Services;

/// <summary>
/// Cambia una foto por su versión ligera (/images/ligeras, mismo nombre en .webp) si existe. La ruta
/// guardada en la receta no cambia, y una foto sin versión ligera se sigue viendo como siempre.
/// Añade la fecha del archivo (?v=...) para que, si la foto cambia, el navegador no enseñe la antigua que tenía guardada.
/// </summary>
public class FotosLigeras(IWebHostEnvironment entorno)
{
    public string Ruta(string foto)
    {
        var ligera = $"images/ligeras/{Path.GetFileNameWithoutExtension(foto)}.webp";
        return ConFecha($"/{ligera}") ?? ConFecha(foto) ?? foto;
    }

    private string? ConFecha(string ruta)
    {
        var archivo = entorno.WebRootFileProvider.GetFileInfo(ruta);
        return archivo.Exists ? $"{ruta}?v={archivo.LastModified.ToUnixTimeSeconds()}" : null;
    }
}
