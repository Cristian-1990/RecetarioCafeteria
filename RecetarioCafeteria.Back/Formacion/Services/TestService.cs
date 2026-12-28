using CSharpFunctionalExtensions;
using Microsoft.EntityFrameworkCore;
using RecetarioCafeteria.Back.Errors.Common;
using RecetarioCafeteria.Back.Formacion.Dto;
using RecetarioCafeteria.Back.Formacion.Entity;
using RecetarioCafeteria.Back.Formacion.Errors;
using RecetarioCafeteria.Back.Formacion.Mappers;
using RecetarioCafeteria.Back.Formacion.Models;
using RecetarioCafeteria.Back.Formacion.Puntos;
using RecetarioCafeteria.Back.Formacion.Repositories;
using Serilog;

namespace RecetarioCafeteria.Back.Formacion.Services;

/// <summary>
/// Cada respuesta se guarda al momento: si a alguien se le va la conexión, lo que ya contestó no se pierde.
/// </summary>
public class TestService(IPreguntaRepository preguntas, IIntentoRepository intentos, TimeProvider reloj) : ITestService
{
    public const int PreguntasPorTest = 10;

    public async Task<Result<PartidaResponse, DomainError>> EmpezarAsync(string trabajadorId, ModoJuego modo)
    {
        var elegidas = await preguntas.GetAlAzarAsync(PreguntasPorTest);
        if (elegidas.Count < PreguntasPorTest)
            return Result.Failure<PartidaResponse, DomainError>(TestErrors.FaltanPreguntas(PreguntasPorTest));

        var hoy = reloj.GetLocalNow();
        var intento = new IntentoEntity
        {
            TrabajadorId = trabajadorId,
            Modo = modo,
            Mes = new DateOnly(hoy.Year, hoy.Month, 1),
            InicioUtc = hoy.UtcDateTime
        };
        try
        {
            await intentos.CreateAsync(intento);
        }
        catch (DbUpdateException ex)
        {
            Log.Error(ex, "Error al empezar un test");
            return Result.Failure<PartidaResponse, DomainError>(TestErrors.DatabaseError(ex.Message));
        }

        return Result.Success<PartidaResponse, DomainError>(
            new PartidaResponse(intento.Id, modo, elegidas.Select(p => p.ToResponse()).ToList()));
    }

    public async Task<Result<MarcadorResponse, DomainError>> ResponderAsync(string trabajadorId, ResponderRequest request)
    {
        var intento = await intentos.GetAsync(request.IntentoId, trabajadorId);
        if (intento is null || intento.FinUtc is not null || intento.Respuestas.Any(r => r.PreguntaId == request.PreguntaId))
            return Result.Failure<MarcadorResponse, DomainError>(TestErrors.NotFound());

        var pregunta = await preguntas.GetByIdAsync(request.PreguntaId);
        if (pregunta is null)
            return Result.Failure<MarcadorResponse, DomainError>(TestErrors.NotFound());

        var conReloj = intento.Modo == ModoJuego.Test;
        var acierto = request.Elegida == pregunta.Correcta;
        var ganados = 0;
        if (acierto)
        {
            intento.Aciertos++;
            intento.Racha++;
            intento.MejorRacha = Math.Max(intento.MejorRacha, intento.Racha);
            ganados = conReloj ? ReglasPuntos.Acierto(request.Tiempo, intento.Racha) : 0;
            intento.Puntos += ganados;
        }
        else
        {
            intento.Racha = 0;
        }

        var nivel = ReglasPuntos.Nivel(intento.Aciertos);
        var terminado = intento.Respuestas.Count + 1 == PreguntasPorTest;
        if (terminado)
        {
            intento.FinUtc = reloj.GetUtcNow().UtcDateTime;
            // El nivel del trabajador es el mejor que ha sacado: sube, pero no baja
            if (conReloj && nivel > intento.Trabajador.Nivel)
                intento.Trabajador.Nivel = nivel;
        }

        try
        {
            await intentos.SaveRespuestaAsync(intento, new RespuestaEntity
            {
                PreguntaId = pregunta.Id,
                CategoriaId = pregunta.CategoriaId,
                Elegida = request.Elegida,
                Acierto = acierto,
                Milisegundos = (int)request.Tiempo.TotalMilliseconds
            });
        }
        catch (DbUpdateException ex)
        {
            Log.Error(ex, "Error al guardar la respuesta de un test");
            return Result.Failure<MarcadorResponse, DomainError>(TestErrors.DatabaseError(ex.Message));
        }

        return Result.Success<MarcadorResponse, DomainError>(new MarcadorResponse(
            acierto, ganados, intento.Puntos, intento.Aciertos, intento.Racha, intento.MejorRacha, terminado, nivel));
    }
}
