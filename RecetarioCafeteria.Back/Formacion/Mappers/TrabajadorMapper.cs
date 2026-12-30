using RecetarioCafeteria.Back.Formacion.Dto;
using RecetarioCafeteria.Back.Formacion.Entity;

namespace RecetarioCafeteria.Back.Formacion.Mappers;

public static class TrabajadorMapper
{
    public static TrabajadorResponse ToResponse(this TrabajadorEntity entity) => new(
        entity.Id, entity.UserName!, entity.Nivel, entity.Rol, entity.Activo,
        entity.LockoutEnd > DateTimeOffset.UtcNow);
}
