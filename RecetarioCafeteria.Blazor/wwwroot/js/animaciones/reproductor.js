// Pone en marcha la animación de un paso. El bucle corre entero en el navegador: el servidor solo dice
// qué paso toca. Si la tablet pide menos movimiento, sale una imagen fija y un botón para verla moverse.
const SUELO = '<rect x="-2000" y="450" width="5000" height="600" fill="var(--animacion-suelo, #111)"/>';
const CAJA = '0 0 800 520';
const menosMovimiento = () => matchMedia('(prefers-reduced-motion: reduce)').matches;

// La pausa se mantiene al pasar de paso, pero no al abrir otra receta
let recetaActual = null;
let anda = true;

const cargar = receta => import(`./${receta}.js`);

export function montar(caja) {
    caja.innerHTML = '<svg preserveAspectRatio="xMidYMax meet" role="img"></svg><button type="button"></button>';
    const [svg, boton] = caja.children;
    let paso = null, claveActual = null, segundos = 0, antes = 0, marco = 0;

    const pintar = () => { svg.innerHTML = (paso.caja || caja.dataset.fondo ? '' : SUELO) + paso.f((segundos % paso.seg) / paso.seg, segundos); };

    function bucle(ahora) {
        if (!caja.isConnected) return parar();
        segundos += Math.min(.1, (ahora - antes) / 1000);
        antes = ahora;
        pintar();
        marco = requestAnimationFrame(bucle);
    }

    function seguir() {
        cancelAnimationFrame(marco);
        boton.textContent = anda ? 'Pausar' : 'Ver en movimiento';
        if (!anda || !paso) return;
        antes = performance.now();
        marco = requestAnimationFrame(bucle);
    }

    function parar() {
        cancelAnimationFrame(marco);
        claveActual = paso = null;
        caja.replaceChildren();
    }

    boton.onclick = () => { anda = !anda; seguir(); };

    return {
        async poner(clave) {
            claveActual = clave;
            const [receta, nombre] = clave.split('/');
            const { pasos, fondo } = await cargar(receta);
            // Mientras cargaba se ha pasado a otro paso o se ha salido
            if (claveActual !== clave) return;

            if (receta !== recetaActual) {
                recetaActual = receta;
                anda = !menosMovimiento();
            }
            paso = pasos[nombre];
            segundos = anda ? 0 : paso.quieto * paso.seg;
            // Las recetas pintadas van sobre la mesa de madera del local, sin suelo (AnimacionPaso.razor.css)
            if (fondo) caja.dataset.fondo = fondo;
            else delete caja.dataset.fondo;
            svg.setAttribute('preserveAspectRatio', `xMidY${fondo ? 'Mid' : 'Max'} meet`);
            // Los dibujos vistos desde arriba traen su propia caja y no llevan suelo
            svg.setAttribute('viewBox', paso.caja ?? CAJA);
            svg.setAttribute('aria-label', paso.a);
            pintar();
            seguir();
        },
        parar
    };
}

// Rellena los dibujos de ingredientes y utensilios: <svg data-dibujo="receta/dibujo">
export async function dibujar(caja) {
    await Promise.all([...caja.querySelectorAll('svg[data-dibujo]')].map(async svg => {
        const [receta, nombre] = svg.dataset.dibujo.split('/');
        svg.innerHTML = (await cargar(receta)).dibujos[nombre];
    }));
}

// Sube la tarjeta bajo la cabecera para que el paso entero se vea sin desplazarse
export function alinear(tarjeta) {
    tarjeta.scrollIntoView({ block: 'start', behavior: menosMovimiento() ? 'auto' : 'smooth' });

    // En el móvil no caben todas las partes: se deja a la vista la actual
    const actual = tarjeta.querySelector('[aria-current]');
    if (actual) {
        const partes = actual.parentElement;
        partes.scrollLeft += actual.getBoundingClientRect().left - partes.getBoundingClientRect().left - 60;
    }
}
