using RecetarioCafeteria.Back.Formacion.Entity;

namespace RecetarioCafeteria.Back.Formacion.Repositories;

public interface ITostadasRepository
{
    /// <summary>Todas las recetas del juego, con su pan y sus capas en orden.</summary>
    Task<IReadOnlyList<RecetaTostadaEntity>> GetRecetasAsync();

    /// <summary>Por nombre, con los panes primero.</summary>
    Task<IReadOnlyList<IngredienteTostadaEntity>> GetIngredientesAsync();

    /// <summary>Los tiempos guardados, o los del prototipo si no hay ninguno.</summary>
    Task<AjustesTostadasEntity> GetAjustesAsync();

    /// <summary>Guarda una receta nueva (Id 0) o cambia una entera. Devuelve false si ya no existe.</summary>
    Task<bool> SaveRecetaAsync(RecetaTostadaEntity receta);

    /// <summary>Devuelve false si la receta ya no existe.</summary>
    Task<bool> ActivarAsync(int recetaId, bool activa);

    Task CreateIngredienteAsync(IngredienteTostadaEntity ingrediente);

    /// <summary>
    /// Guarda la partida y suma los contadores de su turno, todo o nada. Devuelve false si el trabajador ya no está.
    /// </summary>
    /// <param name="contador">Lo que hay que sumar.</param>
    Task<bool> CreatePartidaAsync(
        PartidaTostadasEntity partida, ContadorTostadasEntity contador, IReadOnlyList<ContadorErrorTostadaEntity> errores);

    /// <summary>La mejor puntuación de un trabajador, o 0 si no ha jugado.</summary>
    Task<int> GetMejorAsync(string trabajadorId);

    /// <summary>Tostadas servidas por cada trabajador en cada día del mes.</summary>
    Task<IReadOnlyList<(string TrabajadorId, DateOnly Dia, int Servidas)>> GetServidasDelMesAsync(DateOnly mes);

    Task<IReadOnlyList<ContadorTostadasEntity>> GetContadoresAsync();
    Task<IReadOnlyList<ContadorErrorTostadaEntity>> GetErroresAsync();
}
