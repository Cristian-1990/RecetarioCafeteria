using CSharpFunctionalExtensions;
using RecetarioCafeteria.Back.Errors.Common;
using RecetarioCafeteria.Back.Formacion.Dto;

namespace RecetarioCafeteria.Back.Formacion.Services;

/// <summary>Altas y cambios de trabajadores. Lo usa solo el Admin, y nunca deja la app sin uno que pueda entrar.</summary>
public interface ITrabajadorService
{
    Task<IReadOnlyList<TrabajadorResponse>> GetAllAsync();
    Task<Result<TrabajadorResponse, DomainError>> GetByIdAsync(string id);
    Task<Result<TrabajadorResponse, DomainError>> CreateAsync(CrearTrabajadorRequest request);

    /// <summary>Si se desactiva o cambia de rol, se cierran también las sesiones que tuviera abiertas.</summary>
    Task<Result<TrabajadorResponse, DomainError>> UpdateAsync(string id, EditarTrabajadorRequest request);

    /// <summary>Cambia la contraseña, quita el bloqueo por intentos y cierra las sesiones abiertas.</summary>
    Task<Result<TrabajadorResponse, DomainError>> ResetPasswordAsync(string id, string nueva);

    /// <summary>
    /// Da de baja: borra el perfil y todo su historial, y no se puede deshacer. Los contadores sin nombre se
    /// conservan. Devuelve los datos que tenía.
    /// </summary>
    Task<Result<TrabajadorResponse, DomainError>> DeleteAsync(string id);
}
