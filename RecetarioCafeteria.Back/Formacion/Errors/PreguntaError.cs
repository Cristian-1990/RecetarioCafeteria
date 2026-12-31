using RecetarioCafeteria.Back.Errors.Common;

namespace RecetarioCafeteria.Back.Formacion.Errors;

public abstract record PreguntaError(string Message) : DomainError(Message)
{
    public sealed record NotFound()
        : PreguntaError("Esa pregunta ya no existe. Vuelve a cargar la página.");

    public sealed record CategoriaNotFound()
        : PreguntaError("Elige una categoría de la lista.");

    public sealed record Validation(IReadOnlyList<string> Errors)
        : PreguntaError(string.Join(" ", Errors));

    // Details es para el log: al usuario no se le enseña el mensaje técnico
    public sealed record DatabaseError(string Details)
        : PreguntaError("No se han podido guardar los cambios. Espera un momento y vuelve a intentarlo.");
}

public static class PreguntaErrors
{
    public static DomainError NotFound() => new PreguntaError.NotFound();
    public static DomainError CategoriaNotFound() => new PreguntaError.CategoriaNotFound();
    public static DomainError Validation(IEnumerable<string> errors) => new PreguntaError.Validation(errors.ToList());
    public static DomainError DatabaseError(string details) => new PreguntaError.DatabaseError(details);
}
