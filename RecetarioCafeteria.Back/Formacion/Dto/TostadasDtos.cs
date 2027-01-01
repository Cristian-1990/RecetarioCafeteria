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

/// <param name="Mejor">La mejor puntuación del trabajador, con esta partida ya contada.</param>
/// <param name="EsRecord">Esta partida es la mejor que ha hecho.</param>
/// <param name="RankingHoy">Lo que llevan sumado hoy las tostadas al ranking.</param>
public record FinTostadasResponse(int Mejor, bool EsRecord, int RankingHoy);

/// <summary>Una tostada en la pantalla del encargado.</summary>
public record TostadaEditableResponse(int Id, string Nombre, bool Activa, string Pan, IReadOnlyList<IngredienteTostadaResponse> Capas);

/// <param name="Capas">Ids de los ingredientes, en el orden en que se ponen encima del pan.</param>
public record GuardarTostadaRequest(string Nombre, bool Activa, IReadOnlyList<int> Capas);

public record ErrorTostadaResponse(string Receta, string Ingrediente, int Veces);

/// <summary>Lo que se ha jugado entre todos, sin nombres y sin separar por turnos.</summary>
public record ResumenTostadasResponse(
    int Partidas, int PuntuacionMedia, int MejorRacha, int PanesQuemados, int PanesPalidos, IReadOnlyList<ErrorTostadaResponse> Errores);
