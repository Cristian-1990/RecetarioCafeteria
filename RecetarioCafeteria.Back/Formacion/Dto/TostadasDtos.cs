namespace RecetarioCafeteria.Back.Formacion.Dto;

/// <param name="Dibujo">Sin dibujo sale uno genérico con el nombre.</param>
public record IngredienteTostadaResponse(int Id, string Nombre, string? Dibujo, bool EsPan);

/// <param name="Capas">Lo que va encima del pan, en el orden en que se pone.</param>
public record RecetaTostadaResponse(
    int Id, string Nombre, IngredienteTostadaResponse Pan, IReadOnlyList<IngredienteTostadaResponse> Capas);

public record AjustesTostadasResponse(
    TimeSpan DoradoDesde, TimeSpan DoradoHasta, TimeSpan Quemado, TimeSpan Paciencia, int ComandasSimultaneas, int Tostadoras);

/// <summary>Todo lo que hace falta para empezar una partida.</summary>
/// <param name="Recetas">Solo las activas.</param>
/// <param name="Ingredientes">Todos: de aquí salen también los que sobran en cada comanda.</param>
public record JuegoTostadasResponse(
    IReadOnlyList<RecetaTostadaResponse> Recetas, IReadOnlyList<IngredienteTostadaResponse> Ingredientes, AjustesTostadasResponse Ajustes);
