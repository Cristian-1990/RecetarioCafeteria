using RecetarioCafeteria.Back.Formacion.Models;

namespace RecetarioCafeteria.Back.Formacion.Dto;

public record PremioResponse(int Id, string Titulo, string Descripcion, PeriodoPremio Periodo);

public record GuardarPremioRequest(string Titulo, string Descripcion, PeriodoPremio Periodo);
