using RecetarioCafeteria.Back.Models;

namespace RecetarioCafeteria.Back.Seed;

/// <summary>
/// Recetas con una animación por paso. Lo que lleva "por confirmar" en el texto es un dato provisional: se
/// corrige editando la receta en la app.
/// </summary>
public static class RecetasAnimadas
{
    public static List<Receta> Todas() => [IceMatcha(), MatchaLatte(), RoibosLatte(), ChaiLatte(), CapuchinoCanela(), CapuchinoChocolate(), CapuchinoSappore(), ChocolateCaliente(),
        TostadaDeAguacate(), TostadaDePestoRosso(), TostadaDeHummus(), TostadaDeCacahuete(), TostadaBombay(), TostadaConTomate(), RellenoDeJamonConTomate(), RellenoDeYorkYQueso(),
        RellenoDePavoYQueso(), RellenoDeSalmonYQueso(), RellenoCaprese(), RellenoDeAtunConMayonesa(), CroissantMixto(), CroissantALaPlancha(), Cheesegg(), CarrotCake(), LemonPie(), Milkshake(), Smoothie(), IceCapuchino(), FrappeLatte(), ChaiLatteFrio(), IceLatte(), IceChoco(), ColacaoFrio(), Matchashake(), IceCaramelLatte(), EspressoTonic(), Shakerato(), Cheesecake(), NegroBorracho(), CookieBizcocho(), JuanDeLimon(), BananaBread(), CinnamonRoll()];

    private static Receta IceMatcha() => new()
    {
        Titulo = "Ice matcha",
        Categoria = CategoriaReceta.Bebidas,
        FotoUrl = "/images/ice-matcha.webp",
        MinutosElaboracion = 3,
        Raciones = 1,
        Alergenos = [Alergeno.Lacteos],
        Ingredientes =
        [
            new() { Nombre = "Hielos", Cantidad = 4, Unidad = UnidadMedida.Unidades },
            new() { Nombre = "Matcha ceremonial", Cantidad = 1.2m, Unidad = UnidadMedida.Gramos },
            new() { Nombre = "Agua caliente", Cantidad = 20, Unidad = UnidadMedida.Mililitros },
            new() { Nombre = "Leche, hasta 4/5 del vaso", Cantidad = 240, Unidad = UnidadMedida.Mililitros }
        ],
        Utensilios =
        [
            "Vaso XL alargado de 400 ml", "Bol para batir", "Colador fino",
            "Batidor de bambú (por confirmar)", "Báscula digital", "Pajita"
        ],
        Pasos =
        [
            Preparar(1, "ice-matcha/batir", "Bate el matcha en el bol", "1,2 g colado y 20 ml de agua caliente. Bate rápido con el bambú hasta tener una crema fina."),
            Elaborar(1, "ice-matcha/servir", "Monta el vaso y listo", "4 hielos hasta el ras, leche hasta cuatro quintos, el matcha encima y la pajita.")
        ]
    };

    private static Receta MatchaLatte() => new()
    {
        Titulo = "Matcha latte",
        Categoria = CategoriaReceta.Bebidas,
        FotoUrl = "/images/matcha-latte.webp",
        MinutosElaboracion = 4,
        Raciones = 1,
        Alergenos = [Alergeno.Lacteos],
        Ingredientes =
        [
            new() { Nombre = "Matcha ceremonial", Cantidad = 1.2m, Unidad = UnidadMedida.Gramos },
            new() { Nombre = "Agua caliente", Cantidad = 20, Unidad = UnidadMedida.Mililitros },
            new() { Nombre = "Leche (fresca)", Cantidad = 250, Unidad = UnidadMedida.Mililitros }
        ],
        Utensilios =
        [
            "Taza grande amarilla de porcelana", "Plato amarillo", "Báscula negra", "Colador fino",
            "Palito de bambú para el matcha", "Batidor de bambú (chasen)", "Jarra para la leche"
        ],
        Pasos =
        [
            Preparar(1, "matcha-latte/remojar", "Remoja el batidor", "El de bambú (chasen), en agua caliente."),
            Preparar(2, "matcha-latte/pesar", "Pesa y cuela el matcha", "Taza y colador en la báscula, y tara. Echa 1,2 g con el palito y cuélalo."),
            Elaborar(1, "matcha-latte/agua", "Añade el agua y mezcla suave", "Quita el colador y echa 20 ml de agua bien caliente. Mezcla hasta que quede homogéneo."),
            Elaborar(2, "matcha-latte/batir", "Bate 30 segundos rápido y 30 suave", "Toca el fondo de la taza sin apretar. Al final, suave, para deshacer las burbujas: queda una crema espesa."),
            Elaborar(3, "matcha-latte/cremar", "Crema la leche fresca", "250 ml, hasta que la jarra queme en la mano: entre 60 y 70 °C."),
            Elaborar(4, "matcha-latte/integrar", "Vierte la leche en círculos", "El primer chorro, desde arriba, para romper la crema y que todo se integre."),
            Elaborar(5, "matcha-latte/servir", "Sirve y listo", "En su plato amarillo.")
        ]
    };

    private static Receta RoibosLatte() => new()
    {
        Titulo = "Roibos latte",
        Categoria = CategoriaReceta.Bebidas,
        FotoUrl = "/images/roibos-latte.webp",
        MinutosElaboracion = 3,
        Raciones = 1,
        Alergenos = [Alergeno.Lacteos],
        Ingredientes =
        [
            new() { Nombre = "Cucharadas de roibos, colmadas", Cantidad = 2, Unidad = UnidadMedida.Unidades },
            new() { Nombre = "Leche (fresca)", Cantidad = 300, Unidad = UnidadMedida.Mililitros }
        ],
        Utensilios = ["Portafiltros", "Cuchara", "Taza grande amarilla de porcelana", "Plato amarillo", "Jarra para la leche"],
        Pasos =
        [
            Preparar(1, "roibos-latte/cargar", "Pon el roibos en el portafiltros", "2 cucharadas colmadas del roibos especial para la cafetera."),
            Preparar(2, "roibos-latte/extraer", "Extrae el roibos en la taza", "Unos 40 ml."),
            Elaborar(1, "roibos-latte/cremar", "Crema la leche fresca", "300 ml, hasta que la jarra queme en la mano: entre 60 y 70 °C."),
            Elaborar(2, "roibos-latte/integrar", "Vierte la leche en círculos", "El primer chorro, desde arriba, para que todo se integre."),
            Elaborar(3, "roibos-latte/servir", "Sirve y listo", "En su plato amarillo.")
        ]
    };

    private static Receta ChaiLatte() => new()
    {
        Titulo = "Chai latte",
        Categoria = CategoriaReceta.Bebidas,
        FotoUrl = "/images/chai-latte.webp",
        MinutosElaboracion = 3,
        Raciones = 1,
        // Falta mirar la etiqueta del saborizante de chai, por si lleva algo más. La canela va a ojo
        Alergenos = [Alergeno.Lacteos],
        Ingredientes =
        [
            new() { Nombre = "Saborizante de chai", Cantidad = 20, Unidad = UnidadMedida.Mililitros },
            new() { Nombre = "Canela en polvo", Cantidad = 1, Unidad = UnidadMedida.Gramos },
            new() { Nombre = "Leche (fresca)", Cantidad = 300, Unidad = UnidadMedida.Mililitros }
        ],
        Utensilios = ["Taza grande amarilla de porcelana", "Plato amarillo", "Jarra para la leche"],
        Pasos =
        [
            Preparar(1, "chai-latte/sirope", "Echa el chai en la taza", "20 ml, lo primero de todo."),
            Preparar(2, "chai-latte/canela", "Añade un toque de canela", "Solo un poco, antes de la leche."),
            Elaborar(1, "chai-latte/cremar", "Crema la leche fresca", "300 ml, hasta que la jarra queme en la mano: entre 60 y 70 °C."),
            Elaborar(2, "chai-latte/integrar", "Vierte la leche en círculos", "El primer chorro, desde arriba, para que todo se integre."),
            Elaborar(3, "chai-latte/servir", "Sirve y listo", "En su plato amarillo.")
        ]
    };

    private static Receta CapuchinoCanela() => new()
    {
        Titulo = "Capuchino canela",
        Categoria = CategoriaReceta.Cafe,
        FotoUrl = "/images/capuchino-canela.webp",
        MinutosElaboracion = 3,
        Raciones = 1,
        // Las cantidades son las del tamaño grande. El simple lleva la mitad. La canela va a ojo
        Alergenos = [Alergeno.Lacteos],
        Ingredientes =
        [
            new() { Nombre = "Doble espresso (para el grande)", Cantidad = 30, Unidad = UnidadMedida.Mililitros },
            new() { Nombre = "Canela en polvo", Cantidad = 1, Unidad = UnidadMedida.Gramos },
            new() { Nombre = "Leche (para el grande)", Cantidad = 300, Unidad = UnidadMedida.Mililitros }
        ],
        Utensilios = ["Portafiltros", "Taza grande amarilla de porcelana", "Plato amarillo", "Jarra para la leche"],
        Pasos =
        [
            Preparar(1, "capuchino-canela/cafe", "Extrae el café en la taza", "Simple, 1 espresso. Grande, 2 espressos."),
            Preparar(2, "capuchino-canela/canela", "Añade un toque de canela", "Dentro de la taza, sobre el café."),
            Elaborar(1, "capuchino-canela/cremar", "Crema la leche fresca", "Simple, 150 ml. Grande, 300 ml. Hasta que la jarra queme en la mano: entre 60 y 70 °C."),
            Elaborar(2, "capuchino-canela/integrar", "Vierte la leche en círculos", "El primer chorro, desde arriba, para que todo se integre."),
            Elaborar(3, "capuchino-canela/servir", "Sirve y listo", "En su plato amarillo.")
        ]
    };

    private static Receta CapuchinoChocolate() => new()
    {
        Titulo = "Capuchino chocolate",
        Categoria = CategoriaReceta.Cafe,
        FotoUrl = "/images/capuchino-chocolate.webp",
        MinutosElaboracion = 3,
        Raciones = 1,
        // Las cantidades son las del tamaño grande. El simple lleva la mitad. Los gramos de chocolate son aproximados: van a ojo y no se enseñan
        // El ColaCao lleva trigo y cebada, y puede tener trazas de soja y mostaza. Falta mirar la etiqueta del chocolate del 70 %
        Alergenos = [Alergeno.Gluten, Alergeno.Lacteos],
        Trazas = [Alergeno.Soja, Alergeno.Mostaza],
        Ingredientes =
        [
            new() { Nombre = "Doble espresso (para el grande)", Cantidad = 30, Unidad = UnidadMedida.Mililitros },
            new() { Nombre = "Chocolate 70 %", Cantidad = 2, Unidad = UnidadMedida.Gramos },
            new() { Nombre = "Colacao", Cantidad = 2, Unidad = UnidadMedida.Gramos },
            new() { Nombre = "Leche (para el grande)", Cantidad = 300, Unidad = UnidadMedida.Mililitros }
        ],
        Utensilios = ["Portafiltros", "Taza grande amarilla de porcelana", "Plato amarillo", "Jarra para la leche"],
        Pasos =
        [
            Preparar(1, "capuchino-chocolate/cafe", "Extrae el café en la taza", "Simple, 1 espresso. Grande, 2 espressos."),
            Preparar(2, "capuchino-chocolate/chocolate", "Espolvorea bastante chocolate", "Mitad chocolate negro del 70 % y mitad ColaCao. Sobre el café y por el borde de la taza."),
            Elaborar(1, "capuchino-chocolate/cremar", "Crema la leche fresca", "Simple, 150 ml. Grande, 300 ml. Hasta que la jarra queme en la mano: entre 60 y 70 °C."),
            Elaborar(2, "capuchino-chocolate/integrar", "Vierte la leche en un punto fijo", "Sin moverte, para que el chocolate se quede arriba y no se mezcle."),
            Elaborar(3, "capuchino-chocolate/servir", "Sirve y listo", "En su plato amarillo.")
        ]
    };

    private static Receta CapuchinoSappore() => new()
    {
        Titulo = "Capuchino sappore",
        Categoria = CategoriaReceta.Cafe,
        FotoUrl = "/images/capuchino-sappore.webp",
        MinutosElaboracion = 3,
        Raciones = 1,
        // Las cantidades son las del tamaño grande. El simple lleva la mitad
        // Falta mirar las etiquetas de los saborizantes, por si llevan algo más
        Alergenos = [Alergeno.Lacteos],
        Ingredientes =
        [
            new() { Nombre = "Doble espresso (para el grande)", Cantidad = 30, Unidad = UnidadMedida.Mililitros },
            new() { Nombre = "Saborizante al gusto (para el grande)", Cantidad = 20, Unidad = UnidadMedida.Mililitros },
            new() { Nombre = "Leche (para el grande)", Cantidad = 300, Unidad = UnidadMedida.Mililitros }
        ],
        Utensilios = ["Portafiltros", "Taza grande amarilla de porcelana", "Plato amarillo", "Jarra para la leche"],
        Pasos =
        [
            Preparar(1, "capuchino-sappore/cafe", "Extrae el café en la taza", "Simple, 1 espresso. Grande, 2 espressos."),
            Preparar(2, "capuchino-sappore/sirope", "Echa el sabor elegido", "Vainilla, caramelo, galleta… Simple, 10 ml. Grande, 20 ml."),
            Elaborar(1, "capuchino-sappore/cremar", "Crema la leche fresca", "Simple, 150 ml. Grande, 300 ml. Hasta que la jarra queme en la mano: entre 60 y 70 °C."),
            Elaborar(2, "capuchino-sappore/integrar", "Vierte la leche en círculos", "El primer chorro, desde arriba, para que todo se integre."),
            Elaborar(3, "capuchino-sappore/servir", "Sirve y listo", "En su plato amarillo.")
        ]
    };

    private static Receta ChocolateCaliente() => new()
    {
        Titulo = "Chocolate caliente",
        Categoria = CategoriaReceta.Bebidas,
        FotoUrl = "/images/chocolate-caliente.webp",
        MinutosElaboracion = 3,
        Raciones = 1,
        // Falta mirar la etiqueta del chocolate: suele llevar soja y trazas de frutos secos
        Alergenos = [Alergeno.Lacteos],
        Ingredientes =
        [
            new() { Nombre = "Chocolate rallado, y un poco para decorar", Cantidad = 30, Unidad = UnidadMedida.Gramos },
            new() { Nombre = "Leche", Cantidad = 180, Unidad = UnidadMedida.Mililitros }
        ],
        Utensilios = ["Báscula negra", "Taza grande amarilla de porcelana", "Plato amarillo", "Jarra para la leche"],
        Pasos =
        [
            Preparar(1, "chocolate-caliente/pesar", "Pesa el chocolate rallado", "Jarra en la báscula, y tara. Echa 30 g."),
            Elaborar(1, "chocolate-caliente/fundir", "Añade la leche y funde todo", "180 ml. Con el vaporizador, hasta que esté bien caliente y sin trozos."),
            Elaborar(2, "chocolate-caliente/verter", "Llena la taza amarilla", "Todo el chocolate de la jarra."),
            Elaborar(3, "chocolate-caliente/servir", "Decora y sirve", "Unas líneas de chocolate rallado por encima. En su plato amarillo.")
        ]
    };

    private static Receta TostadaDeAguacate() => new()
    {
        Titulo = "Tostada de aguacate",
        FotoUrl = "/images/tostada-aguacate.webp",
        Categoria = CategoriaReceta.Salados,
        MinutosElaboracion = 5,
        Raciones = 1,
        Alergenos = [Alergeno.Gluten, Alergeno.Lacteos, Alergeno.Sesamo],
        Ingredientes =
        [
            new() { Nombre = "Rebanadas de pan de masa madre", Cantidad = 2, Unidad = UnidadMedida.Unidades },
            new() { Nombre = "Tarrinas de aguacate", Cantidad = 3, Unidad = UnidadMedida.Unidades },
            new() { Nombre = "Rodajas de tomate cherry", Cantidad = 8, Unidad = UnidadMedida.Unidades },
            new() { Nombre = "Queso feta", Cantidad = 30, Unidad = UnidadMedida.Gramos },
            new() { Nombre = "Sésamo negro", Cantidad = 2, Unidad = UnidadMedida.Gramos },
            new() { Nombre = "Sal del Himalaya, una pizca (opcional)", Cantidad = 1, Unidad = UnidadMedida.Gramos },
            new() { Nombre = "Lima (opcional)", Cantidad = 0.33m, Unidad = UnidadMedida.Unidades }
        ],
        Utensilios =
        [
            "Cuchillo para el tomate", "Tostador", "Cuchillo de punta redonda", "Plato negro"
        ],
        Pasos =
        [
            Preparar(1, "tostada-aguacate/abrir", "Abre 3 tarrinas de aguacate", "Ya viene hecho. Son 30 g cada una, 90 g en total."),
            Preparar(2, "tostada-aguacate/cortar", "Corta 8 rodajas de cherry", "Lava antes los tomates. Son 4 rodajas para cada tostada."),
            Preparar(3, "tostada-aguacate/tostar", "Tuesta las dos rebanadas", "En el tostador, hasta que el pan esté dorado y crujiente."),
            Elaborar(1, "tostada-aguacate/untar", "Unta la crema de aguacate", "Con el cuchillo de punta redonda. Tarrina y media en cada tostada."),
            Elaborar(2, "tostada-aguacate/cubrir", "Pon el tomate, el queso y el sésamo", "4 rodajas de tomate en cada una, el queso feta desmigado y el sésamo negro por encima."),
            Elaborar(3, "tostada-aguacate/emplatar", "Pásalas al plato negro", "Al lado, un tarro pequeño de sal del Himalaya y un tercio de lima. Son opcionales.")
        ]
    };

    private static Receta TostadaDePestoRosso() => new()
    {
        Titulo = "Tostada de pesto rosso",
        FotoUrl = "/images/tostada-pesto-rosso.webp",
        Categoria = CategoriaReceta.Salados,
        MinutosElaboracion = 5,
        Raciones = 1,
        // El pesto lleva parmesano y anacardo. Los sulfitos, por la crema de aceto y el tomate seco, están por confirmar en la etiqueta
        Alergenos = [Alergeno.Gluten, Alergeno.Lacteos, Alergeno.FrutosDeCascara, Alergeno.Sesamo, Alergeno.Sulfitos],
        Ingredientes =
        [
            new() { Nombre = "Rebanadas de pan de masa madre", Cantidad = 2, Unidad = UnidadMedida.Unidades },
            new() { Nombre = "Tarrinas de aguacate", Cantidad = 3, Unidad = UnidadMedida.Unidades },
            new() { Nombre = "Pesto rosso", Cantidad = 30, Unidad = UnidadMedida.Gramos },
            new() { Nombre = "Tajín", Cantidad = 2, Unidad = UnidadMedida.Gramos },
            new() { Nombre = "Sésamo negro", Cantidad = 2, Unidad = UnidadMedida.Gramos },
            new() { Nombre = "Tarro pequeño de sal del Himalaya", Cantidad = 1, Unidad = UnidadMedida.Unidades },
            new() { Nombre = "Trozo de lima", Cantidad = 1, Unidad = UnidadMedida.Unidades }
        ],
        Utensilios =
        [
            "Tostador", "Cuchillo de punta redonda", "Plato negro"
        ],
        Pasos =
        [
            Preparar(1, "tostada-pesto-rosso/abrir", "Abre 3 tarrinas de aguacate", "Ya viene hecho. Son 30 g cada una, 90 g en total."),
            Preparar(2, "tostada-pesto-rosso/tostar", "Tuesta las dos rebanadas", "En el tostador, hasta que el pan esté dorado y crujiente."),
            Elaborar(1, "tostada-pesto-rosso/untar", "Unta el aguacate y pon el pesto", "Tarrina y media de aguacate en cada una y 30 g de pesto en zigzag entre las dos."),
            Elaborar(2, "tostada-pesto-rosso/espolvorear", "Tajín y sésamo negro", "Primero 2 g de tajín entre las dos y después el sésamo."),
            Elaborar(3, "tostada-pesto-rosso/emplatar", "Pásalas al plato negro", "Al lado, un tarro pequeño de sal del Himalaya y un trozo de lima.")
        ]
    };

    private static Receta TostadaDeHummus() => new()
    {
        Titulo = "Tostada de hummus",
        FotoUrl = "/images/tostada-hummus.webp",
        Categoria = CategoriaReceta.Salados,
        MinutosElaboracion = 5,
        Raciones = 1,
        // El sésamo, por el tahini del hummus: por confirmar en la etiqueta
        Alergenos = [Alergeno.Gluten, Alergeno.Lacteos, Alergeno.Sesamo],
        Ingredientes =
        [
            new() { Nombre = "Rebanadas de pan de masa madre", Cantidad = 2, Unidad = UnidadMedida.Unidades },
            new() { Nombre = "Hummus", Cantidad = 90, Unidad = UnidadMedida.Gramos },
            new() { Nombre = "Arándanos", Cantidad = 10, Unidad = UnidadMedida.Unidades },
            new() { Nombre = "Queso feta", Cantidad = 30, Unidad = UnidadMedida.Gramos },
            new() { Nombre = "Rúcula", Cantidad = 10, Unidad = UnidadMedida.Gramos },
            new() { Nombre = "Pimentón", Cantidad = 1, Unidad = UnidadMedida.Gramos },
            new() { Nombre = "Aceite", Cantidad = 5, Unidad = UnidadMedida.Mililitros },
            new() { Nombre = "Tarro pequeño de sal del Himalaya", Cantidad = 1, Unidad = UnidadMedida.Unidades },
            new() { Nombre = "Trozo de lima", Cantidad = 1, Unidad = UnidadMedida.Unidades }
        ],
        Utensilios = ["Tostador", "Cuchillo de punta redonda", "Plato negro"],
        Pasos =
        [
            Preparar(1, "tostada-hummus/tostar", "Tuesta las dos rebanadas", "En el tostador, hasta que el pan esté dorado y crujiente."),
            Elaborar(1, "tostada-hummus/untar", "Unta el hummus", "90 g entre las dos, con el cuchillo de punta redonda."),
            Elaborar(2, "tostada-hummus/cubrir", "Arándanos, queso feta y rúcula", "5 arándanos en cada tostada, 30 g de queso feta desmigado y 10 g de rúcula por encima."),
            Elaborar(3, "tostada-hummus/alinar", "Pimentón y aceite", "1 g de pimentón y después un hilo fino de aceite, 5 ml entre las dos."),
            Elaborar(4, "tostada-hummus/emplatar", "Pásalas al plato negro", "Al lado, un tarro pequeño de sal del Himalaya y un trozo de lima.")
        ]
    };

    private static Receta TostadaDeCacahuete() => new()
    {
        Titulo = "Tostada de crema de cacahuete",
        FotoUrl = "/images/tostada-cacahuete.webp",
        Categoria = CategoriaReceta.Salados,
        MinutosElaboracion = 5,
        Raciones = 1,
        Alergenos = [Alergeno.Gluten, Alergeno.Lacteos, Alergeno.Cacahuetes],
        Ingredientes =
        [
            new() { Nombre = "Rebanadas de pan de masa madre", Cantidad = 2, Unidad = UnidadMedida.Unidades },
            new() { Nombre = "Crema de cacahuete", Cantidad = 60, Unidad = UnidadMedida.Gramos },
            new() { Nombre = "Rodajas de plátano", Cantidad = 10, Unidad = UnidadMedida.Unidades },
            new() { Nombre = "Leche condensada", Cantidad = 20, Unidad = UnidadMedida.Gramos },
            new() { Nombre = "Semillas de amapola", Cantidad = 2, Unidad = UnidadMedida.Gramos }
        ],
        Utensilios = ["Cuchillo para el plátano", "Tostador", "Cuchillo de punta redonda", "Plato negro"],
        Pasos =
        [
            Preparar(1, "tostada-cacahuete/cortar", "Corta el plátano en rodajas", "10 rodajas, 5 para cada tostada."),
            Preparar(2, "tostada-cacahuete/tostar", "Tuesta las dos rebanadas", "En el tostador, hasta que el pan esté dorado y crujiente."),
            Elaborar(1, "tostada-cacahuete/untar", "Unta la crema de cacahuete", "60 g entre las dos, con el cuchillo de punta redonda."),
            Elaborar(2, "tostada-cacahuete/cubrir", "Plátano, leche condensada y amapola", "5 rodajas en cada una, 20 g de leche condensada en hilo fino y 2 g de semillas de amapola."),
            Elaborar(3, "tostada-cacahuete/emplatar", "Pásalas al plato negro", "Una junto a la otra y un poco giradas.")
        ]
    };

    private static Receta TostadaBombay() => new()
    {
        Titulo = "Tostada Bombay",
        FotoUrl = "/images/tostada-bombay.webp",
        Categoria = CategoriaReceta.Salados,
        MinutosElaboracion = 8,
        Raciones = 1,
        // La mostaza, por la salsa y los brotes, está por confirmar en la etiqueta
        Alergenos = [Alergeno.Gluten, Alergeno.Huevos, Alergeno.Lacteos, Alergeno.Mostaza, Alergeno.Sesamo],
        Ingredientes =
        [
            new() { Nombre = "Rebanada de pan de masa madre", Cantidad = 1, Unidad = UnidadMedida.Unidades },
            new() { Nombre = "Huevo", Cantidad = 1, Unidad = UnidadMedida.Unidades },
            new() { Nombre = "Pizca de sal", Cantidad = 1, Unidad = UnidadMedida.Gramos },
            new() { Nombre = "Aguacate", Cantidad = 0.5m, Unidad = UnidadMedida.Unidades },
            new() { Nombre = "Queso crema", Cantidad = 30, Unidad = UnidadMedida.Gramos },
            new() { Nombre = "Salsa Bombay", Cantidad = 15, Unidad = UnidadMedida.Gramos },
            new() { Nombre = "Tajín", Cantidad = 1, Unidad = UnidadMedida.Gramos },
            new() { Nombre = "Sésamo negro", Cantidad = 1, Unidad = UnidadMedida.Gramos },
            new() { Nombre = "Brotes de micromezclum", Cantidad = 5, Unidad = UnidadMedida.Gramos },
            new() { Nombre = "Aceite", Cantidad = 5, Unidad = UnidadMedida.Mililitros }
        ],
        Utensilios =
        [
            "Recipiente de plástico con tapa", "Microondas", "Tostador", "Cuchillo para el aguacate",
            "Cuchillo de punta redonda", "Plato blanco y gris claro"
        ],
        Pasos =
        [
            Preparar(1, "tostada-bombay/tostar", "Tuesta la rebanada", "En el tostador, hasta que el pan esté dorado y crujiente."),
            Preparar(2, "tostada-bombay/huevo", "Haz el huevo al micro", "Échalo en el recipiente de plástico con una pizca de sal, tápalo y ponlo 30 segundos a potencia 100 %."),
            Preparar(3, "tostada-bombay/cortar", "Corta medio aguacate", "En láminas muy finas."),
            Elaborar(1, "tostada-bombay/untar", "Unta el queso crema", "30 g, con el cuchillo de punta redonda."),
            Elaborar(2, "tostada-bombay/montar", "Pon el aguacate y el huevo", "Primero las láminas de aguacate y el huevo encima."),
            Elaborar(3, "tostada-bombay/alinar", "Salsa Bombay, tajín y sésamo", "La salsa, solo encima del huevo. Después, una línea fina de tajín y sésamo negro por toda la tostada."),
            Elaborar(4, "tostada-bombay/emplatar", "Aceite, tostada y brotes", "Riega un poco de aceite en el plato, pon la tostada encima y coloca los brotes alrededor.")
        ]
    };

    private static Receta TostadaConTomate() => new()
    {
        Titulo = "Tostada con tomate",
        FotoUrl = "/images/tostada-tomate.webp",
        Categoria = CategoriaReceta.Salados,
        MinutosElaboracion = 5,
        Raciones = 1,
        // Por confirmar en la etiqueta del pan. Los gramos de tomate son los del relleno de jamón
        Alergenos = [Alergeno.Gluten],
        Ingredientes =
        [
            new() { Nombre = "Mollete", Cantidad = 1, Unidad = UnidadMedida.Unidades },
            new() { Nombre = "Tomate rallado", Cantidad = 40, Unidad = UnidadMedida.Gramos },
            new() { Nombre = "Aceite (monodosis)", Cantidad = 10, Unidad = UnidadMedida.Mililitros },
            new() { Nombre = "Sal (monodosis)", Cantidad = 1, Unidad = UnidadMedida.Gramos },
            new() { Nombre = "Tarro pequeño de sal del Himalaya", Cantidad = 1, Unidad = UnidadMedida.Unidades }
        ],
        Utensilios = ["Cuchillo de sierra", "Tostador", "Bol pequeño", "Bandeja ovalada de madera", "Mantel de papel de periódico", "Servilleta", "Cuchillo de mesa"],
        Pasos =
        [
            Preparar(1, "tostada-tomate/abrir", "Abre el mollete por la mitad", "Con el cuchillo de sierra."),
            Preparar(2, "tostada-tomate/tostar", "Tuesta el pan", "En el tostador, hasta que esté dorado."),
            Elaborar(1, "tostada-tomate/preparar", "Prepara lo que va al lado", "Tomate en un bol pequeño, 1 monodosis de aceite, 1 de sal y un poco de sal del Himalaya."),
            Elaborar(2, "tostada-tomate/servir", "Sírvela en la bandeja", "El mollete abierto, encima del mantel de periódico. A un lado, el tomate, el aceite y la sal; al otro, la servilleta y el cuchillo.")
        ]
    };

    private static Receta RellenoDeJamonConTomate() => new()
    {
        Titulo = "Relleno de jamón con tomate",
        FotoUrl = "/images/relleno-jamon-tomate.webp",
        Categoria = CategoriaReceta.Salados,
        MinutosElaboracion = 5,
        Raciones = 1,
        // Por confirmar en las etiquetas del pan, el jamón y las patatas
        Alergenos = [Alergeno.Gluten],
        Ingredientes =
        [
            new() { Nombre = "Mollete", Cantidad = 1, Unidad = UnidadMedida.Unidades },
            new() { Nombre = "Tomate rallado", Cantidad = 40, Unidad = UnidadMedida.Gramos },
            new() { Nombre = "Toque de sal", Cantidad = 1, Unidad = UnidadMedida.Gramos },
            new() { Nombre = "Lonchas de jamón", Cantidad = 2, Unidad = UnidadMedida.Unidades },
            new() { Nombre = "Aceite", Cantidad = 10, Unidad = UnidadMedida.Mililitros },
            new() { Nombre = "Patatas fritas de bolsa", Cantidad = 30, Unidad = UnidadMedida.Gramos }
        ],
        Utensilios = ["Cuchillo de sierra", "Tostador", "Cuchara", "Bandeja ovalada de madera", "Mantel de papel de periódico", "Servilleta", "Cuchillo de mesa"],
        Pasos =
        [
            Preparar(1, "relleno-jamon-tomate/abrir", "Abre el mollete por la mitad", "Con el cuchillo de sierra."),
            Preparar(2, "relleno-jamon-tomate/tostar", "Tuesta el pan y échale aceite", "En el tostador, hasta que esté dorado. Después, un chorro de aceite en las dos caras interiores."),
            Elaborar(1, "relleno-jamon-tomate/tomate", "Tomate y un toque de sal", "Extiéndelo en la base con la cuchara y échale la sal por encima."),
            Elaborar(2, "relleno-jamon-tomate/poner", "Pon el jamón", "2 lonchas, encima del tomate."),
            Elaborar(3, "relleno-jamon-tomate/servir", "Ciérralo y sírvelo", "Encima del mantel de periódico. A un lado, las patatas; al otro, la servilleta y el cuchillo.")
        ]
    };

    private static Receta RellenoDeYorkYQueso() => new()
    {
        Titulo = "Relleno de york y queso",
        FotoUrl = "/images/relleno-york-queso.webp",
        Categoria = CategoriaReceta.Salados,
        MinutosElaboracion = 5,
        Raciones = 1,
        // Por confirmar en las etiquetas
        Alergenos = [Alergeno.Gluten, Alergeno.Lacteos],
        Ingredientes =
        [
            new() { Nombre = "Mollete", Cantidad = 1, Unidad = UnidadMedida.Unidades },
            new() { Nombre = "Lonchas de jamón york", Cantidad = 2, Unidad = UnidadMedida.Unidades },
            new() { Nombre = "Loncha de queso", Cantidad = 1, Unidad = UnidadMedida.Unidades },
            new() { Nombre = "Aceite", Cantidad = 10, Unidad = UnidadMedida.Mililitros },
            new() { Nombre = "Patatas fritas de bolsa", Cantidad = 30, Unidad = UnidadMedida.Gramos }
        ],
        Utensilios = ["Cuchillo de sierra", "Tostador", "Bandeja ovalada de madera", "Mantel de papel de periódico", "Servilleta", "Cuchillo de mesa"],
        Pasos =
        [
            Preparar(1, "relleno-york-queso/abrir", "Abre el mollete por la mitad", "Con el cuchillo de sierra."),
            Preparar(2, "relleno-york-queso/tostar", "Tuesta el pan y échale aceite", "En el tostador, hasta que esté dorado. Después, un chorro de aceite en las dos caras interiores."),
            Elaborar(1, "relleno-york-queso/poner", "Jamón york y queso", "2 lonchas de york y, encima, 1 de queso."),
            Elaborar(2, "relleno-york-queso/fundir", "Otra vez al tostador, 30 segundos", "Hasta que el queso esté fundido y elástico."),
            Elaborar(3, "relleno-york-queso/servir", "Ciérralo y sírvelo", "Encima del mantel de periódico. A un lado, las patatas; al otro, la servilleta y el cuchillo.")
        ]
    };

    private static Receta RellenoDePavoYQueso() => new()
    {
        Titulo = "Relleno de pavo y queso crema",
        FotoUrl = "/images/relleno-pavo-queso.webp",
        Categoria = CategoriaReceta.Salados,
        MinutosElaboracion = 5,
        Raciones = 1,
        // Por confirmar en las etiquetas
        Alergenos = [Alergeno.Gluten, Alergeno.Lacteos],
        Ingredientes =
        [
            new() { Nombre = "Mollete", Cantidad = 1, Unidad = UnidadMedida.Unidades },
            new() { Nombre = "Queso de untar", Cantidad = 40, Unidad = UnidadMedida.Gramos },
            new() { Nombre = "Toque de sal", Cantidad = 1, Unidad = UnidadMedida.Gramos },
            new() { Nombre = "Lonchas de pavo", Cantidad = 2, Unidad = UnidadMedida.Unidades },
            new() { Nombre = "Aceite", Cantidad = 10, Unidad = UnidadMedida.Mililitros },
            new() { Nombre = "Patatas fritas de bolsa", Cantidad = 30, Unidad = UnidadMedida.Gramos }
        ],
        Utensilios = ["Cuchillo de sierra", "Tostador", "Cuchillo de punta redonda", "Bandeja ovalada de madera", "Mantel de papel de periódico", "Servilleta", "Cuchillo de mesa"],
        Pasos =
        [
            Preparar(1, "relleno-pavo-queso/abrir", "Abre el mollete por la mitad", "Con el cuchillo de sierra."),
            Preparar(2, "relleno-pavo-queso/tostar", "Tuesta el pan y échale aceite", "En el tostador, hasta que esté dorado. Después, un chorro de aceite en las dos caras interiores."),
            Elaborar(1, "relleno-pavo-queso/untar", "Queso de untar y un toque de sal", "Extiéndelo en la base con el cuchillo de punta redonda y échale la sal por encima."),
            Elaborar(2, "relleno-pavo-queso/poner", "Pon el pavo", "2 lonchas, encima del queso."),
            Elaborar(3, "relleno-pavo-queso/servir", "Ciérralo y sírvelo", "Encima del mantel de periódico. A un lado, las patatas; al otro, la servilleta y el cuchillo.")
        ]
    };

    private static Receta RellenoDeSalmonYQueso() => new()
    {
        Titulo = "Relleno de salmón y queso crema",
        FotoUrl = "/images/relleno-salmon-queso.webp",
        Categoria = CategoriaReceta.Salados,
        MinutosElaboracion = 5,
        Raciones = 1,
        // Por confirmar en las etiquetas
        Alergenos = [Alergeno.Gluten, Alergeno.Lacteos, Alergeno.Pescado],
        Ingredientes =
        [
            new() { Nombre = "Mollete", Cantidad = 1, Unidad = UnidadMedida.Unidades },
            new() { Nombre = "Queso de untar", Cantidad = 40, Unidad = UnidadMedida.Gramos },
            new() { Nombre = "Toque de sal", Cantidad = 1, Unidad = UnidadMedida.Gramos },
            new() { Nombre = "Paquete de salmón ahumado al vacío", Cantidad = 1, Unidad = UnidadMedida.Unidades },
            new() { Nombre = "Aceite", Cantidad = 10, Unidad = UnidadMedida.Mililitros },
            new() { Nombre = "Patatas fritas de bolsa", Cantidad = 30, Unidad = UnidadMedida.Gramos }
        ],
        Utensilios = ["Cuchillo de sierra", "Tostador", "Cuchillo de punta redonda", "Bandeja ovalada de madera", "Mantel de papel de periódico", "Servilleta", "Cuchillo de mesa"],
        Pasos =
        [
            Preparar(1, "relleno-salmon-queso/abrir", "Abre el mollete por la mitad", "Con el cuchillo de sierra."),
            Preparar(2, "relleno-salmon-queso/tostar", "Tuesta el pan y échale aceite", "En el tostador, hasta que esté dorado. Después, un chorro de aceite en las dos caras interiores."),
            Elaborar(1, "relleno-salmon-queso/untar", "Queso de untar y un toque de sal", "Extiéndelo en la base con el cuchillo de punta redonda y échale la sal por encima."),
            Elaborar(2, "relleno-salmon-queso/poner", "Pon el salmón", "1 paquete de salmón ahumado, encima del queso."),
            Elaborar(3, "relleno-salmon-queso/servir", "Ciérralo y sírvelo", "Encima del mantel de periódico. A un lado, las patatas; al otro, la servilleta y el cuchillo.")
        ]
    };

    private static Receta RellenoCaprese() => new()
    {
        Titulo = "Relleno caprese",
        FotoUrl = "/images/relleno-caprese.webp",
        Categoria = CategoriaReceta.Salados,
        MinutosElaboracion = 5,
        Raciones = 1,
        // El pesto lleva parmesano y anacardo. Por confirmar en las etiquetas, también los sulfitos
        Alergenos = [Alergeno.Gluten, Alergeno.Lacteos, Alergeno.FrutosDeCascara, Alergeno.Sulfitos],
        Ingredientes =
        [
            new() { Nombre = "Mollete", Cantidad = 1, Unidad = UnidadMedida.Unidades },
            new() { Nombre = "Aceite", Cantidad = 10, Unidad = UnidadMedida.Mililitros },
            new() { Nombre = "Lonchas de queso", Cantidad = 2, Unidad = UnidadMedida.Unidades },
            new() { Nombre = "Rodajas de tomate", Cantidad = 5, Unidad = UnidadMedida.Unidades },
            new() { Nombre = "Rúcula", Cantidad = 10, Unidad = UnidadMedida.Gramos },
            new() { Nombre = "Pesto rosso", Cantidad = 15, Unidad = UnidadMedida.Gramos },
            new() { Nombre = "Patatas fritas de bolsa", Cantidad = 30, Unidad = UnidadMedida.Gramos }
        ],
        Utensilios = ["Cuchillo de sierra", "Tostador", "Bandeja ovalada de madera", "Mantel de papel de periódico", "Servilleta", "Cuchillo de mesa"],
        Pasos =
        [
            Preparar(1, "relleno-caprese/abrir", "Abre el mollete por la mitad", "Con el cuchillo de sierra."),
            Preparar(2, "relleno-caprese/tostar", "Tuesta el pan y échale aceite", "En el tostador, hasta que esté dorado. Después, un chorro de aceite en las dos caras interiores."),
            Elaborar(1, "relleno-caprese/queso", "Una loncha de queso en cada mitad", "En la cara interior del pan, en la base y en la tapa."),
            Elaborar(2, "relleno-caprese/fundir", "Otra vez al tostador, 30 segundos", "Hasta que el queso esté fundido y elástico."),
            Elaborar(3, "relleno-caprese/rellenar", "Tomate, rúcula y pesto rosso", "En la base: 5 rodajas de tomate, la rúcula y un chorro de pesto rosso."),
            Elaborar(4, "relleno-caprese/servir", "Ciérralo y sírvelo", "Encima del mantel de periódico. A un lado, las patatas; al otro, la servilleta y el cuchillo.")
        ]
    };

    private static Receta RellenoDeAtunConMayonesa() => new()
    {
        Titulo = "Relleno de atún con mayonesa",
        FotoUrl = "/images/relleno-atun-mayonesa.webp",
        Categoria = CategoriaReceta.Salados,
        MinutosElaboracion = 5,
        Raciones = 1,
        // La mayonesa puede llevar mostaza. Por confirmar en las etiquetas
        Alergenos = [Alergeno.Gluten, Alergeno.Pescado, Alergeno.Huevos],
        Ingredientes =
        [
            new() { Nombre = "Mollete", Cantidad = 1, Unidad = UnidadMedida.Unidades },
            new() { Nombre = "Lata de atún", Cantidad = 1, Unidad = UnidadMedida.Unidades },
            new() { Nombre = "Cucharada colmada de mayonesa", Cantidad = 1, Unidad = UnidadMedida.Unidades },
            new() { Nombre = "Aceite", Cantidad = 15, Unidad = UnidadMedida.Mililitros },
            new() { Nombre = "Patatas fritas de bolsa", Cantidad = 30, Unidad = UnidadMedida.Gramos }
        ],
        Utensilios = ["Cuchillo de sierra", "Tostador", "Bol", "Cuchara", "Cuchillo de punta redonda", "Bandeja ovalada de madera", "Mantel de papel de periódico", "Servilleta", "Cuchillo de mesa"],
        Pasos =
        [
            Preparar(1, "relleno-atun-mayonesa/abrir", "Abre el mollete por la mitad", "Con el cuchillo de sierra."),
            Preparar(2, "relleno-atun-mayonesa/tostar", "Tuesta el pan y échale aceite", "En el tostador, hasta que esté dorado. Después, un chorro de aceite en las dos caras interiores."),
            Preparar(3, "relleno-atun-mayonesa/mezclar", "Mezcla el atún y la mayonesa", "1 lata de atún, 1 cucharada bien colmada de mayonesa y una pizca de aceite."),
            Elaborar(1, "relleno-atun-mayonesa/untar", "Unta la mitad de la mezcla", "En la base del mollete. La otra mitad queda para otro mollete."),
            Elaborar(2, "relleno-atun-mayonesa/servir", "Ciérralo y sírvelo", "Encima del mantel de periódico. A un lado, las patatas; al otro, la servilleta y el cuchillo.")
        ]
    };

    private static Receta CroissantMixto() => new()
    {
        Titulo = "Croissant mixto",
        FotoUrl = "/images/croissant-mixto.webp",
        Categoria = CategoriaReceta.Salados,
        MinutosElaboracion = 5,
        Raciones = 1,
        // Por confirmar en las etiquetas. El huevo, por el brillo del croissant
        Alergenos = [Alergeno.Gluten, Alergeno.Huevos, Alergeno.Lacteos],
        Ingredientes =
        [
            new() { Nombre = "Croissant", Cantidad = 1, Unidad = UnidadMedida.Unidades },
            new() { Nombre = "Lonchas de jamón york", Cantidad = 2, Unidad = UnidadMedida.Unidades },
            new() { Nombre = "Loncha de queso", Cantidad = 1, Unidad = UnidadMedida.Unidades },
            new() { Nombre = "Patatas fritas de bolsa", Cantidad = 30, Unidad = UnidadMedida.Gramos }
        ],
        Utensilios = ["Cuchillo de sierra", "Salamandra", "Bandeja ovalada de madera", "Mantel de papel de periódico", "Servilleta", "Tenedor", "Cuchillo de mesa"],
        Pasos =
        [
            Preparar(1, "croissant-mixto/abrir", "Abre el croissant por la mitad", "Con el cuchillo de sierra."),
            Preparar(2, "croissant-mixto/tostar", "Tuesta las dos mitades", "En la salamandra, hasta que estén doradas."),
            Elaborar(1, "croissant-mixto/poner", "Jamón york y queso", "2 lonchas de york y, encima, 1 de queso."),
            Elaborar(2, "croissant-mixto/calentar", "Caliéntalo un poco", "Otra vez a la salamandra, hasta que el queso se ablande."),
            Elaborar(3, "croissant-mixto/servir", "Ciérralo y sírvelo", "Encima del mantel de periódico. A un lado, las patatas; al otro, la servilleta, el tenedor y el cuchillo.")
        ]
    };

    private static Receta CroissantALaPlancha() => new()
    {
        Titulo = "Croissant a la plancha",
        FotoUrl = "/images/croissant-plancha.webp",
        Categoria = CategoriaReceta.Salados,
        MinutosElaboracion = 5,
        Raciones = 1,
        // Por confirmar en las etiquetas. El huevo, por el brillo del croissant
        Alergenos = [Alergeno.Gluten, Alergeno.Huevos, Alergeno.Lacteos],
        Ingredientes =
        [
            new() { Nombre = "Croissant", Cantidad = 1, Unidad = UnidadMedida.Unidades },
            new() { Nombre = "Tarrina de mantequilla", Cantidad = 1, Unidad = UnidadMedida.Unidades },
            new() { Nombre = "Tarrina de mermelada de melocotón", Cantidad = 1, Unidad = UnidadMedida.Unidades }
        ],
        Utensilios = ["Cuchillo de sierra", "Salamandra", "Bandeja ovalada de madera", "Mantel de papel de periódico", "Servilleta", "Tenedor", "Cuchillo de mesa"],
        Pasos =
        [
            Preparar(1, "croissant-plancha/abrir", "Abre el croissant por la mitad", "Con el cuchillo de sierra."),
            Elaborar(1, "croissant-plancha/dorar", "Dóralo en la salamandra", "Hasta que esté tostado y doradito."),
            Elaborar(2, "croissant-plancha/servir", "Sírvelo abierto", "Las dos mitades hacia arriba, encima del mantel de periódico. A un lado, 1 tarrina de mantequilla y 1 de mermelada de melocotón; al otro, la servilleta, el tenedor y el cuchillo.")
        ]
    };

    private static Receta Cheesegg() => new()
    {
        Titulo = "Cheesegg",
        FotoUrl = "/images/croissant-cheesegg.webp",
        Categoria = CategoriaReceta.Salados,
        MinutosElaboracion = 10,
        Raciones = 1,
        // Por confirmar en las etiquetas. El huevo, por el brillo del croissant
        Alergenos = [Alergeno.Gluten, Alergeno.Huevos, Alergeno.Lacteos, Alergeno.Mostaza, Alergeno.Sesamo],
        Ingredientes =
        [
            new() { Nombre = "Croissants", Cantidad = 2, Unidad = UnidadMedida.Unidades },
            new() { Nombre = "Lonchas de queso", Cantidad = 2, Unidad = UnidadMedida.Unidades },
            new() { Nombre = "Huevo", Cantidad = 1, Unidad = UnidadMedida.Unidades },
            new() { Nombre = "Pizca de sal", Cantidad = 1, Unidad = UnidadMedida.Gramos },
            new() { Nombre = "Tarrina de aguacate", Cantidad = 1, Unidad = UnidadMedida.Unidades },
            new() { Nombre = "Salsa Bombay", Cantidad = 15, Unidad = UnidadMedida.Gramos },
            new() { Nombre = "Tajín", Cantidad = 1, Unidad = UnidadMedida.Gramos },
            new() { Nombre = "Sésamo negro", Cantidad = 1, Unidad = UnidadMedida.Gramos }
        ],
        Utensilios = ["Grill", "Cuchillo de sierra", "Recipiente de plástico con tapa", "Microondas", "Cuchillo de punta redonda", "Plato negro"],
        Pasos =
        [
            Preparar(1, "croissant-cheesegg/abrir", "Calienta el grill y abre 2 croissants", "El grill, a temperatura máxima. Los croissants, por la mitad."),
            Preparar(2, "croissant-cheesegg/queso", "Corta el queso y ponlo", "Corta cada loncha por la mitad. Van 2 medias lonchas en cada croissant, siguiendo su forma, hasta cubrir todo el interior."),
            Preparar(3, "croissant-cheesegg/grill", "Enfrentados, 1 minuto en el grill", "Las puntas de uno tienen que tocar las del otro. Cierra el grill a temperatura máxima, hasta que se unan en un círculo."),
            Preparar(4, "croissant-cheesegg/huevo", "Haz el huevo al micro", "Échalo en el recipiente de plástico con una pizca de sal, tápalo y ponlo 30 segundos a potencia 100 %."),
            Elaborar(1, "croissant-cheesegg/montar", "Aguacate y huevo", "Reparte 1 tarrina de aguacate en círculo por encima de los dos y pon el huevo en el centro."),
            Elaborar(2, "croissant-cheesegg/alinar", "Salsa Bombay, tajín y sésamo", "La salsa, encima del huevo. Después, el tajín y el sésamo negro."),
            Elaborar(3, "croissant-cheesegg/emplatar", "Pásalo al plato negro", "Sin nada más.")
        ]
    };

    private static Receta CarrotCake() => new()
    {
        Titulo = "Carrot cake",
        Categoria = CategoriaReceta.Reposteria,
        MinutosElaboracion = 20,
        MinutosHorneado = 90,
        MinutosEspera = 60,
        Raciones = 12,
        FotoUrl = "/images/carrot-cake.webp",
        // Sulfitos por precaución: falta mirar la etiqueta de las pasas
        Alergenos = [Alergeno.Gluten, Alergeno.Huevos, Alergeno.Lacteos, Alergeno.FrutosDeCascara, Alergeno.Sulfitos],
        Ingredientes =
        [
            new() { Nombre = "Zanahoria", Cantidad = 500, Unidad = UnidadMedida.Gramos },
            new() { Nombre = "Harina", Cantidad = 300, Unidad = UnidadMedida.Gramos },
            new() { Nombre = "Azúcar", Cantidad = 465, Unidad = UnidadMedida.Gramos },
            new() { Nombre = "Huevos", Cantidad = 4, Unidad = UnidadMedida.Unidades },
            new() { Nombre = "Aceite de girasol", Cantidad = 180, Unidad = UnidadMedida.Gramos },
            new() { Nombre = "Vainilla líquida", Cantidad = 15, Unidad = UnidadMedida.Mililitros },
            new() { Nombre = "Piel de naranja, masa", Cantidad = 0.5m, Unidad = UnidadMedida.Unidades },
            new() { Nombre = "Levadura", Cantidad = 15, Unidad = UnidadMedida.Gramos },
            new() { Nombre = "Canela", Cantidad = 13, Unidad = UnidadMedida.Gramos },
            new() { Nombre = "Sal", Cantidad = 3, Unidad = UnidadMedida.Gramos },
            new() { Nombre = "Pasas (sulfitos por confirmar)", Cantidad = 20, Unidad = UnidadMedida.Gramos },
            new() { Nombre = "Nueces para la masa", Cantidad = 25, Unidad = UnidadMedida.Gramos },
            new() { Nombre = "Queso de untar", Cantidad = 300, Unidad = UnidadMedida.Gramos },
            new() { Nombre = "Azúcar para la crema", Cantidad = 100, Unidad = UnidadMedida.Gramos },
            new() { Nombre = "Piel de naranja, crema", Cantidad = 0.5m, Unidad = UnidadMedida.Unidades },
            new() { Nombre = "Nueces para decorar", Cantidad = 12, Unidad = UnidadMedida.Unidades }
        ],
        Utensilios =
        [
            "Báscula digital", "Bol grande", "Batidora de varillas", "Espátula", "Rallador eléctrico", "Rallador de mano",
            "Colador fino", "Molde redondo de 22 cm (por confirmar)", "Pincel", "Guantes de horno", "Palillo largo", "Cuchillo de sierra",
            "Bandeja ovalada de madera", "Mantel de papel de periódico", "Servilleta", "Tenedor"
        ],
        Pasos =
        [
            Preparar(1, "carrot-cake/encender", "Enciende el horno a 180 °C", "Calor arriba y abajo. Hazlo lo primero, para que esté caliente cuando acabes la masa. Temperatura por confirmar."),
            Preparar(2, "carrot-cake/engrasar", "Prepara el molde", "Úntalo con mantequilla y después espolvorea harina por encima. Así la tarta no se pega."),
            Preparar(3, "carrot-cake/rallar", "Ralla la zanahoria", "Ya pelada, en el rallador eléctrico. Empújala con el empujador, nunca con los dedos."),
            Preparar(4, "carrot-cake/llenar-vaso", "Prepara el vaso de aceite", "Aceite, vainilla y la ralladura de media naranja. La vainilla se va al fondo: es normal."),
            Elaborar(1, "carrot-cake/batir-masa", "Bate los huevos y el azúcar", "Solo eso, sin el aceite. Sigue hasta que la mezcla doble su volumen."),
            Elaborar(2, "carrot-cake/echar-vaso", "Echa el vaso en la mezcla", "Cuando haya doblado su volumen. Poco a poco, y vuelve a batir."),
            Elaborar(3, "carrot-cake/tamizar", "Cuela la harina y mezcla a mano", "Con un sobre de levadura (15 g), canela y sal. Mueve tú la batidora, siempre apagada, para que no salte el polvo."),
            Elaborar(4, "carrot-cake/zanahoria", "Añade la zanahoria", "Cuando ya no veas harina suelta. Enciende la batidora y mezcla hasta repartirla."),
            Elaborar(5, "carrot-cake/frutos", "Lo último: pasas y nueces", "Un poco más de batidora para repartirlas y la masa está lista."),
            Elaborar(6, "carrot-cake/llenar", "Echa la masa en el molde", "Llénalo solo hasta dos tercios: la masa sube en el horno."),
            Elaborar(7, "carrot-cake/hornear", "Hornea 90 minutos", "No abras la puerta durante la primera hora o se hundirá."),
            Elaborar(8, "carrot-cake/pinchar", "Pincha el centro con un palillo", "Usa los guantes: el molde quema. Si sale con masa, hornea 10 minutos más y repite."),
            Elaborar(9, "carrot-cake/enfriar", "Desmolda y deja enfriar 1 hora", "Espera 10 minutos antes de quitar el molde. Si está caliente, la crema se derrite. Tiempo por confirmar."),
            Elaborar(10, "carrot-cake/batir-crema", "Bate la crema", "Con el bol ya limpio: queso, azúcar y la ralladura de la otra media naranja. Para cuando esté lisa: si te pasas, se queda líquida. Cantidades por confirmar."),
            Elaborar(11, "carrot-cake/cortar", "Corta la tarta en dos capas", "Cuchillo de sierra, en horizontal y despacio, como si serraras."),
            Elaborar(12, "carrot-cake/montar", "Rellena, cubre y decora", "Crema, la otra capa, más crema y las 12 nueces en círculo, por el borde."),
            Elaborar(13, "carrot-cake/servir", "Sirve la porción", "En la bandeja de madera, con el mantel de papel, la servilleta y el tenedor.")
        ],
        NotaFinal = "Salen 12 raciones (por confirmar)."
    };

    private static Receta LemonPie() => new()
    {
        Titulo = "Lemon pie",
        Categoria = CategoriaReceta.Reposteria,
        MinutosElaboracion = 35,
        MinutosHorneado = 25,
        Raciones = 18,
        // Los textos de los pasos no llevan cantidades: no cambiarían con las raciones
        RacionesModificables = true,
        FotoUrl = "/images/lemon-pie.webp",
        // Falta mirar la etiqueta de las tartaletas, por si llevan algo más
        Alergenos = [Alergeno.Gluten, Alergeno.Huevos, Alergeno.Lacteos],
        Ingredientes =
        [
            new() { Nombre = "Tartaletas", Cantidad = 18, Unidad = UnidadMedida.Unidades },
            new() { Nombre = "Leche condensada", Cantidad = 1000, Unidad = UnidadMedida.Gramos },
            new() { Nombre = "Huevos", Cantidad = 10, Unidad = UnidadMedida.Unidades },
            new() { Nombre = "Azúcar blanco", Cantidad = 450, Unidad = UnidadMedida.Gramos },
            new() { Nombre = "Limones, piel y zumo", Cantidad = 4, Unidad = UnidadMedida.Unidades }
        ],
        Utensilios =
        [
            "Báscula digital", "Rallador", "Exprimidor", "Dos boles", "Batidora de varillas", "Jarra",
            "Mangas pasteleras", "Bandeja ovalada de madera", "Mantel de papel de periódico", "Servilleta", "Tenedor", "Cuchillo de mesa"
        ],
        Pasos =
        [
            Preparar(1, "lemon-pie/hornear-bases", "Hornea las tartaletas vacías", "A 180 °C durante 17 minutos."),
            Preparar(2, "lemon-pie/limones", "Ralla y exprime los limones", "Primero la piel y después el zumo. Resérvalos."),
            Preparar(3, "lemon-pie/separar", "Separa las claras y las yemas", "Un bol para cada una. Deja las claras a temperatura ambiente, donde no se contaminen con otros alimentos."),
            Elaborar(1, "lemon-pie/batir-yemas", "Bate las yemas con la leche condensada", "Hasta que quede todo mezclado."),
            Elaborar(2, "lemon-pie/echar-limon", "Añade el zumo y la ralladura", "Cuando la crema ya esté mezclada. Vuelve a batir."),
            Elaborar(3, "lemon-pie/repartir", "Reparte la crema en las tartaletas", "La misma cantidad en cada una."),
            Elaborar(4, "lemon-pie/montar-claras", "Bate las claras 45 segundos", "Hasta que parezcan espuma de afeitar."),
            Elaborar(5, "lemon-pie/echar-azucar", "Echa el azúcar en forma de lluvia", "Poco a poco y sin parar de batir. Tarda entre 20 y 30 minutos: está listo cuando queda espeso."),
            Elaborar(6, "lemon-pie/voltear", "Dale la vuelta al bol", "Si el merengue se queda pegado, está listo. Si se mueve, sigue batiendo."),
            Elaborar(7, "lemon-pie/decorar", "Decora con la manga pastelera", "Llena las mangas de merengue y cubre cada tartaleta."),
            Elaborar(8, "lemon-pie/dorar", "Hornea todo a 160 °C", "Cuando la punta esté un poco dorada, el merengue está listo."),
            Elaborar(9, "lemon-pie/servir", "Sirve la tartaleta", "Bandeja, servilleta, tenedor y cuchillo.")
        ]
    };

    private static Receta Milkshake() => new()
    {
        Titulo = "Milkshake",
        Categoria = CategoriaReceta.Bebidas,
        FotoUrl = "/images/milkshake.webp",
        MinutosElaboracion = 4,
        Raciones = 1,
        // El cacao es ColaCao: lleva trigo y cebada, y puede tener trazas de soja y mostaza. El helado de nata es el
        // bloque de Auchan: trazas de frutos de cáscara, huevo y cacahuetes. Falta mirar el sirope de chocolate
        Alergenos = [Alergeno.Gluten, Alergeno.Lacteos],
        Trazas = [Alergeno.Huevos, Alergeno.Cacahuetes, Alergeno.Soja, Alergeno.FrutosDeCascara, Alergeno.Mostaza],
        // Las cantidades de sirope de chocolate, nata y cacao son aproximadas: van a ojo y no se enseñan
        Ingredientes =
        [
            new() { Nombre = "Bloque de helado de nata", Cantidad = 0.125m, Unidad = UnidadMedida.Unidades },
            new() { Nombre = "Saborizante de vainilla", Cantidad = 20, Unidad = UnidadMedida.Mililitros },
            new() { Nombre = "Sirope de chocolate", Cantidad = 15, Unidad = UnidadMedida.Mililitros },
            new() { Nombre = "Nata en spray", Cantidad = 20, Unidad = UnidadMedida.Gramos },
            new() { Nombre = "Cacao en polvo", Cantidad = 1, Unidad = UnidadMedida.Gramos }
        ],
        Utensilios = ["Batidor de hélices", "Vaso del batidor", "Vasito medidor de ml", "Vaso XL frío de 400 ml", "Pajita", "Cuchara larga"],
        Pasos =
        [
            Preparar(1, "milkshake/helado", "Echa el helado y el saborizante", "1/8 del bloque de helado y 20 ml de saborizante de vainilla."),
            Elaborar(1, "milkshake/batir", "Bate un minuto", "Mientras se bate, prepara el vaso de servir."),
            Elaborar(2, "milkshake/llenar", "Pinta el vaso y llénalo", "Chocolate en un vaso frío de 400 ml. Después, el batido hasta la línea."),
            Elaborar(3, "milkshake/nata", "Añade la nata y el cacao", "Primero la nata en spray y después el cacao espolvoreado."),
            Elaborar(4, "milkshake/servir", "Pajita, cuchara larga y listo", "¡A servir!")
        ]
    };

    private static Receta Smoothie() => new()
    {
        Titulo = "Smoothie",
        Categoria = CategoriaReceta.Bebidas,
        FotoUrl = "/images/smoothie.webp",
        MinutosElaboracion = 2,
        Raciones = 1,
        // No lleva ninguno con el néctar de manzana Juver y la fruta congelada sola. Si se cambia, hay que volver a mirarlo
        AlergenosRevisados = true,
        Ingredientes =
        [
            new() { Nombre = "Zumo de fruta", Cantidad = 350, Unidad = UnidadMedida.Mililitros },
            new() { Nombre = "Bolsa de fruta de fresa y plátano", Cantidad = 1, Unidad = UnidadMedida.Unidades }
        ],
        Utensilios = ["Blendtec", "Jarra de la Blendtec", "Vaso muy frío", "Pajita"],
        Pasos =
        [
            Preparar(1, "smoothie/batir", "Echa todo y bate a potencia 5", "350 ml de zumo y una bolsa de fruta. Cierra la cúpula: tarda 45 segundos."),
            Elaborar(1, "smoothie/servir", "Sirve en un vaso muy frío", "Tiene que quedar espeso. Pajita y listo.")
        ]
    };

    private static Receta IceCapuchino() => new()
    {
        Titulo = "Ice capuchino",
        Categoria = CategoriaReceta.Cafe,
        FotoUrl = "/images/ice-capuchino.webp",
        MinutosElaboracion = 3,
        Raciones = 1,
        // El cacao es ColaCao: lleva trigo y cebada, y puede tener trazas de soja y mostaza. Falta mirar el sirope
        Alergenos = [Alergeno.Gluten, Alergeno.Lacteos],
        Trazas = [Alergeno.Soja, Alergeno.Mostaza],
        // Los 20 ml de sirope son los de la jarra: el de pintar la copa y el cacao van a ojo
        Ingredientes =
        [
            new() { Nombre = "Hielos", Cantidad = 7, Unidad = UnidadMedida.Unidades },
            new() { Nombre = "Cucharadas de azúcar blanco", Cantidad = 3, Unidad = UnidadMedida.Unidades },
            new() { Nombre = "Saborizante de chocolate", Cantidad = 20, Unidad = UnidadMedida.Mililitros },
            new() { Nombre = "Café", Cantidad = 30, Unidad = UnidadMedida.Mililitros },
            new() { Nombre = "Leche", Cantidad = 250, Unidad = UnidadMedida.Mililitros },
            new() { Nombre = "Cacao en polvo", Cantidad = 1, Unidad = UnidadMedida.Gramos }
        ],
        Utensilios = ["Blendtec", "Jarra de la Blendtec", "Vasito medidor de ml", "Cuchara", "Copa de balón", "Pajita"],
        Pasos =
        [
            Preparar(1, "ice-capuchino/batir", "Echa todo y bate 45 segundos", "7 hielos, 3 cucharadas de azúcar, 20 ml de saborizante de chocolate, 30 ml de café y 250 ml de leche. Potencia 4."),
            Elaborar(1, "ice-capuchino/servir", "Pinta la copa, llena y decora", "Copa de balón con sirope de chocolate, granizado espeso, cacao y pajita.")
        ]
    };

    private static Receta FrappeLatte() => new()
    {
        Titulo = "Frappe latte",
        Categoria = CategoriaReceta.Cafe,
        FotoUrl = "/images/frappe-latte.webp",
        MinutosElaboracion = 3,
        Raciones = 1,
        Alergenos = [Alergeno.Lacteos],
        Ingredientes =
        [
            new() { Nombre = "Doble espresso", Cantidad = 30, Unidad = UnidadMedida.Mililitros },
            new() { Nombre = "Leche", Cantidad = 80, Unidad = UnidadMedida.Mililitros },
            new() { Nombre = "Hielos", Cantidad = 5, Unidad = UnidadMedida.Unidades },
            new() { Nombre = "Cucharadas de azúcar moreno", Cantidad = 3, Unidad = UnidadMedida.Unidades }
        ],
        Utensilios = ["Blendtec", "Jarra de la Blendtec", "Vaso para mezclar", "Vasito medidor de ml", "Cuchara", "Vaso grande frío", "Pajita"],
        Pasos =
        [
            Preparar(1, "frappe-latte/batir", "Junta todo y bate a potencia 4", "En un vaso, el doble espresso y 80 ml de leche. En la jarra, 5 hielos y 3 cucharadas de azúcar moreno."),
            Elaborar(1, "frappe-latte/servir", "Sirve en vaso grande frío", "Con pajita y nada más.")
        ]
    };

    private static Receta ChaiLatteFrio() => new()
    {
        Titulo = "Chai latte frío",
        Categoria = CategoriaReceta.Bebidas,
        FotoUrl = "/images/chai-latte-frio.webp",
        MinutosElaboracion = 3,
        Raciones = 1,
        // Falta mirar la etiqueta del sirope de chai, por si lleva algo más
        Alergenos = [Alergeno.Lacteos],
        // Las cantidades de sirope y canela son aproximadas y no se enseñan. Los ml de sirope están por confirmar
        Ingredientes =
        [
            new() { Nombre = "Hielos", Cantidad = 9, Unidad = UnidadMedida.Unidades },
            new() { Nombre = "Cucharadas de azúcar blanco", Cantidad = 2, Unidad = UnidadMedida.Unidades },
            new() { Nombre = "Saborizante de chai", Cantidad = 20, Unidad = UnidadMedida.Mililitros },
            new() { Nombre = "Leche", Cantidad = 250, Unidad = UnidadMedida.Mililitros },
            new() { Nombre = "Canela en polvo", Cantidad = 1, Unidad = UnidadMedida.Gramos }
        ],
        Utensilios = ["Blendtec", "Jarra de la Blendtec", "Cuchara", "Copa de balón", "Pajita"],
        Pasos =
        [
            Preparar(1, "chai-latte-frio/batir", "Echa todo y bate a potencia 4", "9 hielos, 2 cucharadas de azúcar, saborizante de chai y 250 ml de leche."),
            Elaborar(1, "chai-latte-frio/servir", "Llena la copa y decora", "Granizado espeso en copa de balón, con canela y pajita.")
        ]
    };

    // Igual que el ice matcha, con un doble espresso en lugar del matcha
    private static Receta IceLatte() => new()
    {
        Titulo = "Ice latte",
        Categoria = CategoriaReceta.Cafe,
        FotoUrl = "/images/ice-latte.webp",
        MinutosElaboracion = 2,
        Raciones = 1,
        Alergenos = [Alergeno.Lacteos],
        Ingredientes =
        [
            new() { Nombre = "Hielos", Cantidad = 4, Unidad = UnidadMedida.Unidades },
            new() { Nombre = "Leche, hasta 4/5 del vaso", Cantidad = 240, Unidad = UnidadMedida.Mililitros },
            new() { Nombre = "Doble espresso", Cantidad = 30, Unidad = UnidadMedida.Mililitros }
        ],
        Utensilios = ["Vaso XL alargado de 400 ml", "Vasito medidor", "Pajita"],
        Pasos =
        [
            Preparar(1, "ice-latte/hielos", "Hielos y leche al vaso", "4 hielos hasta el ras y leche hasta cuatro quintos."),
            Elaborar(1, "ice-latte/servir", "Doble espresso, pajita y listo", "Viértelo despacio, para que se vea la capa de café sobre la leche.")
        ]
    };

    // Igual que el ice matcha, con chocolate rallado y fundido en lugar del matcha
    private static Receta IceChoco() => new()
    {
        Titulo = "Ice choco",
        Categoria = CategoriaReceta.Bebidas,
        FotoUrl = "/images/ice-choco.webp",
        MinutosElaboracion = 2,
        Raciones = 1,
        // Falta mirar la etiqueta del chocolate: suele llevar soja y trazas de frutos secos
        Alergenos = [Alergeno.Lacteos],
        Ingredientes =
        [
            new() { Nombre = "Hielos", Cantidad = 4, Unidad = UnidadMedida.Unidades },
            new() { Nombre = "Chocolate rallado", Cantidad = 30, Unidad = UnidadMedida.Gramos },
            new() { Nombre = "Agua caliente", Cantidad = 20, Unidad = UnidadMedida.Mililitros },
            new() { Nombre = "Leche, hasta 4/5 del vaso", Cantidad = 240, Unidad = UnidadMedida.Mililitros }
        ],
        Utensilios =
        [
            "Vaso XL alargado de 400 ml", "Bol para batir", "Batidor de bambú", "Báscula digital", "Pajita"
        ],
        Pasos =
        [
            Preparar(1, "ice-choco/fundir", "Funde el chocolate en el bol", "30 g rallado y 20 ml de agua caliente. Remueve con el bambú hasta que quede liso."),
            Elaborar(1, "ice-choco/servir", "Monta el vaso y listo", "4 hielos hasta el ras, leche hasta cuatro quintos, el chocolate encima y la pajita.")
        ]
    };

    private static Receta ColacaoFrio() => new()
    {
        Titulo = "Colacao frío",
        Categoria = CategoriaReceta.Bebidas,
        FotoUrl = "/images/colacao-frio.webp",
        MinutosElaboracion = 3,
        Raciones = 1,
        // El Colacao original lleva harina de trigo y malta de cebada, y puede tener trazas de soja y mostaza
        Alergenos = [Alergeno.Gluten, Alergeno.Lacteos],
        Trazas = [Alergeno.Soja, Alergeno.Mostaza],
        Ingredientes =
        [
            new() { Nombre = "Leche", Cantidad = 300, Unidad = UnidadMedida.Mililitros },
            new() { Nombre = "Cucharadas de Colacao", Cantidad = 2, Unidad = UnidadMedida.Unidades },
            new() { Nombre = "Punta de azúcar blanco", Cantidad = 1, Unidad = UnidadMedida.Unidades }
        ],
        Utensilios = ["Blendtec", "Jarra de la Blendtec", "Cuchara", "Vaso frío", "Pajita"],
        Pasos =
        [
            Preparar(1, "colacao-frio/batir", "Echa todo y bate a potencia 2", "300 ml de leche, 2 cucharadas de Colacao y una punta de azúcar blanco."),
            Elaborar(1, "colacao-frio/servir", "Sirve en vaso frío", "Con pajita y nada más.")
        ]
    };

    private static Receta Matchashake() => new()
    {
        Titulo = "Matchashake",
        Categoria = CategoriaReceta.Bebidas,
        FotoUrl = "/images/matchashake.webp",
        MinutosElaboracion = 3,
        Raciones = 1,
        // El helado de nata es el bloque de Auchan, con esas trazas. Falta mirar el sirope de matcha
        Alergenos = [Alergeno.Lacteos],
        Trazas = [Alergeno.Huevos, Alergeno.Cacahuetes, Alergeno.FrutosDeCascara],
        Ingredientes =
        [
            new() { Nombre = "Trozo de helado de nata", Cantidad = 1, Unidad = UnidadMedida.Unidades },
            new() { Nombre = "Saborizante de matcha", Cantidad = 20, Unidad = UnidadMedida.Mililitros },
            new() { Nombre = "Leche", Cantidad = 250, Unidad = UnidadMedida.Mililitros }
        ],
        Utensilios = ["Blendtec", "Jarra de la Blendtec", "Vasito medidor de ml", "Vaso frío", "Pajita"],
        Pasos =
        [
            Preparar(1, "matchashake/batir", "Echa todo y bate a potencia 4", "Un trozo de helado de nata, 20 ml de saborizante de matcha y 250 ml de leche."),
            Elaborar(1, "matchashake/servir", "Sirve en vaso frío", "Con pajita y nada más.")
        ]
    };

    private static Receta IceCaramelLatte() => new()
    {
        Titulo = "Ice caramel latte",
        Categoria = CategoriaReceta.Cafe,
        FotoUrl = "/images/ice-caramel-latte.webp",
        MinutosElaboracion = 2,
        Raciones = 1,
        // Falta mirar la etiqueta del sirope, por si lleva algo más
        Alergenos = [Alergeno.Lacteos],
        Ingredientes =
        [
            new() { Nombre = "Hielos", Cantidad = 4, Unidad = UnidadMedida.Unidades },
            new() { Nombre = "Leche, hasta 4/5 del vaso", Cantidad = 240, Unidad = UnidadMedida.Mililitros },
            new() { Nombre = "Saborizante salted caramel", Cantidad = 20, Unidad = UnidadMedida.Mililitros },
            new() { Nombre = "Doble espresso", Cantidad = 30, Unidad = UnidadMedida.Mililitros }
        ],
        Utensilios = ["Vaso para mezclar", "Vasito medidor de ml", "Cuchara", "Vaso XL alargado de 400 ml", "Pajita"],
        Pasos =
        [
            Preparar(1, "ice-caramel-latte/mezclar", "Mezcla la leche y el caramelo", "La leche con 20 ml de saborizante salted caramel. Remueve bien."),
            Elaborar(1, "ice-caramel-latte/servir", "Monta el vaso y listo", "4 hielos hasta el ras, la mezcla hasta cuatro quintos, el doble espresso encima y la pajita.")
        ]
    };

    private static Receta EspressoTonic() => new()
    {
        Titulo = "Espresso tonic",
        Categoria = CategoriaReceta.Cafe,
        FotoUrl = "/images/espresso-tonic.webp",
        MinutosElaboracion = 3,
        Raciones = 1,
        // No lleva ninguno con la tónica Royal Bliss Signature. Si se cambia de marca, hay que volver a mirarlo
        AlergenosRevisados = true,
        Ingredientes =
        [
            new() { Nombre = "Hielos", Cantidad = 4, Unidad = UnidadMedida.Unidades },
            new() { Nombre = "Tónica, hasta 4/5 del vaso", Cantidad = 1, Unidad = UnidadMedida.Unidades },
            new() { Nombre = "Rodaja de naranja", Cantidad = 1, Unidad = UnidadMedida.Unidades },
            new() { Nombre = "Doble espresso", Cantidad = 30, Unidad = UnidadMedida.Mililitros }
        ],
        Utensilios = ["Vaso frío", "Vasito medidor de ml", "Pajita"],
        Pasos =
        [
            Preparar(1, "espresso-tonic/llenar", "Hielos, tónica y naranja", "4 hielos hasta el ras, una tónica hasta cuatro quintos y una rodaja de naranja."),
            Elaborar(1, "espresso-tonic/servir", "Doble espresso, pajita y listo", "Viértelo despacio, para que se vaya fundiendo con la tónica.")
        ]
    };

    private static Receta Shakerato() => new()
    {
        Titulo = "Shakerato",
        Categoria = CategoriaReceta.Cafe,
        FotoUrl = "/images/shakerato.webp",
        MinutosElaboracion = 3,
        Raciones = 1,
        // El cacao es ColaCao: lleva trigo y cebada, y puede tener trazas de soja y mostaza
        Alergenos = [Alergeno.Gluten],
        Trazas = [Alergeno.Soja, Alergeno.Mostaza],
        Ingredientes =
        [
            new() { Nombre = "Hielos", Cantidad = 4, Unidad = UnidadMedida.Unidades },
            new() { Nombre = "Cucharadas de azúcar blanco", Cantidad = 1.5m, Unidad = UnidadMedida.Unidades },
            new() { Nombre = "Doble espresso", Cantidad = 30, Unidad = UnidadMedida.Mililitros },
            new() { Nombre = "Cacao en polvo", Cantidad = 1, Unidad = UnidadMedida.Gramos }
        ],
        Utensilios = ["Blendtec", "Jarra de la Blendtec", "Vasito medidor de ml", "Cuchara", "Vaso de whisky muy frío", "Pajita"],
        Pasos =
        [
            Preparar(1, "shakerato/batir", "Echa todo y bate", "4 hielos, una cucharada y media de azúcar blanco y el doble espresso. Hasta que quede granizado."),
            Elaborar(1, "shakerato/servir", "Llena el vaso y decora", "Granizado de café oscuro en vaso de whisky muy frío, con cacao y pajita.")
        ]
    };

    private static Receta Cheesecake() => new()
    {
        Titulo = "Cheesecake",
        Categoria = CategoriaReceta.Reposteria,
        FotoUrl = "/images/cheesecake.webp",
        MinutosElaboracion = 20,
        MinutosHorneado = 40,
        MinutosEspera = 120,
        Raciones = 12,
        // Falta mirar las etiquetas de las galletas y del dulce de leche, por si llevan algo más
        Alergenos = [Alergeno.Gluten, Alergeno.Huevos, Alergeno.Lacteos],
        Ingredientes =
        [
            new() { Nombre = "Galletas digestive", Cantidad = 200, Unidad = UnidadMedida.Gramos },
            new() { Nombre = "Mantequilla", Cantidad = 75, Unidad = UnidadMedida.Gramos },
            new() { Nombre = "Queso crema tipo Philadelphia", Cantidad = 600, Unidad = UnidadMedida.Gramos },
            new() { Nombre = "Vainilla líquida", Cantidad = 30, Unidad = UnidadMedida.Mililitros },
            new() { Nombre = "Leche condensada", Cantidad = 100, Unidad = UnidadMedida.Gramos },
            new() { Nombre = "Nata líquida", Cantidad = 400, Unidad = UnidadMedida.Mililitros },
            new() { Nombre = "Huevos", Cantidad = 3, Unidad = UnidadMedida.Unidades },
            new() { Nombre = "Dulce de leche", Cantidad = 300, Unidad = UnidadMedida.Gramos }
        ],
        Utensilios =
        [
            "Trituradora", "Molde redondo bajo", "Papel de horno", "Bol grande", "Varillas de mano", "Espátula",
            "Báscula digital", "Guantes de horno", "Microondas", "Cuchara", "Bandeja ovalada de madera", "Mantel de papel de periódico",
            "Servilleta", "Tenedor"
        ],
        Pasos =
        [
            Preparar(1, "cheesecake/encender", "Enciende el horno a 180 °C", "Saca el queso y los huevos de la nevera: todo tiene que estar a temperatura ambiente."),
            Preparar(2, "cheesecake/triturar", "Tritura las galletas", "Un paquete completo, 200 g. Pulsa el botón hasta que parezcan polvo."),
            Preparar(3, "cheesecake/base", "Haz la base en el molde", "Papel en el fondo. Galleta y 75 g de mantequilla hasta que sea una pasta. La pared no llega a la mitad y la esquina va a 90°, sin montañas."),
            Preparar(4, "cheesecake/congelar", "Mete el molde en el congelador", "Mientras haces la crema."),
            Elaborar(1, "cheesecake/crema", "Mezcla la crema y después los huevos", "Con las varillas de mano: queso, vainilla, leche condensada y nata. Cuando esté mezclado, añade los 3 huevos y bate."),
            Elaborar(2, "cheesecake/hornear", "Al molde y al horno 40 minutos", "A 180 °C."),
            Elaborar(3, "cheesecake/enfriar", "Deja enfriar la tarta 2 horas", "A temperatura ambiente, dentro del molde y antes de echar el dulce de leche."),
            Elaborar(4, "cheesecake/dulce", "Calienta el dulce de leche", "30 segundos, remueve y otros 30, hasta que se pueda extender. Siempre tapado: quema mucho."),
            Elaborar(5, "cheesecake/cubrir", "Extiéndelo por encima", "Los 300 g de dulce de leche sobre toda la tarta, sin sacarla del molde."),
            Elaborar(6, "cheesecake/servir", "Sirve la porción", "Bandeja, servilleta y tenedor.")
        ],
        NotaFinal = "Salen 12 raciones (por confirmar)."
    };

    private static Receta NegroBorracho() => new()
    {
        Titulo = "Negro borracho",
        Categoria = CategoriaReceta.Reposteria,
        FotoUrl = "/images/negro-borracho.webp",
        MinutosElaboracion = 12,
        MinutosHorneado = 38,
        MinutosEspera = 120,
        Raciones = 10,
        // Falta mirar las etiquetas del chocolate y del dulce de leche, por si llevan algo más
        Alergenos = [Alergeno.Gluten, Alergeno.Huevos, Alergeno.Lacteos],
        Ingredientes =
        [
            new() { Nombre = "Chocolate 70 %", Cantidad = 80, Unidad = UnidadMedida.Gramos },
            new() { Nombre = "Harina", Cantidad = 130, Unidad = UnidadMedida.Gramos },
            new() { Nombre = "Levadura", Cantidad = 15, Unidad = UnidadMedida.Gramos },
            new() { Nombre = "Pizca de sal", Cantidad = 1, Unidad = UnidadMedida.Unidades },
            new() { Nombre = "Aceite", Cantidad = 180, Unidad = UnidadMedida.Mililitros },
            new() { Nombre = "Yogur natural", Cantidad = 1, Unidad = UnidadMedida.Unidades },
            new() { Nombre = "Huevos", Cantidad = 3, Unidad = UnidadMedida.Unidades },
            new() { Nombre = "Azúcar", Cantidad = 220, Unidad = UnidadMedida.Gramos },
            new() { Nombre = "Mantequilla para el molde", Cantidad = 10, Unidad = UnidadMedida.Gramos },
            // Relleno, almíbar y decoración: salen abajo, en su propia sección
            new() { Nombre = "Dulce de leche", Cantidad = 200, Unidad = UnidadMedida.Gramos },
            new() { Nombre = "Brandy", Cantidad = 50, Unidad = UnidadMedida.Mililitros },
            new() { Nombre = "Agua", Cantidad = 50, Unidad = UnidadMedida.Mililitros },
            new() { Nombre = "Azúcar para el almíbar", Cantidad = 50, Unidad = UnidadMedida.Gramos },
            new() { Nombre = "Azúcar glas para decorar", Cantidad = 10, Unidad = UnidadMedida.Gramos }
        ],
        Utensilios =
        [
            "Bol grande", "Batidora de varillas", "Molde en forma de flor", "Pincel", "Colador fino", "Vaso para el almíbar",
            "Microondas", "Cuchillo de sierra", "Espátula", "Báscula digital", "Bandeja ovalada de madera", "Mantel de papel de periódico",
            "Servilleta", "Tenedor", "Cuchillo de mesa"
        ],
        Pasos =
        [
            Preparar(1, "negro-borracho/engrasar", "Enciende el horno y prepara el molde", "Horno a 180 °C. Unta el molde de flor con mantequilla y espolvorea harina."),
            Elaborar(1, "negro-borracho/huevos", "Bate los huevos y el azúcar", "3 huevos y 220 g de azúcar, hasta que doblen su volumen."),
            Elaborar(2, "negro-borracho/aceite", "Añade el aceite y el yogur", "180 ml de aceite y un yogur natural. Sigue batiendo."),
            Elaborar(3, "negro-borracho/harina", "Añade la harina y lo demás", "130 g de harina, 15 g de levadura, 80 g de chocolate y sal. Remueve con la batidora apagada; cuando se integre, enciéndela."),
            Elaborar(4, "negro-borracho/hornear", "Al molde y al horno 38 minutos", "A 180 °C."),
            Elaborar(5, "negro-borracho/almibar", "Haz el almíbar en el microondas", "50 ml de brandy, 50 ml de agua y 50 g de azúcar. 1 minuto y medio, hasta que hierva y salgan burbujas."),
            Elaborar(6, "negro-borracho/mojar", "Ábrelo por la mitad y mójalo", "Unta el almíbar por las dos caras de dentro."),
            Elaborar(7, "negro-borracho/dulce", "Calienta el dulce de leche", "30 segundos, remueve y otros 30, hasta que se pueda extender. Siempre tapado: quema mucho."),
            Elaborar(8, "negro-borracho/montar", "Rellena, tapa y decora", "Dulce de leche dentro y azúcar glas por encima."),
            Elaborar(9, "negro-borracho/servir", "Sirve la porción", "Bandeja, servilleta, tenedor y cuchillo.")
        ],
        NotaFinal = "Lleva alcohol: avisa al cliente."
    };

    private static Receta CinnamonRoll() => new()
    {
        Titulo = "Cinnamon roll",
        Categoria = CategoriaReceta.Reposteria,
        FotoUrl = "/images/cinnamon-roll.webp",
        MinutosElaboracion = 105,
        MinutosHorneado = 15,
        // 2 h subiendo, 24 h en la nevera, 2 h atemperando y 30 min descongelando
        MinutosEspera = 1710,
        Raciones = 16,
        // Por confirmar en las etiquetas
        Alergenos = [Alergeno.Gluten, Alergeno.Huevos, Alergeno.Lacteos],
        Ingredientes =
        [
            new() { Nombre = "Harina de trigo", Cantidad = 850, Unidad = UnidadMedida.Gramos },
            new() { Nombre = "Harina de fuerza", Cantidad = 150, Unidad = UnidadMedida.Gramos },
            new() { Nombre = "Azúcar", Cantidad = 300, Unidad = UnidadMedida.Gramos },
            new() { Nombre = "Pizca de sal", Cantidad = 1, Unidad = UnidadMedida.Unidades },
            new() { Nombre = "Leche templada", Cantidad = 400, Unidad = UnidadMedida.Mililitros },
            new() { Nombre = "Vainilla", Cantidad = 30, Unidad = UnidadMedida.Mililitros },
            new() { Nombre = "Bloques pequeños de levadura fresca", Cantidad = 2, Unidad = UnidadMedida.Unidades },
            new() { Nombre = "Mantequilla en pomada", Cantidad = 300, Unidad = UnidadMedida.Gramos },
            new() { Nombre = "Huevos", Cantidad = 2, Unidad = UnidadMedida.Unidades },
            new() { Nombre = "Aceite para el bol", Cantidad = 5, Unidad = UnidadMedida.Mililitros },
            // Relleno y crema: sale abajo, en su propia sección
            new() { Nombre = "Mantequilla para el relleno, en pomada", Cantidad = 150, Unidad = UnidadMedida.Gramos },
            new() { Nombre = "Saborizante de chai", Cantidad = 40, Unidad = UnidadMedida.Mililitros },
            new() { Nombre = "Panela", Cantidad = 220, Unidad = UnidadMedida.Gramos },
            new() { Nombre = "Canela, y un toque al servir", Cantidad = 30, Unidad = UnidadMedida.Gramos },
            new() { Nombre = "Manzanas", Cantidad = 2, Unidad = UnidadMedida.Unidades },
            new() { Nombre = "Huevo para pintar", Cantidad = 1, Unidad = UnidadMedida.Unidades },
            new() { Nombre = "Queso de untar", Cantidad = 150, Unidad = UnidadMedida.Gramos },
            new() { Nombre = "Azúcar para la crema", Cantidad = 90, Unidad = UnidadMedida.Gramos },
            new() { Nombre = "Saborizante de galleta", Cantidad = 20, Unidad = UnidadMedida.Mililitros }
        ],
        Utensilios =
        [
            "Báscula digital", "Bol grande", "Jarra", "Espátula", "Rodillo", "Film transparente", "Rallador", "Papel de cocina",
            "Brocha de silicona", "Colador", "Cuchillo", "2 bandejas metálicas con papel de horno", "Batidora de varillas", "Manga pastelera", "Microondas",
            "Bandeja ovalada de madera", "Mantel de papel de periódico", "Servilleta", "Tenedor", "Cuchillo de mesa"
        ],
        Pasos =
        [
            // Preparación: el día antes. Elaboración: al día siguiente
            Preparar(1, "cinnamon-roll/seco", "Junta lo seco en un bol grande", "850 g de harina de trigo, 150 g de harina de fuerza, 300 g de azúcar y un poco de sal."),
            Preparar(2, "cinnamon-roll/levadura", "Deshaz la levadura con la leche", "400 ml de leche templada y 30 ml de vainilla en una jarra. Al bol con 2 bloques de levadura fresca. Mezcla bien."),
            Preparar(3, "cinnamon-roll/mantequilla", "Añade la mantequilla y los huevos", "300 g de mantequilla en pomada, no líquida, y 2 huevos. Mezcla hasta que todo se integre."),
            Preparar(4, "cinnamon-roll/amasar", "Amasa en la mesa", "Con harina, poco a poco, hasta que no se pegue en las manos pero siga pegajosa. Rodillo una vez y haz una bola."),
            Preparar(5, "cinnamon-roll/reposar", "Deja que suba y a la nevera", "Bol limpio, muy poco aceite y film. 2 horas fuera, hasta que doble su volumen, y 24 horas en la nevera."),
            Elaborar(1, "cinnamon-roll/atemperar", "Al día siguiente, saca la masa", "2 horas antes de usarla, para que se atempere."),
            Elaborar(2, "cinnamon-roll/manzanas", "Ralla 2 manzanas", "Sécalas con papel y resérvalas."),
            Elaborar(3, "cinnamon-roll/estirar", "Quita el aire y estira la masa", "Aplástala con la palma. Con el rodillo, haz un rectángulo: si queda muy fina, se quiebra."),
            Elaborar(4, "cinnamon-roll/rellenar", "Pon el relleno", "150 g de mantequilla en pomada y 40 ml de saborizante de chai. Tamiza 220 g de panela y 30 g de canela. Encima, la manzana."),
            Elaborar(5, "cinnamon-roll/enrollar", "Enrolla y corta", "Como un canelón. Mínimo 16 trozos."),
            Elaborar(6, "cinnamon-roll/congelar", "Pinta con huevo y congela", "En 2 bandejas metálicas con papel de horno. Tapa con film. Se quedan congelados y se usan poco a poco."),
            Elaborar(7, "cinnamon-roll/hornear", "Al horno 15 minutos", "Saca solo 1 o 2 al día, según se pidan. Descongélalos media hora antes y al horno, a 180 °C."),
            Elaborar(8, "cinnamon-roll/crema", "Bate la crema", "150 g de queso de untar, 90 g de azúcar blanco y 20 ml de saborizante de galleta."),
            Elaborar(9, "cinnamon-roll/calentar", "Quita el film y caliéntalo", "30 segundos en el microondas, al máximo."),
            Elaborar(10, "cinnamon-roll/servir", "Decora y sirve", "La crema en forma de rejilla y un toque de canela.")
        ],
        NotaFinal = "Salen 16. La masa se empieza el día antes."
    };

    private static Receta BananaBread() => new()
    {
        Titulo = "Banana bread",
        Categoria = CategoriaReceta.Reposteria,
        FotoUrl = "/images/banana-bread.webp",
        MinutosElaboracion = 22,
        MinutosHorneado = 48,
        MinutosEspera = 10,
        Raciones = 8,
        // Por confirmar en las etiquetas
        Alergenos = [Alergeno.Gluten, Alergeno.FrutosDeCascara],
        Ingredientes =
        [
            new() { Nombre = "Plátanos muy maduros", Cantidad = 4, Unidad = UnidadMedida.Unidades },
            new() { Nombre = "Azúcar moreno", Cantidad = 220, Unidad = UnidadMedida.Gramos },
            new() { Nombre = "Semillas de lino", Cantidad = 30, Unidad = UnidadMedida.Gramos },
            new() { Nombre = "Aceite", Cantidad = 180, Unidad = UnidadMedida.Mililitros },
            new() { Nombre = "Vainilla", Cantidad = 30, Unidad = UnidadMedida.Mililitros },
            new() { Nombre = "Harina", Cantidad = 220, Unidad = UnidadMedida.Gramos },
            new() { Nombre = "Canela", Cantidad = 30, Unidad = UnidadMedida.Gramos },
            new() { Nombre = "Cucharada de amapola", Cantidad = 1, Unidad = UnidadMedida.Unidades },
            new() { Nombre = "Cucharada de copos de avena", Cantidad = 1, Unidad = UnidadMedida.Unidades },
            new() { Nombre = "Levadura", Cantidad = 15, Unidad = UnidadMedida.Gramos },
            new() { Nombre = "Pizca de sal", Cantidad = 1, Unidad = UnidadMedida.Unidades },
            new() { Nombre = "Nueces partidas", Cantidad = 5, Unidad = UnidadMedida.Unidades },
            new() { Nombre = "Aceite para el molde", Cantidad = 10, Unidad = UnidadMedida.Mililitros },
            // Para decorar: sale abajo, en su propia sección
            new() { Nombre = "Amapola para decorar", Cantidad = 5, Unidad = UnidadMedida.Gramos },
            new() { Nombre = "Nueces para decorar, muy picadas", Cantidad = 30, Unidad = UnidadMedida.Gramos }
        ],
        Utensilios =
        [
            "Báscula digital", "Dos boles", "Plato cuadrado", "Tenedor", "Colador", "Batidora de varillas", "Varillas de mano", "Molde rectangular alargado", "Pincel",
            "Bandeja ovalada de madera", "Mantel de papel de periódico", "Servilleta", "Cuchillo de mesa"
        ],
        Pasos =
        [
            Preparar(1, "banana-bread/engrasar", "Enciende el horno y prepara el molde", "Horno a 180 °C. Unta el molde rectangular con aceite y espolvorea harina."),
            Preparar(2, "banana-bread/remojo", "Pon el lino en remojo", "30 g de semillas con agua del grifo. Déjalas unos 10 minutos."),
            Elaborar(1, "banana-bread/platanos", "Pisa los plátanos y déjalos reposar", "4 muy maduros, casi negros, en un plato cuadrado. Al bol con 220 g de azúcar moreno. Reposan 10 minutos: quedan más dulces."),
            Elaborar(2, "banana-bread/semillas", "Añade el lino y el aceite", "Escurre el lino y échalo sin el agua, con 180 ml de aceite y 30 ml de vainilla. Bate."),
            Elaborar(3, "banana-bread/harina", "Añade la harina y las nueces", "220 g de harina, 30 g de canela, 1 cucharada de amapola, 1 de avena, 15 g de levadura y sal. Bate y remueve con 5 nueces partidas."),
            Elaborar(4, "banana-bread/molde", "Llena el molde y decora", "A lo largo: una mitad con semillas de amapola y la otra con nueces muy picadas."),
            Elaborar(5, "banana-bread/hornear", "Al horno 48 minutos", "A 180 °C."),
            Elaborar(6, "banana-bread/servir", "Sirve la rebanada", "Bandeja, servilleta, tenedor y cuchillo.")
        ],
        NotaFinal = "Es vegano. Salen 8 raciones."
    };

    private static Receta JuanDeLimon() => new()
    {
        Titulo = "Juan de limón",
        Categoria = CategoriaReceta.Reposteria,
        FotoUrl = "/images/juan-limon.webp",
        MinutosElaboracion = 12,
        MinutosHorneado = 48,
        MinutosEspera = 120,
        Raciones = 8,
        // Por confirmar en las etiquetas
        Alergenos = [Alergeno.Gluten, Alergeno.Huevos, Alergeno.Lacteos],
        Ingredientes =
        [
            new() { Nombre = "Limones, piel y zumo", Cantidad = 2, Unidad = UnidadMedida.Unidades },
            new() { Nombre = "Huevos", Cantidad = 4, Unidad = UnidadMedida.Unidades },
            new() { Nombre = "Azúcar blanco", Cantidad = 250, Unidad = UnidadMedida.Gramos },
            new() { Nombre = "Aceite", Cantidad = 180, Unidad = UnidadMedida.Mililitros },
            new() { Nombre = "Leche condensada", Cantidad = 100, Unidad = UnidadMedida.Gramos },
            new() { Nombre = "Harina", Cantidad = 220, Unidad = UnidadMedida.Gramos },
            new() { Nombre = "Cucharadas de amapola", Cantidad = 3, Unidad = UnidadMedida.Unidades },
            new() { Nombre = "Levadura", Cantidad = 15, Unidad = UnidadMedida.Gramos },
            new() { Nombre = "Pizca de sal", Cantidad = 1, Unidad = UnidadMedida.Unidades },
            new() { Nombre = "Mantequilla para el molde", Cantidad = 10, Unidad = UnidadMedida.Gramos },
            // Cobertura: sale abajo, en su propia sección
            new() { Nombre = "Azúcar glas", Cantidad = 300, Unidad = UnidadMedida.Gramos },
            new() { Nombre = "Zumo de limón", Cantidad = 60, Unidad = UnidadMedida.Mililitros },
            new() { Nombre = "Amapola para decorar", Cantidad = 5, Unidad = UnidadMedida.Gramos }
        ],
        Utensilios =
        [
            "Báscula digital", "Rallador", "Exprimidor", "Dos boles", "Batidora de varillas", "Molde rectangular alargado", "Pincel",
            "Bandeja ovalada de madera", "Mantel de papel de periódico", "Servilleta", "Tenedor", "Cuchillo de mesa"
        ],
        Pasos =
        [
            Preparar(1, "juan-limon/engrasar", "Enciende el horno y prepara el molde", "Horno a 180 °C. Unta el molde alargado con mantequilla y espolvorea harina."),
            Preparar(2, "juan-limon/limones", "Ralla y exprime 2 limones", "Reserva el zumo y la ralladura en frío."),
            Elaborar(1, "juan-limon/huevos", "Prepara la mezcla", "Primero 4 huevos y 250 g de azúcar blanco. Después, 180 ml de aceite y 100 g de leche condensada."),
            Elaborar(2, "juan-limon/harina", "Añade la harina y el limón", "220 g de harina, 3 cucharadas de amapola, 15 g de levadura, una pizca de sal, y el zumo y la ralladura. Bate."),
            Elaborar(3, "juan-limon/hornear", "Al molde y al horno 48 minutos", "A 180 °C. Después, déjalo enfriar."),
            Elaborar(4, "juan-limon/glaseado", "Haz el glaseado", "300 g de azúcar glas y 60 ml de zumo de limón."),
            Elaborar(5, "juan-limon/cubrir", "Cúbrelo y decóralo", "Con el bizcocho ya frío, echa el glaseado por encima. Para acabar, semillas de amapola."),
            Elaborar(6, "juan-limon/servir", "Sirve la rebanada", "Bandeja, servilleta, tenedor y cuchillo.")
        ],
        NotaFinal = "Salen 8 raciones."
    };

    private static Receta CookieBizcocho() => new()
    {
        Titulo = "Cookie bizcocho",
        Categoria = CategoriaReceta.Reposteria,
        FotoUrl = "/images/cookie-bizcocho.webp",
        MinutosElaboracion = 12,
        MinutosHorneado = 48,
        MinutosEspera = 120,
        Raciones = 8,
        // Falta mirar la etiqueta del chocolate, por si lleva algo más
        Alergenos = [Alergeno.Gluten, Alergeno.Huevos, Alergeno.Lacteos],
        Ingredientes =
        [
            new() { Nombre = "Harina", Cantidad = 230, Unidad = UnidadMedida.Gramos },
            new() { Nombre = "Levadura", Cantidad = 15, Unidad = UnidadMedida.Gramos },
            new() { Nombre = "Pizca de sal", Cantidad = 1, Unidad = UnidadMedida.Unidades },
            new() { Nombre = "Aceite", Cantidad = 180, Unidad = UnidadMedida.Mililitros },
            new() { Nombre = "Vainilla líquida", Cantidad = 15, Unidad = UnidadMedida.Mililitros },
            new() { Nombre = "Yogur", Cantidad = 1, Unidad = UnidadMedida.Unidades },
            new() { Nombre = "Azúcar", Cantidad = 220, Unidad = UnidadMedida.Gramos },
            new() { Nombre = "Huevos", Cantidad = 3, Unidad = UnidadMedida.Unidades },
            new() { Nombre = "Tableta de chocolate", Cantidad = 300, Unidad = UnidadMedida.Gramos }
        ],
        Utensilios =
        [
            "Bol grande", "Batidora de varillas", "Molde rectangular alargado", "Pincel", "Cuchillo", "Báscula digital",
            "Bandeja ovalada de madera", "Mantel de papel de periódico", "Servilleta", "Tenedor", "Cuchillo de mesa"
        ],
        Pasos =
        [
            Preparar(1, "cookie-bizcocho/engrasar", "Enciende el horno y prepara el molde", "Horno a 180 °C. Unta el molde alargado con mantequilla y espolvorea harina."),
            Preparar(2, "cookie-bizcocho/cortar", "Corta el chocolate", "La tableta de 300 g, en cuadraditos."),
            Elaborar(1, "cookie-bizcocho/huevos", "Bate los huevos y el azúcar", "3 huevos y 220 g de azúcar, hasta que doblen su volumen."),
            Elaborar(2, "cookie-bizcocho/aceite", "Añade el aceite, la vainilla y el yogur", "180 ml de aceite con 15 ml de vainilla. Bate y añade el yogur."),
            Elaborar(3, "cookie-bizcocho/harina", "Añade la harina, la levadura y la sal", "230 g de harina, 15 g de levadura (un sobre) y sal. Mezcla con la batidora apagada y después enciéndela."),
            Elaborar(4, "cookie-bizcocho/chocolate", "Mezcla el chocolate", "Los cuadraditos, repartidos por toda la masa."),
            Elaborar(5, "cookie-bizcocho/hornear", "Al molde y al horno 48 minutos", "A 180 °C."),
            Elaborar(6, "cookie-bizcocho/servir", "Sirve la rebanada", "Bandeja, servilleta, tenedor y cuchillo.")
        ],
        NotaFinal = "Salen 8 raciones."
    };

    private static Paso Preparar(int orden, string animacion, string titulo, string apoyo) =>
        new() { Orden = orden, Fase = FasePaso.Preparacion, Animacion = animacion, Descripcion = titulo, Consejo = apoyo };

    private static Paso Elaborar(int orden, string animacion, string titulo, string apoyo) =>
        new() { Orden = orden, Fase = FasePaso.Elaboracion, Animacion = animacion, Descripcion = titulo, Consejo = apoyo };
}
