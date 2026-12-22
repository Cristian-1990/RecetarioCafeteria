using RecetarioCafeteria.Back.Errors.Common;

namespace RecetarioCafeteria.Back.Errors.Recetas;

public abstract record RecetaError(string Message) : DomainError(Message)
{
    public sealed record NotFound(int Id)
        : RecetaError($"No se ha encontrado ninguna receta con Id {Id}");

    public sealed record Validation(IEnumerable<string> Errors)
        : RecetaError($"Errores de validacion:{Environment.NewLine}• {string.Join($"{Environment.NewLine}•", Errors)}");

    public sealed record Conflicto()
        : RecetaError("Otra persona ha cambiado la receta mientras la editabas, así que no se ha guardado para no borrar sus cambios. Copia lo que hayas escrito y vuelve a abrir la receta.");

    // Details es para el log: al usuario no se le enseña el mensaje técnico
    public sealed record DatabaseError(string Details)
        : RecetaError("No se han podido guardar los cambios de la receta. Espera un momento y vuelve a intentarlo.");
}

public static class RecetaErrors
{
    public static DomainError NotFound(int id) => new RecetaError.NotFound(id);
    public static DomainError Validation(IEnumerable<string> errors) => new RecetaError.Validation(errors);
    public static DomainError Conflicto() => new RecetaError.Conflicto();
    public static DomainError DatabaseError(string details) => new RecetaError.DatabaseError(details);
}
