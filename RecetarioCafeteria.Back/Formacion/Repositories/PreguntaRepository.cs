using Microsoft.EntityFrameworkCore;
using RecetarioCafeteria.Back.Formacion.Entity;

namespace RecetarioCafeteria.Back.Formacion.Repositories;

public class PreguntaRepository(FormacionDbContext context) : IPreguntaRepository
{
    public async Task<IReadOnlyList<CategoriaEntity>> GetCategoriasAsync() =>
        await context.Categorias.OrderBy(c => c.Id).ToListAsync();

    public async Task<IReadOnlyList<PreguntaEntity>> GetAllAsync() =>
        await context.Preguntas.AsNoTracking().Include(p => p.Categoria)
            .OrderBy(p => p.CategoriaId).ThenBy(p => p.Id).ToListAsync();

    public Task<PreguntaEntity?> GetByIdAsync(int id) =>
        context.Preguntas.Include(p => p.Categoria).FirstOrDefaultAsync(p => p.Id == id);

    public async Task<IReadOnlyList<PreguntaEntity>> GetAlAzarAsync(int cuantas) =>
        await context.Preguntas.AsNoTracking().Include(p => p.Categoria)
            .Where(p => p.Activa).OrderBy(_ => EF.Functions.Random()).Take(cuantas).ToListAsync();

    public Task SaveAsync(CategoriaEntity categoria)
    {
        context.Categorias.Update(categoria);
        return context.SaveChangesAsync();
    }

    public Task SaveAsync(PreguntaEntity pregunta)
    {
        context.Preguntas.Update(pregunta);
        return context.SaveChangesAsync();
    }
}
