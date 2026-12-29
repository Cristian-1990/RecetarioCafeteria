using RecetarioCafeteria.Back.Formacion.Dto;

namespace RecetarioCafeteria.Back.Formacion.Tostadas;

public enum PuntoPan { Palido, Dorado, Pasado }

public enum TipoAviso { Neutro, Nueva, Bien, Mal }

public enum FinPartida { PanQuemado, Terminado }

/// <param name="Numero">Cambia con cada aviso, aunque el texto sea el mismo.</param>
public record AvisoTostadas(int Numero, TipoAviso Tipo, string Texto);

/// <summary>Un hueco de la estantería. Sin ingrediente, está vacío.</summary>
/// <param name="Giro">Grados.</param>
/// <param name="X">De -1 a 1: cuánto se separa del centro de su hueco.</param>
public record Hueco(IngredienteTostadaResponse? Ingrediente, double Giro, double X, double Y);

/// <summary>Una comanda en marcha.</summary>
public sealed class ComandaTostada(int numero, RecetaTostadaResponse receta, TimeSpan paciencia)
{
    public int Numero { get; } = numero;
    public RecetaTostadaResponse Receta { get; } = receta;
    public TimeSpan Paciencia { get; } = paciencia;
    public TimeSpan Queda { get; internal set; } = paciencia;

    /// <summary>Null hasta que se saca el pan de la tostadora.</summary>
    public PuntoPan? Pan { get; internal set; }

    /// <summary>Capas ya puestas.</summary>
    public int Puestas { get; internal set; }

    internal bool ConError { get; set; }
}

/// <summary>Una rebanada que se está tostando.</summary>
public sealed class PanTostandose(int numero, AjustesTostadasResponse ajustes)
{
    public int Numero { get; } = numero;
    public TimeSpan Tiempo { get; internal set; }

    public PuntoPan Punto =>
        Tiempo < ajustes.DoradoDesde ? PuntoPan.Palido
        : Tiempo <= ajustes.DoradoHasta ? PuntoPan.Dorado
        : PuntoPan.Pasado;
}
