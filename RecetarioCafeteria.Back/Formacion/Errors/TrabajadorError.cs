using RecetarioCafeteria.Back.Errors.Common;

namespace RecetarioCafeteria.Back.Formacion.Errors;

public abstract record TrabajadorError(string Message) : DomainError(Message)
{
    public sealed record NotFound()
        : TrabajadorError("Ese trabajador ya no existe. Vuelve a cargar la página.");

    public sealed record Validation(IReadOnlyList<string> Errors)
        : TrabajadorError(string.Join(" ", Errors));

    public sealed record UltimoAdmin()
        : TrabajadorError("Es el único Admin que puede entrar. Nombra antes a otro.");

    // Details es para el log: al usuario no se le enseña el mensaje técnico
    public sealed record DatabaseError(string Details)
        : TrabajadorError("No se han podido guardar los cambios. Espera un momento y vuelve a intentarlo.");
}

public static class TrabajadorErrors
{
    public static DomainError NotFound() => new TrabajadorError.NotFound();
    public static DomainError Validation(IEnumerable<string> errors) => new TrabajadorError.Validation(errors.ToList());
    public static DomainError UltimoAdmin() => new TrabajadorError.UltimoAdmin();
    public static DomainError DatabaseError(string details) => new TrabajadorError.DatabaseError(details);
}
