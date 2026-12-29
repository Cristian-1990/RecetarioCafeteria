namespace RecetarioCafeteria.Back.Formacion.Models;

public static class Mes
{
    /// <summary>Día 1 del mes de hoy, con la hora del local y no la UTC.</summary>
    public static DateOnly MesActual(this TimeProvider reloj)
    {
        var hoy = reloj.GetLocalNow();
        return new DateOnly(hoy.Year, hoy.Month, 1);
    }

    /// <summary>Días que quedan después de hoy hasta que cierra el mes: el último día son 0.</summary>
    public static int DiasParaCerrarElMes(this TimeProvider reloj)
    {
        var hoy = reloj.GetLocalNow();
        return DateTime.DaysInMonth(hoy.Year, hoy.Month) - hoy.Day;
    }
}
