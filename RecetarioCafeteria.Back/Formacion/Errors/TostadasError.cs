using RecetarioCafeteria.Back.Errors.Common;

namespace RecetarioCafeteria.Back.Formacion.Errors;

public abstract record TostadasError(string Message) : DomainError(Message)
{
    public sealed record NotFound()
        : TostadasError("Esa tostada ya no existe. Vuelve a la lista y elige otra.");

    public sealed record Validation(IReadOnlyList<string> Errors)
        : TostadasError(string.Join(" ", Errors));

    // Details es para el log: al usuario no se le enseña el mensaje técnico
    public sealed record DatabaseError(string Details)
        : TostadasError("No se ha podido guardar. Espera un momento y vuelve a intentarlo.");
}

public static class TostadasErrors
{
    public static DomainError NotFound() => new TostadasError.NotFound();
    public static DomainError Validation(IEnumerable<string> errors) => new TostadasError.Validation(errors.ToList());
    public static DomainError DatabaseError(string details) => new TostadasError.DatabaseError(details);
}
