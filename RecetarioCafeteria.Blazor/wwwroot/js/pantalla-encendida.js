// Evita que la tablet apague la pantalla. El navegador solo lo permite con HTTPS (o en localhost);
// si no se puede, no pasa nada: la pantalla se apaga como siempre.
export function encender() {
    let activo = true;
    let bloqueo = null;

    const pedir = async () => {
        if (!activo || bloqueo || document.visibilityState !== 'visible') return;
        try {
            const nuevo = await navigator.wakeLock.request('screen');
            if (!activo) {
                await nuevo.release();
                return;
            }
            bloqueo = nuevo;
            nuevo.addEventListener('release', () => { bloqueo = null; });
        } catch {
            // Sin HTTPS, navegador antiguo o ahorro de batería
        }
    };

    // El navegador lo suelta al cambiar de pestaña o de app: se vuelve a pedir al regresar
    document.addEventListener('visibilitychange', pedir);
    pedir();

    return {
        apagar() {
            activo = false;
            document.removeEventListener('visibilitychange', pedir);
            bloqueo?.release();
        }
    };
}
