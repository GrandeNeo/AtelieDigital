(() => {
  const CONSENT_KEY = "atelie-metrics-consent";
  const SESSION_KEY = "atelie-metrics-session";
  const ALLOWED_PAGES = new Set([
    "index.html",
    "produto-detalhe.html",
    "carrinho.html",
    "checkout.html",
    "jornada-vendedor.html",
    "jornada-artesao.html",
    "customizar-loja.html",
    "loja.html",
    "editar-produto.html",
    "selecionar-plano.html"
  ]);
  const EVENT_DATA_KEYS = {
    session_started: [],
    search_performed: ["resultCount"],
    product_viewed: ["productId"],
    product_added_to_cart: ["productId"],
    shipping_calculated: ["context", "itemCount"],
    checkout_requested: ["itemCount"],
    checkout_started: ["itemCount"],
    demo_checkout_completed: ["itemCount"],
    artisan_journey_opened: [],
    artisan_step_completed: ["step"],
    artisan_step_returned: ["step"],
    artisan_journey_finished: [],
    artisan_contact_choice: ["choice"],
    seller_journey_started: [],
    seller_store_completed: [],
    seller_product_completed: ["madeToOrder"],
    seller_plan_selected: ["plan"],
    seller_contact_wanted: [],
    seller_contact_declined: [],
    seller_services_selected: ["serviceIds"],
    seller_store_viewed: [],
    seller_product_detail_opened: [],
    seller_edit_unavailable_clicked: [],
    seller_new_product_unavailable_clicked: [],
    seller_sales_panel_opened: [],
    seller_test_finished: [],
    store_customization_opened: [],
    store_customization_saved: [],
    store_customization_canceled: [],
    store_viewed: [],
    product_editor_opened: ["mode"],
    product_editor_saved: ["mode"],
    product_editor_canceled: ["mode"],
    store_plan_opened: [],
    store_plan_saved: ["plan"],
    store_plan_canceled: []
  };
  const SELLER_SERVICE_IDS = new Set(["accounting", "marketing", "courses"]);
  const ARTISAN_STEPS = new Set(["welcome", "store", "product", "plan", "benefits", "preview"]);
  const ARTISAN_CONTACT_CHOICES = new Set(["wanted", "declined"]);
  const PRODUCT_IDS = new Set([
    "vaso",
    "bolsa",
    "vela",
    "brincos",
    "caderno",
    "manta",
    "sabonete",
    "gravura",
    "brinquedo",
    "amigurumi",
    "bandana",
    "geleia",
    "suporte-macrame",
    "suporte-ciclocomputador",
    "produto-temporario"
  ]);
  const endpoint = getEndpoint();
  const storageAvailable = checkSessionStorage();

  function getEndpoint() {
    const configuredEndpoint = window.ATELIE_METRICS_ENDPOINT;
    if (!configuredEndpoint) return "";
    try {
      const url = new URL(configuredEndpoint);
      if (url.protocol !== "https:"
          || url.hostname !== "script.google.com"
          || !/^\/macros\/s\/[^/]+\/exec$/.test(url.pathname)) {
        throw new Error("Use a URL publicada do Google Apps Script.");
      }
      return url.href;
    } catch (error) {
      console.error("Endpoint de métricas inválido; a coleta foi desativada.", error);
      return "";
    }
  }

  function checkSessionStorage() {
    try {
      window.sessionStorage.setItem("atelie-metrics-storage-check", "1");
      window.sessionStorage.removeItem("atelie-metrics-storage-check");
      return true;
    } catch (error) {
      console.error("O armazenamento de sessão não está disponível; a coleta foi desativada.", error);
      return false;
    }
  }

  function createUuid() {
    if (window.crypto && typeof window.crypto.randomUUID === "function") {
      return window.crypto.randomUUID();
    }
    if (!window.crypto || typeof window.crypto.getRandomValues !== "function") {
      throw new Error("Este navegador não oferece geração segura de identificadores.");
    }
    const bytes = new Uint8Array(16);
    window.crypto.getRandomValues(bytes);
    bytes[6] = (bytes[6] & 0x0f) | 0x40;
    bytes[8] = (bytes[8] & 0x3f) | 0x80;
    const hex = Array.from(bytes, (byte) => byte.toString(16).padStart(2, "0")).join("");
    return `${hex.slice(0, 8)}-${hex.slice(8, 12)}-${hex.slice(12, 16)}-${hex.slice(16, 20)}-${hex.slice(20)}`;
  }

  function getSessionId() {
    let sessionId = window.sessionStorage.getItem(SESSION_KEY);
    if (!sessionId) {
      sessionId = createUuid();
      window.sessionStorage.setItem(SESSION_KEY, sessionId);
    }
    return sessionId;
  }

  function hasExactKeys(value, expectedKeys) {
    if (!value || typeof value !== "object" || Array.isArray(value)) return false;
    const actualKeys = Object.keys(value).sort();
    const sortedExpectedKeys = expectedKeys.slice().sort();
    return actualKeys.length === sortedExpectedKeys.length
      && actualKeys.every((key, index) => key === sortedExpectedKeys[index]);
  }

  function isIntegerInRange(value, minimum, maximum) {
    return Number.isInteger(value) && value >= minimum && value <= maximum;
  }

  function isValidEventData(eventName, data) {
    const expectedKeys = EVENT_DATA_KEYS[eventName];
    if (!expectedKeys || !hasExactKeys(data, expectedKeys)) return false;
    if (eventName === "search_performed") return isIntegerInRange(data.resultCount, 0, 15);
    if (eventName === "product_viewed" || eventName === "product_added_to_cart") {
      return PRODUCT_IDS.has(data.productId);
    }
    if (eventName === "shipping_calculated") {
      return (data.context === "product_detail" || data.context === "cart")
        && isIntegerInRange(data.itemCount, 1, 100);
    }
    if (eventName === "checkout_requested"
        || eventName === "checkout_started"
        || eventName === "demo_checkout_completed") {
      return isIntegerInRange(data.itemCount, 1, 100);
    }
    if (eventName === "seller_product_completed") return typeof data.madeToOrder === "boolean";
    if (eventName === "artisan_step_completed" || eventName === "artisan_step_returned") {
      return ARTISAN_STEPS.has(data.step);
    }
    if (eventName === "artisan_contact_choice") return ARTISAN_CONTACT_CHOICES.has(data.choice);
    if (eventName === "seller_plan_selected" || eventName === "store_plan_saved") return data.plan === "basic" || data.plan === "premium";
    if (eventName.startsWith("product_editor_")) return data.mode === "create" || data.mode === "edit";
    if (eventName === "seller_services_selected") {
      return Array.isArray(data.serviceIds)
        && data.serviceIds.length <= SELLER_SERVICE_IDS.size
        && new Set(data.serviceIds).size === data.serviceIds.length
        && data.serviceIds.every((serviceId) => SELLER_SERVICE_IDS.has(serviceId));
    }
    return true;
  }

  function sendEvent(payload) {
    const body = JSON.stringify(payload);
    if (navigator.sendBeacon) {
      const beacon = new Blob([body], { type: "text/plain;charset=UTF-8" });
      if (navigator.sendBeacon(endpoint, beacon)) return;
    }
    fetch(endpoint, {
      method: "POST",
      mode: "no-cors",
      headers: { "Content-Type": "text/plain;charset=UTF-8" },
      body: body,
      keepalive: true
    }).catch((error) => {
      console.error("Não foi possível enviar um evento de métricas.", error);
    });
  }

  function track(eventName, data) {
    if (!endpoint || !storageAvailable) return false;
    if (window.sessionStorage.getItem(CONSENT_KEY) !== "granted") return false;
    if (!Object.prototype.hasOwnProperty.call(EVENT_DATA_KEYS, eventName)
        || !isValidEventData(eventName, data)) {
      console.error("Evento de métricas rejeitado no navegador:", eventName);
      return false;
    }
    const page = window.location.pathname.split("/").pop() || "index.html";
    if (!ALLOWED_PAGES.has(page)) {
      console.error("Página de métricas não permitida:", page);
      return false;
    }

    try {
      sendEvent({
        eventId: createUuid(),
        sessionId: getSessionId(),
        event: eventName,
        page: page,
        timestamp: new Date().toISOString(),
        data: data
      });
      return true;
    } catch (error) {
      console.error("Não foi possível preparar um evento de métricas.", error);
      return false;
    }
  }

  function initializeConsent() {
    if (!endpoint || !storageAvailable) return;
    if (window.sessionStorage.getItem(CONSENT_KEY)) return;
    let dialog = document.getElementById("metrics-consent-dialog");
    if (!dialog) {
      dialog = document.createElement("dialog");
      dialog.id = "metrics-consent-dialog";
      dialog.setAttribute("aria-labelledby", "metrics-consent-title");
      dialog.setAttribute("aria-describedby", "metrics-consent-description");
      dialog.style.cssText = "width:min(510px,calc(100% - 32px));padding:25px;border:1px solid #e9e4da;border-radius:19px;color:#292a25;background:#fffefa;font:13px/1.6 'Segoe UI',sans-serif;box-shadow:0 18px 65px rgba(36,29,20,.2)";
      dialog.innerHTML = '<h2 id="metrics-consent-title" style="font:400 24px Georgia,serif">Sobre este teste</h2><p id="metrics-consent-description">Se permitir, registraremos ações principais das jornadas de comprador e vendedor, como buscas (sem o texto digitado), produtos visualizados, cálculo de frete (sem o CEP), etapas concluídas, plano e serviços selecionados, ações de customização da loja, cadastro e edição de produtos e abertura, escolha e cancelamento de planos. Não enviaremos os dados digitados nos cadastros, as imagens, as cores escolhidas, o e-mail ou o WhatsApp. Os eventos serão vinculados a um identificador aleatório e enviados para uma planilha Google do projeto; o Google pode processar metadados técnicos da conexão. Você pode recusar e continuar usando o protótipo.</p><button id="metrics-consent-accept" type="button" style="min-height:42px;padding:9px 12px;border:0;border-radius:9px;color:white;background:#954a36;cursor:pointer">Permitir métricas e continuar</button> <button id="metrics-consent-decline" type="button" style="min-height:42px;padding:9px 12px;border:1px solid #e9e4da;border-radius:9px;background:white;cursor:pointer">Continuar sem compartilhar métricas</button>';
      document.body.append(dialog);
    }
    const acceptButton = document.getElementById("metrics-consent-accept");
    const declineButton = document.getElementById("metrics-consent-decline");
    if (!acceptButton || !declineButton || typeof dialog.showModal !== "function") {
      console.error("A interface de consentimento das métricas não está disponível.");
      return;
    }

    acceptButton.addEventListener("click", () => {
      window.sessionStorage.setItem(CONSENT_KEY, "granted");
      dialog.close();
      track("session_started", {});
      window.dispatchEvent(new Event("atelie-metrics-consent-granted"));
    }, { once: true });
    declineButton.addEventListener("click", () => {
      window.sessionStorage.setItem(CONSENT_KEY, "declined");
      dialog.close();
    }, { once: true });
    dialog.showModal();
  }

  function trackOnConsent(eventName, data) {
    if (!endpoint || !storageAvailable) return;
    if (!window.sessionStorage.getItem(CONSENT_KEY)) {
      window.addEventListener("atelie-metrics-consent-granted", () => track(eventName, data), { once: true });
    } else {
      track(eventName, data);
    }
  }
  window.AtelieMetrics = Object.freeze({ track: track, trackOnConsent });
  initializeConsent();
})();
