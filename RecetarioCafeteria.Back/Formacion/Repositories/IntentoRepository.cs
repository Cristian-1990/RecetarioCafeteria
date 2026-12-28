using Microsoft.EntityFrameworkCore;
using RecetarioCafeteria.Back.Formacion.Entity;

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
}
