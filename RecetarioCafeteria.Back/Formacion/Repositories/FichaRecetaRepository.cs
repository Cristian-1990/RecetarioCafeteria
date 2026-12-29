using Microsoft.EntityFrameworkCore;
using RecetarioCafeteria.Back.Formacion.Entity;

namespace RecetarioCafeteria.Back.Formacion.Repositories;

public class FichaRecetaRepository(FormacionDbContext context) : IFichaRecetaRepository
{
    public Task<FichaRecetaEntity?> GetAsync(int recetaId) =>
        context.FichasReceta.AsNoTracking().AsSplitQuery()
            .Include(f => f.Ingredientes).Include(f => f.Pasos).Include(f => f.Intrusos.OrderBy(i => i.Id))
            .FirstOrDefaultAsync(f => f.RecetaId == recetaId);

    public async Task<IReadOnlySet<int>> GetRevisadasAsync() =>
        await context.FichasReceta.Select(f => f.RecetaId).ToHashSetAsync();

    public async Task ReplaceAsync(FichaRecetaEntity ficha)
    {
        // Todo o nada: si falla al guardar la nueva, se queda la que había
        await using var transaccion = await context.Database.BeginTransactionAsync();
        await context.FichasReceta.Where(f => f.RecetaId == ficha.RecetaId).ExecuteDeleteAsync();
        context.FichasReceta.Add(ficha);
        await context.SaveChangesAsync();
        await transaccion.CommitAsync();
    }
}
