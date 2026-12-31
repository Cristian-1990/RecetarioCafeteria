using RecetarioCafeteria.Back.Formacion.Dto;
using RecetarioCafeteria.Back.Formacion.Puntos;

namespace RecetarioCafeteria.Back.Formacion.Tostadas;

/// <summary>
/// Una partida de «Servicio de tostadas». Solo tiene las reglas: el tiempo se lo dice quien la usa con
/// <see cref="Avanzar"/>, así que se puede pausar y probar sin esperar.
/// </summary>
public sealed class PartidaTostadas
{
    private const int MaximoLecciones = 5;
    private const int MaximoEnCuatroColumnas = 12;

    private static readonly TimeSpan PrimeraEspera = TimeSpan.FromSeconds(.8);
    private static readonly TimeSpan EsperaEntreComandas = TimeSpan.FromSeconds(2);

    private readonly JuegoTostadasResponse _juego;
    private readonly Random _azar;
    private readonly ComandaTostada?[] _comandas;
    private readonly ComandaTostada?[] _recienServidas;
    private readonly PanTostandose?[] _tostadoras;
    private readonly TimeSpan[] _esperas;
    private readonly List<string> _lecciones = [];
    private readonly Dictionary<(int RecetaId, int IngredienteId), int> _errores = [];

    private HashSet<int> _intrusosAnteriores = [];
    private RecetaTostadaResponse? _recetaAnterior;
    private TimeSpan _paciencia;
    private int _numero;
    private int _racha;

    public PartidaTostadas(JuegoTostadasResponse juego, Random? azar = null)
    {
        if (juego.Recetas.Count == 0)
            throw new ArgumentException("Hace falta al menos una receta activa.", nameof(juego));

        _juego = juego;
        _azar = azar ?? Random.Shared;
        _comandas = new ComandaTostada?[Math.Max(1, juego.Ajustes.ComandasSimultaneas)];
        _recienServidas = new ComandaTostada?[_comandas.Length];
        _tostadoras = new PanTostandose?[Math.Max(1, juego.Ajustes.Tostadoras)];
        _esperas = Enumerable.Repeat(PrimeraEspera, _comandas.Length).ToArray();
        _paciencia = juego.Ajustes.Paciencia;
        Aviso = new AvisoTostadas(0, TipoAviso.Neutro, "Llega la primera comanda…");
    }

    public IReadOnlyList<ComandaTostada?> Comandas => _comandas;
    /// <summary>La tostada acabada se queda en la barra hasta que llega el siguiente cliente a su sitio.</summary>
    public IReadOnlyList<ComandaTostada?> RecienServidas => _recienServidas;

    public IReadOnlyList<PanTostandose?> Tostadoras => _tostadoras;
    public IReadOnlyList<Hueco> Estanteria { get; private set; } = [];

    /// <summary>Huecos por balda. Con muchos ingredientes, más por balda para que cada una sea más alta.</summary>
    public int Columnas { get; private set; } = 4;

    /// <summary>La comanda en la que se está montando.</summary>
    public int Activa { get; private set; }

    public int Puntos { get; private set; }
    public int Servidas { get; private set; }
    public int Errores { get; private set; }
    public int Palidos { get; private set; }

    /// <summary>Tostadas seguidas servidas sin ningún error.</summary>
    public int MejorRacha { get; private set; }

    public FinPartida? Fin { get; private set; }
    public AvisoTostadas Aviso { get; private set; }

    /// <summary>Lo que ha fallado en esta partida y la regla correcta, sin repetir.</summary>
    public IReadOnlyList<string> Lecciones => _lecciones.Distinct().Take(MaximoLecciones).ToList();

    /// <summary>Cuántas veces se ha tocado mal cada ingrediente en cada receta.</summary>
    public IReadOnlyDictionary<(int RecetaId, int IngredienteId), int> Fallos => _errores;

    /// <summary>Pasa el tiempo. Devuelve si ha cambiado algo que haya que volver a pintar.</summary>
    public bool Avanzar(TimeSpan tiempo)
    {
        if (Fin is not null || tiempo <= TimeSpan.Zero)
            return false;

        var cambio = false;
        foreach (var pan in _tostadoras.OfType<PanTostandose>())
        {
            var antes = pan.Punto;
            pan.Tiempo += tiempo;
            if (pan.Tiempo >= _juego.Ajustes.Quemado)
            {
                // La primera: es lo que ha acabado la partida y no se puede quedar fuera de la lista
                _lecciones.Insert(0, "Se quemó el pan. Cuando suena la alarma hay que sacarlo: es lo primero, antes que cualquier otra cosa.");
                Acabar(FinPartida.PanQuemado);
                return true;
            }

            cambio |= pan.Punto != antes;
        }

        for (var i = 0; i < _comandas.Length; i++)
        {
            if (_comandas[i] is not { } comanda)
            {
                _esperas[i] -= tiempo;
                if (_esperas[i] > TimeSpan.Zero)
                    continue;
                Llegar(i);
                cambio = true;
                continue;
            }

            comanda.Queda -= tiempo;
            if (comanda.Queda > TimeSpan.Zero)
                continue;

            Quitar(i);
            TirarElPanQueSobra();
            Error(comanda, $"Se fue el cliente de {ElNombre(comanda)}.",
                $"Un cliente se cansó de esperar su {Nombre(comanda)}. Mientras se tuesta el pan, busca ya los ingredientes. {Lleva(comanda)}");
            cambio = true;
        }

        return cambio;
    }

    /// <summary>Cierra el servicio por gusto, con los puntos que se lleven.</summary>
    public void Terminar()
    {
        if (Fin is null)
            Acabar(FinPartida.Terminado);
    }

    /// <summary>Pasa a montar otra comanda. Solo sirve cuando hay varias a la vez.</summary>
    public void Elegir(int indice)
    {
        if (Fin is null && indice >= 0 && indice < _comandas.Length && _comandas[indice] is not null)
            Activa = indice;
    }

    public void TocarIngrediente(int ingredienteId)
    {
        if (Fin is not null)
            return;
        if (_comandas[Activa] is not { } comanda)
        {
            Avisar(TipoAviso.Neutro, "Espera a la siguiente comanda.");
            return;
        }

        // Un toque que llega tarde, con la estantería ya cambiada, no cuenta
        var ingrediente = Estanteria.FirstOrDefault(h => h.Ingrediente?.Id == ingredienteId)?.Ingrediente;
        if (ingrediente is null)
            return;

        if (ingrediente.EsPan)
            TocarPan(comanda, ingrediente);
        else
            Poner(comanda, ingrediente);
    }

    public void TocarTostadora(int indice)
    {
        if (Fin is not null || indice < 0 || indice >= _tostadoras.Length)
            return;
        if (_tostadoras[indice] is not { } pan)
        {
            Avisar(TipoAviso.Neutro, "Toca primero el pan en la estantería.");
            return;
        }

        if (_comandas[Activa] is not { Pan: null } comanda)
        {
            Avisar(TipoAviso.Neutro, "Elige una comanda que espere el pan.");
            return;
        }

        _tostadoras[indice] = null;
        comanda.Pan = pan.Punto;
        Puntos += ReglasTostadas.PorSacarElPan;
        switch (pan.Punto)
        {
            case PuntoPan.Dorado:
                Puntos += ReglasTostadas.PorPanDorado;
                Avisar(TipoAviso.Bien, $"¡Dorado! +{ReglasTostadas.PorSacarElPan + ReglasTostadas.PorPanDorado}");
                break;
            case PuntoPan.Palido:
                Palidos++;
                _lecciones.Add("Sacaste el pan antes de la alarma: queda pálido y se ablanda. Espera a que suene.");
                Avisar(TipoAviso.Neutro, "Pan pálido: se ablanda enseguida.");
                break;
            default:
                _lecciones.Add("Sacaste el pan tarde: pasado de tueste, amarga. Sácalo en cuanto suene la alarma.");
                Avisar(TipoAviso.Neutro, "Pan pasado: amarga un poco.");
                break;
        }
    }

    private void TocarPan(ComandaTostada comanda, IngredienteTostadaResponse pan)
    {
        if (pan.Id != comanda.Receta.Pan.Id)
        {
            Fallar(comanda, pan, $"Pan equivocado: lleva {EnMedio(comanda.Receta.Pan.Nombre)}.",
                $"Las tostadas llevan {EnMedio(comanda.Receta.Pan.Nombre)}, no {EnMedio(pan.Nombre)}.");
            return;
        }

        if (comanda.Pan is not null)
        {
            Fallar(comanda, pan, "Esa tostada ya tiene su pan.", $"{Mayuscula(ElNombre(comanda))} lleva un solo pan. {Lleva(comanda)}");
            return;
        }

        // Como mucho, un pan tostándose por cada comanda que lo espera: el que sobrara se quemaría sin remedio
        var libre = Array.IndexOf(_tostadoras, null);
        if (libre < 0 || Tostandose >= Esperando)
        {
            Avisar(TipoAviso.Neutro, "Ya se está tostando.");
            return;
        }

        _tostadoras[libre] = new PanTostandose(++_numero, _juego.Ajustes);
        Avisar(TipoAviso.Neutro, "Tostando… sácalo cuando suene.");
    }

    private void Poner(ComandaTostada comanda, IngredienteTostadaResponse ingrediente)
    {
        var capas = comanda.Receta.Capas;
        var sitio = capas.ToList().FindIndex(c => c.Id == ingrediente.Id);
        if (sitio < 0)
        {
            var noLleva = $"{Mayuscula(ElNombre(comanda))} no lleva {EnMedio(ingrediente.Nombre)}.";
            Fallar(comanda, ingrediente, noLleva, $"{noLleva} {Lleva(comanda)}");
        }
        else if (comanda.Pan is null)
        {
            Fallar(comanda, ingrediente, "Primero va el pan tostado.", $"En {ElNombre(comanda)}, lo primero es el pan tostado. {Lleva(comanda)}");
        }
        else if (sitio < comanda.Puestas)
        {
            // Casi siempre es un doble toque sin querer: no es no saberse la receta
            Avisar(TipoAviso.Neutro, $"{ingrediente.Nombre}: ya está puesto.");
        }
        else if (sitio > comanda.Puestas)
        {
            // No dice cuál toca: si juega de memoria, sería regalarle la respuesta
            Fallar(comanda, ingrediente, $"{ingrediente.Nombre}: todavía no toca.", $"En {ElNombre(comanda)} importa el orden. {Lleva(comanda)}");
        }
        else
        {
            comanda.Puestas++;
            Puntos += ReglasTostadas.PorCapa;
            if (comanda.Puestas == capas.Count)
                Servir(comanda);
            else
                Avisar(TipoAviso.Bien, $"{ingrediente.Nombre} +{ReglasTostadas.PorCapa}");
        }
    }

    private void Servir(ComandaTostada comanda)
    {
        var puntos = ReglasTostadas.Servir(comanda.Queda / comanda.Paciencia, comanda.Pan is PuntoPan.Dorado);
        Puntos += puntos;
        Servidas++;
        _racha = comanda.ConError ? 0 : _racha + 1;
        MejorRacha = Math.Max(MejorRacha, _racha);

        var minimo = _juego.Ajustes.Paciencia < ReglasTostadas.PacienciaMinima ? _juego.Ajustes.Paciencia : ReglasTostadas.PacienciaMinima;
        _paciencia -= ReglasTostadas.MenosPaciencia;
        if (_paciencia < minimo)
            _paciencia = minimo;

        _recienServidas[Activa] = comanda;
        Quitar(Activa);
        Avisar(TipoAviso.Bien, $"¡Servida! +{puntos}");
    }

    private void Llegar(int indice)
    {
        var otras = _juego.Recetas.Where(r => r.Id != _recetaAnterior?.Id).ToList();
        var receta = _recetaAnterior = otras.Count == 0 ? _juego.Recetas[0] : otras[_azar.Next(otras.Count)];
        _comandas[indice] = new ComandaTostada(++_numero, receta, _paciencia);
        _recienServidas[indice] = null;
        if (_comandas[Activa] is null)
            Activa = indice;
        LlenarEstanteria();
        Avisar(TipoAviso.Nueva, $"Marchando: {EnMedio(receta.Nombre)}.");
    }

    private void Quitar(int indice)
    {
        _comandas[indice] = null;
        _esperas[indice] = EsperaEntreComandas;
        var otra = Array.FindIndex(_comandas, c => c is not null);
        if (otra >= 0 && _comandas[Activa] is null)
            Activa = otra;
        LlenarEstanteria();
    }

    private int Tostandose => _tostadoras.Count(t => t is not null);
    private int Esperando => _comandas.Count(c => c is { Pan: null });

    // Si se va un cliente, su pan no lo espera nadie: dejarlo sería quemarlo y perder la partida sin culpa
    private void TirarElPanQueSobra()
    {
        for (var i = _tostadoras.Length - 1; i >= 0 && Tostandose > Esperando; i--)
            _tostadoras[i] = null;
    }

    /// <summary>Lo que llevan las comandas y 4 que sobran: un pan que no es y 3 distintos a los de antes.</summary>
    private void LlenarEstanteria()
    {
        var recetas = _comandas.OfType<ComandaTostada>().Select(c => c.Receta).ToList();
        if (recetas.Count == 0)
        {
            Estanteria = [];
            return;
        }

        var hacenFalta = recetas.SelectMany(r => r.Capas.Prepend(r.Pan)).DistinctBy(i => i.Id).ToList();
        var sobran = _juego.Ingredientes.Where(i => hacenFalta.All(h => h.Id != i.Id)).ToArray();
        _azar.Shuffle(sobran);

        var intrusos = sobran.Where(i => i.EsPan).Take(1).ToList();
        intrusos.AddRange(sobran.Where(i => !i.EsPan).OrderBy(i => _intrusosAnteriores.Contains(i.Id))
            .Take(ReglasTostadas.Intrusos - intrusos.Count));
        _intrusosAnteriores = intrusos.Where(i => !i.EsPan).Select(i => i.Id).ToHashSet();

        // Cada uno en su hueco: se mueve y gira un poco, pero no puede tapar a otro ni salirse
        var todos = hacenFalta.Concat(intrusos).ToList();
        Columnas = todos.Count > MaximoEnCuatroColumnas ? 5 : 4;
        var huecos = todos.Cast<IngredienteTostadaResponse?>()
            .Concat(Enumerable.Repeat<IngredienteTostadaResponse?>(null, (Columnas - todos.Count % Columnas) % Columnas)).ToArray();
        _azar.Shuffle(huecos);
        Estanteria = huecos.Select(i => new Hueco(i, _azar.Next(-10, 11), _azar.NextDouble() * 2 - 1, _azar.NextDouble() * 2 - 1)).ToList();
    }

    private void Fallar(ComandaTostada comanda, IngredienteTostadaResponse ingrediente, string texto, string leccion)
    {
        var clave = (comanda.Receta.Id, ingrediente.Id);
        _errores[clave] = _errores.GetValueOrDefault(clave) + 1;
        Error(comanda, texto, leccion);
    }

    private void Error(ComandaTostada comanda, string texto, string leccion)
    {
        comanda.ConError = true;
        _racha = 0;
        Errores++;
        Puntos = Math.Max(0, Puntos - ReglasTostadas.PorFallo);
        _lecciones.Add(leccion);
        Avisar(TipoAviso.Mal, $"{texto} −{ReglasTostadas.PorFallo}");
    }

    private void Acabar(FinPartida fin) => Fin = fin;

    private void Avisar(TipoAviso tipo, string texto) => Aviso = new AvisoTostadas(Aviso.Numero + 1, tipo, texto);

    private static string Lleva(ComandaTostada comanda) =>
        $"Lleva: {string.Join(" → ", comanda.Receta.Capas.Select(c => EnMedio(c.Nombre)).Prepend("pan"))}.";

    // "Tostada mixta" se lee mejor como "la tostada mixta"; con otro nombre no se sabe si es "el" o "la"
    private static bool EsTostada(ComandaTostada comanda) =>
        comanda.Receta.Nombre.StartsWith("Tostada", StringComparison.OrdinalIgnoreCase);

    private static string Nombre(ComandaTostada comanda) =>
        EsTostada(comanda) ? EnMedio(comanda.Receta.Nombre) : $"«{comanda.Receta.Nombre}»";

    private static string ElNombre(ComandaTostada comanda) => EsTostada(comanda) ? $"la {Nombre(comanda)}" : Nombre(comanda);

    private static string EnMedio(string nombre) => nombre.Length == 0 ? nombre : char.ToLower(nombre[0]) + nombre[1..];
    private static string Mayuscula(string texto) => char.ToUpper(texto[0]) + texto[1..];
}
