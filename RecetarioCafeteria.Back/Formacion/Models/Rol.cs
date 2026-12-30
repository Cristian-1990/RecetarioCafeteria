namespace RecetarioCafeteria.Back.Formacion.Models;

/// <summary>
/// Qué puede hacer cada usuario. Van de menos a más: cada uno puede también lo de los anteriores. Son los
/// mismos nombres que en CafeStock, para poder compartir usuarios más adelante.
/// </summary>
public enum Rol
{
    /// <summary>Consulta y juega en la formación.</summary>
    Trabajador,

    /// <summary>Además cambia recetas, presentaciones y el contenido de la formación.</summary>
    Encargado,

    /// <summary>Además gestiona los usuarios.</summary>
    Admin
}
