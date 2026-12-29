using RecetarioCafeteria.Back.Errors.Common;

namespace RecetarioCafeteria.Back.Formacion.Errors;

public abstract record RecetaJuegoError(string Message) : DomainError(Message)
{
    public sealed record NotFound()
        : RecetaJuegoError("Esa receta ya no está disponible. Elige otra.");

    public sealed record Validation(IReadOnlyList<string> Errors)
        : RecetaJuegoError(string.Join(" ", Errors));

    // Details es para el log: al usuario no se le enseña el mensaje técnico
    public sealed record DatabaseError(string Details)
        : RecetaJuegoError("No se ha podido guardar. Espera un momento y vuelve a intentarlo.");
}

public static class RecetaJuegoErrors
{
    public static DomainError NotFound() => new RecetaJuegoError.NotFound();
    public static DomainError Validation(IEnumerable<string> errors) => new RecetaJuegoError.Validation(errors.ToList());
    public static DomainError DatabaseError(string details) => new RecetaJuegoError.DatabaseError(details);
}
