using Microsoft.AspNetCore.Identity;

namespace RecetarioCafeteria.Back.Formacion.Errors;

/// <summary>Los avisos de Identity vienen en inglés: aquí están en español los que puede ver el encargado.</summary>
public class ErroresIdentityEnEspanol : IdentityErrorDescriber
{
    public override IdentityError DuplicateUserName(string userName) =>
        Error(nameof(DuplicateUserName), "Ya hay un trabajador con ese nombre.");

    public override IdentityError InvalidUserName(string? userName) =>
        Error(nameof(InvalidUserName), "Ese nombre no es válido.");

    public override IdentityError PasswordTooShort(int length) =>
        Error(nameof(PasswordTooShort), $"La contraseña debe tener al menos {length} caracteres.");

    public override IdentityError PasswordRequiresDigit() =>
        Error(nameof(PasswordRequiresDigit), "La contraseña debe llevar algún número.");

    public override IdentityError PasswordRequiresLower() =>
        Error(nameof(PasswordRequiresLower), "La contraseña debe llevar alguna minúscula.");

    public override IdentityError PasswordRequiresUpper() =>
        Error(nameof(PasswordRequiresUpper), "La contraseña debe llevar alguna mayúscula.");

    public override IdentityError ConcurrencyFailure() =>
        Error(nameof(ConcurrencyFailure), "Ese trabajador ha cambiado mientras lo editabas. Vuelve a intentarlo.");

    public override IdentityError DefaultError() =>
        Error(nameof(DefaultError), "No se ha podido guardar el trabajador.");

    private static IdentityError Error(string codigo, string texto) => new() { Code = codigo, Description = texto };
}
