using RecetarioCafeteria.Back.Formacion.Dto;
using RecetarioCafeteria.Back.Formacion.Entity;

namespace RecetarioCafeteria.Back.Formacion.Mappers;

public static class PremioMapper
{
    public static PremioResponse ToResponse(this PremioEntity entity) =>
        new(entity.Id, entity.Titulo, entity.Descripcion, entity.Periodo);
}
