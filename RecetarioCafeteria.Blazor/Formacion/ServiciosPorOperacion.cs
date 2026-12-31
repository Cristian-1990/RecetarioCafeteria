namespace RecetarioCafeteria.Blazor.Formacion;

public static class ServiciosPorOperacion
{
    /// <summary>
    /// Usa un servicio recién creado y lo suelta al terminar. En Blazor Server una página puede estar horas
    /// abierta: con el mismo servicio todo ese tiempo se verían datos viejos y fallaría el guardado si otra
    /// persona ha cambiado lo mismo.
    /// </summary>
    public static async Task<T> ConAsync<TServicio, T>(this IServiceScopeFactory scopes, Func<TServicio, Task<T>> accion)
        where TServicio : notnull
    {
        await using var scope = scopes.CreateAsyncScope();
        return await accion(scope.ServiceProvider.GetRequiredService<TServicio>());
    }
}
