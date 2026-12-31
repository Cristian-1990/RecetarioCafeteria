using CSharpFunctionalExtensions;
using RecetarioCafeteria.Back.Errors.Common;
using RecetarioCafeteria.Back.Formacion.Dto;
using RecetarioCafeteria.Back.Formacion.Errors;
using RecetarioCafeteria.Back.Validators.Common;

namespace RecetarioCafeteria.Back.Formacion.Validators;

public class PremioValidador : IValidador<GuardarPremioRequest>
{
    public const int MaximoTitulo = 40;
    public const int MaximoDescripcion = 120;

    public Result<GuardarPremioRequest, DomainError> Validar(GuardarPremioRequest premio)
    {
        var errores = new List<string>();

        if (string.IsNullOrWhiteSpace(premio.Titulo))
            errores.Add("Escribe quién gana el premio.");
        if (string.IsNullOrWhiteSpace(premio.Descripcion))
            errores.Add("Escribe qué se lleva.");
        if (premio.Titulo.Length > MaximoTitulo || premio.Descripcion.Length > MaximoDescripcion)
            errores.Add($"Hay un texto demasiado largo. Máximo: título {MaximoTitulo} y descripción {MaximoDescripcion} letras.");
        if (!Enum.IsDefined(premio.Periodo))
            errores.Add("Elige si es de cada mes o de cada trimestre.");

        if (errores.Any())
            return Result.Failure<GuardarPremioRequest, DomainError>(PremioErrors.Validation(errores));
        return Result.Success<GuardarPremioRequest, DomainError>(premio);
    }
}
