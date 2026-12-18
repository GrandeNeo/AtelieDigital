(() => {
  const trigger = document.getElementById("more-trigger");
  const menu = document.getElementById("more-menu");
  const nav = trigger.closest(".bottom-nav");
  const planReady = new Promise((resolve) => window.setTimeout(resolve, 500));
  let checkingPlan = false;
  document.body.insertAdjacentHTML("beforeend", `
    <dialog class="more-dialog" id="more-plan-dialog" aria-labelledby="more-plan-title" aria-describedby="more-plan-description">
      <h2 id="more-plan-title">Benefícios</h2>
      <p id="more-plan-description"></p>
      <button type="button" data-more-close>Entendi</button>
    </dialog>
    <dialog class="more-dialog" id="more-sales-dialog" aria-labelledby="more-sales-title" aria-describedby="more-sales-description">
      <h2 id="more-sales-title">Resumo de vendas do mês</h2>
      <p id="more-sales-description">Números ilustrativos, não vinculados a vendas reais.</p>
      <div class="more-sales-grid">
        <div class="more-sales-metric"><span>Total em valor de vendas no mês</span><strong>R$ 1.250,00</strong></div>
        <div class="more-sales-metric"><span>Quantidade de itens vendidos</span><strong>8 itens</strong></div>
        <div class="more-sales-metric"><span>Comissão demonstrativa paga</span><strong>R$ 100,00</strong></div>
        <div class="more-sales-metric"><span>Total líquido (vendas − comissão)</span><strong>R$ 1.150,00</strong></div>
        <div class="more-sales-metric"><span>Total de visitas no mês</span><strong>1.284 visitas</strong></div>
      </div>
      <button type="button" data-more-close>Fechar painel</button>
    </dialog>`);
  const planDialog = document.getElementById("more-plan-dialog");
  const salesDialog = document.getElementById("more-sales-dialog");
  [planDialog, salesDialog].forEach((dialog) => {
    dialog.querySelector("[data-more-close]").addEventListener("click", () => dialog.close());
    dialog.addEventListener("close", () => { if (!trigger.hidden) trigger.focus(); });
  });

  function close(restoreFocus) {
    menu.hidden = true;
    trigger.setAttribute("aria-expanded", "false");
    if (restoreFocus && !trigger.hidden) trigger.focus();
  }
  function sync() {
    const loggedIn = !!localStorage.getItem("atelie-digital-user");
    trigger.hidden = !loggedIn;
    nav.classList.toggle("has-more", loggedIn);
    if (!loggedIn) {
      close(false);
      [planDialog, salesDialog].forEach((dialog) => { if (dialog.open) dialog.close(); });
    }
  }
  trigger.addEventListener("click", () => {
    if (!menu.hidden) { close(false); return; }
    menu.hidden = false;
    trigger.setAttribute("aria-expanded", "true");
    menu.querySelector('[role="menuitem"]').focus();
  });
  menu.addEventListener("click", async (event) => {
    const action = event.target.closest("[data-more-action]");
    if (!action) return;
    close(false);
    if (action.dataset.moreAction === "sales") {
      salesDialog.showModal();
      return;
    }
    if (action.dataset.moreAction !== "benefits" || checkingPlan) return;
    checkingPlan = true;
    trigger.disabled = true;
    try {
      await planReady;
      if (!localStorage.getItem("atelie-digital-user")) return;
      const store = window.AtelieCatalog.getStoreById("artesaos-bikeparts");
      const plan = window.AtelieStoreCustomization.getPlan() || store.plan;
      if (plan !== "basic" && plan !== "premium") throw new Error("Plano da loja inválido.");
      if (plan === "premium") {
        window.location.href = "beneficios.html";
      } else {
        document.getElementById("more-plan-description").textContent = "Para acessar os benefícios, é necessário assinar o Plano Premium.";
        planDialog.showModal();
      }
    } catch (error) {
      console.error("Não foi possível verificar o plano da loja.", error);
      document.getElementById("more-plan-description").textContent = "Não foi possível verificar seu plano. Tente novamente.";
      planDialog.showModal();
    } finally {
      checkingPlan = false;
      trigger.disabled = false;
    }
  });
  document.addEventListener("click", (event) => {
    if (!trigger.contains(event.target) && !menu.contains(event.target)) close(false);
  });
  document.addEventListener("focusin", (event) => {
    if (!menu.hidden && !trigger.contains(event.target) && !menu.contains(event.target)) close(false);
  });
  document.addEventListener("keydown", (event) => {
    if (menu.hidden) return;
    if (event.key === "Escape") {
      event.preventDefault();
      close(true);
    } else if (["ArrowDown", "ArrowUp", "Home", "End"].includes(event.key)) {
      event.preventDefault();
      const items = Array.from(menu.querySelectorAll('[role="menuitem"]'));
      const index = items.indexOf(document.activeElement);
      const next = event.key === "Home" ? 0 : event.key === "End" ? items.length - 1
        : (index + (event.key === "ArrowDown" ? 1 : -1) + items.length) % items.length;
      items[next].focus();
    }
  });
  window.addEventListener("storage", (event) => {
    if (event.key === "atelie-digital-user") sync();
  });
  window.AtelieMoreMenu = Object.freeze({ sync });
  sync();
})();
