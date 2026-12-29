namespace RecetarioCafeteria.Back.Formacion.Models;

public enum TipoReceta
{
    Bebida,
    Salado,
    Reposteria
}

public static class TipoRecetaTexto
{
    /// <summary>Nombre del grupo tal y como se enseña en pantalla.</summary>
    public static string Nombre(this TipoReceta tipo) => tipo switch
    {
        TipoReceta.Bebida => "Bebidas",
        TipoReceta.Salado => "Salados",
        _ => "Repostería"
    };
}
