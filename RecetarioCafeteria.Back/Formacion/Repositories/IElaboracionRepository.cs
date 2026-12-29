using RecetarioCafeteria.Back.Formacion.Entity;

namespace RecetarioCafeteria.Back.Formacion.Repositories;

public interface IElaboracionRepository
{
    /// <summary>Guarda la receta completada y la suma a su contador sin nombre. False si el trabajador ya no existe.</summary>
    Task<bool> CreateAsync(ElaboracionEntity elaboracion, DateOnly mes);
}
