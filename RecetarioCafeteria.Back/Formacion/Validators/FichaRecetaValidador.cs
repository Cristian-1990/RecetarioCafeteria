using CSharpFunctionalExtensions;
using RecetarioCafeteria.Back.Errors.Common;
using RecetarioCafeteria.Back.Formacion.Dto;
using RecetarioCafeteria.Back.Formacion.Errors;
using RecetarioCafeteria.Back.Formacion.Recetas;
using RecetarioCafeteria.Back.Validators.Common;

namespace RecetarioCafeteria.Back.Formacion.Validators;

public class FichaRecetaValidador : IValidador<GuardarFichaRequest>
{
    public const int MaximoTexto = 200;
    public const int MaximoNombre = 40;
    public const int MaximoIntrusos = 6;

    public Result<GuardarFichaRequest, DomainError> Validar(GuardarFichaRequest ficha)
    {
        var errores = new List<string>();
        var intrusos = ficha.Intrusos.Select(i => NombreIngrediente.Clave(i.Nombre)).ToList();

        if (ficha.Ingredientes.Select(i => i.Texto).Concat(ficha.Pasos.Select(p => p.Texto))
                .Concat(ficha.Intrusos.Select(i => i.Motivo)).Any(t => t.Length > MaximoTexto)
            || ficha.Intrusos.Any(i => i.Nombre.Length > MaximoNombre))
            errores.Add($"Hay un texto demasiado largo. Máximo: explicaciones {MaximoTexto} y nombre del intruso {MaximoNombre} letras.");
        if (ficha.Intrusos.Count > MaximoIntrusos)
            errores.Add($"Como mucho, {MaximoIntrusos} intrusos.");
        if (ficha.Intrusos.Any(i => string.IsNullOrWhiteSpace(i.Nombre)))
            errores.Add("Hay un intruso con motivo, pero sin nombre.");
        else if (intrusos.Distinct().Count() < intrusos.Count)
            errores.Add("Hay un intruso repetido.");
        // Con los opcionales también: se pueden poner, así que no son un error
        if (ficha.Intrusos.FirstOrDefault(i => ficha.Ingredientes.Any(o => o.Clave == NombreIngrediente.Clave(i.Nombre))) is { } dentro)
            errores.Add($"«{dentro.Nombre}» sí va en esta receta: no puede ser un intruso.");

        if (errores.Any())
            return Result.Failure<GuardarFichaRequest, DomainError>(RecetaJuegoErrors.Validation(errores));
        return Result.Success<GuardarFichaRequest, DomainError>(ficha);
    }
}
