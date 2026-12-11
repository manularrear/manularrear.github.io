// Medición de visitas con Google Analytics. Solo se activa si el visitante acepta.
(function () {
  const ID = "G-MNHS0P6C71";
  const CLAVE = "medicion";
  const enLinea = location.hostname === "manularrear.github.io"; // en pruebas locales no se envía nada
  let activa = false, ultima = "";

  function leer() { try { return localStorage.getItem(CLAVE); } catch (e) { return null; } }
  function guardar(v) { try { localStorage.setItem(CLAVE, v); } catch (e) {} }

  window.dataLayer = window.dataLayer || [];
  function gtag() { window.dataLayer.push(arguments); }

  // Las pestañas del inicio son una sola página: cada una se registra como evento (pestana_publicaciones, etc.)
  function pestana() {
    const s = document.querySelector("section.tab.activo");
    if (!activa || !s || s.id === ultima) return;
    ultima = s.id;
    gtag("event", "pestana_" + s.id);
  }

  function activar() {
    if (activa) return;
    activa = true;
    gtag("js", new Date());
    gtag("config", ID);
    if (enLinea) {
      const s = document.createElement("script");
      s.async = true;
      s.src = "https://www.googletagmanager.com/gtag/js?id=" + ID;
      document.head.appendChild(s);
    }
    pestana();
  }

  function aviso() {
    const d = document.createElement("div");
    d.setAttribute("role", "region");
    d.setAttribute("aria-label", "Aviso de cookies");
    d.style.cssText = "position:fixed;left:16px;right:16px;bottom:16px;max-width:560px;margin:0 auto;z-index:10;" +
      "display:flex;flex-wrap:wrap;gap:10px 14px;align-items:center;padding:12px 16px;font-size:14px;line-height:1.45;" +
      "background:var(--surface,var(--bg));color:var(--text);border:1px solid var(--line);border-radius:8px;box-shadow:0 4px 18px rgba(0,0,0,.14)";
    const t = document.createElement("span");
    t.style.cssText = "flex:1 1 260px";
    t.textContent = "Esta página usa cookies de Google Analytics para contar visitas.";
    d.appendChild(t);
    const g = document.createElement("span");
    g.style.cssText = "display:flex;gap:10px";
    d.appendChild(g);
    [["Rechazar", "no"], ["Aceptar", "si"]].forEach(function (b) {
      const x = document.createElement("button");
      x.type = "button";
      x.textContent = b[0];
      x.style.cssText = "font:inherit;font-weight:500;padding:6px 14px;border-radius:6px;cursor:pointer;" +
        "border:1px solid var(--accent);background:transparent;color:var(--accent)";
      x.addEventListener("click", function () { guardar(b[1]); d.remove(); if (b[1] === "si") activar(); });
      g.appendChild(x);
    });
    document.body.appendChild(d);
  }

  document.addEventListener("click", function () { setTimeout(pestana, 0); });
  window.addEventListener("hashchange", function () { setTimeout(pestana, 0); });

  const v = leer();
  if (v === "si") activar();
  else if (v !== "no") aviso();
})();
