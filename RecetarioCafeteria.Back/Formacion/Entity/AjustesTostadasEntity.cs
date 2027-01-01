namespace RecetarioCafeteria.Back.Formacion.Entity;

/// <summary>Los tiempos del juego de tostadas. Hay una sola fila; los valores de aquí son los del prototipo.</summary>
public class AjustesTostadasEntity
{
    public const int IdUnico = 1;

    public int Id { get; set; } = IdUnico;

    /// <summary>Segundos de tueste en los que empieza la zona dorada y suena la alarma.</summary>
    public double DoradoDesde { get; set; } = 3.6;

    /// <summary>Segundos de tueste en los que el pan deja de estar dorado y sale pasado.</summary>
    public double DoradoHasta { get; set; } = 5.6;

    /// <summary>Segundos de tueste en los que el pan se quema y acaba la partida.</summary>
    public double Quemado { get; set; } = 7.5;

    /// <summary>Segundos que espera el primer cliente.</summary>
    public double Paciencia { get; set; } = 42;

    public int ComandasSimultaneas { get; set; } = 1;

    public int Tostadoras { get; set; } = 1;
}
