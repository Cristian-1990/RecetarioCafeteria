using RecetarioCafeteria.Back.Formacion.Dto;
using RecetarioCafeteria.Back.Formacion.Entity;
using RecetarioCafeteria.Back.Formacion.Models;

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

    /// <summary>Los tests con puntos terminados ese mes por quienes siguen activos.</summary>
    Task<IReadOnlyList<TestHecho>> GetTestsDelMesAsync(DateOnly mes);

    /// <summary>Los tests y repasos terminados de un trabajador, sin sus respuestas.</summary>
    Task<IReadOnlyList<IntentoEntity>> GetTerminadosAsync(string trabajadorId);

    /// <summary>Las preguntas que más ha fallado, en tests y repasos. No salen las que ya no están en el juego.</summary>
    Task<IReadOnlyList<FalloResponse>> GetMasFalladasAsync(string trabajadorId, int cuantas);
}
