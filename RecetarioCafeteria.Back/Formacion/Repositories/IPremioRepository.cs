using RecetarioCafeteria.Back.Formacion.Entity;

namespace RecetarioCafeteria.Back.Formacion.Repositories;

public interface IPremioRepository
{
    /// <summary>Todos los premios, en el orden en que se crearon.</summary>
    Task<IReadOnlyList<PremioEntity>> GetAllAsync();

    Task<PremioEntity?> GetByIdAsync(int id);

    /// <summary>Guarda un premio nuevo o los cambios de uno que ya estaba.</summary>
    Task SaveAsync(PremioEntity premio);

    Task DeleteAsync(PremioEntity premio);
}
