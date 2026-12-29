using RecetarioCafeteria.Back.Formacion.Entity;

namespace RecetarioCafeteria.Back.Formacion.Recetas;

/// <summary>Manda lo que haya escrito el encargado. Hasta que revise la receta, valen los textos de partida.</summary>
public static class Explicaciones
{
    public static string? De(RecetaLeida receta, IngredienteLeido ingrediente, FichaRecetaEntity? ficha) =>
        Texto(ficha is null
            ? ExplicacionesIniciales.De(receta.Tipo, ingrediente.Clave)
            : ficha.Ingredientes.FirstOrDefault(e => e.Clave == ingrediente.Clave)?.Texto);

    public static string? De(PasoLeido paso, FichaRecetaEntity? ficha) =>
        Texto(ficha is null
            ? ExplicacionesIniciales.De(paso.Animacion)
            : ficha.Pasos.FirstOrDefault(e => e.Clave == paso.Clave)?.Texto);

    /// <summary>Si no se ha dicho lo contrario, vale el orden de la receta.</summary>
    public static bool OrdenImporta(PasoLeido paso, FichaRecetaEntity? ficha) =>
        ficha?.Pasos.FirstOrDefault(e => e.Clave == paso.Clave)?.OrdenImporta ?? true;

    private static string? Texto(string? texto) => string.IsNullOrWhiteSpace(texto) ? null : texto;
}
