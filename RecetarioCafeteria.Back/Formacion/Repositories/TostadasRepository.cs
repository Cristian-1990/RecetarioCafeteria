using Microsoft.EntityFrameworkCore;
using RecetarioCafeteria.Back.Formacion.Entity;

namespace RecetarioCafeteria.Back.Formacion.Repositories;

public class TostadasRepository(FormacionDbContext context) : ITostadasRepository
{
    public async Task<IReadOnlyList<RecetaTostadaEntity>> GetRecetasAsync() =>
        await context.RecetasTostada.AsNoTracking()
            .Include(r => r.Pan).Include(r => r.Capas.OrderBy(c => c.Orden)).ThenInclude(c => c.Ingrediente)
            .OrderBy(r => r.Id).ToListAsync();

    public async Task<IReadOnlyList<IngredienteTostadaEntity>> GetIngredientesAsync() =>
        (await context.IngredientesTostada.AsNoTracking().ToListAsync())
            .OrderByDescending(i => i.EsPan).ThenBy(i => i.Nombre, StringComparer.CurrentCultureIgnoreCase).ToList();

    public async Task<AjustesTostadasEntity> GetAjustesAsync() =>
        await context.AjustesTostadas.AsNoTracking().FirstOrDefaultAsync() ?? new AjustesTostadasEntity();

    public async Task<bool> SaveRecetaAsync(RecetaTostadaEntity receta)
    {
        await using var transaccion = await context.Database.BeginTransactionAsync();
        if (receta.Id == 0)
        {
            context.RecetasTostada.Add(receta);
        }
        else
        {
            if (!await context.RecetasTostada.AnyAsync(r => r.Id == receta.Id))
                return false;

            // Las capas se cambian enteras: de una en una, dos que se intercambian chocarían por el camino
            await context.Set<CapaTostadaEntity>().Where(c => c.RecetaId == receta.Id).ExecuteDeleteAsync();
            context.Entry(receta).State = EntityState.Modified;
            context.Set<CapaTostadaEntity>().AddRange(receta.Capas);
        }

        await context.SaveChangesAsync();
        await transaccion.CommitAsync();
        return true;
    }

    public async Task<bool> ActivarAsync(int recetaId, bool activa) =>
        await context.RecetasTostada.Where(r => r.Id == recetaId).ExecuteUpdateAsync(r => r.SetProperty(x => x.Activa, activa)) > 0;

    public Task CreateIngredienteAsync(IngredienteTostadaEntity ingrediente)
    {
        context.IngredientesTostada.Add(ingrediente);
        return context.SaveChangesAsync();
    }

    public async Task<bool> CreatePartidaAsync(
        PartidaTostadasEntity partida, ContadorTostadasEntity contador, IReadOnlyList<ContadorErrorTostadaEntity> errores)
    {
        // Como en los tests: la transacción reserva la escritura y dos personas a la vez no se pisan el contador
        await using var transaccion = await context.Database.BeginTransactionAsync();

        var trabajador = await context.Users.FindAsync(partida.TrabajadorId);
        if (trabajador is null)
            return false;

        var guardado = await context.ContadoresTostadas.FindAsync(contador.Mes, trabajador.Turno);
        if (guardado is null)
        {
            guardado = new ContadorTostadasEntity { Mes = contador.Mes, Turno = trabajador.Turno };
            context.ContadoresTostadas.Add(guardado);
        }

        guardado.Partidas += contador.Partidas;
        guardado.PuntosTotales += contador.PuntosTotales;
        guardado.MejorRacha = Math.Max(guardado.MejorRacha, contador.MejorRacha);
        guardado.PanesQuemados += contador.PanesQuemados;
        guardado.PanesPalidos += contador.PanesPalidos;

        foreach (var error in errores)
        {
            var anterior = await context.ContadoresErrorTostada.FindAsync(error.RecetaId, error.IngredienteId, error.Mes, trabajador.Turno);
            if (anterior is null)
            {
                error.Turno = trabajador.Turno;
                context.ContadoresErrorTostada.Add(error);
            }
            else
            {
                anterior.Veces += error.Veces;
            }
        }

        context.PartidasTostadas.Add(partida);
        await context.SaveChangesAsync();
        await transaccion.CommitAsync();
        return true;
    }

    public async Task<int> GetMejorAsync(string trabajadorId) =>
        await context.PartidasTostadas.Where(p => p.TrabajadorId == trabajadorId).MaxAsync(p => (int?)p.Puntos) ?? 0;

    public async Task<IReadOnlyList<(string TrabajadorId, DateOnly Dia, int Servidas)>> GetServidasDelMesAsync(DateOnly mes)
    {
        var siguiente = mes.AddMonths(1);
        var dias = await context.PartidasTostadas
            .Where(p => p.Dia >= mes && p.Dia < siguiente)
            .GroupBy(p => new { p.TrabajadorId, p.Dia })
            .Select(g => new { g.Key.TrabajadorId, g.Key.Dia, Servidas = g.Sum(p => p.Servidas) })
            .ToListAsync();
        return dias.Select(d => (d.TrabajadorId, d.Dia, d.Servidas)).ToList();
    }

    public async Task<IReadOnlyList<ContadorTostadasEntity>> GetContadoresAsync() =>
        await context.ContadoresTostadas.AsNoTracking().ToListAsync();

    public async Task<IReadOnlyList<ContadorErrorTostadaEntity>> GetErroresAsync() =>
        await context.ContadoresErrorTostada.AsNoTracking().ToListAsync();
}
