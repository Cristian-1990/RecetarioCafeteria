using RecetarioCafeteria.Back.Formacion.Dto;
using RecetarioCafeteria.Back.Formacion.Puntos;

namespace RecetarioCafeteria.Back.Formacion.Recetas;

/// <param name="Fallos">Veces que se ha probado sin acertar.</param>
public record RecetaResuelta(RecetaParaJugar Receta, int Fallos);

/// <summary>
/// Una ronda de "El intruso": recetas sin parar hasta que se acaba el tiempo. Fallar resta puntos, pero no
/// termina nada. No guarda nada ni sabe de pantallas: quien la usa le dice cuánto tiempo ha pasado.
/// </summary>
public class PartidaIntruso
{
    private readonly IReadOnlyList<RecetaParaJugar> _recetas;
    private readonly List<RecetaResuelta> _resueltas = [];
    private readonly HashSet<int> _elegidos = [];
    private readonly HashSet<int> _descartados = [];
    private int _indice;

    /// <param name="recetas">Ya mezcladas. Si se acaban, vuelve a empezar por la primera.</param>
    public PartidaIntruso(IReadOnlyList<RecetaParaJugar> recetas)
    {
        if (recetas.Count == 0)
            throw new ArgumentException("Hace falta al menos una receta.", nameof(recetas));
        _recetas = recetas;
        Repartir();
    }

    public RecetaParaJugar Receta => _recetas[_indice % _recetas.Count];

    /// <summary>Las cartas de este nivel: las de la receta y las erróneas, mezcladas.</summary>
    public IReadOnlyList<IngredienteJuego> Cartas { get; private set; } = [];

    /// <summary>Sube con cada receta acertada.</summary>
    public int Nivel => _indice + 1;

    /// <summary>Cambia con cada receta, aunque salga otra vez la misma.</summary>
    public int Numero => _indice;

    public TimeSpan Queda { get; private set; } = ReglasIntruso.Duracion;
    public int Puntos { get; private set; }

    /// <summary>Fallos en la receta que se está haciendo.</summary>
    public int Fallos { get; private set; }

    public int FallosTotales { get; private set; }

    /// <summary>Está completa y se enseña cómo se presenta. Mientras, el tiempo no corre.</summary>
    public bool Acertada { get; private set; }

    public bool Terminada => Queda <= TimeSpan.Zero;
    public IReadOnlyList<RecetaResuelta> Resueltas => _resueltas;
    public bool HayElegidos => _elegidos.Count > 0;

    public bool Elegido(int ingrediente) => _elegidos.Contains(ingrediente);

    /// <summary>Se probó, no iba en la receta y ya no se puede tocar.</summary>
    public bool Descartado(int ingrediente) => _descartados.Contains(ingrediente);

    /// <summary>Le falta a la receta y ya toca dar una pista.</summary>
    public bool Pista(int ingrediente) =>
        !Acertada && Fallos >= ReglasIntruso.FallosParaPista && !Cartas[ingrediente].Intruso && !Elegido(ingrediente);

    /// <summary>Pasa el tiempo. Devuelve si ha cambiado algo que se vea: el segundo o el final.</summary>
    public bool Avanzar(TimeSpan tiempo)
    {
        if (Terminada || Acertada || tiempo <= TimeSpan.Zero)
            return false;

        var antes = Math.Ceiling(Queda.TotalSeconds);
        Queda = tiempo >= Queda ? TimeSpan.Zero : Queda - tiempo;
        return Math.Ceiling(Queda.TotalSeconds) != antes;
    }

    public void Tocar(int ingrediente)
    {
        if (Terminada || Acertada || Descartado(ingrediente))
            return;
        if (!_elegidos.Remove(ingrediente))
            _elegidos.Add(ingrediente);
    }

    /// <summary>Comprueba lo elegido. Devuelve si la receta está completa y sin intrusos.</summary>
    public bool Probar()
    {
        if (Terminada || Acertada || !HayElegidos)
            return false;

        var intrusos = _elegidos.Where(i => Cartas[i].Intruso).ToList();
        if (intrusos.Count == 0 && _elegidos.Count == Cartas.Count(i => !i.Intruso))
        {
            Acertada = true;
            Puntos += ReglasIntruso.PorReceta;
            _resueltas.Add(new RecetaResuelta(Receta, Fallos));
            return true;
        }

        Fallos++;
        FallosTotales++;
        Puntos -= ReglasIntruso.PorFallo;
        _elegidos.ExceptWith(intrusos);
        _descartados.UnionWith(intrusos);
        return false;
    }

    /// <summary>Pasa a la receta siguiente y vuelve a correr el tiempo.</summary>
    public void Seguir()
    {
        if (!Acertada)
            return;

        Acertada = false;
        Fallos = 0;
        _elegidos.Clear();
        _descartados.Clear();
        _indice++;
        Repartir();
    }

    private void Repartir()
    {
        var suyas = Receta.Despensa.Where(i => !i.Intruso).ToList();
        var erroneas = Receta.Despensa.Where(i => i.Intruso).Take(ReglasIntruso.Intrusos(Nivel, suyas.Count));
        var cartas = suyas.Concat(erroneas).ToArray();
        Random.Shared.Shuffle(cartas);
        Cartas = cartas;
    }
}
