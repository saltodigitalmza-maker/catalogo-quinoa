/* Capa de datos: Supabase (producción) o navegador (modo demo).
   Expone window.Datos y utilidades de precio/formato. */
(function () {
  const C = window.CONFIG || {};
  const MODO = C.SUPABASE_URL && C.SUPABASE_ANON_KEY ? "supabase" : "demo";
  const BUCKET = "productos";
  const MAX_FOTOS = 5;

  /* ---------- utilidades ---------- */
  const fmt = new Intl.NumberFormat("es-AR", { style: "currency", currency: "ARS", maximumFractionDigits: 0 });
  const plata = (n) => fmt.format(Math.round(Number(n) || 0));

  function precioFinal(p) {
    const base = Number(p.precio) || 0;
    const v = Number(p.descuento_valor) || 0;
    if (p.descuento_tipo === "porcentaje") return Math.max(0, base * (1 - Math.min(v, 100) / 100));
    if (p.descuento_tipo === "monto") return Math.max(0, base - v);
    return base;
  }
  function tieneDescuento(p) {
    return (p.descuento_tipo === "porcentaje" || p.descuento_tipo === "monto") && Number(p.descuento_valor) > 0 && precioFinal(p) < Number(p.precio);
  }
  function porcentaje(p) {
    const base = Number(p.precio) || 0;
    if (!base || !tieneDescuento(p)) return 0;
    return Math.round((1 - precioFinal(p) / base) * 100);
  }
  const sinPrecio = (p) => !(Number(p.precio) > 0);
  const agotado = (p) => !!(p && p.agotado);
  /* Puntaje de popularidad: suma de unidades pedidas, donde cada pedido "pesa" menos con el tiempo
     (memoria de unos 30 días). Así el catálogo aprende solo qué se pide más ahora. */
  const MEMORIA_DIAS = 30;
  function puntaje(p) {
    const pop = Number(p.popularidad) || 0;
    if (!pop) return 0;
    const at = p.popularidad_at ? Date.parse(p.popularidad_at) : Date.now();
    return pop * Math.exp(-(Date.now() - at) / (MEMORIA_DIAS * 864e5));
  }
  /* ---------- contraseña segura ---------- */
  const REGLAS_CLAVE = [
    ["largo", "Al menos 8 caracteres", (c) => c.length >= 8],
    ["mayus", "Una letra mayúscula", (c) => /[A-ZÁÉÍÓÚÑ]/.test(c)],
    ["minus", "Una letra minúscula", (c) => /[a-záéíóúñ]/.test(c)],
    ["numero", "Un número", (c) => /\d/.test(c)],
    ["signo", "Un signo (por ejemplo ? . @ ! # $ %)", (c) => /[^A-Za-z0-9ÁÉÍÓÚÑáéíóúñ\s]/.test(c)]
  ];
  const revisarClave = (c) => REGLAS_CLAVE.map(([id, texto, ok]) => ({ id, texto, ok: ok(String(c || "")) }));
  const claveSegura = (c) => revisarClave(c).every((r) => r.ok);

  /* ---------- categorías: orden y explicación corta ----------
     Las guarda el plan Max desde el panel (ajustes.categorias); si no hay, salen de config.js. */
  function infoCategorias(a) {
    const lista = a && Array.isArray(a.categorias) ? a.categorias : ((window.CONFIG || {}).CATEGORIAS || []);
    return lista.filter((c) => c && typeof c.nombre === "string" && c.nombre.trim())
      .map((c) => ({ nombre: c.nombre.trim().slice(0, 40), detalle: typeof c.detalle === "string" ? c.detalle.trim().slice(0, 120) : "" }));
  }

  /* ---------- textos de las secciones de inicio (editables en Ajustes) ---------- */
  function secciones(a) {
    const T = (window.CONFIG || {}).TEST || {}, g = (a && a.secciones) || {};
    const test = { activo: true, etiqueta: "Novedad", titulo: T.titulo || "¿No sabés cuál elegir?", subtitulo: T.subtitulo || "", boton: "Empezar el test", nota: "Tarda menos de un minuto", ...(g.test || {}) };
    const titOf = (window.CONFIG || {}).OFERTAS_TITULO || "Ofertas";
    const ofertas = { activo: true, titulo: titOf, ...(g.ofertas || {}) };
    // títulos guardados en la versión anterior (recuadro de ofertas) no sirven como nombre de categoría
    if (!g.ofertas || !g.ofertas.nombreCategoria) ofertas.titulo = titOf;
    return { test, ofertas };
  }

  /* ---------- mensaje del pedido (personalizable en Ajustes) ---------- */
  const MENSAJE_PREDETERMINADO = [
    `¡Hola ${(window.CONFIG || {}).NOMBRE || "Quinoa Almacén Natural"}! ${(window.CONFIG || {}).EMOJI || "🌿"} Quiero hacer este pedido:`,
    "",
    "{productos}",
    "",
    "Ahorro: {ahorro}",
    "*Total: {total}*",
    "",
    "Nombre completo: {nombre}",
    "Entrega: {entrega}",
    "Dirección: {direccion}",
    "Comentario: {comentario}",
    "",
    "¡Gracias!"
  ].join("\n");
  const DATOS_MENSAJE = ["productos", "total", "ahorro", "nombre", "entrega", "direccion", "comentario"];
  /* Reemplaza {dato} por su valor. Si una línea usa un dato vacío (por ejemplo, sin comentario), esa línea no se envía. */
  function armarMensaje(plantilla, v) {
    const texto = String(plantilla || "").trim() ? String(plantilla) : MENSAJE_PREDETERMINADO;
    const lineas = [];
    for (const linea of texto.replace(/\r/g, "").split("\n")) {
      const usados = [...linea.matchAll(/\{(\w+)\}/g)].map((m) => m[1]).filter((k) => DATOS_MENSAJE.includes(k));
      if (usados.some((k) => !String(v[k] ?? "").trim())) continue;
      lineas.push(linea.replace(/\{(\w+)\}/g, (m, k) => (DATOS_MENSAJE.includes(k) ? String(v[k] ?? "") : m)));
    }
    return lineas.join("\n").replace(/\n{3,}/g, "\n\n").trim();
  }
  const sumarPedido = (p, cant) => ({ ...p, pedidos: (Number(p.pedidos) || 0) + cant, popularidad: puntaje(p) + cant, popularidad_at: new Date().toISOString() });
  const ahorro = (p) => (tieneDescuento(p) ? Number(p.precio) - precioFinal(p) : 0);
  const soloDigitos = (s) => String(s || "").replace(/\D/g, "");

  function el(tag, attrs, ...hijos) {
    const e = document.createElement(tag);
    for (const [k, v] of Object.entries(attrs || {})) {
      if (v == null || v === false) continue;
      if (k === "class") e.className = v;
      else if (k === "text") e.textContent = v;
      else if (k.startsWith("on")) e.addEventListener(k.slice(2), v);
      else e.setAttribute(k, v === true ? "" : v);
    }
    for (const h of hijos.flat()) if (h != null && h !== false) e.append(h instanceof Node ? h : String(h));
    return e;
  }

  /* Achica la foto en el navegador antes de subirla (máx 1400 px, JPEG). */
  async function comprimir(file, max = 1400, calidad = 0.82, cuadrada = false) {
    const url = URL.createObjectURL(file);
    try {
      const img = await new Promise((ok, mal) => { const i = new Image(); i.onload = () => ok(i); i.onerror = mal; i.src = url; });
      const W = img.naturalWidth, H = img.naturalHeight;
      // recorte al centro para que todas las fotos de producto sean cuadradas
      const L = Math.min(W, H), sx = cuadrada ? (W - L) / 2 : 0, sy = cuadrada ? (H - L) / 2 : 0, sw = cuadrada ? L : W, sh = cuadrada ? L : H;
      const k = Math.min(1, max / Math.max(sw, sh));
      const c = document.createElement("canvas");
      c.width = Math.round(sw * k); c.height = Math.round(sh * k);
      const x = c.getContext("2d"); x.fillStyle = "#fff"; x.fillRect(0, 0, c.width, c.height); x.drawImage(img, sx, sy, sw, sh, 0, 0, c.width, c.height);
      return await new Promise((ok) => c.toBlob(ok, "image/jpeg", calidad));
    } finally { URL.revokeObjectURL(url); }
  }

  const PORTADA = { movil: { ancho: 1080, alto: 810 }, escritorio: { ancho: 1920, alto: 640 } };
  // Portada fija del sitio: se muestra mientras no se suba otra desde el panel.
  // CONFIG.DEMO_PORTADAS: portadas de ejemplo propias de cada negocio (opcional)
  const PORTADA_FIJA = (Array.isArray(C.DEMO_PORTADAS) && C.DEMO_PORTADAS[0]) || { movil: "img/portada-ofertas-celular.jpg?v=2", escritorio: "img/portada-ofertas-computadora.jpg?v=2" };
  // Portadas de la presentación (se deslizan). Se usan mientras la tienda no cargue las suyas.
  const PORTADAS_FIJAS = Array.isArray(C.DEMO_PORTADAS) ? C.DEMO_PORTADAS : [PORTADA_FIJA, { movil: "img/portada-envios-celular.jpg", escritorio: "img/portada-envios-computadora.jpg" }];
  const MAX_PORTADAS = 5;
  // Lista de portadas {movil, escritorio}: la nueva columna "portadas" o, si no existe, la portada única de antes.
  function portadas(a) {
    const limpia = (x) => ({ movil: (x && typeof x.movil === "string" && x.movil) || "", escritorio: (x && typeof x.escritorio === "string" && x.escritorio) || "" });
    if (a && Array.isArray(a.portadas)) return a.portadas.map(limpia).filter((x) => x.movil || x.escritorio).slice(0, MAX_PORTADAS);
    if (a && (a.portada_movil || a.portada_escritorio) && a.portada_movil !== PORTADA_FIJA.movil) return [limpia({ movil: a.portada_movil, escritorio: a.portada_escritorio })];
    return PORTADAS_FIJAS.map((x) => ({ ...x }));
  }
  const esEjemplo = (u) => u === undefined || u === null || String(u).startsWith("data:image/svg+xml");

  // Productos de ejemplo (en config.js). Vista de prueba: precios y pedidos SIMULADOS.
  // CONFIG.DEMO_PRODUCTOS: productos de ejemplo propios de cada negocio (opcional)
  const EJEMPLOS = () => (C.DEMO_PRODUCTOS || []).map((p) => ({ ...p, popularidad_at: new Date().toISOString() }));

  /* ---------- modo demo (navegador) ---------- */
  const LS = {
    leer(k, d) { try { const v = localStorage.getItem(k); return v ? JSON.parse(v) : d; } catch { return d; } },
    guardar(k, v) { try { localStorage.setItem(k, JSON.stringify(v)); return true; } catch { return false; } }
  };
  const PFX = C.DEMO_CLAVE ? C.DEMO_CLAVE + "_" : ""; // cada demo guarda lo suyo por separado
  const K_PROD = PFX + "qn_demo_productos_v8", K_AJ = PFX + "qn_demo_ajustes_v1", K_SES = PFX + "qn_demo_sesion_v1", K_CLAVE = PFX + "qn_demo_clave_v1", K_CORREO = PFX + "qn_demo_correo_v1";
  let memoria = null; // por si localStorage no está disponible

  const demo = {
    async productos({ todos } = {}) {
      let lista = LS.leer(K_PROD, null) || memoria;
      if (!lista) { lista = EJEMPLOS(); memoria = lista; LS.guardar(K_PROD, lista); }
      lista = [...lista].sort((a, b) => (a.orden ?? 0) - (b.orden ?? 0));
      return todos ? lista : lista.filter((p) => p.activo !== false);
    },
    async guardarProducto(p) {
      const lista = await demo.productos({ todos: true });
      if (!p.id) { p.id = "p-" + Date.now().toString(36); p.orden = lista.length + 1; lista.push(p); }
      else { const i = lista.findIndex((x) => x.id === p.id); if (i >= 0) lista[i] = { ...lista[i], ...p }; else lista.push(p); }
      memoria = lista;
      if (!LS.guardar(K_PROD, lista)) throw new Error("El navegador no tiene más espacio para fotos en modo demo. Probá con menos fotos o conectá Supabase.");
      return p;
    },
    async marcarAgotado(id, valor) {
      await demo.guardarProducto({ id, agotado: !!valor });
    },
    async borrarProducto(id) {
      const lista = (await demo.productos({ todos: true })).filter((p) => p.id !== id);
      memoria = lista; LS.guardar(K_PROD, lista);
    },
    async subirFoto(file, max = 1400, cuadrada = false) {
      const blob = await comprimir(file, Math.min(max, 1100), 0.72, cuadrada);
      return await new Promise((ok) => { const r = new FileReader(); r.onload = () => ok(r.result); r.readAsDataURL(blob); });
    },
    // logo ya procesado en el panel (PNG con transparencia)
    async subirLogo(blob) { return await new Promise((ok) => { const r = new FileReader(); r.onload = () => ok(r.result); r.readAsDataURL(blob); }); },
    async borrarFoto() {},
    async ajustes() {
      const a = { orden_automatico: true, whatsapp: C.WHATSAPP, instagram: C.INSTAGRAM, texto_envio: "Envíos en Mendoza. Coordinamos día y horario por WhatsApp.", direccion: "Av. San Martín 1200, Ciudad, Mendoza",
        ubicacion: { lat: -32.889459, lng: -68.845839, fuente: "manual" }, envio: { activo: true, tramos: [{ km: 3, precio: 1500 }, { km: 6, precio: 2500 }, { km: 10, precio: 3500 }], fuera: "coordinar", gratis_desde: 60000 }, alias_pago: "ALIAS.DE.EJEMPLO", titular_pago: "Quinoa Almacén Natural", ...(C.DEMO_AJUSTES || {}), ...LS.leer(K_AJ, {}) };
      if (esEjemplo(a.portada_movil)) a.portada_movil = PORTADA_FIJA.movil;
      if (esEjemplo(a.portada_escritorio)) a.portada_escritorio = PORTADA_FIJA.escritorio;
      return a;
    },
    async guardarAjustes(a) {
      if (!LS.guardar(K_AJ, a)) throw new Error("El navegador no tiene más espacio en modo demo. Probá con una imagen más liviana.");
      return a;
    },
    async ingresar(usuario, clave) {
      if (usuario.trim().toLowerCase() === "admin" && clave === LS.leer(K_CLAVE, "quinoa")) { LS.guardar(K_SES, { usuario: "admin" }); try { sessionStorage.setItem(K_SES, "1"); } catch {} return true; }
      throw new Error("Usuario o contraseña incorrectos.");
    },
    async salir() { try { localStorage.removeItem(K_SES); } catch {} },
    async sesion() { return LS.leer(K_SES, null); },
    async token() { return ""; },
    async cambiarClave(actual, nueva) {
      if (actual !== LS.leer(K_CLAVE, "quinoa")) throw new Error("La contraseña actual no es correcta.");
      LS.guardar(K_CLAVE, nueva);
    },
    async correo() { return LS.leer(K_CORREO, ""); },
    async cambiarCorreo(email) { LS.guardar(K_CORREO, email); return "guardado"; },
    async recuperarClave() { throw new Error("En la vista de prueba no se envían correos. En el sitio real te llega un link para crear una contraseña nueva."); },
    alRecuperar() {},
    async nuevaClave(c) { LS.guardar(K_CLAVE, c); },
    async registrarPedido(items) {
      const lista = await demo.productos({ todos: true });
      const m = new Map(items.map((i) => [i.id, Math.max(0, Math.min(20, i.cant | 0))]));
      memoria = lista.map((p) => (m.get(p.id) ? sumarPedido(p, m.get(p.id)) : p));
      LS.guardar(K_PROD, memoria);
    },
    async restaurarEjemplos() { memoria = EJEMPLOS(); LS.guardar(K_PROD, memoria); }
  };

  /* ---------- modo Supabase ---------- */
  let sb = null;
  const cliente = () => (sb ||= window.supabase.createClient(C.SUPABASE_URL, C.SUPABASE_ANON_KEY));
  const ok = ({ data, error }) => { if (error) throw new Error(error.message); return data; };
  const urlPanel = () => location.href.split("#")[0].split("?")[0];
  const rutaDe = (url) => { const m = String(url).split(`/object/public/${BUCKET}/`); return m[1] ? decodeURIComponent(m[1].split("?")[0]) : null; };

  const nube = {
    async productos({ todos } = {}) {
      let q = cliente().from("productos").select("*").order("orden", { ascending: true }).order("creado", { ascending: false });
      if (!todos) q = q.eq("activo", true);
      return ok(await q);
    },
    async guardarProducto(p) {
      const fila = {
        titulo: p.titulo, descripcion: p.descripcion, categoria: p.categoria || null,
        precio: Number(p.precio) || 0, descuento_tipo: p.descuento_tipo || "ninguno",
        descuento_valor: Number(p.descuento_valor) || 0, imagenes: (p.imagenes || []).slice(0, MAX_FOTOS),
        activo: p.activo !== false, destacado: !!p.destacado, agotado: !!p.agotado, orden: Number(p.orden) || 0,
        estrella: !!p.estrella, oferta: !!p.oferta, perfil: Array.isArray(p.perfil) ? p.perfil.filter((t) => typeof t === "string").slice(0, 20) : []
      };
      if (p.id) return ok(await cliente().from("productos").update(fila).eq("id", p.id).select().single());
      return ok(await cliente().from("productos").insert(fila).select().single());
    },
    async marcarAgotado(id, valor) {
      return ok(await cliente().from("productos").update({ agotado: !!valor }).eq("id", id).select("id, agotado").single());
    },
    async borrarProducto(id, imagenes = []) {
      ok(await cliente().from("productos").delete().eq("id", id));
      const rutas = imagenes.map(rutaDe).filter(Boolean);
      if (rutas.length) await cliente().storage.from(BUCKET).remove(rutas);
    },
    async subirFoto(file, max = 1400, cuadrada = false) {
      const blob = await comprimir(file, max, 0.84, cuadrada);
      const ruta = `${new Date().getFullYear()}/${crypto.randomUUID ? crypto.randomUUID() : Date.now() + "-" + Math.random().toString(36).slice(2)}.jpg`;
      ok(await cliente().storage.from(BUCKET).upload(ruta, blob, { contentType: "image/jpeg", cacheControl: "31536000" }));
      return cliente().storage.from(BUCKET).getPublicUrl(ruta).data.publicUrl;
    },
    async subirLogo(blob) {
      const ruta = `logos/${crypto.randomUUID ? crypto.randomUUID() : Date.now() + "-" + Math.random().toString(36).slice(2)}.png`;
      ok(await cliente().storage.from(BUCKET).upload(ruta, blob, { contentType: "image/png", cacheControl: "31536000" }));
      return cliente().storage.from(BUCKET).getPublicUrl(ruta).data.publicUrl;
    },
    async borrarFoto(url) { const r = rutaDe(url); if (r) await cliente().storage.from(BUCKET).remove([r]); },
    async ajustes() {
      const { data } = await cliente().from("ajustes").select("*").eq("id", 1).maybeSingle();
      const a = { orden_automatico: true, whatsapp: C.WHATSAPP, instagram: C.INSTAGRAM, texto_envio: "", direccion: "", alias_pago: "", titular_pago: "", ...(data || {}) };
      if (!a.portada_movil) a.portada_movil = PORTADA_FIJA.movil;
      if (!a.portada_escritorio) a.portada_escritorio = PORTADA_FIJA.escritorio;
      return a;
    },
    async guardarAjustes(a) {
      return ok(await cliente().from("ajustes").upsert({ id: 1, whatsapp: soloDigitos(a.whatsapp), instagram: a.instagram, texto_envio: a.texto_envio,
        direccion: a.direccion, alias_pago: a.alias_pago || null, titular_pago: a.titular_pago || null, portada_movil: a.portada_movil || null, portada_escritorio: a.portada_escritorio || null,
        orden_automatico: a.orden_automatico !== false, mensaje_pedido: a.mensaje_pedido || null, secciones: a.secciones || null, tema: a.tema || null, tema_fiestas: !!a.tema_fiestas, logo: a.logo || null, logo_modo: a.logo_modo || "ambos", portadas: Array.isArray(a.portadas) ? a.portadas.slice(0, MAX_PORTADAS) : null, categorias: Array.isArray(a.categorias) ? a.categorias.slice(0, 60) : null,
        ubicacion: a.ubicacion && Number.isFinite(+a.ubicacion.lat) && Number.isFinite(+a.ubicacion.lng) ? { lat: +a.ubicacion.lat, lng: +a.ubicacion.lng, fuente: String(a.ubicacion.fuente || "manual").slice(0, 12) } : null,
        envio: a.envio && window.Envio ? window.Envio.normalizar(a.envio) : (a.envio || null) }).select().single());
    },
    async ingresar(usuario, clave, captchaToken) {
      const email = usuario.includes("@") ? usuario.trim() : `${usuario.trim().toLowerCase()}@${C.DOMINIO_USUARIO}`;
      const { error } = await cliente().auth.signInWithPassword({ email, password: clave, options: captchaToken ? { captchaToken } : undefined });
      if (error) {
        if (error.status === 429) throw Object.assign(new Error("Demasiados intentos desde esta conexión. Esperá unos minutos."), { bloqueo: true });
        throw new Error("Usuario o contraseña incorrectos.");
      }
      const { data: esAdmin } = await cliente().rpc("es_admin");
      if (!esAdmin) { await cliente().auth.signOut(); throw new Error("Este usuario no tiene permiso de administrador."); }
      return true;
    },
    async salir() { await cliente().auth.signOut(); },
    async correo() { const { data } = await cliente().auth.getSession(); return data.session?.user?.email || ""; },
    async cambiarCorreo(email) {
      // Supabase manda un correo de confirmación (a la dirección nueva y, por seguridad, también a la anterior).
      const { error } = await cliente().auth.updateUser({ email }, { emailRedirectTo: urlPanel() });
      if (error) throw new Error(error.message);
      return "confirmar";
    },
    async recuperarClave(email, captchaToken) {
      const { error } = await cliente().auth.resetPasswordForEmail(email.trim(), { redirectTo: urlPanel(), captchaToken });
      if (error && error.status === 429) throw new Error("Se pidieron demasiados correos. Probá de nuevo en un rato.");
      // Por seguridad no se avisa si el correo existe o no.
    },
    alRecuperar(fn) { cliente().auth.onAuthStateChange((evento) => { if (evento === "PASSWORD_RECOVERY") fn(); }); },
    async nuevaClave(c) { const { error } = await cliente().auth.updateUser({ password: c }); if (error) throw new Error(error.message); },
    async registrarPedido(items) {
      // Cualquier visitante puede sumar pedidos, pero solo a través de esta función, con límites (ver instalar.sql).
      await cliente().rpc("registrar_pedido", { items: items.map((i) => ({ id: i.id, cant: i.cant })) });
    },
    async cambiarClave(actual, nueva) {
      const { data } = await cliente().auth.getSession();
      const email = data.session?.user?.email;
      if (!email) throw new Error("Tu sesión venció. Volvé a ingresar.");
      const { error: e1 } = await cliente().auth.signInWithPassword({ email, password: actual });
      if (e1) throw new Error("La contraseña actual no es correcta.");
      const { error: e2 } = await cliente().auth.updateUser({ password: nueva });
      if (e2) throw new Error(e2.message);
    },
    async sesion() { const { data } = await cliente().auth.getSession(); return data.session ? { usuario: data.session.user.email } : null; },
    async token() { const { data } = await cliente().auth.getSession(); return data.session?.access_token || ""; }
  };

  window.Datos = Object.assign(MODO === "supabase" ? nube : demo, { modo: MODO, MAX_FOTOS, PORTADA });
  window.Util = { poner: (nodo, ...h) => nodo.replaceChildren(...h.flat().filter((x) => x != null && x !== false)), secciones, infoCategorias, portadas, MAX_PORTADAS, revisarClave, claveSegura, plata, precioFinal, tieneDescuento, porcentaje, ahorro, soloDigitos, el, sinPrecio, agotado, puntaje, armarMensaje, MENSAJE_PREDETERMINADO, DATOS_MENSAJE };
})();
