using CSharpFunctionalExtensions;
using Microsoft.EntityFrameworkCore;
using RecetarioCafeteria.Back.Errors.Common;
using RecetarioCafeteria.Back.Formacion.Dto;
using RecetarioCafeteria.Back.Formacion.Entity;
using RecetarioCafeteria.Back.Formacion.Errors;
using RecetarioCafeteria.Back.Formacion.Models;
using RecetarioCafeteria.Back.Formacion.Recetas;
using RecetarioCafeteria.Back.Formacion.Repositories;
using Serilog;

namespace RecetarioCafeteria.Back.Formacion.Services;

public class ElaboraService(
    ILectorRecetas lector, IFichaRecetaRepository fichas, IElaboracionRepository elaboraciones, TimeProvider reloj) : IElaboraService
{
    /// <summary>Con dos pasos se acierta el orden por descarte: solo se juega la despensa.</summary>
    public const int MinimoPasos = 3;

    public async Task<IReadOnlyList<RecetaParaJugar>> GetRondaAsync(TipoReceta? categoria)
    {
        var todas = await lector.GetAllAsync();
        var escritas = await fichas.GetAllAsync();
        var ronda = todas
            .Where(r => SePuedeJugar(r) && (categoria is null || r.Tipo == categoria))
            .Select(r =>
            {
                var ficha = escritas.GetValueOrDefault(r.Id);
                return Preparar(r, ficha, Intrusos.ParaRonda(r, todas, ficha?.Intrusos ?? []));
            })
            .ToArray();
        Random.Shared.Shuffle(ronda);
        return ronda;
    }

    public async Task<Result<RecetaParaJugar, DomainError>> EmpezarAsync(int recetaId)
    {
        var todas = await lector.GetAllAsync();
        var receta = todas.FirstOrDefault(r => r.Id == recetaId);
        if (receta is null || !SePuedeJugar(receta))
            return Result.Failure<RecetaParaJugar, DomainError>(RecetaJuegoErrors.NotFound());

        var ficha = await fichas.GetAsync(recetaId);
        var partida = Preparar(receta, ficha, Intrusos.Para(receta, todas, ficha?.Intrusos ?? []));
        var despensa = partida.Despensa.ToArray();
        Random.Shared.Shuffle(despensa);
        return Result.Success<RecetaParaJugar, DomainError>(partida with { Despensa = despensa });
    }

    public async Task<UnitResult<DomainError>> TerminarAsync(string trabajadorId, int recetaId, int fallos)
    {
        var elaboracion = new ElaboracionEntity
        {
            TrabajadorId = trabajadorId, RecetaId = recetaId, Fallos = fallos, FechaUtc = reloj.GetUtcNow().UtcDateTime
        };
        try
        {
            return await elaboraciones.CreateAsync(elaboracion, reloj.MesActual())
                ? UnitResult.Success<DomainError>()
                : UnitResult.Failure(TrabajadorErrors.NotFound());
        }
        catch (DbUpdateException ex)
        {
            Log.Error(ex, "Error al guardar una receta completada");
            return UnitResult.Failure(RecetaJuegoErrors.DatabaseError(ex.Message));
        }
    }

    private static RecetaParaJugar Preparar(RecetaLeida receta, FichaRecetaEntity? ficha, IEnumerable<IngredienteJuego> intrusos) =>
        new(receta.Id, receta.Titulo, receta.FotoUrl, Ingredientes(receta, ficha).Concat(intrusos).ToList(),
            Pasos(receta, ficha), receta.Presentacion);

    private static bool SePuedeJugar(RecetaLeida receta) => receta.Ingredientes.Any(i => !i.Opcional);

    // Los opcionales no salen: ni ponerlos ni olvidarlos es un error
    private static IEnumerable<IngredienteJuego> Ingredientes(RecetaLeida receta, FichaRecetaEntity? ficha) =>
        receta.Ingredientes.Where(i => !i.Opcional)
            .Select(i => new IngredienteJuego(i.Nombre, i.Dibujo, false, Explicaciones.De(receta, i, ficha)));

    private static List<PasoJuego> Pasos(RecetaLeida receta, FichaRecetaEntity? ficha)
    {
        var pasos = new List<PasoJuego>();
        if (receta.Pasos.Count < MinimoPasos)
            return pasos;

        var bloque = 0;
        var anteriorSuelto = false;
        foreach (var paso in receta.Pasos)
        {
            var suelto = !Explicaciones.OrdenImporta(paso, ficha);
            if (!suelto || !anteriorSuelto)
                bloque++;
            anteriorSuelto = suelto;
            pasos.Add(new PasoJuego(paso.Titulo, paso.Detalle, paso.Animacion, Explicaciones.De(paso, ficha), bloque));
        }

        return pasos;
    }
}
