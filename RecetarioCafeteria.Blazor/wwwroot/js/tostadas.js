// Lo que el juego de tostadas necesita del navegador: sonido, vibración y saber si se ha dejado de mirar.
// Las reglas y el tiempo están en el servidor (PartidaTostadas).
const TONOS = { Nueva: [660, .08], Bien: [880, .1], Mal: [150, .25] };
const CADA = 650;

export function preparar(caja, pagina) {
    let audio = null, conSonido = true, reloj = 0;

    // Los móviles solo dejan sonar si el sonido se abre dentro de un toque
    const despertar = () => {
        audio ??= new AudioContext();
        if (audio.state === 'suspended') audio.resume();
    };
    const pausar = () => pagina.invokeMethodAsync('Pausar').catch(() => { });
    const alOcultar = () => { if (document.hidden) pausar(); };

    const vibrar = ms => navigator.vibrate?.(ms);
    function pitar(hercios, segundos) {
        if (!conSonido || !audio) return;
        const tono = audio.createOscillator(), volumen = audio.createGain();
        tono.type = 'square';
        tono.frequency.value = hercios;
        volumen.gain.value = .05;
        tono.connect(volumen).connect(audio.destination);
        tono.start();
        tono.stop(audio.currentTime + segundos);
    }

    caja.addEventListener('click', despertar);
    document.addEventListener('visibilitychange', alOcultar);
    window.addEventListener('blur', pausar);

    return {
        avisar(tipo) {
            if (TONOS[tipo]) pitar(...TONOS[tipo]);
            if (tipo === 'Mal') vibrar(120);
        },
        // 0: callada. 1: pan dorado. 2: a punto de quemarse, más aguda
        alarma(nivel) {
            clearInterval(reloj);
            if (!nivel) return;
            const sonar = () => { pitar(nivel === 1 ? 1000 : 1400, .12); vibrar(60); };
            sonar();
            reloj = setInterval(sonar, CADA);
        },
        sonido(si) { conSonido = si; },
        soltar() {
            clearInterval(reloj);
            document.removeEventListener('visibilitychange', alOcultar);
            window.removeEventListener('blur', pausar);
            audio?.close();
        }
    };
}
