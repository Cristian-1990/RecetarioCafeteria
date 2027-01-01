using RecetarioCafeteria.Back.Errors.Common;

namespace RecetarioCafeteria.Back.Formacion.Errors;

public abstract record PremioError(string Message) : DomainError(Message)
{
    public sealed record NotFound()
        : PremioError("Ese premio ya no existe. Vuelve a cargar la página.");

    public sealed record Validation(IReadOnlyList<string> Errors)
        : PremioError(string.Join(" ", Errors));

    // Details es para el log: al usuario no se le enseña el mensaje técnico
    public sealed record DatabaseError(string Details)
        : PremioError("No se han podido guardar los cambios. Espera un momento y vuelve a intentarlo.");
}

public static class PremioErrors
{
    public static DomainError NotFound() => new PremioError.NotFound();
    public static DomainError Validation(IEnumerable<string> errors) => new PremioError.Validation(errors.ToList());
    public static DomainError DatabaseError(string details) => new PremioError.DatabaseError(details);
}
