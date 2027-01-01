using System.Globalization;
using System.Text;

namespace RecetarioCafeteria.Back.Animaciones;

/// <summary>Una animación que se puede elegir para un paso. La clave es "receta/paso", por ejemplo "ice-matcha/batir".</summary>
public sealed record AnimacionDePaso(string Clave, string Nombre);

/// <summary>
/// Animaciones y dibujos que tiene la app. Los dibujos están en wwwroot/js/animaciones, en un archivo por
/// receta con el mismo nombre que su clave; aquí está la lista, para el desplegable y para no guardar claves
/// que no existen.
/// </summary>
public static class CatalogoAnimaciones
{
    private sealed record Dibujo(string Clave, params string[] Palabras)
    {
        // Ingrediente que no va en la masa, sino en la crema, el relleno o la decoración
        public bool Aparte { get; init; }

        // Enseña los gramos o mililitros en la lista de ingredientes, que normalmente no salen
        public bool ConCantidad { get; init; }
    }

    private sealed record Receta(
        string Clave,
        string Nombre,
        (string Clave, string Nombre)[] Pasos,
        Dibujo[] Ingredientes,
        Dibujo[] Utensilios)
    {
        // Título de la sección de abajo, donde van los ingredientes marcados como Aparte
        public string? TituloAparte { get; init; }
    }

    // El dibujo de un ingrediente o utensilio se busca por su nombre. Gana el primero que encaje.
    private static readonly Receta[] Recetas =
    [
        new("ice-matcha", "Ice matcha",
            Pasos:
            [
                ("batir", "Batir el matcha en el bol"),
                ("servir", "Llenar el vaso y poner la pajita")
            ],
            Ingredientes: [new("hielo", "hielo"), new("matcha", "matcha"), new("agua", "agua"), new("leche", "leche")],
            Utensilios:
            [
                new("vaso", "vaso"), new("bol", "bol"), new("colador", "colador"),
                new("batidor", "batidor"), new("bascula", "bascula"), new("pajita", "pajita")
            ]),
        new("matcha-latte", "Matcha latte",
            Pasos:
            [
                ("remojar", "Remojar el batidor de bambú"),
                ("pesar", "Pesar y colar el matcha"),
                ("agua", "Añadir el agua y mezclar suave"),
                ("batir", "Batir hasta tener una crema espesa"),
                ("cremar", "Cremar la leche"),
                ("integrar", "Verter la leche en círculos"),
                ("servir", "Taza terminada con su dibujo")
            ],
            Ingredientes:
            [
                new("matcha", "matcha") { ConCantidad = true }, new("agua", "agua") { ConCantidad = true },
                new("leche", "leche") { ConCantidad = true }
            ],
            Utensilios:
            [
                new("taza", "taza"), new("plato", "plato"), new("bascula", "bascula"), new("colador", "colador"),
                new("palito", "palito"), new("batidor", "batidor"), new("jarra", "jarra")
            ]),
        new("roibos-latte", "Roibos latte",
            Pasos:
            [
                ("cargar", "Poner el roibos en el portafiltros"),
                ("extraer", "Extraer el roibos en la cafetera"),
                ("cremar", "Cremar la leche"),
                ("integrar", "Verter la leche en círculos"),
                ("servir", "Taza terminada con su dibujo")
            ],
            Ingredientes:
            [
                new("roibos", "roibos"),
                new("leche", "leche") { ConCantidad = true }
            ],
            Utensilios:
            [
                new("taza", "taza"), new("plato", "plato"), new("jarra", "jarra"), new("portafiltros", "portafiltros"),
                new("cuchara", "cuchara")
            ]),
        new("chai-latte", "Chai latte",
            Pasos:
            [
                ("sirope", "Echar el saborizante de chai"),
                ("canela", "Añadir un toque de canela"),
                ("cremar", "Cremar la leche"),
                ("integrar", "Verter la leche en círculos"),
                ("servir", "Taza terminada con su dibujo")
            ],
            Ingredientes:
            [
                new("sirope", "chai") { ConCantidad = true },
                new("canela", "canela"),
                new("leche", "leche") { ConCantidad = true }
            ],
            Utensilios:
            [
                new("taza", "taza"), new("plato", "plato"), new("jarra", "jarra")
            ]),
        new("capuchino-canela", "Capuchino canela",
            Pasos:
            [
                ("cafe", "Extraer el café: simple o grande"),
                ("canela", "Añadir un toque de canela al café"),
                ("cremar", "Cremar la leche: simple o grande"),
                ("integrar", "Verter la leche en círculos"),
                ("servir", "Taza terminada con su dibujo")
            ],
            Ingredientes:
            [
                new("cafe", "espresso") { ConCantidad = true },
                new("canela", "canela"),
                new("leche", "leche") { ConCantidad = true }
            ],
            Utensilios:
            [
                new("taza", "taza"), new("plato", "plato"), new("jarra", "jarra"), new("portafiltros", "portafiltros")
            ]),
        new("capuchino-chocolate", "Capuchino chocolate",
            Pasos:
            [
                ("cafe", "Extraer el café: simple o grande"),
                ("chocolate", "Espolvorear el chocolate y el borde"),
                ("cremar", "Cremar la leche: simple o grande"),
                ("integrar", "Verter la leche en un punto fijo"),
                ("servir", "Taza terminada con su dibujo")
            ],
            Ingredientes:
            [
                new("cafe", "espresso") { ConCantidad = true },
                new("chocolate", "chocolate"),
                new("colacao", "colacao"),
                new("leche", "leche") { ConCantidad = true }
            ],
            Utensilios:
            [
                new("taza", "taza"), new("plato", "plato"), new("jarra", "jarra"), new("portafiltros", "portafiltros")
            ]),
        new("capuchino-sappore", "Capuchino sappore",
            Pasos:
            [
                ("cafe", "Extraer el café: simple o grande"),
                ("sirope", "Echar el saborizante: simple o grande"),
                ("cremar", "Cremar la leche: simple o grande"),
                ("integrar", "Verter la leche en círculos"),
                ("servir", "Taza terminada con su dibujo")
            ],
            Ingredientes:
            [
                new("cafe", "espresso") { ConCantidad = true },
                new("sirope", "saborizante") { ConCantidad = true },
                new("leche", "leche") { ConCantidad = true }
            ],
            Utensilios:
            [
                new("taza", "taza"), new("plato", "plato"), new("jarra", "jarra"), new("portafiltros", "portafiltros")
            ]),
        new("chocolate-caliente", "Chocolate caliente",
            Pasos:
            [
                ("pesar", "Pesar el chocolate rallado"),
                ("fundir", "Fundir el chocolate con la leche"),
                ("verter", "Llenar la taza"),
                ("servir", "Decorar con líneas de chocolate")
            ],
            Ingredientes:
            [
                new("chocolate", "chocolate") { ConCantidad = true },
                new("leche", "leche") { ConCantidad = true }
            ],
            Utensilios:
            [
                new("taza", "taza"), new("plato", "plato"), new("jarra", "jarra"), new("bascula", "bascula")
            ]),
        new("tostada-aguacate", "Tostada de aguacate",
            Pasos:
            [
                ("abrir", "Abrir las tarrinas de aguacate"),
                ("cortar", "Cortar el tomate cherry"),
                ("tostar", "Tostar el pan"),
                ("untar", "Untar el aguacate"),
                ("cubrir", "Poner el tomate, el queso y el sésamo"),
                ("emplatar", "Pasar al plato con la sal y la lima")
            ],
            Ingredientes:
            [
                new("pan", "pan", "masa madre"), new("aguacate", "aguacate"), new("cherry", "cherry", "tomate"),
                new("feta", "feta", "queso"), new("sesamo", "sesamo"), new("sal", "sal"), new("lima", "lima")
            ],
            Utensilios:
            [
                new("tostador", "tostador"),
                new("untador", "punta redonda"), new("cuchillo", "cuchillo"), new("plato", "plato")
            ]),
        new("tostada-pesto-rosso", "Tostada de pesto rosso",
            Pasos:
            [
                ("abrir", "Abrir las tarrinas de aguacate"),
                ("tostar", "Tostar el pan"),
                ("untar", "Untar el aguacate y poner el pesto"),
                ("espolvorear", "Espolvorear tajín y sésamo"),
                ("emplatar", "Pasar al plato con la sal y la lima")
            ],
            Ingredientes:
            [
                new("pan", "pan", "masa madre"), new("aguacate", "aguacate"), new("pesto", "pesto"), new("tajin", "tajin"),
                new("sesamo", "sesamo"), new("sal", "sal"), new("lima", "lima")
            ],
            Utensilios:
            [
                new("tostador", "tostador"), new("untador", "punta redonda"),
                new("plato", "plato")
            ]),
        new("tostada-hummus", "Tostada de hummus",
            Pasos:
            [
                ("tostar", "Tostar el pan"),
                ("untar", "Untar el hummus"),
                ("cubrir", "Poner los arándanos, el queso y la rúcula"),
                ("alinar", "Echar el pimentón y el aceite"),
                ("emplatar", "Pasar al plato con la sal y la lima")
            ],
            Ingredientes:
            [
                new("pan", "pan", "masa madre"), new("hummus", "hummus"), new("arandanos", "arandano"), new("feta", "feta", "queso"),
                new("rucula", "rucula"), new("pimenton", "pimenton"), new("aceite", "aceite"),
                new("sal", "sal"), new("lima", "lima")
            ],
            Utensilios: [new("tostador", "tostador"), new("untador", "punta redonda"), new("plato", "plato")]),
        new("tostada-cacahuete", "Tostada de crema de cacahuete",
            Pasos:
            [
                ("cortar", "Cortar el plátano"),
                ("tostar", "Tostar el pan"),
                ("untar", "Untar la crema de cacahuete"),
                ("cubrir", "Poner el plátano, la leche condensada y la amapola"),
                ("emplatar", "Pasar al plato")
            ],
            Ingredientes:
            [
                new("pan", "pan", "masa madre"), new("cacahuete", "cacahuete"), new("platano", "platano"),
                new("condensada", "leche condensada"), new("amapola", "amapola")
            ],
            Utensilios:
            [
                new("untador", "punta redonda"), new("cuchillo", "cuchillo"), new("tostador", "tostador"), new("plato", "plato")
            ]),
        new("tostada-bombay", "Tostada Bombay",
            Pasos:
            [
                ("tostar", "Tostar el pan"),
                ("huevo", "Hacer el huevo en el microondas"),
                ("cortar", "Cortar el aguacate"),
                ("untar", "Untar el queso crema"),
                ("montar", "Poner el aguacate y el huevo"),
                ("alinar", "Echar la salsa Bombay, el tajín y el sésamo"),
                ("emplatar", "Aceite en el plato, la tostada y los brotes alrededor")
            ],
            Ingredientes:
            [
                new("pan", "pan", "masa madre"), new("crema", "queso"), new("huevo", "huevo"), new("sal", "sal"), new("aguacate", "aguacate"),
                new("salsa", "salsa"), new("tajin", "tajin"), new("sesamo", "sesamo"), new("brotes", "brotes"), new("aceite", "aceite")
            ],
            Utensilios:
            [
                new("recipiente", "recipiente"), new("microondas", "microondas"), new("tostador", "tostador"),
                new("untador", "punta redonda"), new("cuchillo", "cuchillo"), new("plato", "plato")
            ]),
        new("tostada-tomate", "Tostada con tomate",
            Pasos:
            [
                ("abrir", "Abrir el mollete"),
                ("tostar", "Tostar el pan"),
                ("preparar", "Preparar el tomate, el aceite y la sal"),
                ("servir", "Servir en la bandeja")
            ],
            Ingredientes:
            [
                new("mollete", "mollete"), new("tomate", "tomate"), new("aceite", "aceite"),
                new("himalaya", "himalaya"), new("sal", "sal")
            ],
            Utensilios:
            [
                new("cuchilloMesa", "cuchillo de mesa"), new("sierra", "cuchillo de sierra"), new("tostador", "tostador"),
                new("bol", "bol"), new("bandeja", "bandeja"), new("mantel", "mantel"), new("servilleta", "servilleta")
            ]),
        new("relleno-jamon-tomate", "Relleno de jamón con tomate",
            Pasos:
            [
                ("abrir", "Abrir el mollete"),
                ("tostar", "Tostar el pan y echar el aceite"),
                ("tomate", "Poner el tomate y la sal"),
                ("poner", "Poner el jamón"),
                ("servir", "Servir en la bandeja con patatas")
            ],
            Ingredientes:
            [
                new("mollete", "mollete"), new("tomate", "tomate"), new("sal", "sal"), new("jamon", "jamon"),
                new("aceite", "aceite"), new("patatas", "patatas")
            ],
            Utensilios:
            [
                new("cuchilloMesa", "cuchillo de mesa"), new("sierra", "cuchillo de sierra"), new("tostador", "tostador"),
                new("cuchara", "cuchara"), new("bandeja", "bandeja"), new("mantel", "mantel"), new("servilleta", "servilleta")
            ]),
        new("relleno-york-queso", "Relleno de york y queso",
            Pasos:
            [
                ("abrir", "Abrir el mollete"),
                ("tostar", "Tostar el pan y echar el aceite"),
                ("poner", "Poner el york y el queso"),
                ("fundir", "Fundir el queso en el tostador"),
                ("servir", "Servir en la bandeja con patatas")
            ],
            Ingredientes: [new("mollete", "mollete"), new("york", "york"), new("queso", "queso"), new("aceite", "aceite"), new("patatas", "patatas")],
            Utensilios: [new("cuchilloMesa", "cuchillo de mesa"), new("sierra", "cuchillo de sierra"), new("tostador", "tostador"), new("bandeja", "bandeja"), new("mantel", "mantel"), new("servilleta", "servilleta")]),
        new("relleno-pavo-queso", "Relleno de pavo y queso crema",
            Pasos:
            [
                ("abrir", "Abrir el mollete"),
                ("tostar", "Tostar el pan y echar el aceite"),
                ("untar", "Untar el queso y poner la sal"),
                ("poner", "Poner el pavo"),
                ("servir", "Servir en la bandeja con patatas")
            ],
            Ingredientes: [new("mollete", "mollete"), new("pavo", "pavo"), new("crema", "queso"), new("sal", "sal"), new("aceite", "aceite"), new("patatas", "patatas")],
            Utensilios: [new("cuchilloMesa", "cuchillo de mesa"), new("sierra", "cuchillo de sierra"), new("tostador", "tostador"), new("bandeja", "bandeja"), new("mantel", "mantel"), new("servilleta", "servilleta"), new("untador", "punta redonda")]),
        new("relleno-salmon-queso", "Relleno de salmón y queso crema",
            Pasos:
            [
                ("abrir", "Abrir el mollete"),
                ("tostar", "Tostar el pan y echar el aceite"),
                ("untar", "Untar el queso y poner la sal"),
                ("poner", "Poner el salmón"),
                ("servir", "Servir en la bandeja con patatas")
            ],
            Ingredientes: [new("mollete", "mollete"), new("salmon", "salmon"), new("crema", "queso"), new("sal", "sal"), new("aceite", "aceite"), new("patatas", "patatas")],
            Utensilios: [new("cuchilloMesa", "cuchillo de mesa"), new("sierra", "cuchillo de sierra"), new("tostador", "tostador"), new("bandeja", "bandeja"), new("mantel", "mantel"), new("servilleta", "servilleta"), new("untador", "punta redonda")]),
        new("relleno-caprese", "Relleno caprese",
            Pasos:
            [
                ("abrir", "Abrir el mollete"),
                ("tostar", "Tostar el pan y echar el aceite"),
                ("queso", "Poner el queso en las dos mitades"),
                ("fundir", "Fundir el queso en el tostador"),
                ("rellenar", "Poner el tomate, la rúcula y el pesto"),
                ("servir", "Servir en la bandeja con patatas")
            ],
            Ingredientes: [new("mollete", "mollete"), new("aceite", "aceite"), new("queso", "queso"), new("tomate", "tomate"), new("rucula", "rucula"), new("pesto", "pesto"), new("patatas", "patatas")],
            Utensilios: [new("cuchilloMesa", "cuchillo de mesa"), new("sierra", "cuchillo de sierra"), new("tostador", "tostador"), new("bandeja", "bandeja"), new("mantel", "mantel"), new("servilleta", "servilleta")]),
        new("relleno-atun-mayonesa", "Relleno de atún con mayonesa",
            Pasos:
            [
                ("abrir", "Abrir el mollete"),
                ("tostar", "Tostar el pan y echar el aceite"),
                ("mezclar", "Mezclar el atún con la mayonesa"),
                ("untar", "Untar la mitad de la mezcla"),
                ("servir", "Servir en la bandeja con patatas")
            ],
            Ingredientes: [new("mollete", "mollete"), new("atun", "atun"), new("mayonesa", "mayonesa"), new("aceite", "aceite"), new("patatas", "patatas")],
            Utensilios: [new("cuchilloMesa", "cuchillo de mesa"), new("sierra", "cuchillo de sierra"), new("tostador", "tostador"), new("bandeja", "bandeja"), new("mantel", "mantel"), new("servilleta", "servilleta"), new("cuchara", "cuchara"), new("untador", "punta redonda"), new("bol", "bol")]),
        new("croissant-mixto", "Croissant mixto",
            Pasos:
            [
                ("abrir", "Abrir el croissant"),
                ("tostar", "Tostar el croissant"),
                ("poner", "Poner el york y el queso"),
                ("calentar", "Calentar un poco en la salamandra"),
                ("servir", "Servir en la bandeja con patatas")
            ],
            Ingredientes: [new("croissant", "croissant", "croissants"), new("york", "york"), new("queso", "queso"), new("patatas", "patatas")],
            Utensilios: [new("cuchilloMesa", "cuchillo de mesa"), new("sierra", "cuchillo de sierra"), new("bandeja", "bandeja"), new("mantel", "mantel"), new("servilleta", "servilleta"), new("tenedor", "tenedor"), new("salamandra", "salamandra")]),
        new("croissant-plancha", "Croissant a la plancha",
            Pasos:
            [
                ("abrir", "Abrir el croissant"),
                ("dorar", "Dorar en la salamandra"),
                ("servir", "Servir con la mantequilla y la mermelada")
            ],
            Ingredientes: [new("croissant", "croissant", "croissants"), new("mantequilla", "mantequilla"), new("mermelada", "mermelada")],
            Utensilios: [new("cuchilloMesa", "cuchillo de mesa"), new("sierra", "cuchillo de sierra"), new("bandeja", "bandeja"), new("mantel", "mantel"), new("servilleta", "servilleta"), new("tenedor", "tenedor"), new("salamandra", "salamandra")]),
        new("croissant-cheesegg", "Cheesegg",
            Pasos:
            [
                ("abrir", "Calentar el grill y abrir los croissants"),
                ("queso", "Cortar y poner el queso"),
                ("grill", "Enfrentar los croissants y aplastarlos en el grill"),
                ("huevo", "Hacer el huevo en el microondas"),
                ("montar", "Repartir el aguacate y poner el huevo"),
                ("alinar", "Echar la salsa Bombay, el tajín y el sésamo"),
                ("emplatar", "Pasar al plato negro")
            ],
            Ingredientes:
            [
                new("croissant", "croissant", "croissants"), new("queso", "queso"), new("aguacate", "aguacate"), new("huevo", "huevo"), new("sal", "sal"),
                new("salsa", "salsa"), new("tajin", "tajin"), new("sesamo", "sesamo")
            ],
            Utensilios:
            [
                new("grill", "grill"), new("sierra", "cuchillo de sierra"), new("recipiente", "recipiente"), new("microondas", "microondas"),
                new("untador", "punta redonda"), new("plato", "plato")
            ]),
        new("carrot-cake", "Carrot cake",
            Pasos:
            [
                ("encender", "Encender el horno"),
                ("engrasar", "Preparar el molde"),
                ("rallar", "Rallar la zanahoria"),
                ("llenar-vaso", "Preparar el vaso de aceite"),
                ("batir-masa", "Batir huevos y azúcar"),
                ("echar-vaso", "Echar el vaso de aceite"),
                ("tamizar", "Colar la harina y mezclar a mano"),
                ("zanahoria", "Añadir la zanahoria"),
                ("frutos", "Añadir pasas y nueces"),
                ("llenar", "Llenar el molde"),
                ("hornear", "Hornear"),
                ("pinchar", "Pinchar con el palillo"),
                ("enfriar", "Desmoldar y enfriar"),
                ("batir-crema", "Batir la crema"),
                ("cortar", "Cortar en dos capas"),
                ("montar", "Rellenar, cubrir y decorar"),
                ("servir", "Servir una porción")
            ],
            Ingredientes:
            [
                new("queso", "queso") { Aparte = true },
                new("glas", "azucar para la crema", "azucar glas") { Aparte = true },
                new("naranja", "naranja crema", "naranja para la crema") { Aparte = true },
                new("mitades", "nueces para decorar") { Aparte = true },
                new("zanahoria", "zanahoria"), new("harina", "harina"), new("azucar", "azucar"),
                new("huevos", "huevo"), new("aceite", "aceite"), new("vainilla", "vainilla"),
                new("naranja", "naranja"), new("levadura", "levadura"), new("canela", "canela"),
                new("sal", "sal"), new("pasas", "pasa"), new("nueces", "nuez", "nueces")
            ],
            Utensilios:
            [
                new("bascula", "bascula"), new("bol", "bol"), new("batidora", "batidora"), new("espatula", "espatula"),
                new("ralladorE", "rallador electrico"), new("rallador", "rallador"), new("colador", "colador"),
                new("molde", "molde"), new("pincel", "pincel"), new("guante", "guante"),
                new("palillos", "palillo"), new("cuchillo", "cuchillo"), new("bandeja", "bandeja"),
                new("mantel", "mantel"), new("servilleta", "servilleta"), new("tenedor", "tenedor")
            ])
        {
            TituloAparte = "Crema y decoración"
        },
        new("lemon-pie", "Lemon pie",
            Pasos:
            [
                ("hornear-bases", "Hornear las tartaletas"),
                ("limones", "Rallar y exprimir los limones"),
                ("separar", "Separar claras y yemas"),
                ("batir-yemas", "Batir yemas y leche condensada"),
                ("echar-limon", "Añadir el limón"),
                ("repartir", "Repartir la crema"),
                ("montar-claras", "Montar las claras"),
                ("echar-azucar", "Echar el azúcar en lluvia"),
                ("voltear", "Dar la vuelta al bol"),
                ("decorar", "Decorar con la manga"),
                ("dorar", "Dorar el merengue"),
                ("servir", "Servir en la bandeja")
            ],
            Ingredientes:
            [
                new("tartaletas", "tartaleta"), new("leche", "leche"), new("huevos", "huevo"),
                new("azucar", "azucar"), new("limones", "limon")
            ],
            Utensilios:
            [
                new("cuchilloMesa", "cuchillo de mesa"),
                new("rallador", "rallador"), new("exprimidor", "exprimidor"), new("bascula", "bascula"),
                new("bol", "bol"), new("batidora", "batidora"), new("jarra", "jarra"), new("manga", "manga"),
                new("bandeja", "bandeja"), new("mantel", "mantel"),
                new("servilleta", "servilleta"), new("tenedor", "tenedor")
            ]),
        new("cheesecake", "Cheesecake",
            Pasos:
            [
                ("encender", "Encender el horno"),
                ("triturar", "Triturar las galletas"),
                ("base", "Hacer la base en el molde"),
                ("congelar", "Congelar la base"),
                ("crema", "Mezclar la crema y los huevos"),
                ("hornear", "Llenar el molde y hornear"),
                ("enfriar", "Dejar enfriar la tarta"),
                ("dulce", "Calentar el dulce de leche"),
                ("cubrir", "Cubrir con el dulce de leche"),
                ("servir", "Servir una porción")
            ],
            Ingredientes:
            [
                new("galletas", "galleta"), new("mantequilla", "mantequilla"), new("queso", "queso"),
                new("vainilla", "vainilla"), new("nata", "nata"), new("dulce", "dulce"), new("condensada", "leche"), new("huevos", "huevo")
            ],
            Utensilios:
            [
                new("trituradora", "trituradora"), new("molde", "molde"), new("micro", "microondas"), new("cuchara", "cuchara"), new("papel", "papel"), new("bol", "bol"),
                new("varillas", "varilla"), new("espatula", "espatula"), new("bascula", "bascula"), new("guante", "guante"),
                new("bandeja", "bandeja"), new("mantel", "mantel"),
                new("servilleta", "servilleta"), new("tenedor", "tenedor")
            ]),
        new("negro-borracho", "Negro borracho",
            Pasos:
            [
                ("engrasar", "Preparar el molde"),
                ("huevos", "Batir huevos y azúcar"),
                ("aceite", "Añadir aceite y yogur"),
                ("harina", "Añadir la harina y el chocolate"),
                ("hornear", "Llenar el molde y hornear"),
                ("almibar", "Hacer el almíbar"),
                ("mojar", "Abrir y mojar el bizcocho"),
                ("dulce", "Calentar el dulce de leche"),
                ("montar", "Rellenar y decorar"),
                ("servir", "Servir una porción")
            ],
            Ingredientes:
            [
                new("glas", "azucar glas") { Aparte = true }, new("azucar", "azucar para el almibar") { Aparte = true }, new("brandy", "brandy") { Aparte = true },
                new("agua", "agua") { Aparte = true }, new("dulce", "dulce") { Aparte = true }, new("chocolate", "chocolate"),
                new("harina", "harina"), new("levadura", "levadura"), new("sal", "sal"),
                new("aceite", "aceite"), new("yogur", "yogur"), new("huevos", "huevo"),
                new("azucar", "azucar"), new("mantequilla", "mantequilla")
            ],
            Utensilios:
            [
                new("cuchilloMesa", "cuchillo de mesa"),
                new("bol", "bol"), new("batidora", "batidora"), new("molde", "molde"), new("pincel", "pincel"),
                new("colador", "colador"), new("vasito", "vaso"), new("micro", "microondas"), new("cuchillo", "cuchillo"),
                new("espatula", "espatula"), new("bascula", "bascula"),
                new("bandeja", "bandeja"), new("mantel", "mantel"),
                new("servilleta", "servilleta"), new("tenedor", "tenedor")
            ])
        {
            TituloAparte = "Relleno y decoración"
        },
        new("cookie-bizcocho", "Cookie bizcocho",
            Pasos:
            [
                ("engrasar", "Preparar el molde rectangular"),
                ("cortar", "Cortar el chocolate"),
                ("huevos", "Batir huevos y azúcar"),
                ("aceite", "Añadir aceite, vainilla y yogur"),
                ("harina", "Añadir la harina"),
                ("chocolate", "Mezclar el chocolate"),
                ("hornear", "Llenar el molde y hornear"),
                ("servir", "Servir una rebanada")
            ],
            Ingredientes:
            [
                new("harina", "harina"), new("levadura", "levadura"), new("sal", "sal"),
                new("aceite", "aceite"), new("vainilla", "vainilla"), new("yogur", "yogur"),
                new("azucar", "azucar"), new("huevos", "huevo"), new("chocolate", "chocolate")
            ],
            Utensilios:
            [
                new("cuchilloMesa", "cuchillo de mesa"),
                new("bol", "bol"), new("batidora", "batidora"), new("molde", "molde"), new("pincel", "pincel"),
                new("cuchillo", "cuchillo"), new("bascula", "bascula"),
                new("bandeja", "bandeja"), new("mantel", "mantel"),
                new("servilleta", "servilleta"), new("tenedor", "tenedor")
            ]),
        new("juan-limon", "Juan de limón",
            Pasos:
            [
                ("engrasar", "Preparar el molde rectangular"),
                ("limones", "Rallar, exprimir y guardar en frío"),
                ("huevos", "Batir huevos, azúcar, aceite y leche condensada"),
                ("harina", "Añadir la harina, la amapola y el limón"),
                ("hornear", "Llenar el molde y hornear"),
                ("glaseado", "Hacer el glaseado"),
                ("cubrir", "Cubrir y decorar con amapola"),
                ("servir", "Servir una rebanada")
            ],
            Ingredientes:
            [
                new("glas", "azucar glas") { Aparte = true }, new("amapola", "amapola para decorar") { Aparte = true },
                new("limones", "limones"), new("zumo", "zumo") { Aparte = true },
                new("harina", "harina"), new("amapola", "amapola"), new("levadura", "levadura"), new("sal", "sal"),
                new("aceite", "aceite"), new("leche", "leche condensada"), new("huevos", "huevo"),
                new("azucar", "azucar"), new("mantequilla", "mantequilla")
            ],
            Utensilios:
            [
                new("cuchilloMesa", "cuchillo de mesa"),
                new("bol", "bol"), new("batidora", "batidora"), new("molde", "molde"), new("pincel", "pincel"),
                new("rallador", "rallador"), new("exprimidor", "exprimidor"), new("bascula", "bascula"),
                new("bandeja", "bandeja"), new("mantel", "mantel"),
                new("servilleta", "servilleta"), new("tenedor", "tenedor")
            ])
        {
            TituloAparte = "Cobertura"
        },
        new("banana-bread", "Banana bread",
            Pasos:
            [
                ("engrasar", "Preparar el molde rectangular"),
                ("remojo", "Poner el lino en remojo"),
                ("platanos", "Pisar los plátanos y dejarlos reposar con el azúcar"),
                ("semillas", "Añadir el lino, el aceite y la vainilla"),
                ("harina", "Añadir la harina, las semillas y las nueces"),
                ("molde", "Llenar el molde y decorar"),
                ("hornear", "Hornear"),
                ("servir", "Servir una rebanada")
            ],
            Ingredientes:
            [
                new("amapola", "amapola para decorar") { Aparte = true }, new("picadas", "nueces para decorar") { Aparte = true },
                new("platanos", "platano"), new("moreno", "azucar moreno"), new("lino", "lino"),
                new("aceite", "aceite"), new("vainilla", "vainilla"), new("harina", "harina"), new("canela", "canela"),
                new("amapola", "amapola"), new("avena", "avena"), new("levadura", "levadura"), new("sal", "sal"),
                new("nueces", "nueces")
            ],
            Utensilios:
            [
                new("cuchilloMesa", "cuchillo de mesa"),
                new("bol", "bol"), new("plato", "plato"), new("batidora", "batidora"), new("varillas", "varilla"), new("molde", "molde"),
                new("pincel", "pincel"), new("colador", "colador"), new("bascula", "bascula"),
                new("bandeja", "bandeja"), new("mantel", "mantel"),
                new("servilleta", "servilleta"), new("tenedor", "tenedor")
            ])
        {
            TituloAparte = "Para decorar"
        },
        new("cinnamon-roll", "Cinnamon roll",
            Pasos:
            [
                ("seco", "Juntar las harinas, el azúcar y la sal"),
                ("levadura", "Deshacer la levadura con la leche"),
                ("mantequilla", "Añadir la mantequilla y los huevos"),
                ("amasar", "Amasar en la mesa con harina"),
                ("reposar", "Dejar que la masa suba y a la nevera"),
                ("atemperar", "Sacar la masa de la nevera"),
                ("manzanas", "Rallar y secar las manzanas"),
                ("estirar", "Quitar el aire y estirar"),
                ("rellenar", "Poner el relleno"),
                ("enrollar", "Enrollar y cortar"),
                ("congelar", "Pintar, filmar y congelar"),
                ("hornear", "Descongelar y hornear"),
                ("crema", "Batir la crema"),
                ("calentar", "Quitar el film y calentar"),
                ("servir", "Decorar y servir")
            ],
            Ingredientes:
            [
                new("pomada", "mantequilla para el relleno") { Aparte = true }, new("chai", "sirope de chai", "saborizante de chai") { Aparte = true },
                new("panela", "panela") { Aparte = true }, new("canela", "canela") { Aparte = true },
                new("manzanas", "manzana") { Aparte = true }, new("huevo", "huevo para pintar") { Aparte = true },
                new("queso", "queso") { Aparte = true }, new("azucar", "azucar para la crema") { Aparte = true },
                new("galleta", "sirope de galleta", "saborizante de galleta") { Aparte = true },
                new("fuerza", "harina de fuerza"), new("trigo", "harina"), new("azucar", "azucar"), new("sal", "sal"),
                new("leche", "leche"), new("vainilla", "vainilla"), new("levadura", "levadura"),
                new("pomada", "mantequilla"), new("huevos", "huevo"), new("aceite", "aceite")
            ],
            Utensilios:
            [
                new("cuchilloMesa", "cuchillo de mesa"), new("bandejaHorno", "bandejas metalicas"), new("mantel", "mantel"),
                new("bol", "bol"), new("jarra", "jarra"), new("bascula", "bascula"), new("espatula", "espatula"),
                new("rodillo", "rodillo"), new("film", "film"), new("rallador", "rallador"), new("papel", "papel"),
                new("micro", "microondas"), new("brocha", "brocha"), new("colador", "colador"), new("cuchillo", "cuchillo"),
                new("batidora", "batidora"), new("manga", "manga"), new("bandeja", "bandeja"),
                new("servilleta", "servilleta"), new("tenedor", "tenedor")
            ])
        {
            TituloAparte = "Relleno y crema"
        },
        new("milkshake", "Milkshake",
            Pasos:
            [
                ("helado", "Echar el helado y el saborizante"),
                ("batir", "Batir un minuto"),
                ("llenar", "Pintar el vaso y llenarlo"),
                ("nata", "Poner la nata y el cacao"),
                ("servir", "Poner pajita y cuchara")
            ],
            Ingredientes:
            [
                new("helado", "helado"), new("chocolate", "sirope de chocolate"), new("sirope", "sirope", "saborizante") { ConCantidad = true },
                new("nata", "nata"), new("cacao", "cacao")
            ],
            Utensilios:
            [
                new("medidor", "medidor", "chupito"), new("copa", "vaso del batidor", "vaso de acero"), new("batidor", "batidor"), new("vaso", "vaso"),
                new("pajita", "pajita"), new("cuchara", "cuchara")
            ]),
        new("smoothie", "Smoothie",
            Pasos:
            [
                ("batir", "Echar el zumo y la fruta, y batir"),
                ("servir", "Servir en vaso frío con pajita")
            ],
            Ingredientes: [new("zumo", "zumo") { ConCantidad = true }, new("fruta", "fruta")],
            Utensilios:
            [
                new("jarra", "jarra"), new("licuadora", "blendtec", "licuadora"),
                new("vaso", "vaso"), new("pajita", "pajita")
            ]),
        new("ice-capuchino", "Ice capuchino",
            Pasos:
            [
                ("batir", "Echar todo en la jarra y batir"),
                ("servir", "Pintar la copa, llenarla y decorar")
            ],
            Ingredientes:
            [
                new("hielo", "hielo"), new("azucar", "azucar"), new("chocolate", "sirope de chocolate", "saborizante de chocolate") { ConCantidad = true },
                new("cafe", "cafe") { ConCantidad = true },
                new("leche", "leche") { ConCantidad = true }, new("cacao", "cacao")
            ],
            Utensilios:
            [
                new("jarra", "jarra"), new("batidora", "blendtec", "licuadora"), new("medidor", "medidor", "chupito"),
                new("cuchara", "cuchara"), new("copa", "copa"), new("pajita", "pajita")
            ]),
        new("frappe-latte", "Frappe latte",
            Pasos:
            [
                ("batir", "Juntar todo en la jarra y batir"),
                ("servir", "Servir en vaso frío con pajita")
            ],
            Ingredientes:
            [
                new("cafe", "cafe", "espresso") { ConCantidad = true }, new("leche", "leche") { ConCantidad = true },
                new("hielo", "hielo"), new("azucar", "azucar")
            ],
            Utensilios:
            [
                new("jarra", "jarra"), new("batidora", "blendtec", "licuadora"), new("mezcla", "mezclar"),
                new("medidor", "medidor", "chupito"), new("cuchara", "cuchara"), new("vaso", "vaso"), new("pajita", "pajita")
            ]),
        new("chai-latte-frio", "Chai latte frío",
            Pasos:
            [
                ("batir", "Echar todo en la jarra y batir"),
                ("servir", "Llenar la copa y decorar")
            ],
            Ingredientes:
            [
                new("hielo", "hielo"), new("azucar", "azucar"), new("sirope", "sirope", "saborizante"),
                new("leche", "leche") { ConCantidad = true }, new("canela", "canela")
            ],
            Utensilios:
            [
                new("jarra", "jarra"), new("batidora", "blendtec", "licuadora"), new("cuchara", "cuchara"),
                new("copa", "copa"), new("pajita", "pajita")
            ]),
        new("ice-latte", "Ice latte",
            Pasos:
            [
                ("hielos", "Poner los hielos y la leche"),
                ("servir", "Verter el doble espresso y poner la pajita")
            ],
            Ingredientes:
            [
                new("hielo", "hielo"), new("leche", "leche"), new("cafe", "espresso", "cafe") { ConCantidad = true }
            ],
            Utensilios: [new("vaso", "vaso"), new("medidor", "medidor"), new("pajita", "pajita")]),
        new("colacao-frio", "Colacao frío",
            Pasos:
            [
                ("batir", "Echar todo en la jarra y batir"),
                ("servir", "Servir en vaso frío con pajita")
            ],
            Ingredientes:
            [
                new("leche", "leche") { ConCantidad = true }, new("colacao", "colacao"), new("azucar", "azucar")
            ],
            Utensilios:
            [
                new("jarra", "jarra"), new("batidora", "blendtec", "licuadora"), new("cuchara", "cuchara"), new("vaso", "vaso"), new("pajita", "pajita")
            ]),
        new("matchashake", "Matchashake",
            Pasos:
            [
                ("batir", "Echar todo en la jarra y batir"),
                ("servir", "Servir en vaso frío con pajita")
            ],
            Ingredientes:
            [
                new("helado", "helado"), new("sirope", "sirope", "saborizante") { ConCantidad = true }, new("leche", "leche") { ConCantidad = true }
            ],
            Utensilios:
            [
                new("jarra", "jarra"), new("batidora", "blendtec", "licuadora"),
                new("medidor", "medidor"), new("vaso", "vaso"), new("pajita", "pajita")
            ]),
        new("ice-caramel-latte", "Ice caramel latte",
            Pasos:
            [
                ("mezclar", "Mezclar la leche con el saborizante"),
                ("servir", "Llenar el vaso y poner la pajita")
            ],
            Ingredientes:
            [
                new("hielo", "hielo"), new("leche", "leche"),
                new("sirope", "sirope", "saborizante") { ConCantidad = true }, new("cafe", "espresso", "cafe") { ConCantidad = true }
            ],
            Utensilios:
            [
                new("mezcla", "mezclar"), new("medidor", "medidor"), new("cuchara", "cuchara"), new("vaso", "vaso"), new("pajita", "pajita")
            ]),
        new("espresso-tonic", "Espresso tonic",
            Pasos:
            [
                ("llenar", "Poner los hielos, la tónica y la naranja"),
                ("servir", "Verter el doble espresso y poner la pajita")
            ],
            Ingredientes:
            [
                new("hielo", "hielo"), new("tonica", "tonica"), new("naranja", "naranja"),
                new("cafe", "espresso", "cafe") { ConCantidad = true }
            ],
            Utensilios:
            [
                new("vaso", "vaso"), new("medidor", "medidor"), new("pajita", "pajita")
            ]),
        new("shakerato", "Shakerato",
            Pasos:
            [
                ("batir", "Echar todo en la jarra y batir"),
                ("servir", "Llenar el vaso y decorar")
            ],
            Ingredientes:
            [
                new("hielo", "hielo"), new("azucar", "azucar"),
                new("cafe", "espresso", "cafe") { ConCantidad = true }, new("cacao", "cacao")
            ],
            Utensilios:
            [
                new("jarra", "jarra"), new("batidora", "blendtec", "licuadora"), new("medidor", "medidor"),
                new("cuchara", "cuchara"), new("vaso", "vaso"), new("pajita", "pajita")
            ]),
        new("ice-choco", "Ice choco",
            Pasos:
            [
                ("fundir", "Fundir el chocolate en el bol"),
                ("servir", "Llenar el vaso y poner la pajita")
            ],
            Ingredientes:
            [
                new("hielo", "hielo"), new("chocolate", "chocolate") { ConCantidad = true },
                new("agua", "agua") { ConCantidad = true }, new("leche", "leche")
            ],
            Utensilios:
            [
                new("vaso", "vaso"), new("bol", "bol"), new("batidor", "batidor"),
                new("bascula", "bascula"), new("pajita", "pajita")
            ])
    ];

    public static IReadOnlyList<AnimacionDePaso> Todas { get; } =
    [
        .. Recetas.SelectMany(r => r.Pasos.Select(p => new AnimacionDePaso($"{r.Clave}/{p.Clave}", $"{r.Nombre}: {p.Nombre}")))
    ];

    public static bool Existe(string? clave) => Todas.Any(a => a.Clave == clave);

    public static string? Nombre(string? clave) => Todas.FirstOrDefault(a => a.Clave == clave)?.Nombre;

    /// <summary>De "ice-matcha/batir" saca "ice-matcha". Null si la animación no existe.</summary>
    public static string? RecetaDe(string? clave) => Existe(clave) ? clave!.Split('/')[0] : null;

    public static string? DibujoIngrediente(string? receta, string nombre) =>
        Buscar(receta, nombre, r => r.Ingredientes) is { } dibujo ? $"{receta}/{dibujo.Clave}" : null;

    public static string? DibujoUtensilio(string? receta, string nombre) =>
        Buscar(receta, nombre, r => r.Utensilios) is { } dibujo ? $"{receta}/{dibujo.Clave}" : null;

    /// <summary>Título de la sección de los ingredientes que van aparte. Null si la receta no tiene.</summary>
    public static string? TituloAparte(string? receta) =>
        Recetas.FirstOrDefault(r => r.Clave == receta)?.TituloAparte;

    /// <summary>Si el ingrediente es de la crema, el relleno o la decoración, para ponerlo abajo, en su sección.</summary>
    public static bool VaAparte(string? receta, string nombre) =>
        Buscar(receta, nombre, r => r.Ingredientes)?.Aparte == true;

    public static bool EnseñaCantidad(string? receta, string nombre) =>
        Buscar(receta, nombre, r => r.Ingredientes)?.ConCantidad == true;

    /// <summary>Todos los dibujos sueltos, como "ice-matcha/hielo".</summary>
    public static IEnumerable<string> Dibujos =>
        Recetas.SelectMany(r => r.Ingredientes.Concat(r.Utensilios).Select(d => $"{r.Clave}/{d.Clave}")).Distinct();

    private static Dibujo? Buscar(string? receta, string nombre, Func<Receta, Dibujo[]> lista)
    {
        if (Recetas.FirstOrDefault(r => r.Clave == receta) is not { } encontrada)
            return null;

        var texto = $" {Normalizar(nombre)} ";
        return lista(encontrada).FirstOrDefault(d => d.Palabras.Any(p =>
            texto.Contains($" {p} ") || texto.Contains($" {p}s ") || texto.Contains($" {p}es ")));
    }

    // "Báscula  Digital" -> "bascula digital"
    internal static string Normalizar(string texto)
    {
        var letras = texto.Normalize(NormalizationForm.FormD)
            .Where(c => CharUnicodeInfo.GetUnicodeCategory(c) != UnicodeCategory.NonSpacingMark)
            .Select(c => char.IsLetterOrDigit(c) ? char.ToLowerInvariant(c) : ' ');
        return string.Join(' ', string.Concat(letras).Split(' ', StringSplitOptions.RemoveEmptyEntries));
    }
}
