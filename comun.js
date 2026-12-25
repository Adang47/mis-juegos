// Récords, logros y modo app. Uso dentro de un juego:
//   Juego.record('id', 'clave', valor, menorEsMejor)
//   Juego.logro('id', 'clave')
const Juego = (() => {
  const CLAVE = 'mis-juegos-datos';
  const raiz = new URL('.', document.currentScript.src).href;
  const leer = () => {
    let d = {};
    try {
      d = JSON.parse(localStorage.getItem(CLAVE)) || {};
      const viejo = +localStorage.getItem('rally-best'); // récord de la versión anterior
      if (viejo && !d.rally) d.rally = { records: { distancia: viejo }, logros: {} };
    } catch (e) {}
    return d;
  };
  const guardar = d => { try { localStorage.setItem(CLAVE, JSON.stringify(d)); } catch (e) {} };
  const de = (d, id) => d[id] || (d[id] = { records: {}, logros: {} });
  function aviso(texto) {
    const a = document.createElement('div');
    a.textContent = texto;
    a.setAttribute('role', 'status');
    a.style.cssText = 'position:fixed;z-index:99;left:50%;translate:-50%;top:calc(12px + env(safe-area-inset-top,0px));background:#222;color:#ffd23f;padding:12px 18px;border-radius:12px;font:700 15px system-ui;width:max-content;max-width:90%;pointer-events:none';
    document.body.append(a);
    setTimeout(() => a.remove(), 2500);
  }
  if ('serviceWorker' in navigator)
    navigator.serviceWorker.register(raiz + 'sw.js', { updateViaCache: 'none' }).catch(() => {});
  navigator.storage?.persist?.();
  return {
    leer,
    record(id, clave, valor, menor) {
      const d = leer(), r = de(d, id).records, antes = r[clave];
      if (antes === undefined || (menor ? valor < antes : valor > antes)) {
        r[clave] = valor; guardar(d); aviso('🏆 ¡Nuevo récord!');
      }
      return r[clave];
    },
    logro(id, clave) {
      const d = leer(), l = de(d, id).logros;
      if (l[clave]) return;
      l[clave] = Date.now(); guardar(d);
      const nombre = self.JUEGOS?.find(j => j.id === id)?.logros[clave];
      aviso('🎖️ Logro: ' + (nombre || clave));
    }
  };
})();
