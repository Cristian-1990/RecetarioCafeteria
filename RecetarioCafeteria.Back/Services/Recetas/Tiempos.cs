using RecetarioCafeteria.Back.Models;

namespace RecetarioCafeteria.Back.Services.Recetas;

/// <summary>Cómo se escriben los tiempos de una receta en pantalla.</summary>
public static class Tiempos
{
    /// <summary>45 → "45 min", 120 → "2 h", 210 → "3 h 30 min".</summary>
    public static string Texto(int minutos) => (minutos / 60, minutos % 60) switch
    {
        (0, var m) => $"{m} min",
        (var h, 0) => $"{h} h",
        var (h, m) => $"{h} h {m} min"
    };

    /// <summary>Null si todo el tiempo es elaboración: no habría nada que separar.</summary>
    public static string? Desglose(Receta receta)
    {
        if (receta is { MinutosHorneado: 0, MinutosEspera: 0 })
            return null;

        var partes = new List<string> { $"Elaboración {Texto(receta.MinutosElaboracion)}" };
        if (receta.MinutosHorneado > 0)
            partes.Add($"Horneado {Texto(receta.MinutosHorneado)}");
        if (receta.MinutosEspera > 0)
            partes.Add($"Espera aparte {Texto(receta.MinutosEspera)}");
        // Espacios que no se parten: en el móvil, cada tiempo baja de línea entero
        return string.Join(" · ", partes.Select(p => p.Replace(' ', '\u00A0')));
    }
}
