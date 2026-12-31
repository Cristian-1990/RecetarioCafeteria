using RecetarioCafeteria.Back.Formacion.Dto;
using RecetarioCafeteria.Back.Formacion.Entity;

namespace RecetarioCafeteria.Back.Formacion.Mappers;

public static class PreguntaMapper
{
    public static CategoriaResponse ToResponse(this CategoriaEntity entity) => new(entity.Id, entity.Nombre);

    public static PreguntaResponse ToResponse(this PreguntaEntity entity) => new(
        entity.Id, entity.Categoria.ToResponse(), entity.Texto, entity.Opciones.ToList(), entity.Correcta,
        entity.Explicacion, entity.Activa);
}
