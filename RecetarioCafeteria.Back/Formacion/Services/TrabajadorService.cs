using CSharpFunctionalExtensions;
using Microsoft.AspNetCore.Identity;
using Microsoft.EntityFrameworkCore;
using RecetarioCafeteria.Back.Errors.Common;
using RecetarioCafeteria.Back.Formacion.Dto;
using RecetarioCafeteria.Back.Formacion.Entity;
using RecetarioCafeteria.Back.Formacion.Errors;
using RecetarioCafeteria.Back.Formacion.Mappers;
using RecetarioCafeteria.Back.Formacion.Models;
using RecetarioCafeteria.Back.Validators.Common;
using Serilog;

namespace RecetarioCafeteria.Back.Formacion.Services;

/// <summary>
/// UserManager, de Identity, hace aquí de repositorio: guarda, calcula la huella de la contraseña y
/// comprueba que sea buena. En los registros nunca se escribe el alias ni la contraseña.
/// </summary>
public class TrabajadorService(UserManager<TrabajadorEntity> userManager, IValidador<string> aliasValidador)
    : ITrabajadorService
{
    public async Task<IReadOnlyList<TrabajadorResponse>> GetAllAsync()
    {
        var trabajadores = await userManager.Users.AsNoTracking().ToListAsync();
        return trabajadores
            .Select(t => t.ToResponse())
            .OrderByDescending(t => t.Activo)
            .ThenBy(t => t.Alias, StringComparer.CurrentCultureIgnoreCase)
            .ToList();
    }

    public async Task<Result<TrabajadorResponse, DomainError>> GetByIdAsync(string id)
    {
        var trabajador = await userManager.FindByIdAsync(id);
        if (trabajador is null)
            return Result.Failure<TrabajadorResponse, DomainError>(TrabajadorErrors.NotFound());
        return Result.Success<TrabajadorResponse, DomainError>(trabajador.ToResponse());
    }

    public async Task<Result<TrabajadorResponse, DomainError>> CreateAsync(CrearTrabajadorRequest request)
    {
        var alias = aliasValidador.Validar(request.Alias.Trim());
        if (alias.IsFailure)
            return Result.Failure<TrabajadorResponse, DomainError>(alias.Error);

        var trabajador = new TrabajadorEntity
        {
            UserName = alias.Value, Nivel = NivelMaestria.Aprendiz, Rol = request.Rol
        };
        return await GuardarAsync(trabajador, () => userManager.CreateAsync(trabajador, request.Contrasena));
    }

    public async Task<Result<TrabajadorResponse, DomainError>> UpdateAsync(string id, EditarTrabajadorRequest request)
    {
        var alias = aliasValidador.Validar(request.Alias.Trim());
        if (alias.IsFailure)
            return Result.Failure<TrabajadorResponse, DomainError>(alias.Error);

        var trabajador = await userManager.FindByIdAsync(id);
        if (trabajador is null)
            return Result.Failure<TrabajadorResponse, DomainError>(TrabajadorErrors.NotFound());

        if (!(request is { Rol: Rol.Admin, Activo: true }) && await EsElUltimoAdminAsync(trabajador))
            return Result.Failure<TrabajadorResponse, DomainError>(TrabajadorErrors.UltimoAdmin());

        // La sesión lleva el rol escrito: si cambia, hay que volver a entrar
        var cerrarSesiones = !request.Activo || trabajador.Rol != request.Rol;
        trabajador.UserName = alias.Value;
        trabajador.Rol = request.Rol;
        trabajador.Activo = request.Activo;

        // Los dos guardan todos los cambios. El primero, además, deja sin valor las sesiones abiertas
        return await GuardarAsync(trabajador, () => cerrarSesiones
            ? userManager.UpdateSecurityStampAsync(trabajador)
            : userManager.UpdateAsync(trabajador));
    }

    public async Task<Result<TrabajadorResponse, DomainError>> ResetPasswordAsync(string id, string nueva)
    {
        var trabajador = await userManager.FindByIdAsync(id);
        if (trabajador is null)
            return Result.Failure<TrabajadorResponse, DomainError>(TrabajadorErrors.NotFound());

        return await GuardarAsync(trabajador, async () =>
        {
            // Con el código de un solo uso, si la nueva no vale se conserva la anterior
            var codigo = await userManager.GeneratePasswordResetTokenAsync(trabajador);
            var cambio = await userManager.ResetPasswordAsync(trabajador, codigo, nueva);
            if (!cambio.Succeeded)
                return cambio;

            var desbloqueo = await userManager.SetLockoutEndDateAsync(trabajador, null);
            return desbloqueo.Succeeded ? await userManager.ResetAccessFailedCountAsync(trabajador) : desbloqueo;
        });
    }

    public async Task<Result<TrabajadorResponse, DomainError>> DeleteAsync(string id)
    {
        var trabajador = await userManager.FindByIdAsync(id);
        if (trabajador is null)
            return Result.Failure<TrabajadorResponse, DomainError>(TrabajadorErrors.NotFound());

        if (await EsElUltimoAdminAsync(trabajador))
            return Result.Failure<TrabajadorResponse, DomainError>(TrabajadorErrors.UltimoAdmin());

        // Sus tests, respuestas y recetas se van con él: borrado en cascada, en FormacionDbContext
        return await GuardarAsync(trabajador, () => userManager.DeleteAsync(trabajador));
    }

    private async Task<bool> EsElUltimoAdminAsync(TrabajadorEntity trabajador) =>
        trabajador is { Rol: Rol.Admin, Activo: true }
        && !await userManager.Users.AnyAsync(t => t.Id != trabajador.Id && t.Rol == Rol.Admin && t.Activo);

    private static async Task<Result<TrabajadorResponse, DomainError>> GuardarAsync(
        TrabajadorEntity trabajador, Func<Task<IdentityResult>> guardar)
    {
        try
        {
            var resultado = await guardar();
            if (!resultado.Succeeded)
                return Result.Failure<TrabajadorResponse, DomainError>(
                    TrabajadorErrors.Validation(resultado.Errors.Select(e => e.Description)));
            return Result.Success<TrabajadorResponse, DomainError>(trabajador.ToResponse());
        }
        catch (DbUpdateException ex)
        {
            Log.Error(ex, "Error al guardar un trabajador");
            return Result.Failure<TrabajadorResponse, DomainError>(TrabajadorErrors.DatabaseError(ex.Message));
        }
    }
}
