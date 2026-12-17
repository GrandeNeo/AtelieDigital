(() => {
  const KEY = "atelie-session-products";
  const TOKEN = "atelie-store-session";
  const USER = "atelie-digital-user";
  const ORIGINAL = "suporte-ciclocomputador";
  const CREATED = "produto-temporario";
  const categories = Object.freeze([
    "Casa & decoração", "Acessórios", "Velas & aromas", "Papelaria", "Autocuidado",
    "Arte & ilustração", "Brinquedos", "Pets", "Gastronomia", "Jardim & plantas", "Ciclismo",
    "Roupas & moda", "Joias & bijuterias", "Bolsas", "Calçados", "Artesanato sustentável"
  ]);
  const channel = typeof BroadcastChannel === "function" ? new BroadcastChannel(KEY) : null;

  function token() {
    return localStorage.getItem(USER) ? localStorage.getItem(TOKEN) : null;
  }
  function validPhoto(photo) {
    return photo && typeof photo.src === "string" && photo.src.length <= 650 * 1024
      && (photo.src.startsWith("data:image/jpeg;base64,") || photo.src.startsWith("https://images.pexels.com/"))
      && typeof photo.alt === "string" && photo.alt.length <= 200
      && typeof photo.caption === "string" && photo.caption.length <= 200
      && typeof photo.credit === "string"
      && (!photo.credit || photo.credit.startsWith("https://www.pexels.com/"));
  }
  function validDimensions(dimensions) {
    return dimensions && typeof dimensions === "object"
      && typeof dimensions.weight === "string" && /^[1-9]\d{0,8}g$/.test(dimensions.weight)
      && ["height", "width", "depth"].every((key) =>
        typeof dimensions[key] === "string" && /^[1-9]\d{0,8}cm$/.test(dimensions[key]));
  }
  function validProduct(product, requireDetails = false) {
    return product && [ORIGINAL, CREATED].includes(product.id)
      && typeof product.name === "string" && product.name.trim().length > 0 && product.name.length <= 80
      && typeof product.description === "string" && product.description.trim().length > 0 && product.description.length <= 600
      && (product.label === undefined ? !requireDetails
        : typeof product.label === "string" && product.label.trim().length > 0 && product.label.length <= 80)
      && (product.dimensions === undefined ? !requireDetails : validDimensions(product.dimensions))
      && categories.includes(product.category) && Number.isSafeInteger(product.priceCents)
      && product.priceCents > 0 && product.priceCents <= 99999999
      && Number.isInteger(product.productionMin) && Number.isInteger(product.productionMax)
      && product.productionMin >= 0 && product.productionMax <= 3650 && product.productionMin <= product.productionMax
      && Array.isArray(product.photos) && product.photos.length >= 1 && product.photos.length <= 2
      && product.photos.every(validPhoto);
  }
  function validState(state) {
    return state && state.token && state.token === token() && Number.isFinite(state.version)
      && typeof state.id === "string" && state.id && Array.isArray(state.products)
      && state.products.length <= 2 && state.products.every((product) => validProduct(product))
      && new Set(state.products.map((product) => product.id)).size === state.products.length;
  }
  function read() {
    const raw = sessionStorage.getItem(KEY);
    if (!raw) return null;
    try {
      const state = JSON.parse(raw);
      if (validState(state)) return state;
      console.error("Os produtos temporários são inválidos ou pertencem a outra sessão.");
    } catch (error) {
      console.error("Não foi possível ler os produtos temporários.", error);
    }
    return null;
  }
  function version() {
    const state = read();
    return state ? `${state.version}:${state.id}` : "";
  }
  function notify() {
    window.dispatchEvent(new CustomEvent("atelie-products-changed"));
  }
  function purgeCreated() {
    let changed = false;
    const cart = JSON.parse(localStorage.getItem("atelie-digital-cart") || "{}");
    if (Object.prototype.hasOwnProperty.call(cart, CREATED)) {
      delete cart[CREATED];
      localStorage.setItem("atelie-digital-cart", JSON.stringify(cart));
      changed = true;
    }
    const favorites = JSON.parse(localStorage.getItem("atelie-digital-favorites") || "[]");
    if (favorites.includes(CREATED)) {
      localStorage.setItem("atelie-digital-favorites", JSON.stringify(favorites.filter((id) => id !== CREATED)));
      changed = true;
    }
    return changed;
  }
  function report(error) {
    console.error("Não foi possível sincronizar os produtos temporários.", error);
    const show = () => {
      let alert = document.getElementById("product-sync-error");
      if (!alert) {
        alert = document.createElement("p");
        alert.id = "product-sync-error";
        alert.setAttribute("role", "alert");
        alert.style.cssText = "position:fixed;z-index:100;top:8px;left:8px;right:8px;padding:12px;background:#fff2f0;color:#851f19;border:1px solid #851f19;border-radius:8px;font:14px sans-serif";
        document.body.append(alert);
      }
      alert.textContent = "Não foi possível sincronizar os produtos entre abas. Verifique o armazenamento do navegador.";
    };
    if (document.body) show();
    else document.addEventListener("DOMContentLoaded", show, { once: true });
  }
  if (!document.documentElement.hasAttribute("data-store-editor")
      && !document.documentElement.hasAttribute("data-store-no-refresh")
      && !document.documentElement.hasAttribute("data-product-editor")) {
    window.addEventListener("atelie-products-changed", () => window.location.reload());
  }
  if (channel) {
    channel.addEventListener("message", (event) => {
      const message = event.data;
      if (!message || !token() || message.token !== token()) return;
      if (message.type === "request") {
        const state = read();
        if (state) channel.postMessage({ type: "state", token: message.token, state });
      } else if (message.type === "state" && validState(message.state)) {
        const current = read();
        if (!current || message.state.version > current.version
            || (message.state.version === current.version && message.state.id > current.id)) {
          try {
            sessionStorage.setItem(KEY, JSON.stringify(message.state));
            notify();
          } catch (error) {
            report(error);
          }
        }
      }
    });
  }
  function request() {
    if (channel && token()) channel.postMessage({ type: "request", token: token() });
  }
  request();
  const liveReady = navigator.locks
    ? navigator.locks.request(`${KEY}-live`, { ifAvailable: true }, (lock) => !!lock).then((alone) => {
      navigator.locks.request(`${KEY}-live`, { mode: "shared" }, () => new Promise(() => {})).catch(report);
      return alone;
    })
    : Promise.resolve(false);
  const ready = Promise.all([liveReady, new Promise((resolve) => window.setTimeout(resolve, 500))]).then(([alone]) => {
    if (alone && !read()) {
      try { if (purgeCreated()) notify(); } catch (error) { report(error); }
    }
  });
  window.addEventListener("storage", (event) => {
    if ((event.key === USER && !event.newValue) || (event.key === TOKEN && !event.newValue)) {
      sessionStorage.removeItem(KEY);
      try { purgeCreated(); } catch (error) { report(error); }
      notify();
    }
  });
  window.AtelieProductSession = Object.freeze({
    ORIGINAL, CREATED, categories, ready, version,
    get() { const state = read(); return state ? state.products : []; },
    async save(product, expectedVersion) {
      if (!channel || !navigator.locks) throw new Error("Este navegador não permite sincronizar a edição entre abas.");
      if (!token()) throw new Error("Entre na conta antes de salvar o produto.");
      if (!validProduct(product, true)) throw new Error("Os dados do produto são inválidos.");
      return navigator.locks.request(KEY, async () => {
        request();
        await new Promise((resolve) => window.setTimeout(resolve, 200));
        if (version() !== expectedVersion) throw new Error("Os produtos foram alterados em outra aba. Recarregue a página.");
        const current = read();
        const products = current ? current.products.filter((item) => item.id !== product.id) : [];
        products.push(product);
        const state = {
          token: token(), version: Math.max(Date.now(), current ? current.version + 1 : 0),
          id: Math.random().toString(36).slice(2), products
        };
        if (!validState(state)) throw new Error("Não foi possível validar os produtos.");
        const previous = sessionStorage.getItem(KEY);
        sessionStorage.setItem(KEY, JSON.stringify(state));
        try {
          channel.postMessage({ type: "state", token: state.token, state });
        } catch (error) {
          if (previous === null) sessionStorage.removeItem(KEY);
          else sessionStorage.setItem(KEY, previous);
          throw error;
        }
      });
    },
    clear() {
      const hadProducts = !!read();
      sessionStorage.removeItem(KEY);
      purgeCreated();
      return hadProducts;
    }
  });
})();
