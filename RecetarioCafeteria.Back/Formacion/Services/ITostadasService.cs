using RecetarioCafeteria.Back.Formacion.Dto;

namespace RecetarioCafeteria.Back.Formacion.Services;

/// <summary>El juego «Servicio de tostadas».</summary>
public interface ITostadasService
{
    Task<JuegoTostadasResponse> GetJuegoAsync();
}
