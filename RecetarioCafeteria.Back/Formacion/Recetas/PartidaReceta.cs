using RecetarioCafeteria.Back.Formacion.Dto;

namespace RecetarioCafeteria.Back.Formacion.Recetas;

public enum MarcaIngrediente { Ninguna, Bien, Sobra, Falta }

/// <summary>
/// Una partida de "Elabora la receta": qué se ha tocado, qué está bien y cuántos fallos van. No guarda nada
/// ni sabe de pantallas.
/// </summary>
public class PartidaReceta(RecetaParaJugar receta)
{
    public const int FallosParaPista = 2;

    private readonly HashSet<int> _elegidos = [];
    private readonly Dictionary<int, MarcaIngrediente> _marcas = [];
    private readonly List<int> _hechos = [];
    private int _fallosSeguidos;

    public RecetaParaJugar Receta => receta;
    public int Fallos { get; private set; }
    public int Elegidos => _elegidos.Count;
    public int Necesarios => receta.Despensa.Count(i => !i.Intruso);

    /// <summary>Ya se ha comprobado y están los que tocan, ni uno más.</summary>
    public bool DespensaLista { get; private set; }

    /// <summary>Posiciones de los pasos ya hechos, en el orden en que se han tocado.</summary>
    public IReadOnlyList<int> Hechos => _hechos;

    public bool Terminada => DespensaLista && _hechos.Count == receta.Pasos.Count;

    /// <summary>Con dos fallos seguidos, el paso que toca, para dar una pista. Si no, null.</summary>
    public PasoJuego? Pista => _fallosSeguidos >= FallosParaPista ? receta.Pasos[SiguientePaso] : null;

    private int SiguientePaso => Enumerable.Range(0, receta.Pasos.Count).First(p => !_hechos.Contains(p));

    public bool Elegido(int ingrediente) => _elegidos.Contains(ingrediente);

    public MarcaIngrediente Marca(int ingrediente) => _marcas.GetValueOrDefault(ingrediente);

    public IEnumerable<IngredienteJuego> Con(MarcaIngrediente marca) =>
        receta.Despensa.Where((_, i) => Marca(i) == marca);

    public void Tocar(int ingrediente)
    {
        if (DespensaLista)
            return;
        if (!_elegidos.Remove(ingrediente))
            _elegidos.Add(ingrediente);
        _marcas.Remove(ingrediente);
    }

    /// <summary>Corrige la despensa. Cada intruso elegido y cada ingrediente olvidado es un fallo.</summary>
    public void Comprobar()
    {
        if (DespensaLista)
            return;

        _marcas.Clear();
        for (var i = 0; i < receta.Despensa.Count; i++)
        {
            var va = !receta.Despensa[i].Intruso;
            if (va && Elegido(i))
                _marcas[i] = MarcaIngrediente.Bien;
            else if (va || Elegido(i))
                _marcas[i] = va ? MarcaIngrediente.Falta : MarcaIngrediente.Sobra;
        }

        var errores = _marcas.Values.Count(m => m != MarcaIngrediente.Bien);
        Fallos += errores;
        DespensaLista = errores == 0;
    }

    /// <summary>Toca un paso. Vale si no queda nada por hacer de los bloques anteriores.</summary>
    public bool Hacer(int paso)
    {
        if (!DespensaLista || _hechos.Contains(paso))
            return false;

        if (receta.Pasos[paso].Bloque != receta.Pasos[SiguientePaso].Bloque)
        {
            Fallos++;
            _fallosSeguidos++;
            return false;
        }

        _hechos.Add(paso);
        _fallosSeguidos = 0;
        return true;
    }
}
