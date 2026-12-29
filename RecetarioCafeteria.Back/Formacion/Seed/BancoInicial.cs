using Microsoft.EntityFrameworkCore;
using RecetarioCafeteria.Back.Formacion.Entity;

namespace RecetarioCafeteria.Back.Formacion.Seed;

/// <summary>
/// Preguntas para empezar, en dos lotes: los ejemplos generales de barra y las 80 contrastadas con su fuente.
/// Cada lote se carga una sola vez: después manda lo que cambie el encargado en su pantalla.
/// </summary>
public static class BancoInicial
{
    /// <summary>Lotes que hay. Al añadir uno nuevo, sube este número.</summary>
    private const int Lotes = 2;

    public static async Task SembrarAsync(FormacionDbContext context)
    {
        // user_version es un número libre que SQLite guarda en el propio archivo: aquí, el último lote cargado
        var cargados = await context.Database.SqlQueryRaw<int>("SELECT user_version AS Value FROM pragma_user_version").SingleAsync();
        if (cargados >= Lotes)
            return;

        await using var transaccion = await context.Database.BeginTransactionAsync();
        var categorias = await context.Categorias.ToListAsync();

        // Las bases anteriores a los lotes ya tienen los ejemplos, pero no el número apuntado
        if (categorias.Count == 0)
            context.Preguntas.AddRange(Preguntas.Select(p => new PreguntaEntity
            {
                Categoria = Categoria(p.Categoria), Texto = p.Texto, Opciones = [.. p.Opciones], Correcta = p.Correcta, Explicacion = p.Explicacion
            }));

        context.Preguntas.AddRange(PreguntasConFuente.PorCategoria.SelectMany(grupo => grupo.Value.Select(p => new PreguntaEntity
        {
            Categoria = Categoria(grupo.Key), Texto = p.Texto, Opciones = [.. p.Opciones], Correcta = 0,
            Explicacion = $"{p.Explicacion} Fuente: {p.Fuente}."
        })));

        await context.SaveChangesAsync();
        await context.Database.ExecuteSqlRawAsync($"PRAGMA user_version = {Lotes}");
        await transaccion.CommitAsync();
        return;

        CategoriaEntity Categoria(string nombre)
        {
            var categoria = categorias.FirstOrDefault(c => c.Nombre.Equals(nombre, StringComparison.CurrentCultureIgnoreCase));
            if (categoria is null)
                categorias.Add(categoria = new CategoriaEntity { Nombre = nombre });
            return categoria;
        }
    }

    private sealed record Ejemplo(string Categoria, string Texto, string[] Opciones, int Correcta, string Explicacion);

    private static readonly Ejemplo[] Preguntas =
    [
        new("Espresso", "Con proporción 1:2 metes 18 g de café. ¿Cuántos gramos de bebida deben salir?",
            ["18 g", "36 g", "54 g", "72 g"], 1,
            "La proporción 1:2 es el doble de lo que entra: 18 g de café dan 36 g en taza, en unos 25 a 30 segundos."),
        new("Ajustes", "El espresso sale en 12 segundos, aguado y ácido. ¿Qué haces?",
            ["Moler más fino", "Moler más grueso", "Bajar la temperatura", "Poner menos café"], 0,
            "Si sale muy rápido hay poca extracción. Una molienda más fina frena el agua y saca más sabor."),
        new("Ajustes", "Ahora sale en 45 segundos, gotea y amarga. ¿Qué haces?",
            ["Moler más fino", "Subir la presión", "Moler más grueso", "Meter más café"], 2,
            "Si tarda demasiado hay sobreextracción y amargor. Una molienda más gruesa deja pasar el agua antes."),
        new("Espresso", "¿Cuál es la presión habitual de extracción de un espresso?",
            ["3 bares", "9 bares", "15 bares", "20 bares"], 1,
            "El estándar son 9 bares en el grupo durante la extracción."),
        new("Espresso", "¿A qué temperatura debe estar el agua para extraer?",
            ["70 a 75 °C", "80 a 85 °C", "90 a 96 °C", "100 a 105 °C"], 2,
            "El rango útil va de unos 90 a 96 °C. Más fría saca ácido; más caliente, amargo."),
        new("Leche", "¿A qué temperatura debe quedar la leche vaporizada?",
            ["35 a 40 °C", "55 a 65 °C", "75 a 80 °C", "Más de 90 °C"], 1,
            "Entre 55 y 65 °C la leche está dulce. Por encima de 70 °C se pierde dulzor y sabe a cocida."),
        new("Leche", "Antes de vaporizar, ¿cómo deben estar la jarra y la leche?",
            ["Jarra caliente y leche templada", "Jarra y leche bien frías", "Jarra helada y leche caliente", "Da igual"], 1,
            "Con jarra y leche frías tienes más tiempo para texturizar antes de llegar a la temperatura final."),
        new("Leche", "Al empezar a vaporizar, ¿dónde pones la punta de la lanza?",
            ["En el fondo de la jarra", "Justo bajo la superficie, para meter aire", "Fuera de la leche, rozando", "Siempre en el centro, sin moverla"], 1,
            "Primero se airea con la punta justo bajo la superficie. Luego se sumerge un poco para hacer el remolino."),
        new("Recetas", "¿Qué lleva un cappuccino clásico?",
            ["Un tercio de espresso, un tercio de leche y un tercio de espuma", "Doble espresso y mucha leche sin espuma", "Espresso y agua caliente", "Espresso y nata montada"], 0,
            "El cappuccino clásico se reparte en tres partes iguales: espresso, leche y espuma."),
        new("Recetas", "¿Qué lleva un cortado?",
            ["Espresso con mucha espuma gruesa", "Espresso con agua caliente", "Espresso con un poco de leche, en partes casi iguales", "Solo leche con cacao"], 2,
            "El cortado es un espresso 'cortado' con una cantidad parecida de leche caliente."),
        new("Recetas", "¿En qué se diferencia un flat white de un cappuccino?",
            ["Lleva cacao por encima", "Se sirve frío", "Lleva menos café", "Tiene microespuma fina y casi no tiene capa de espuma"], 3,
            "El flat white lleva leche con microespuma sedosa, sin la capa gruesa de espuma del cappuccino."),
        new("Recetas", "Comparado con un cappuccino, un latte lleva...",
            ["Más leche y una capa fina de espuma", "Menos leche y más espuma", "El mismo reparto exacto", "Solo espuma"], 0,
            "El latte lleva bastante más leche y una capa fina de espuma por encima."),
        new("Limpieza", "¿Cuándo se purga y se limpia la lanza de vapor?",
            ["Una vez por semana", "Justo después de cada uso", "Solo al cerrar", "Cuando se ve sucia"], 1,
            "Justo después de cada uso. Si la leche se seca se obstruye la salida y se acumulan bacterias."),
        new("Ajustes", "Abres la cafetería. ¿Qué haces antes de servir?",
            ["Usar el ajuste de ayer sin comprobar", "Subir la presión de la máquina", "Calibrar con un espresso de prueba: gramos y tiempo", "Cambiar de café"], 2,
            "La humedad y la temperatura cambian cada día. Un espresso de prueba, midiendo gramos y tiempo, confirma que el ajuste vale."),
        new("Latte art", "Para hacer latte art, ¿cómo empiezas a verter la leche?",
            ["Con la jarra pegada a la taza desde el principio", "Con la jarra alta y un hilo fino, y la bajas cerca de la superficie cuando la taza va por la mitad", "A chorro fuerte desde arriba hasta llenar", "Moviendo la taza sin parar desde el primer segundo"], 1,
            "Al principio se vierte alto para que la leche se hunda bajo la crema. Luego se baja la jarra para que la espuma flote y el dibujo aparezca."),
        new("Latte art", "¿Qué textura necesita la leche para dibujar?",
            ["Espuma seca y gruesa, con burbujas grandes", "Leche líquida, sin nada de aire", "Microespuma brillante y sedosa, como pintura húmeda", "Espuma rígida que se sostiene sola"], 2,
            "Con burbujas diminutas la leche se mezcla bien con el espresso y el dibujo sale definido."),
        new("Latte art", "Acabas de vaporizar y se ven burbujas grandes en la leche. ¿Qué haces antes de verter?",
            ["Viertes ya, que se arregla sola", "Das un golpe suave a la jarra contra la barra y la giras", "La dejas reposar dos minutos", "Le metes más aire con la lanza"], 1,
            "El golpe suave rompe las burbujas grandes y el giro mezcla la leche. No esperes: se separa en espuma y líquido."),
        new("Latte art", "La leche se ha separado: arriba espuma seca y abajo líquido. ¿Cuál es la causa más probable?",
            ["Se dejó reposar demasiado tiempo tras vaporizar", "El espresso estaba muy fresco", "La taza era demasiado grande", "El café estaba molido muy fino"], 0,
            "Si la leche espera, la espuma sube y el líquido baja. Se vierte cuanto antes, girando la jarra."),
        new("Servicio", "Hora punta: la cola llega a la puerta y hay varias comandas. ¿Qué haces?",
            ["Servir primero lo más fácil para vaciar la cola", "Agrupar bebidas parecidas y servir por orden de comanda, avisando al compañero", "Parar un momento hasta que baje la cola", "Preparar bebidas sin comanda por si acaso"], 1,
            "Agrupar y seguir el orden da ritmo. Saltarse el orden causa quejas, y preparar sin comanda tira producto."),
        new("Servicio", "Un cliente protesta porque su café tarda, en plena hora punta. ¿Qué haces?",
            ["Te disculpas con calma, le dices el tiempo real y sigues", "Paras todo para explicarle la situación", "Le dices que hoy hay mucha gente", "No le haces caso hasta que llegue su turno"], 0,
            "Una frase amable con un tiempo real calma al cliente y no te frena la barra."),
        new("Servicio", "Te equivocas con una bebida en plena hora punta. ¿Qué haces?",
            ["La sirves así, seguro que no se nota", "La repites enseguida y avisas al cliente sin discutir", "Dices que la comanda estaba mal", "Esperas a que la reclame"], 1,
            "Repetirla y avisar evita la queja. Esconder el fallo se nota y quita confianza."),
        new("Servicio", "Notas que vas acelerado y empiezas a fallar. ¿Qué te ayuda más?",
            ["Ir aún más rápido para recuperar", "Respirar, bajar un poco el ritmo y pedir ayuda a un compañero", "Saltarte la limpieza para ganar tiempo", "Dejar de mirar las comandas"], 1,
            "Con prisa se falla más. Un momento para respirar y repartir tareas cuesta menos que repetir bebidas."),
        new("Servicio", "Un compañero se agobia con la barra llena. ¿Qué haces?",
            ["Le dices que se calme", "Sigues con lo tuyo, cada uno con la suya", "Le preguntas en qué puedes ayudar y os repartís tareas en voz alta", "Cambias de puesto sin avisar"], 2,
            "Repartir tareas en voz alta evita pisarse y baja el estrés de todo el equipo.")
    ];
}
