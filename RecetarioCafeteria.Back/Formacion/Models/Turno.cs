namespace RecetarioCafeteria.Back.Formacion.Models;

public enum Turno
{
    Manana,
    Tarde,
    FinDeSemana
}

public static class TurnoTexto
{
    /// <summary>Nombre del turno tal y como se enseña en pantalla.</summary>
    public static string Nombre(this Turno turno) => turno switch
    {
        Turno.Manana => "Mañana",
        Turno.Tarde => "Tarde",
        _ => "Fin de semana"
    };
}
