using Microsoft.EntityFrameworkCore;
using RecetarioCafeteria.Back.Formacion.Entity;

namespace RecetarioCafeteria.Back.Formacion.Repositories;

public class ElaboracionRepository(FormacionDbContext context) : IElaboracionRepository
{
    public async Task<bool> CreateAsync(ElaboracionEntity elaboracion, DateOnly mes)
    {
        // Como en los tests: la transacción reserva la escritura y dos personas a la vez no se pisan el contador
        await using var transaccion = await context.Database.BeginTransactionAsync();

        var trabajador = await context.Users.FindAsync(elaboracion.TrabajadorId);
        if (trabajador is null)
            return false;

        var contador = await context.ContadoresReceta.FindAsync(elaboracion.RecetaId, mes, trabajador.Turno);
        if (contador is null)
        {
            contador = new ContadorRecetaEntity { RecetaId = elaboracion.RecetaId, Mes = mes, Turno = trabajador.Turno };
            context.ContadoresReceta.Add(contador);
        }

        if (elaboracion.Fallos == 0)
            contador.SinFallos++;
        else
            contador.ConFallos++;
        context.Elaboraciones.Add(elaboracion);

        await context.SaveChangesAsync();
        await transaccion.CommitAsync();
        return true;
    }

    public async Task<IReadOnlyDictionary<int, int>> GetMejoresAsync(string trabajadorId) =>
        await context.Elaboraciones
            .Where(e => e.TrabajadorId == trabajadorId)
            .GroupBy(e => e.RecetaId)
            .Select(g => new { g.Key, Fallos = g.Min(e => e.Fallos) })
            .ToDictionaryAsync(g => g.Key, g => g.Fallos);
}
