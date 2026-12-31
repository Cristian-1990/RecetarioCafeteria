namespace RecetarioCafeteria.Back.Formacion.Models;

public enum PeriodoPremio
{
    Mensual,
    Trimestral
}

public static class PeriodoPremioTexto
{
    /// <summary>Nombre del periodo tal y como se enseña en pantalla.</summary>
    public static string Nombre(this PeriodoPremio periodo) => periodo switch
    {
        PeriodoPremio.Mensual => "Cada mes",
        _ => "Cada trimestre"
    };
}
