using CSharpFunctionalExtensions;
using RecetarioCafeteria.Back.Errors.Common;
using RecetarioCafeteria.Back.Formacion.Dto;
using RecetarioCafeteria.Back.Formacion.Errors;
using RecetarioCafeteria.Back.Validators.Common;

namespace RecetarioCafeteria.Back.Formacion.Validators;

public class PreguntaValidador : IValidador<GuardarPreguntaRequest>
{
    public const int Opciones = 4;
    public const int MaximoTexto = 300;
    public const int MaximoOpcion = 150;
    public const int MaximoExplicacion = 600;

    public Result<GuardarPreguntaRequest, DomainError> Validar(GuardarPreguntaRequest pregunta)
    {
        var errores = new List<string>();

        if (string.IsNullOrWhiteSpace(pregunta.Texto))
            errores.Add("Escribe la pregunta.");
        if (pregunta.Opciones.Count != Opciones || pregunta.Opciones.Any(string.IsNullOrWhiteSpace))
            errores.Add($"Escribe las {Opciones} respuestas.");
        else if (pregunta.Opciones.Select(o => o.Trim()).Distinct(StringComparer.CurrentCultureIgnoreCase).Count() != Opciones)
            errores.Add("Hay dos respuestas iguales.");
        if (pregunta.Correcta is < 0 or >= Opciones)
            errores.Add("Marca cuál es la correcta.");
        if (string.IsNullOrWhiteSpace(pregunta.Explicacion))
            errores.Add("Escribe la explicación: es lo que enseña.");
        if (pregunta.Texto.Length > MaximoTexto || pregunta.Opciones.Any(o => o.Length > MaximoOpcion)
                                                || pregunta.Explicacion.Length > MaximoExplicacion)
            errores.Add($"Hay un texto demasiado largo. Máximo: pregunta {MaximoTexto}, respuesta {MaximoOpcion} y explicación {MaximoExplicacion} letras.");

        if (errores.Any())
            return Result.Failure<GuardarPreguntaRequest, DomainError>(PreguntaErrors.Validation(errores));
        return Result.Success<GuardarPreguntaRequest, DomainError>(pregunta);
    }
}
