using Microsoft.EntityFrameworkCore;
using RecetarioCafeteria.Back.Formacion.Entity;

namespace RecetarioCafeteria.Back.Formacion.Repositories;

public class TostadasRepository(FormacionDbContext context) : ITostadasRepository
{
    public async Task<IReadOnlyList<RecetaTostadaEntity>> GetActivasAsync() =>
        await context.RecetasTostada.AsNoTracking()
            .Include(r => r.Pan).Include(r => r.Capas).ThenInclude(c => c.Ingrediente)
            .Where(r => r.Activa).OrderBy(r => r.Id).ToListAsync();

    public async Task<IReadOnlyList<IngredienteTostadaEntity>> GetIngredientesAsync() =>
        await context.IngredientesTostada.AsNoTracking().OrderBy(i => i.Id).ToListAsync();

    public async Task<AjustesTostadasEntity> GetAjustesAsync() =>
        await context.AjustesTostadas.AsNoTracking().FirstOrDefaultAsync() ?? new AjustesTostadasEntity();
}
