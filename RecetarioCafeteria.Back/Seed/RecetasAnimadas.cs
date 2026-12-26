using RecetarioCafeteria.Back.Models;

namespace RecetarioCafeteria.Back.Seed;

/// <summary>
/// Recetas con una animación por paso. Lo que lleva "por confirmar" en el texto es un dato provisional: se
/// corrige editando la receta en la app.
/// </summary>
public static class RecetasAnimadas
{
    public static List<Receta> Todas() => [IceMatcha()];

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

    private static Paso Preparar(int orden, string animacion, string titulo, string apoyo) =>
        new() { Orden = orden, Fase = FasePaso.Preparacion, Animacion = animacion, Descripcion = titulo, Consejo = apoyo };

    private static Paso Elaborar(int orden, string animacion, string titulo, string apoyo) =>
        new() { Orden = orden, Fase = FasePaso.Elaboracion, Animacion = animacion, Descripcion = titulo, Consejo = apoyo };
}
