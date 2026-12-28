using Microsoft.AspNetCore.Identity;
using RecetarioCafeteria.Back.Formacion.Models;

namespace RecetarioCafeteria.Back.Formacion.Entity;

/// <summary>
/// Trabajador que entra en la formación. IdentityUser ya aporta el Id, el nombre (UserName, que aquí es
/// el alias), la huella de la contraseña y los datos del bloqueo por intentos fallidos.
/// </summary>
public class TrabajadorEntity : IdentityUser
{
    public Turno Turno { get; set; }
    public NivelMaestria Nivel { get; set; }
    public bool Activo { get; set; } = true;
}
