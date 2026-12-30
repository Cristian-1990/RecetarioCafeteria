using Microsoft.AspNetCore.Identity;
using RecetarioCafeteria.Back.Formacion.Models;

namespace RecetarioCafeteria.Back.Formacion.Entity;

/// <summary>
/// Trabajador que entra en la formación. IdentityUser ya aporta el Id, el nombre (UserName, que aquí es
/// el alias), la huella de la contraseña y los datos del bloqueo por intentos fallidos.
/// </summary>
public class TrabajadorEntity : IdentityUser
{
    /// <summary>Ya no se pregunta: queda el valor por defecto. Sigue aquí porque es parte de la clave de los contadores.</summary>
    public Turno Turno { get; set; }
    public NivelMaestria Nivel { get; set; }
    public Rol Rol { get; set; }
    public bool Activo { get; set; } = true;
}
