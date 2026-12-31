// El producto servido, quieto: la última imagen de su animación de presentación.
// <svg data-presentacion="presentacion-platos/aguacate">

// De pie en la barra va recortado: sin el aire de alrededor ni los cubiertos
const EN_LA_BARRA = {
    'presentacion-bebidas': '190 -5 240 455', 'presentacion-platos': '14 176 548 312',
    'presentacion-platos/cheesegg': '14 64 532 532', // El único que sigue visto desde arriba
    'presentacion-bebidas/smoothie': '120 -5 345 457' // Son cuatro vasos
};

export async function presentar(caja) {
    await Promise.all([...caja.querySelectorAll('svg[data-presentacion]')].map(async svg => {
        const [archivo, nombre] = svg.dataset.presentacion.split('/');
        const { pasos } = await import(`./animaciones/${archivo}.js`), enLaBarra = 'enLaBarra' in svg.dataset;
        // Bizcochos y tartas tienen un dibujo propio para la barra: la pieza entera y una porción
        const paso = enLaBarra && pasos.mostrador || pasos[nombre];
        svg.setAttribute('viewBox', enLaBarra ? EN_LA_BARRA[svg.dataset.presentacion] ?? EN_LA_BARRA[archivo] ?? paso.caja : paso.caja);
        svg.innerHTML = paso.f(paso.quieto, paso.quieto * paso.seg);
    }));
}
