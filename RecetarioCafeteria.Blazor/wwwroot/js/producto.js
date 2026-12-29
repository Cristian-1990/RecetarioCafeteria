// El producto servido, quieto: la última imagen de su animación de presentación.
// <svg data-presentacion="presentacion-platos/aguacate">

// De pie en la barra va recortado: sin el aire de alrededor ni los cubiertos
const EN_LA_BARRA = {
    'presentacion-bebidas': '190 -5 240 455', 'presentacion-platos': '14 64 532 532',
    'presentacion-bebidas/smoothie': '120 -5 345 457' // Son cuatro vasos
};

export async function presentar(caja) {
    await Promise.all([...caja.querySelectorAll('svg[data-presentacion]')].map(async svg => {
        const [archivo, nombre] = svg.dataset.presentacion.split('/');
        const paso = (await import(`./animaciones/${archivo}.js`)).pasos[nombre];
        svg.setAttribute('viewBox', 'enLaBarra' in svg.dataset ? EN_LA_BARRA[svg.dataset.presentacion] ?? EN_LA_BARRA[archivo] ?? paso.caja : paso.caja);
        svg.innerHTML = paso.f(paso.quieto, paso.quieto * paso.seg);
    }));
}
