using RecetarioCafeteria.Back.Formacion.Dto;
using RecetarioCafeteria.Back.Formacion.Entity;

namespace RecetarioCafeteria.Back.Formacion.Mappers;

public static class TostadasMapper
{
    public static IngredienteTostadaResponse ToResponse(this IngredienteTostadaEntity entity) =>
        new(entity.Id, entity.Nombre, entity.Dibujo, entity.EsPan);

    public static RecetaTostadaResponse ToResponse(this RecetaTostadaEntity entity) =>
        new(entity.Id, entity.Nombre, entity.Pan.ToResponse(),
            entity.Capas.OrderBy(c => c.Orden).Select(c => c.Ingrediente.ToResponse()).ToList());

    public static TostadaEditableResponse ToEditable(this RecetaTostadaEntity entity) =>
        new(entity.Id, entity.Nombre, entity.Activa, entity.Pan.Nombre, entity.Capas.OrderBy(c => c.Orden).Select(c => c.Ingrediente.ToResponse()).ToList());

    public static AjustesTostadasResponse ToResponse(this AjustesTostadasEntity entity) =>
        new(TimeSpan.FromSeconds(entity.DoradoDesde), TimeSpan.FromSeconds(entity.DoradoHasta), TimeSpan.FromSeconds(entity.Quemado),
            TimeSpan.FromSeconds(entity.Paciencia), entity.ComandasSimultaneas, entity.Tostadoras);
}
