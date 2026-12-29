using Microsoft.EntityFrameworkCore;
using RecetarioCafeteria.Back.Formacion.Entity;

namespace RecetarioCafeteria.Back.Formacion.Repositories;

public class PremioRepository(FormacionDbContext context) : IPremioRepository
{
    public async Task<IReadOnlyList<PremioEntity>> GetAllAsync() =>
        await context.Premios.AsNoTracking().OrderBy(p => p.Id).ToListAsync();

    public Task<PremioEntity?> GetByIdAsync(int id) =>
        context.Premios.FirstOrDefaultAsync(p => p.Id == id);

    public Task SaveAsync(PremioEntity premio)
    {
        context.Premios.Update(premio);
        return context.SaveChangesAsync();
    }

    public Task DeleteAsync(PremioEntity premio)
    {
        context.Premios.Remove(premio);
        return context.SaveChangesAsync();
    }
}
