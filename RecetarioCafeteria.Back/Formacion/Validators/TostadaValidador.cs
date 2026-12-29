using CSharpFunctionalExtensions;
using RecetarioCafeteria.Back.Errors.Common;
using RecetarioCafeteria.Back.Formacion.Dto;
using RecetarioCafeteria.Back.Formacion.Errors;
using RecetarioCafeteria.Back.Formacion.Puntos;
using RecetarioCafeteria.Back.Validators.Common;

namespace RecetarioCafeteria.Back.Formacion.Validators;

public class TostadaValidador : IValidador<GuardarTostadaRequest>
{
    public const int MaximoNombre = 60;
    public const int MaximoIngrediente = 40;

    public Result<GuardarTostadaRequest, DomainError> Validar(GuardarTostadaRequest tostada)
    {
        var errores = new List<string>();

        if (string.IsNullOrWhiteSpace(tostada.Nombre))
            errores.Add("Escribe el nombre de la tostada.");
        else if (tostada.Nombre.Trim().Length > MaximoNombre)
            errores.Add($"El nombre es demasiado largo: como mucho, {MaximoNombre} letras.");
        if (tostada.Capas.Count == 0)
            errores.Add("Pon al menos un ingrediente encima del pan.");
        if (tostada.Capas.Count > ReglasTostadas.MaximoCapas)
            errores.Add($"Como mucho, {ReglasTostadas.MaximoCapas} ingredientes: con más no caben en el móvil.");
        if (tostada.Capas.Distinct().Count() < tostada.Capas.Count)
            errores.Add("Hay un ingrediente repetido.");

        if (errores.Any())
            return Result.Failure<GuardarTostadaRequest, DomainError>(TostadasErrors.Validation(errores));
        return Result.Success<GuardarTostadaRequest, DomainError>(tostada);
    }
}
