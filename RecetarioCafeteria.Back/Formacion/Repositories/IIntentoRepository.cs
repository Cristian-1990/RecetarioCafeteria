using RecetarioCafeteria.Back.Formacion.Entity;

namespace RecetarioCafeteria.Back.Formacion.Repositories;

public interface IIntentoRepository
{
    Task CreateAsync(IntentoEntity intento);

    /// <summary>El intento de ese trabajador, con el trabajador y sus respuestas, o null si no es suyo.</summary>
    Task<IntentoEntity?> GetAsync(int id, string trabajadorId);

    /// <summary>
    /// Guarda a la vez los cambios del intento, su respuesta nueva y el contador sin nombre: o todo o nada.
    /// </summary>
    Task SaveRespuestaAsync(IntentoEntity intento, RespuestaEntity respuesta);
}
