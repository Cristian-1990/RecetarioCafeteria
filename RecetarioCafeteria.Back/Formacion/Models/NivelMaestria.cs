namespace RecetarioCafeteria.Back.Formacion.Models;

/// <summary>Nivel que se gana jugando. No se reinicia con el mes. Van de menor a mayor.</summary>
public enum NivelMaestria
{
    Aprendiz,
    Barista,
    BaristaExperto,
    MaestroDeBarra
}

public static class NivelMaestriaTexto
{
    /// <summary>Nombre del nivel tal y como se enseña en pantalla.</summary>
    public static string Nombre(this NivelMaestria nivel) => nivel switch
    {
        NivelMaestria.Aprendiz => "Aprendiz",
        NivelMaestria.Barista => "Barista",
        NivelMaestria.BaristaExperto => "Barista experto",
        _ => "Maestro de barra"
    };
}
