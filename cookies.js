/* Aviso de cookies (Ley 21.719): Google Analytics se carga solo si la persona acepta. */
(function () {
  var ID = 'G-LCTC01T2HH', CLAVE = 'fp-cookies', memoria = '', cargado = false;
  window.dataLayer = window.dataLayer || [];
  function leer() { try { return localStorage.getItem(CLAVE) || memoria; } catch (e) { return memoria; } }
  window.gtag = function () { if (leer() === 'aceptadas') window.dataLayer.push(arguments); };

  function cargar() {
    window['ga-disable-' + ID] = false;
    if (cargado) return;
    cargado = true;
    var s = document.createElement('script');
    s.async = true; s.src = 'https://www.googletagmanager.com/gtag/js?id=' + ID;
    document.head.appendChild(s);
    window.gtag('js', new Date());
    window.gtag('config', ID);
  }
  function borrar() {
    window['ga-disable-' + ID] = true;
    document.cookie.split(';').forEach(function (c) {
      var n = c.split('=')[0].trim();
      if (n.indexOf('_ga') !== 0) return;
      ['', '; domain=.flexpoint.cl', '; domain=' + location.hostname].forEach(function (d) {
        document.cookie = n + '=; Max-Age=0; path=/' + d;
      });
    });
  }
  function decidir(valor) {
    memoria = valor;
    try { localStorage.setItem(CLAVE, valor); } catch (e) {}
    ocultar();
    if (valor === 'aceptadas') cargar(); else borrar();
  }
  function ocultar() {
    var b = document.getElementById('avisoCookies');
    if (b) b.remove();
    document.documentElement.style.setProperty('--alto-cookies', '0px');
  }
  function mostrar() {
    if (document.getElementById('avisoCookies')) return;
    var en = false; try { en = localStorage.getItem('fp-lang') === 'en'; } catch (e) {}
    var b = document.createElement('div');
    b.id = 'avisoCookies'; b.setAttribute('role', 'region'); b.setAttribute('aria-label', 'Cookies');
    b.innerHTML = '<p>' + (en ? 'We use Google Analytics cookies to measure visits, only if you accept.' : 'Usamos cookies de Google Analytics para medir las visitas, solo si usted acepta.') +
      ' <a href="/privacidad.html#cookies">' + (en ? 'More information' : 'Más información') + '</a></p>' +
      '<div><button type="button" data-v="rechazadas">' + (en ? 'Reject' : 'Rechazar') + '</button>' +
      '<button type="button" data-v="aceptadas">' + (en ? 'Accept' : 'Aceptar') + '</button></div>';
    b.addEventListener('click', function (e) { var v = e.target.getAttribute('data-v'); if (v) decidir(v); });
    document.body.appendChild(b);
    document.documentElement.style.setProperty('--alto-cookies', b.offsetHeight + 'px');
  }

  var estilo = document.createElement('style');
  estilo.textContent = '#avisoCookies{position:fixed;left:0;right:0;bottom:0;z-index:70;display:flex;flex-wrap:wrap;gap:.75rem 1.5rem;align-items:center;justify-content:center;padding:.8rem 1rem;background:#171A17;color:#F1F1EC;font:400 .85rem/1.4 system-ui,sans-serif}' +
    '#avisoCookies p{margin:0;color:inherit;font-size:inherit}#avisoCookies a{color:#7FC4A9}#avisoCookies div{display:flex;gap:.6rem}' +
    '#avisoCookies button{min-height:44px;min-width:110px;border:1px solid #F1F1EC;background:transparent;color:#F1F1EC;font:600 .8rem system-ui,sans-serif;cursor:pointer}';
  document.head.appendChild(estilo);

  window.cambiarCookies = mostrar;
  if (leer() === 'aceptadas') cargar();
  document.addEventListener('DOMContentLoaded', function () { if (!leer()) mostrar(); });
})();
