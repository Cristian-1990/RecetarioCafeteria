using RecetarioCafeteria.Back.Formacion.Dto;
using RecetarioCafeteria.Back.Formacion.Mappers;
using RecetarioCafeteria.Back.Formacion.Repositories;

namespace RecetarioCafeteria.Back.Formacion.Services;

public class TostadasService(ITostadasRepository repository) : ITostadasService
{
    public async Task<JuegoTostadasResponse> GetJuegoAsync() =>
        new((await repository.GetActivasAsync()).Select(r => r.ToResponse()).ToList(),
            (await repository.GetIngredientesAsync()).Select(i => i.ToResponse()).ToList(),
            (await repository.GetAjustesAsync()).ToResponse());
}
