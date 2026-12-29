// El producto servido, quieto: la última imagen de su animación de presentación.
// <svg data-presentacion="presentacion-platos/aguacate">
export async function presentar(caja) {
    await Promise.all([...caja.querySelectorAll('svg[data-presentacion]')].map(async svg => {
        const [archivo, nombre] = svg.dataset.presentacion.split('/');
        const paso = (await import(`./animaciones/${archivo}.js`)).pasos[nombre];
        svg.setAttribute('viewBox', paso.caja);
        svg.innerHTML = paso.f(paso.quieto, paso.quieto * paso.seg);
    }));
}
