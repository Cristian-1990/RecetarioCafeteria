using CSharpFunctionalExtensions;
using Microsoft.EntityFrameworkCore;
using RecetarioCafeteria.Back.Errors.Common;
using RecetarioCafeteria.Back.Formacion.Dto;
using RecetarioCafeteria.Back.Formacion.Entity;
using RecetarioCafeteria.Back.Formacion.Errors;
using RecetarioCafeteria.Back.Formacion.Mappers;
using RecetarioCafeteria.Back.Formacion.Repositories;
using RecetarioCafeteria.Back.Validators.Common;
using Serilog;

namespace RecetarioCafeteria.Back.Formacion.Services;

public class PremioService(IPremioRepository repository, IValidador<GuardarPremioRequest> validador) : IPremioService
{
    public async Task<IReadOnlyList<PremioResponse>> GetAllAsync() =>
        (await repository.GetAllAsync()).Select(p => p.ToResponse()).ToList();

    public async Task<Result<PremioResponse, DomainError>> SaveAsync(int? id, GuardarPremioRequest request)
    {
        var validado = validador.Validar(request);
        if (validado.IsFailure)
            return Result.Failure<PremioResponse, DomainError>(validado.Error);

        var premio = id is null ? new PremioEntity() : await repository.GetByIdAsync(id.Value);
        if (premio is null)
            return Result.Failure<PremioResponse, DomainError>(PremioErrors.NotFound());

        premio.Titulo = request.Titulo.Trim();
        premio.Descripcion = request.Descripcion.Trim();
        premio.Periodo = request.Periodo;
        try
        {
            await repository.SaveAsync(premio);
            return Result.Success<PremioResponse, DomainError>(premio.ToResponse());
        }
        catch (DbUpdateException ex)
        {
            Log.Error(ex, "Error al guardar un premio de la formación");
            return Result.Failure<PremioResponse, DomainError>(PremioErrors.DatabaseError(ex.Message));
        }
    }

    public async Task<UnitResult<DomainError>> DeleteAsync(int id)
    {
        var premio = await repository.GetByIdAsync(id);
        if (premio is null)
            return UnitResult.Failure(PremioErrors.NotFound());

        try
        {
            await repository.DeleteAsync(premio);
            return UnitResult.Success<DomainError>();
        }
        catch (DbUpdateException ex)
        {
            Log.Error(ex, "Error al borrar un premio de la formación");
            return UnitResult.Failure(PremioErrors.DatabaseError(ex.Message));
        }
    }
}
