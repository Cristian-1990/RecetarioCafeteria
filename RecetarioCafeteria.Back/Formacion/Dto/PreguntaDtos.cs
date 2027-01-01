namespace RecetarioCafeteria.Back.Formacion.Dto;

public record CategoriaResponse(int Id, string Nombre);

public record PreguntaResponse(
    int Id, CategoriaResponse Categoria, string Texto, IReadOnlyList<string> Opciones, int Correcta, string Explicacion, bool Activa);

public record GuardarPreguntaRequest(
    int CategoriaId, string Texto, IReadOnlyList<string> Opciones, int Correcta, string Explicacion, bool Activa);
