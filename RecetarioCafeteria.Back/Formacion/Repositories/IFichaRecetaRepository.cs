using RecetarioCafeteria.Back.Formacion.Entity;

namespace RecetarioCafeteria.Back.Formacion.Repositories;

public interface IFichaRecetaRepository
{
    Task<FichaRecetaEntity?> GetAsync(int recetaId);

    /// <summary>Las recetas que ya tienen ficha.</summary>
    Task<IReadOnlySet<int>> GetRevisadasAsync();

    /// <summary>Guarda la ficha entera en el sitio de la que hubiera.</summary>
    Task ReplaceAsync(FichaRecetaEntity ficha);
}
