using RecetarioCafeteria.Back.Animaciones;
using RecetarioCafeteria.Back.Entity;
using RecetarioCafeteria.Back.Mappers;
using Microsoft.EntityFrameworkCore;

namespace RecetarioCafeteria.Back.Seed;

/// <summary>
/// Carga las recetas animadas de la cafetería en una base de datos vacía.
/// </summary>
public static class RecetaSeeder
{
    public static async Task SeedAsync(AppDbContext context)
    {
        await context.EnsureCreatedAsync();

        if (await context.Recetas.AnyAsync())
            return;

        context.Recetas.AddRange(RecetasAnimadas.Todas().Select(r => r.ToEntity()));
        await context.SaveChangesAsync();
    }

    /// <summary>
    /// Añade las recetas animadas que falten a una base que ya tiene recetas. Solo añade: no cambia ni
    /// borra nada. Se reconocen por sus animaciones, así que repetirlo no las duplica.
    /// </summary>
    public static async Task AñadirAnimadasAsync(AppDbContext context)
    {
        await context.EnsureCreatedAsync();

        var animaciones = await context.Pasos.Where(p => p.Animacion != null).Select(p => p.Animacion!).ToListAsync();
        var presentes = animaciones.Select(CatalogoAnimaciones.RecetaDe).ToHashSet();
        var faltan = RecetasAnimadas.Todas()
            .Where(r => !presentes.Contains(CatalogoAnimaciones.RecetaDe(r.Pasos[0].Animacion)));

        context.Recetas.AddRange(faltan.Select(r => r.ToEntity()));
        await context.SaveChangesAsync();
    }
}
