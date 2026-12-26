using RecetarioCafeteria.Back.Models;

namespace RecetarioCafeteria.Back.Seed;

/// <summary>
/// Recetas con una animación por paso. Lo que lleva "por confirmar" en el texto es un dato provisional: se
/// corrige editando la receta en la app.
/// </summary>
public static class RecetasAnimadas
{
    public static List<Receta> Todas() => [IceMatcha(), TostadaDeAguacate()];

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

    private static Paso Preparar(int orden, string animacion, string titulo, string apoyo) =>
        new() { Orden = orden, Fase = FasePaso.Preparacion, Animacion = animacion, Descripcion = titulo, Consejo = apoyo };

    private static Paso Elaborar(int orden, string animacion, string titulo, string apoyo) =>
        new() { Orden = orden, Fase = FasePaso.Elaboracion, Animacion = animacion, Descripcion = titulo, Consejo = apoyo };
}
