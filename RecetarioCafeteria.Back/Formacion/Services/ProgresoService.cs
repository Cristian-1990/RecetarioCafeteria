using CSharpFunctionalExtensions;
using RecetarioCafeteria.Back.Errors.Common;
using RecetarioCafeteria.Back.Formacion.Dto;
using RecetarioCafeteria.Back.Formacion.Models;
using RecetarioCafeteria.Back.Formacion.Puntos;
using RecetarioCafeteria.Back.Formacion.Repositories;

namespace RecetarioCafeteria.Back.Formacion.Services;

public class ProgresoService(
    IIntentoRepository intentos, ITostadasRepository tostadas, ITrabajadorService trabajadores, TimeProvider reloj) : IProgresoService
{
    private const int Podio = 3;
    private const int Falladas = 3;

    public async Task<RankingResponse> GetRankingAsync(string trabajadorId)
    {
        var mes = reloj.MesActual();
        var tests = await intentos.GetTestsDelMesAsync(mes);

        // Las tostadas suman un poco, con un tope por día, y solo a quien ha hecho algún test
        var extra = (await tostadas.GetServidasDelMesAsync(mes))
            .GroupBy(d => d.TrabajadorId)
            .ToDictionary(g => g.Key, g => g.Sum(d => ReglasTostadas.Ranking(d.Servidas)));

        // En un empate va delante quien lo consiguió antes
        var puestos = tests
            .GroupBy(t => t.TrabajadorId)
            .Select(suyos => suyos.OrderByDescending(t => t.Puntos).ThenBy(t => t.FinUtc).First())
            .Select(t => t with { Puntos = t.Puntos + extra.GetValueOrDefault(t.TrabajadorId) })
            .OrderByDescending(t => t.Puntos).ThenBy(t => t.FinUtc)
            .Select((t, i) => new PuestoResponse(i + 1, t.Alias, t.Puntos, t.TrabajadorId == trabajadorId))
            .ToList();

        return new RankingResponse(mes, puestos.Take(Podio).ToList(), puestos.FirstOrDefault(p => p.EsMio),
            extra.GetValueOrDefault(trabajadorId));
    }

    public async Task<Result<PerfilResponse, DomainError>> GetPerfilAsync(string trabajadorId)
    {
        var trabajador = await trabajadores.GetByIdAsync(trabajadorId);
        if (trabajador.IsFailure)
            return Result.Failure<PerfilResponse, DomainError>(trabajador.Error);

        var terminados = await intentos.GetTerminadosAsync(trabajadorId);
        var tests = terminados.Where(i => i.Modo == ModoJuego.Test).ToList();
        var mejorRacha = tests.Select(t => t.MejorRacha).DefaultIfEmpty().Max();
        var masAciertos = tests.Select(t => t.Aciertos).DefaultIfEmpty().Max();
        var insignias = Insignias.De(
            tests.Count, terminados.Count - tests.Count, mejorRacha, masAciertos == TestService.PreguntasPorTest);

        return Result.Success<PerfilResponse, DomainError>(new PerfilResponse(
            trabajador.Value, tests.Count, tests.Select(t => t.Puntos).DefaultIfEmpty().Max(), mejorRacha, masAciertos,
            insignias, await intentos.GetMasFalladasAsync(trabajadorId, Falladas), await tostadas.GetMejorAsync(trabajadorId)));
    }
}
