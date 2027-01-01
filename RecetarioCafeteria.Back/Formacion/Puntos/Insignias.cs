using RecetarioCafeteria.Back.Formacion.Dto;

namespace RecetarioCafeteria.Back.Formacion.Puntos;

/// <summary>
/// Las insignias se calculan con lo ya jugado, no se guardan: si se añade una nueva, quien ya la merecía la
/// tiene desde el primer día.
/// </summary>
public static class Insignias
{
    private const int RachaDeInsignia = 5;

    public static IReadOnlyList<InsigniaResponse> De(int tests, int repasos, int mejorRacha, bool testPerfecto) =>
    [
        new("Primer test", "Termina un test con puntos", tests > 0),
        new("Racha de 5", "5 aciertos seguidos en un test", mejorRacha >= RachaDeInsignia),
        new("Test perfecto", "10 de 10 en un test", testPerfecto),
        new("Repaso hecho", "Termina un repaso libre", repasos > 0)
    ];
}
