using RecetarioCafeteria.Back.Animaciones;
using RecetarioCafeteria.Back.Errors.Common;
using RecetarioCafeteria.Back.Errors.Recetas;
using RecetarioCafeteria.Back.Models;
using RecetarioCafeteria.Back.Validators.Common;
using CSharpFunctionalExtensions;

namespace RecetarioCafeteria.Back.Validators.Recetas;

public class RecetaValidador : IValidador<Receta>
{
    public const decimal CantidadMaxima = 100_000;

    public Result<Receta, DomainError> Validar(Receta receta)
    {
        var errores = new List<string>();

        if (string.IsNullOrWhiteSpace(receta.Titulo))
            errores.Add("La receta necesita un título");
        else if (receta.Titulo.Length > LimitesTexto.Titulo)
            errores.Add($"El título no puede pasar de {LimitesTexto.Titulo} caracteres");
        ComprobarMinutos(errores, "elaboración", receta.MinutosElaboracion);
        ComprobarMinutos(errores, "horneado", receta.MinutosHorneado);
        ComprobarMinutos(errores, "espera", receta.MinutosEspera);
        if (receta.Raciones is < 1 or > 1_000)
            errores.Add("Las raciones tienen que estar entre 1 y 1000");

        LimitesTexto.ComprobarLista(errores, "ingredientes", receta.Ingredientes);
        LimitesTexto.ComprobarLista(errores, "pasos", receta.Pasos);
        LimitesTexto.ComprobarLista(errores, "utensilios", receta.Utensilios);
        LimitesTexto.ComprobarLista(errores, "la lista de preparación", receta.MiseEnPlace);
        LimitesTexto.Comprobar(errores, "ingredientes", receta.Ingredientes.Select(i => i.Nombre));
        LimitesTexto.Comprobar(errores, "pasos", receta.Pasos.SelectMany(p => new[] { p.Descripcion, p.Consejo }));
        LimitesTexto.Comprobar(errores, "utensilios", receta.Utensilios);
        LimitesTexto.Comprobar(errores, "la lista de preparación", receta.MiseEnPlace);
        LimitesTexto.Comprobar(errores, "la nota de cierre", [receta.NotaFinal]);

        foreach (var ingrediente in receta.Ingredientes)
        {
            if (ingrediente.Cantidad <= 0)
                errores.Add($"La cantidad del ingrediente '{ingrediente.Nombre}' debe ser mayor que 0");
            else if (ingrediente.Cantidad > CantidadMaxima)
                errores.Add($"La cantidad del ingrediente '{ingrediente.Nombre}' no puede pasar de {CantidadMaxima:0}");
        }

        var ordenesDuplicados = receta.Pasos
            .GroupBy(p => new { p.Fase, p.Orden })
            .Where(g => g.Count() > 1)
            .Select(g => g.Key);
        foreach (var duplicado in ordenesDuplicados)
            errores.Add($"El orden {duplicado.Orden} está duplicado en la fase {duplicado.Fase}");

        if (!receta.Pasos.Any(p => p.Fase == FasePaso.Preparacion))
            errores.Add("La receta debe tener al menos un paso de Preparación");

        if (!receta.Pasos.Any(p => p.Fase == FasePaso.Elaboracion))
            errores.Add("La receta debe tener al menos un paso de Elaboración");

        if (receta.Pasos.Any(p => !string.IsNullOrEmpty(p.Animacion) && !CatalogoAnimaciones.Existe(p.Animacion)))
            errores.Add("Hay un paso con una animación que no existe. Elige una de la lista o déjalo sin animación");

        if (!string.IsNullOrWhiteSpace(receta.FotoUrl) && !RutaFoto.EsValida(receta.FotoUrl))
            errores.Add(RutaFoto.Ayuda);

        if (errores.Any())
            return Result.Failure<Receta, DomainError>(RecetaErrors.Validation(errores));
        return Result.Success<Receta, DomainError>(receta);
    }

    private static void ComprobarMinutos(List<string> errores, string nombre, int minutos)
    {
        if (minutos is < 0 or > 10_080)
            errores.Add($"El tiempo de {nombre} tiene que estar entre 0 minutos y una semana (10080)");
    }
}
