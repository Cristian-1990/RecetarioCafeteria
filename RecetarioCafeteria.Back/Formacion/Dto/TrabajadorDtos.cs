using RecetarioCafeteria.Back.Formacion.Models;

namespace RecetarioCafeteria.Back.Formacion.Dto;

/// <summary>Lo que se enseña de un trabajador. Nunca lleva la contraseña ni su huella.</summary>
public record TrabajadorResponse(string Id, string Alias, NivelMaestria Nivel, Rol Rol, bool Activo, bool Bloqueado);

public record CrearTrabajadorRequest(string Alias, string Contrasena, Rol Rol = Rol.Trabajador)
{
    // Un record escribe todos sus campos al pasarlo a texto: así la contraseña no puede acabar en el log
    public override string ToString() => nameof(CrearTrabajadorRequest);
}

public record EditarTrabajadorRequest(string Alias, Rol Rol, bool Activo);
