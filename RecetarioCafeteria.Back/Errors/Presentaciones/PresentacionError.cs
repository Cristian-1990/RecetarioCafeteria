using RecetarioCafeteria.Back.Errors.Common;

namespace RecetarioCafeteria.Back.Errors.Presentaciones;

public abstract record PresentacionError(string Message) : DomainError(Message)
{
    public sealed record NotFound(int Id)
        : PresentacionError($"No se ha encontrado ninguna presentación con Id {Id}");

    public sealed record NotFoundByReceta(int RecetaId)
        : PresentacionError($"La receta con Id {RecetaId} no tiene presentación");

    public sealed record Validation(IEnumerable<string> Errors)
        : PresentacionError($"Errores de validacion:{Environment.NewLine}• {string.Join($"{Environment.NewLine}•", Errors)}");

    public sealed record Conflicto()
        : PresentacionError("Otra persona ha cambiado la presentación mientras la editabas, así que no se ha guardado para no borrar sus cambios. Copia lo que hayas escrito y vuelve a abrir la presentación.");

    // Details es para el log: al usuario no se le enseña el mensaje técnico
    public sealed record DatabaseError(string Details)
        : PresentacionError("No se han podido guardar los cambios de la presentación. Espera un momento y vuelve a intentarlo.");
}

public static class PresentacionErrors
{
    public static DomainError NotFound(int id) => new PresentacionError.NotFound(id);
    public static DomainError NotFoundByReceta(int recetaId) => new PresentacionError.NotFoundByReceta(recetaId);
    public static DomainError Validation(IEnumerable<string> errors) => new PresentacionError.Validation(errors);
    public static DomainError Conflicto() => new PresentacionError.Conflicto();
    public static DomainError DatabaseError(string details) => new PresentacionError.DatabaseError(details);
}
