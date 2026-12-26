using RecetarioCafeteria.Back.Models;

namespace RecetarioCafeteria.Back.Seed;

/// <summary>
/// Recetas con una animación por paso. Lo que lleva "por confirmar" en el texto es un dato provisional: se
/// corrige editando la receta en la app.
/// </summary>
public static class RecetasAnimadas
{
    public static List<Receta> Todas() => [IceMatcha(), TostadaDeAguacate(), CarrotCake()];

    private static Receta IceMatcha() => new()
    {
        Titulo = "Ice matcha",
        Categoria = CategoriaReceta.Bebidas,
        TiempoMinutos = 5,
        Raciones = 1,
        Alergenos = [Alergeno.Lacteos],
        Ingredientes =
        [
            new() { Nombre = "Hielos", Cantidad = 4, Unidad = UnidadMedida.Unidades },
            new() { Nombre = "Matcha ceremonial", Cantidad = 1.2m, Unidad = UnidadMedida.Gramos },
            new() { Nombre = "Agua caliente", Cantidad = 20, Unidad = UnidadMedida.Mililitros },
            new() { Nombre = "Leche, hasta 4/5 del vaso (ml por confirmar)", Cantidad = 240, Unidad = UnidadMedida.Mililitros }
        ],
        Utensilios =
        [
            "Vaso XL alargado de 400 ml", "Bol para batir", "Colador fino",
            "Batidor de bambú (por confirmar)", "Báscula digital", "Pajita"
        ],
        Pasos =
        [
            Preparar(1, "ice-matcha/hielo", "Pon 4 hielos en el vaso", "El vaso XL alargado, de 400 ml."),
            Preparar(2, "ice-matcha/colar", "Cuela el matcha en el bol", "1,2 g de matcha ceremonial. El colador deshace los grumos."),
            Preparar(3, "ice-matcha/agua", "Añade 20 ml de agua caliente", "Justo encima del polvo. Temperatura por confirmar."),
            Preparar(4, "ice-matcha/batir", "Bate hasta tener una crema fina", "Rápido, de lado a lado. Si ves burbujas grandes, sigue batiendo."),
            Elaborar(1, "ice-matcha/leche", "Echa la leche en el vaso", "Hasta cuatro quintos. Deja el resto libre para el matcha."),
            Elaborar(2, "ice-matcha/verter", "Vierte el matcha encima", "Despacio, para que se vea la capa verde sobre la blanca."),
            Elaborar(3, "ice-matcha/pajita", "Pajita y listo", "¡A servir!")
        ]
    };

    private static Receta TostadaDeAguacate() => new()
    {
        Titulo = "Tostada de aguacate",
        Categoria = CategoriaReceta.Salados,
        TiempoMinutos = 10,
        Raciones = 1,
        Alergenos = [Alergeno.Gluten, Alergeno.Lacteos, Alergeno.Sesamo],
        Ingredientes =
        [
            new() { Nombre = "Rebanadas de pan de masa madre", Cantidad = 2, Unidad = UnidadMedida.Unidades },
            new() { Nombre = "Tarrinas de aguacate de 30 g", Cantidad = 3, Unidad = UnidadMedida.Unidades },
            new() { Nombre = "Rodajas de tomate cherry", Cantidad = 8, Unidad = UnidadMedida.Unidades },
            new() { Nombre = "Queso feta (g por confirmar)", Cantidad = 30, Unidad = UnidadMedida.Gramos },
            new() { Nombre = "Sésamo negro (g por confirmar)", Cantidad = 2, Unidad = UnidadMedida.Gramos },
            new() { Nombre = "Sal del Himalaya, una pizca (opcional)", Cantidad = 1, Unidad = UnidadMedida.Gramos },
            new() { Nombre = "Lima (opcional)", Cantidad = 0.33m, Unidad = UnidadMedida.Unidades }
        ],
        Utensilios = ["Tabla", "Cuchillo", "Tostadora", "Cuchara para untar", "Plato negro", "Recipiente para sal y lima"],
        Pasos =
        [
            Preparar(1, "tostada-aguacate/abrir", "Abre 3 tarrinas de aguacate", "Ya viene hecho. Son 30 g cada una, 90 g en total."),
            Preparar(2, "tostada-aguacate/cortar", "Corta 8 rodajas de cherry", "Lava antes los tomates. Son 4 rodajas para cada tostada."),
            Preparar(3, "tostada-aguacate/tostar", "Tuesta las dos rebanadas", "Pan de masa madre, hasta que esté dorado y crujiente."),
            Elaborar(1, "tostada-aguacate/untar", "Unta la crema de aguacate", "Tarrina y media en cada tostada, casi hasta el borde."),
            Elaborar(2, "tostada-aguacate/tomates", "Pon 4 rodajas en cada una", "En fila a lo largo del pan, para que haya tomate en cada bocado."),
            Elaborar(3, "tostada-aguacate/feta", "Desmiga el queso feta", "Con los dedos limpios o con guantes, por encima de las dos."),
            Elaborar(4, "tostada-aguacate/emplatar", "Pásalas al plato negro", "Una junto a la otra y un poco giradas."),
            Elaborar(5, "tostada-aguacate/sesamo", "Espolvorea el sésamo negro", "Ya en el plato y desde un poco de altura, para que se reparta mejor."),
            Elaborar(6, "tostada-aguacate/aparte", "Sal y lima, aparte", "Son opcionales. En su recipiente: una pizca de sal del Himalaya y un tercio de lima. El cliente decide.")
        ]
    };

    private static Receta CarrotCake() => new()
    {
        Titulo = "Carrot cake",
        Categoria = CategoriaReceta.Reposteria,
        TiempoMinutos = 210,
        Raciones = 12,
        FotoUrl = "/images/carrotcake.png",
        // Sulfitos por precaución: falta mirar la etiqueta de las pasas
        Alergenos = [Alergeno.Gluten, Alergeno.Huevos, Alergeno.Lacteos, Alergeno.FrutosDeCascara, Alergeno.Sulfitos],
        Ingredientes =
        [
            new() { Nombre = "Zanahoria", Cantidad = 500, Unidad = UnidadMedida.Gramos },
            new() { Nombre = "Harina", Cantidad = 300, Unidad = UnidadMedida.Gramos },
            new() { Nombre = "Azúcar", Cantidad = 465, Unidad = UnidadMedida.Gramos },
            new() { Nombre = "Huevos (por confirmar)", Cantidad = 4, Unidad = UnidadMedida.Unidades },
            new() { Nombre = "Aceite de girasol (por confirmar)", Cantidad = 180, Unidad = UnidadMedida.Gramos },
            new() { Nombre = "Vainilla líquida", Cantidad = 15, Unidad = UnidadMedida.Mililitros },
            new() { Nombre = "Piel de naranja, masa", Cantidad = 0.5m, Unidad = UnidadMedida.Unidades },
            new() { Nombre = "Levadura (por confirmar)", Cantidad = 10, Unidad = UnidadMedida.Gramos },
            new() { Nombre = "Canela", Cantidad = 13, Unidad = UnidadMedida.Gramos },
            new() { Nombre = "Sal (por confirmar)", Cantidad = 3, Unidad = UnidadMedida.Gramos },
            new() { Nombre = "Pasas (sulfitos por confirmar)", Cantidad = 20, Unidad = UnidadMedida.Gramos },
            new() { Nombre = "Nueces para la masa", Cantidad = 25, Unidad = UnidadMedida.Gramos },
            new() { Nombre = "Queso de untar (por confirmar)", Cantidad = 300, Unidad = UnidadMedida.Gramos },
            new() { Nombre = "Azúcar para la crema (por confirmar)", Cantidad = 100, Unidad = UnidadMedida.Gramos },
            new() { Nombre = "Piel de naranja, crema", Cantidad = 0.5m, Unidad = UnidadMedida.Unidades },
            new() { Nombre = "Nueces para decorar", Cantidad = 12, Unidad = UnidadMedida.Unidades }
        ],
        Utensilios =
        [
            "Báscula digital", "Bol grande", "Batidora de varillas", "Espátula", "Rallador eléctrico", "Rallador de mano",
            "Colador fino", "Molde redondo de 22 cm (por confirmar)", "Pincel", "Guantes de horno", "Palillo largo", "Cuchillo de sierra"
        ],
        Pasos =
        [
            Preparar(1, "carrot-cake/encender", "Enciende el horno a 180 °C", "Calor arriba y abajo. Hazlo lo primero, para que esté caliente cuando acabes la masa. Temperatura por confirmar."),
            Preparar(2, "carrot-cake/engrasar", "Prepara el molde", "Úntalo con mantequilla y después espolvorea harina por encima. Así la tarta no se pega."),
            Preparar(3, "carrot-cake/rallar", "Ralla la zanahoria", "Ya pelada, en el rallador eléctrico. Empújala con el empujador, nunca con los dedos."),
            Preparar(4, "carrot-cake/llenar-vaso", "Prepara el vaso de aceite", "Aceite, vainilla y la ralladura de media naranja. La vainilla se va al fondo: es normal."),
            Elaborar(1, "carrot-cake/batir-masa", "Bate los huevos y el azúcar", "Solo eso, sin el aceite. Sigue hasta que la mezcla doble su volumen."),
            Elaborar(2, "carrot-cake/echar-vaso", "Echa el vaso en la mezcla", "Cuando haya doblado su volumen. Poco a poco, y vuelve a batir."),
            Elaborar(3, "carrot-cake/tamizar", "Cuela la harina y mezcla a mano", "Con levadura, canela y sal. Mueve tú la batidora, siempre apagada, para que no salte el polvo."),
            Elaborar(4, "carrot-cake/zanahoria", "Añade la zanahoria", "Cuando ya no veas harina suelta. Enciende la batidora y mezcla hasta repartirla."),
            Elaborar(5, "carrot-cake/frutos", "Lo último: pasas y nueces", "Un poco más de batidora para repartirlas y la masa está lista."),
            Elaborar(6, "carrot-cake/llenar", "Echa la masa en el molde", "Llénalo solo hasta dos tercios: la masa sube en el horno."),
            Elaborar(7, "carrot-cake/hornear", "Hornea 90 minutos", "No abras la puerta durante la primera hora o se hundirá."),
            Elaborar(8, "carrot-cake/pinchar", "Pincha el centro con un palillo", "Usa los guantes: el molde quema. Si sale con masa, hornea 10 minutos más y repite."),
            Elaborar(9, "carrot-cake/enfriar", "Desmolda y deja enfriar 1 hora", "Espera 10 minutos antes de quitar el molde. Si está caliente, la crema se derrite. Tiempo por confirmar."),
            Elaborar(10, "carrot-cake/batir-crema", "Bate la crema", "Con el bol ya limpio: queso, azúcar y la ralladura de la otra media naranja. Para cuando esté lisa: si te pasas, se queda líquida."),
            Elaborar(11, "carrot-cake/cortar", "Corta la tarta en dos capas", "Cuchillo de sierra, en horizontal y despacio, como si serraras."),
            Elaborar(12, "carrot-cake/montar", "Rellena, cubre y decora", "Crema, la otra capa, más crema y las 12 nueces en círculo, por el borde.")
        ],
        NotaFinal = "Salen 12 raciones (por confirmar)."
    };

    private static Paso Preparar(int orden, string animacion, string titulo, string apoyo) =>
        new() { Orden = orden, Fase = FasePaso.Preparacion, Animacion = animacion, Descripcion = titulo, Consejo = apoyo };

    private static Paso Elaborar(int orden, string animacion, string titulo, string apoyo) =>
        new() { Orden = orden, Fase = FasePaso.Elaboracion, Animacion = animacion, Descripcion = titulo, Consejo = apoyo };
}
