(() => {
  const DATA_KEY = "atelie-store-customization";
  const PLAN_KEY = "atelie-store-plan";
  const TOKEN_KEY = "atelie-store-session";
  const USER_KEY = "atelie-digital-user";
  const channel = typeof BroadcastChannel === "function"
    ? new BroadcastChannel("atelie-store-customization") : null;

  function token() {
    if (!localStorage.getItem(USER_KEY)) return "";
    let value = localStorage.getItem(TOKEN_KEY);
    if (!value) {
      value = `${Date.now()}-${Math.random().toString(36).slice(2)}`;
      localStorage.setItem(TOKEN_KEY, value);
    }
    return value;
  }

  function validState(state) {
    const data = state && state.data;
    return !!(state && state.token && state.token === token() && Number.isFinite(state.version)
      && typeof state.id === "string" && state.id && data
      && typeof data.name === "string" && data.name.trim() && data.name.length <= 60
      && typeof data.shortDescription === "string" && data.shortDescription.trim() && data.shortDescription.length <= 120
      && typeof data.story === "string" && data.story.trim() && data.story.length <= 800
      && typeof data.color === "string" && (data.color === "" || /^#[0-9a-f]{6}$/i.test(data.color))
      && typeof data.banner === "string" && data.banner.length <= 650 * 1024
      && (data.banner === "" || data.banner.startsWith("data:image/jpeg;base64,")));
  }

  function read() {
    const raw = sessionStorage.getItem(DATA_KEY);
    if (!raw) return null;
    try {
      const state = JSON.parse(raw);
      if (validState(state)) return state;
      console.error("A customização da loja salva nesta aba é inválida ou pertence a outra sessão.");
      return null;
    } catch (error) {
      console.error("Não foi possível ler a customização da loja.", error);
      return null;
    }
  }

  function notify() {
    window.dispatchEvent(new CustomEvent("atelie-store-customization-changed"));
  }

  function readPlan() {
    const raw = sessionStorage.getItem(PLAN_KEY);
    if (!raw) return null;
    try {
      const state = JSON.parse(raw);
      if (state && state.token === token() && state.token && Number.isFinite(state.version)
          && typeof state.id === "string" && state.id && ["basic", "premium"].includes(state.plan)) return state;
      console.error("O plano salvo é inválido ou pertence a outra sessão.");
    } catch (error) {
      console.error("Não foi possível ler o plano da loja.", error);
    }
    return null;
  }

  function planVersion() {
    const state = readPlan();
    return state ? `${state.version}:${state.id}` : "";
  }

  function reportSyncError(error) {
    console.error("Não foi possível sincronizar a customização da loja.", error);
    const show = () => {
      let alert = document.getElementById("store-sync-error");
      if (!alert) {
        alert = document.createElement("p");
        alert.id = "store-sync-error";
        alert.setAttribute("role", "alert");
        alert.style.cssText = "position:fixed;z-index:100;top:8px;left:8px;right:8px;padding:12px;background:#fff2f0;color:#851f19;border:1px solid #851f19;border-radius:8px;font:14px sans-serif";
        document.body.append(alert);
      }
      alert.textContent = "Não foi possível sincronizar a loja entre abas. Verifique o armazenamento do navegador.";
    };
    if (document.body) show();
    else document.addEventListener("DOMContentLoaded", show, { once: true });
  }

  if (!document.documentElement.hasAttribute("data-store-editor")
      && !document.documentElement.hasAttribute("data-product-editor")
      && !document.documentElement.hasAttribute("data-store-no-refresh")) {
    window.addEventListener("atelie-store-customization-changed", () => window.location.reload());
  }

  if (channel) {
    channel.addEventListener("message", (event) => {
      const message = event.data;
      if (!message || message.token !== token() || !message.token) return;
      if (message.type === "request") {
        const state = read();
        if (state) channel.postMessage({ type: "state", token: message.token, state });
      } else if (message.type === "plan-request") {
        const state = readPlan();
        if (state) channel.postMessage({ type: "plan-state", token: message.token, state });
      } else if (message.type === "plan-state") {
        const state = message.state;
        if (!state || state.token !== token() || !Number.isFinite(state.version)
            || typeof state.id !== "string" || !state.id || !["basic", "premium"].includes(state.plan)) return;
        const current = readPlan();
        if (!current || state.version > current.version
            || (state.version === current.version && state.id > current.id)) {
          try {
            sessionStorage.setItem(PLAN_KEY, JSON.stringify(state));
            window.dispatchEvent(new Event("atelie-store-plan-changed"));
          } catch (error) {
            reportSyncError(error);
          }
        }
      } else if (message.type === "state" && validState(message.state)) {
        const current = read();
        if (!current || message.state.version > current.version
            || (message.state.version === current.version && message.state.id > current.id)) {
          try {
            sessionStorage.setItem(DATA_KEY, JSON.stringify(message.state));
            notify();
          } catch (error) {
            reportSyncError(error);
          }
        }
      }
    });
    const currentToken = token();
    if (currentToken) {
      channel.postMessage({ type: "request", token: currentToken });
      channel.postMessage({ type: "plan-request", token: currentToken });
    }
  }

  window.addEventListener("storage", (event) => {
    if (event.key === USER_KEY || (event.key === TOKEN_KEY && !event.newValue)) {
      if (!localStorage.getItem(USER_KEY) || !localStorage.getItem(TOKEN_KEY)) {
        sessionStorage.removeItem(DATA_KEY);
        sessionStorage.removeItem(PLAN_KEY);
        window.dispatchEvent(new Event("atelie-store-plan-changed"));
      }
      notify();
    }
  });

  function mix(hex, target, amount) {
    const values = [1, 3, 5].map((index) => parseInt(hex.slice(index, index + 2), 16));
    return `#${values.map((value) => Math.round(value * (1 - amount) + target * amount).toString(16).padStart(2, "0")).join("")}`;
  }

  function theme(color) {
    return {
      isDefault: false,
      paper: mix(color, 255, .94), paperGlow: `${mix(color, 255, .75)}55`,
      surface: mix(color, 255, .98), line: mix(color, 255, .84),
      accent: mix(color, 0, .55), accentDark: mix(color, 0, .68),
      accentSoft: mix(color, 255, .95), accentBorder: mix(color, 255, .72),
      heroStart: mix(color, 0, .65), heroEnd: mix(color, 0, .35),
      eyebrow: mix(color, 255, .85), subtitle: mix(color, 255, .93)
    };
  }

  window.AtelieStoreCustomization = Object.freeze({
    escape(value) {
      return String(value).replace(/[&<>"']/g, (character) => ({
        "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;"
      })[character]);
    },
    get() {
      const state = read();
      return state ? state.data : null;
    },
    version() {
      const state = read();
      return state ? `${state.version}:${state.id}` : "";
    },
    getPlan() {
      const state = readPlan();
      return state ? state.plan : null;
    },
    planVersion,
    async savePlan(plan, expectedVersion) {
      if (!channel || !navigator.locks) throw new Error("Este navegador não permite compartilhar o plano entre abas.");
      if (!["basic", "premium"].includes(plan)) throw new Error("Selecione um plano válido.");
      if (!token()) throw new Error("Entre na conta antes de salvar o plano.");
      return navigator.locks.request(PLAN_KEY, async () => {
        const currentToken = token();
        if (!currentToken) throw new Error("Entre na conta antes de salvar o plano.");
        channel.postMessage({ type: "plan-request", token: currentToken });
        await new Promise((resolve) => window.setTimeout(resolve, 200));
        if (token() !== currentToken) throw new Error("A sessão foi encerrada.");
        if (planVersion() !== expectedVersion) throw new Error("O plano foi alterado em outra aba. Recarregue a página.");
        const current = readPlan();
        const state = { token: currentToken, plan, version: Math.max(Date.now(), current ? current.version + 1 : 0), id: Math.random().toString(36).slice(2) };
        const previous = sessionStorage.getItem(PLAN_KEY);
        sessionStorage.setItem(PLAN_KEY, JSON.stringify(state));
        try {
          channel.postMessage({ type: "plan-state", token: currentToken, state });
        } catch (error) {
          if (previous === null) sessionStorage.removeItem(PLAN_KEY);
          else sessionStorage.setItem(PLAN_KEY, previous);
          throw error;
        }
      });
    },
    theme,
    save(data) {
      if (!channel) throw new Error("Este navegador não permite compartilhar a sessão entre abas.");
      const sessionToken = token();
      if (!sessionToken) throw new Error("Entre na conta antes de salvar a loja.");
      const existing = read();
      const state = {
        token: sessionToken, version: Math.max(Date.now(), existing ? existing.version + 1 : 0),
        id: Math.random().toString(36).slice(2), data
      };
      if (!validState(state)) throw new Error("Os dados da loja são inválidos.");
      const previous = sessionStorage.getItem(DATA_KEY);
      sessionStorage.setItem(DATA_KEY, JSON.stringify(state));
      try {
        channel.postMessage({ type: "state", token: sessionToken, state });
      } catch (error) {
        if (previous === null) sessionStorage.removeItem(DATA_KEY);
        else sessionStorage.setItem(DATA_KEY, previous);
        throw error;
      }
    },
    logout() {
      const hadCustomization = !!read();
      const hadPlan = !!readPlan();
      const hadProducts = window.AtelieProductSession ? window.AtelieProductSession.clear() : false;
      sessionStorage.removeItem(DATA_KEY);
      sessionStorage.removeItem(PLAN_KEY);
      localStorage.removeItem(TOKEN_KEY);
      return hadCustomization || hadPlan || hadProducts;
    },
    sync() {
      const sessionToken = token();
      if (channel && sessionToken) channel.postMessage({ type: "request", token: sessionToken });
    }
  });
})();
