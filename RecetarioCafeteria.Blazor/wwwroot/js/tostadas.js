// Lo que el juego de tostadas necesita del navegador: sonido, vibración y saber si se ha dejado de mirar.
// Las reglas y el tiempo están en el servidor (PartidaTostadas).
// Cada sonido es una lista de golpes: [hercios, cuándo, cuánto dura, fuerza, timbre]. Un golpe suena de repente y
// se apaga solo, como al tocar madera o metal; un pitido suena igual todo el rato.
const TIMBRES = {
    madera: [[1, 1], [3.9, .25], [9.2, .06]],
    campana: [[1, 1], [2.76, .45], [5.4, .22]],
    sordo: [[1, 1], [1.5, .4]]
};
const SONIDOS = {
    Nueva: [[1568, 0, .9, .12, 'campana']],
    Carta: [[587, 0, .3, .26, 'madera']],
    Bien: [[523, 0, .35, .3, 'madera'], [659, .08, .35, .3, 'madera'], [784, .16, .55, .34, 'madera']],
    Mal: [[196, 0, .22, .5, 'sordo'], [139, .15, .4, .55, 'sordo']]
};
// El timbre de un reloj de cocina: varios golpes muy seguidos
const timbre = hercios => [0, .06, .12, .18].map(cuando => [hercios, cuando, .28, .16, 'campana']);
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
    function tocar(golpes) {
        if (!conSonido || !audio) return;
        for (const [hercios, cuando, dura, fuerza, nombre] of golpes) {
            for (const [veces, parte] of TIMBRES[nombre]) {
                const tono = audio.createOscillator(), volumen = audio.createGain();
                const empieza = audio.currentTime + cuando;
                tono.frequency.value = hercios * veces;
                volumen.gain.setValueAtTime(0, empieza);
                volumen.gain.linearRampToValueAtTime(fuerza * parte, empieza + .005);
                // Lo agudo se apaga antes que lo grave
                volumen.gain.exponentialRampToValueAtTime(.0001, empieza + dura / Math.sqrt(veces));
                tono.connect(volumen).connect(audio.destination);
                tono.start(empieza);
                tono.stop(empieza + dura);
            }
        }
    }

    caja.addEventListener('click', despertar);
    document.addEventListener('visibilitychange', alOcultar);
    window.addEventListener('blur', pausar);

    return {
        avisar(tipo) {
            if (SONIDOS[tipo]) tocar(SONIDOS[tipo]);
            if (tipo === 'Mal') vibrar(120);
        },
        // 0: callada. 1: pan dorado. 2: a punto de quemarse, más aguda
        alarma(nivel) {
            clearInterval(reloj);
            if (!nivel) return;
            const sonar = () => { tocar(timbre(nivel === 1 ? 1175 : 1760)); vibrar(60); };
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
