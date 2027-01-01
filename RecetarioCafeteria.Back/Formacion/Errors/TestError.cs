using RecetarioCafeteria.Back.Errors.Common;

namespace RecetarioCafeteria.Back.Formacion.Errors;

public abstract record TestError(string Message) : DomainError(Message)
{
    public sealed record FaltanPreguntas(int Necesarias)
        : TestError($"Hacen falta al menos {Necesarias} preguntas para jugar. Avisa al encargado.");

    public sealed record NotFound()
        : TestError("Este test ya no está abierto. Empieza otro.");

    // Details es para el log: al usuario no se le enseña el mensaje técnico
    public sealed record DatabaseError(string Details)
        : TestError("No se ha podido guardar tu respuesta. Espera un momento y empieza otro test.");
}

public static class TestErrors
{
    public static DomainError FaltanPreguntas(int necesarias) => new TestError.FaltanPreguntas(necesarias);
    public static DomainError NotFound() => new TestError.NotFound();
    public static DomainError DatabaseError(string details) => new TestError.DatabaseError(details);
}
