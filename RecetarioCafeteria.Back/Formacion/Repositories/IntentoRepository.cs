using Microsoft.EntityFrameworkCore;
using RecetarioCafeteria.Back.Formacion.Dto;
using RecetarioCafeteria.Back.Formacion.Entity;
using RecetarioCafeteria.Back.Formacion.Models;

namespace RecetarioCafeteria.Back.Formacion.Repositories;

public class IntentoRepository(FormacionDbContext context) : IIntentoRepository
{
    public Task CreateAsync(IntentoEntity intento)
    {
        context.Intentos.Add(intento);
        return context.SaveChangesAsync();
    }

    public Task<IntentoEntity?> GetAsync(int id, string trabajadorId) =>
        context.Intentos.Include(i => i.Trabajador).Include(i => i.Respuestas)
            .FirstOrDefaultAsync(i => i.Id == id && i.TrabajadorId == trabajadorId);

    public async Task SaveRespuestaAsync(IntentoEntity intento, RespuestaEntity respuesta)
    {
        // En SQLite la transacción reserva la escritura desde el principio: si dos personas responden la
        // misma pregunta a la vez, la segunda espera y suma sobre lo que dejó la primera.
        await using var transaccion = await context.Database.BeginTransactionAsync();

        var contador = await context.ContadoresPregunta.FindAsync(
            respuesta.PreguntaId, intento.Mes, intento.Trabajador.Turno, intento.Modo);
        if (contador is null)
        {
            contador = new ContadorPreguntaEntity
            {
                PreguntaId = respuesta.PreguntaId, Mes = intento.Mes, Turno = intento.Trabajador.Turno, Modo = intento.Modo
            };
            context.ContadoresPregunta.Add(contador);
        }

        contador.Respuestas++;
        contador.Aciertos += respuesta.Acierto ? 1 : 0;
        contador.MilisegundosTotales += respuesta.Milisegundos;
        intento.Respuestas.Add(respuesta);

        await context.SaveChangesAsync();
        await transaccion.CommitAsync();
    }

    public async Task<IReadOnlyList<TestHecho>> GetTestsDelMesAsync(DateOnly mes) =>
        await context.Intentos
            .Where(i => i.Modo == ModoJuego.Test && i.Mes == mes && i.FinUtc != null && i.Trabajador.Activo)
            .Select(i => new TestHecho(i.TrabajadorId, i.Trabajador.UserName!, i.Puntos, i.FinUtc!.Value))
            .ToListAsync();

    public async Task<IReadOnlyList<IntentoEntity>> GetTerminadosAsync(string trabajadorId) =>
        await context.Intentos.AsNoTracking()
            .Where(i => i.TrabajadorId == trabajadorId && i.FinUtc != null).ToListAsync();

    public async Task<IReadOnlyList<FalloResponse>> GetMasFalladasAsync(string trabajadorId, int cuantas)
    {
        var veces = await context.Intentos
            .Where(i => i.TrabajadorId == trabajadorId)
            .SelectMany(i => i.Respuestas)
            .Where(r => !r.Acierto && context.Preguntas.Any(p => p.Id == r.PreguntaId && p.Activa))
            .GroupBy(r => r.PreguntaId)
            .Select(g => new { PreguntaId = g.Key, Veces = g.Count() })
            .OrderByDescending(f => f.Veces).ThenBy(f => f.PreguntaId)
            .Take(cuantas).ToListAsync();

        var ids = veces.Select(f => f.PreguntaId).ToList();
        var preguntas = await context.Preguntas.AsNoTracking().Where(p => ids.Contains(p.Id)).ToDictionaryAsync(p => p.Id);
        return veces.Select(f =>
        {
            var p = preguntas[f.PreguntaId];
            return new FalloResponse(p.Texto, p.Opciones[p.Correcta], p.Explicacion, f.Veces);
        }).ToList();
    }
}
