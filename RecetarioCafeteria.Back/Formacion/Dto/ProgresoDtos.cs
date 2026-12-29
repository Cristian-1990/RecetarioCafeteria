namespace RecetarioCafeteria.Back.Formacion.Dto;

public record PuestoResponse(int Posicion, string Alias, int Puntos, bool EsMio);

/// <param name="Mes">Día 1 del mes.</param>
/// <param name="Podio">Los tres primeros, o menos si han jugado menos.</param>
/// <param name="Mio">Null si este mes todavía no ha terminado ningún test.</param>
/// <param name="MisTostadas">Puntos de Mio que vienen del juego de tostadas. El resto son del mejor test.</param>
public record RankingResponse(DateOnly Mes, IReadOnlyList<PuestoResponse> Podio, PuestoResponse? Mio, int MisTostadas = 0);

public record InsigniaResponse(string Nombre, string Descripcion, bool Conseguida);

public record FalloResponse(string Pregunta, string Correcta, string Explicacion, int Veces);

public record PerfilResponse(
    TrabajadorResponse Trabajador, int Tests, int MejorMarca, int MejorRacha, int MasAciertos,
    IReadOnlyList<InsigniaResponse> Insignias, IReadOnlyList<FalloResponse> MasFalladas, int MejorTostadas);
