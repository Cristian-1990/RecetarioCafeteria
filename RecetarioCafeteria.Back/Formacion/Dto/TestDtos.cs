using RecetarioCafeteria.Back.Formacion.Models;

namespace RecetarioCafeteria.Back.Formacion.Dto;

/// <summary>Un test recién empezado, con sus preguntas en el orden en que salen.</summary>
public record PartidaResponse(int IntentoId, ModoJuego Modo, IReadOnlyList<PreguntaResponse> Preguntas);

public record ResponderRequest(int IntentoId, int PreguntaId, int? Elegida, TimeSpan Tiempo);

/// <summary>Cómo queda el test después de cada respuesta.</summary>
public record MarcadorResponse(
    bool Acierto, int Ganados, int Puntos, int Aciertos, int Racha, int MejorRacha, bool Terminado, NivelMaestria Nivel);
