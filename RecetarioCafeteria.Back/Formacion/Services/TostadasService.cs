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
using RecetarioCafeteria.Back.Formacion.Tostadas;
using Serilog;

namespace RecetarioCafeteria.Back.Formacion.Services;

public class TostadasService(ITostadasRepository repository, TimeProvider reloj) : ITostadasService
{
    public async Task<JuegoTostadasResponse> GetJuegoAsync() =>
        new((await repository.GetRecetasAsync()).Where(r => r.Activa).Select(r => r.ToResponse()).ToList(),
            (await repository.GetIngredientesAsync()).Select(i => i.ToResponse()).ToList(),
            (await repository.GetAjustesAsync()).ToResponse());

    public async Task<Result<FinTostadasResponse, DomainError>> TerminarAsync(string trabajadorId, PartidaTostadas partida)
    {
        var hoy = DateOnly.FromDateTime(reloj.GetLocalNow().DateTime);
        var mes = reloj.MesActual();
        try
        {
            var anterior = await repository.GetMejorAsync(trabajadorId);
            var guardada = await repository.CreatePartidaAsync(
                new PartidaTostadasEntity { TrabajadorId = trabajadorId, Dia = hoy, Puntos = partida.Puntos, Servidas = partida.Servidas },
                new ContadorTostadasEntity
                {
                    Mes = mes, Partidas = 1, PuntosTotales = partida.Puntos, MejorRacha = partida.MejorRacha,
                    PanesQuemados = partida.Fin is FinPartida.PanQuemado ? 1 : 0, PanesPalidos = partida.Palidos
                },
                partida.Fallos.Select(f => new ContadorErrorTostadaEntity
                {
                    RecetaId = f.Key.RecetaId, IngredienteId = f.Key.IngredienteId, Mes = mes, Veces = f.Value
                }).ToList());
            if (!guardada)
                return Result.Failure<FinTostadasResponse, DomainError>(TrabajadorErrors.NotFound());

            var servidasHoy = (await repository.GetServidasDelMesAsync(mes))
                .Where(d => d.TrabajadorId == trabajadorId && d.Dia == hoy).Sum(d => d.Servidas);
            return Result.Success<FinTostadasResponse, DomainError>(new FinTostadasResponse(
                Math.Max(anterior, partida.Puntos), partida.Puntos > anterior, ReglasTostadas.Ranking(servidasHoy)));
        }
        catch (DbUpdateException ex)
        {
            Log.Error(ex, "Error al guardar una partida de tostadas");
            return Result.Failure<FinTostadasResponse, DomainError>(TostadasErrors.DatabaseError(ex.Message));
        }
    }
}
