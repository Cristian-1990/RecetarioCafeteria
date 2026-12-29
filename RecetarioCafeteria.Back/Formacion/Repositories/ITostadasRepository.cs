using RecetarioCafeteria.Back.Formacion.Entity;

namespace RecetarioCafeteria.Back.Formacion.Repositories;

public interface ITostadasRepository
{
    /// <summary>Las recetas que salen en las partidas, con su pan y sus capas.</summary>
    Task<IReadOnlyList<RecetaTostadaEntity>> GetActivasAsync();

    Task<IReadOnlyList<IngredienteTostadaEntity>> GetIngredientesAsync();

    /// <summary>Los tiempos guardados, o los del prototipo si no hay ninguno.</summary>
    Task<AjustesTostadasEntity> GetAjustesAsync();
}
