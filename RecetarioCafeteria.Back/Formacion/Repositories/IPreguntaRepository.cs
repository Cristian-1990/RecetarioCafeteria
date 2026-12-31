using RecetarioCafeteria.Back.Formacion.Entity;

namespace RecetarioCafeteria.Back.Formacion.Repositories;

public interface IPreguntaRepository
{
    Task<IReadOnlyList<CategoriaEntity>> GetCategoriasAsync();
    Task<IReadOnlyList<PreguntaEntity>> GetAllAsync();
    Task<PreguntaEntity?> GetByIdAsync(int id);

    /// <summary>Preguntas activas elegidas al azar. Pueden venir menos si no hay bastantes.</summary>
    Task<IReadOnlyList<PreguntaEntity>> GetAlAzarAsync(int cuantas);

    /// <summary>Guarda una categoría nueva o los cambios de una que ya estaba.</summary>
    Task SaveAsync(CategoriaEntity categoria);

    /// <summary>Guarda una pregunta nueva o los cambios de una que ya estaba.</summary>
    Task SaveAsync(PreguntaEntity pregunta);
}
