using System.Text.RegularExpressions;
using CSharpFunctionalExtensions;
using RecetarioCafeteria.Back.Errors.Common;
using RecetarioCafeteria.Back.Formacion.Errors;
using RecetarioCafeteria.Back.Validators.Common;

namespace RecetarioCafeteria.Back.Formacion.Validators;

/// <summary>El alias es el nombre con el que entra el trabajador y el que sale en el ranking.</summary>
public partial class AliasValidador : IValidador<string>
{
    public const int Maximo = 30;

    public Result<string, DomainError> Validar(string alias)
    {
        if (!Patron().IsMatch(alias))
            return Result.Failure<string, DomainError>(TrabajadorErrors.Validation(
                [$"El nombre debe tener entre 2 y {Maximo} letras o números. También valen espacios, puntos y guiones por el medio."]));
        return Result.Success<string, DomainError>(alias);
    }

    [GeneratedRegex(@"\A(?=.{2,30}\z)[\p{L}\p{N}][\p{L}\p{M}\p{N} ._\-]*\z", RegexOptions.CultureInvariant)]
    private static partial Regex Patron();
}
