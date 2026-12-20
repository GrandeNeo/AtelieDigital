(() => {
  const KEY = "atelie-artisan-journey";
  const steps = ["welcome", "store", "product", "plan", "benefits", "preview"];
  const categories = [
    "Casa & decoração", "Acessórios", "Velas & aromas", "Papelaria", "Autocuidado",
    "Arte & ilustração", "Brinquedos", "Pets", "Gastronomia", "Jardim & plantas", "Ciclismo",
    "Roupas & moda", "Joias & bijuterias", "Bolsas", "Calçados", "Artesanato sustentável"
  ];
  const initial = () => ({
    step: "welcome",
    store: { name: "", description: "", story: "", color: "#bb6248", banner: "" },
    product: { category: "", name: "", label: "", description: "", priceCents: 0, min: "0", max: "0", dimensions: null, photos: [] },
    plan: "premium",
    guideSeen: []
  });
  const $ = (id) => document.getElementById(id);
  const error = $("journey-error");
  const money = new Intl.NumberFormat("pt-BR", { style: "currency", currency: "BRL" });
  let state = initial();
  let storageBlocked = false;
  let processing = false;
  let selectedPhoto = 0;

  function showError(message) {
    error.textContent = message;
    error.hidden = !message;
  }
  try {
    const raw = sessionStorage.getItem(KEY);
    if (raw) {
      const saved = JSON.parse(raw);
      if (!saved || !steps.includes(saved.step) || !saved.store || !saved.product
          || !Array.isArray(saved.product.photos) || !["basic", "premium"].includes(saved.plan)) {
        throw new Error("Os dados temporários da jornada estão inválidos.");
      }
      state = saved;
      if (!Array.isArray(state.guideSeen)) state.guideSeen = [];
    }
  } catch (loadError) {
    storageBlocked = true;
    showError(`Não foi possível carregar a jornada: ${loadError.message}`);
  }
  function save() {
    if (storageBlocked) return false;
    try {
      sessionStorage.setItem(KEY, JSON.stringify(state));
      showError("");
      return true;
    } catch (saveError) {
      console.error("Não foi possível guardar a jornada nesta aba.", saveError);
      showError("Não foi possível guardar os dados nesta sessão. Libere espaço no navegador e tente novamente.");
      return false;
    }
  }
  function track(name, data = {}) {
    window.AtelieMetrics.track(name, data);
  }
  function navigate(step, direction) {
    if (processing) {
      showError("Aguarde o processamento das imagens antes de continuar.");
      return;
    }
    const previous = state.step;
    state.step = step;
    if (!save()) {
      state.step = previous;
      return;
    }
    stopGuide(false);
    track(direction === "back" ? "artisan_step_returned" : "artisan_step_completed", { step: previous });
    window.scrollTo(0, 0);
    renderStep();
  }
  function renderStep() {
    document.querySelectorAll("[data-step]").forEach((section) => { section.hidden = section.dataset.step !== state.step; });
    const index = steps.indexOf(state.step);
    $("progress-label").textContent = `Etapa ${index + 1} de ${steps.length}`;
    $("progress-fill").style.width = `${(index + 1) / steps.length * 100}%`;
    if (state.step !== "welcome") applyStoreTheme();
    if (state.step === "preview") renderStore();
    startGuide();
  }
  const dimensionKeys = ["weight", "height", "width", "depth"];
  const guideSteps = {
    store: [
      { target: "banner-action", image: "store-preview", title: "Imagem da loja", message: "Use Incluir para escolher uma imagem para o banner. Você poderá trocá-la depois." },
      { target: "store-name", title: "Nome da loja", message: "Informe o nome pelo qual seus clientes conhecerão seu ateliê." },
      { target: "store-description", title: "Descrição curta", message: "Resuma o que sua loja oferece em uma frase." },
      { target: "store-story", title: "História da loja", message: "Conte sobre sua trajetória, seu trabalho e o que torna suas peças especiais." },
      { target: "store-color", title: "Cor da página", message: "Escolha uma cor para personalizar a loja e a apresentação do produto." }
    ],
    product: [
      { target: "photo-actions", image: "photo-actions", title: "Fotos do produto", message: "Inclua uma ou duas imagens. A primeira será a capa; você poderá escolher outra." },
      { target: "product-category", title: "Categoria", message: "Selecione a categoria que melhor descreve sua peça." },
      { target: "product-name", title: "Nome do produto", message: "Escolha um nome que ajude o comprador a identificar sua peça." },
      { target: "product-label", title: "Rótulo", message: "Informe um destaque curto para apresentar o produto na vitrine." },
      { target: "product-description", title: "Descrição", message: "Descreva materiais, características e outros detalhes importantes para a compra." },
      { target: "product-price", title: "Preço de venda", message: "Informe o preço da peça. A comissão e o valor que você recebe aparecem abaixo." },
      { target: "production-min", title: "Prazo mínimo", message: "Informe o menor prazo de produção em dias úteis. Para pronta entrega, use zero nos dois prazos." },
      { target: "production-max", title: "Prazo máximo", message: "Informe o maior prazo em dias úteis; ele deve ser igual ou maior que o mínimo." },
      { target: "dimensions-open", title: "Dimensões", message: "Abra Dimensões para receber dicas sobre peso, altura, largura e comprimento." },
      { target: "dimension-weight", title: "Peso", message: "Informe o peso do produto em gramas, com um número inteiro maior que zero.", dimension: true },
      { target: "dimension-height", title: "Altura", message: "Informe a altura do produto em centímetros, com um número inteiro maior que zero.", dimension: true },
      { target: "dimension-width", title: "Largura", message: "Informe a largura do produto em centímetros, com um número inteiro maior que zero.", dimension: true },
      { target: "dimension-depth", title: "Comprimento", message: "Informe o comprimento em centímetros. Depois, salve as dimensões no formulário.", dimension: true }
    ]
  };
  let guideStep = null;
  let guideIndex = 0;
  let highlightedField = null;
  let guideDimensionDraft = null;
  let guideClosingDimensions = false;
  let pendingNativeChoice = null;
  let pointerDown = false;
  let guideScrollPending = false;

  function positionGuide() {
    if (!guideStep || !highlightedField) return;
    const guide = $("field-guide");
    if (!guide.classList.contains("field-guide-floating")) return;
    const dialog = highlightedField.closest("dialog");
    const boundary = dialog ? dialog.getBoundingClientRect() : null;
    const bounds = {
      top: Math.max(8, boundary ? boundary.top + 8 : 8),
      right: Math.min(window.innerWidth - 8, boundary ? boundary.right - 8 : window.innerWidth - 8),
      bottom: Math.min(window.innerHeight - 8, boundary ? boundary.bottom - 8 : window.innerHeight - 8),
      left: Math.max(8, boundary ? boundary.left + 8 : 8)
    };
    const target = highlightedField.getBoundingClientRect();
    const anchor = (highlightedField.closest(".field") || highlightedField).getBoundingClientRect();
    guide.style.visibility = target.bottom <= bounds.top || target.top >= bounds.bottom ? "hidden" : "";
    guide.style.maxWidth = `${bounds.right - bounds.left}px`;
    guide.style.maxHeight = `${bounds.bottom - bounds.top}px`;
    const size = guide.getBoundingClientRect();
    const gap = 8;
    const above = anchor.top - gap - size.height;
    const below = target.bottom + gap;
    const top = above >= bounds.top ? above
      : below + size.height <= bounds.bottom ? below
      : Math.max(bounds.top, Math.min(above, bounds.bottom - size.height));
    const left = dialog ? bounds.right - size.width : Math.min(target.left, bounds.right - size.width);
    guide.style.left = `${Math.max(bounds.left, left)}px`;
    guide.style.top = `${top}px`;
  }
  window.addEventListener("scroll", positionGuide, true);
  window.addEventListener("resize", positionGuide);
  function scrollGuideIntoView() {
    if (!guideStep || !highlightedField) return;
    highlightedField.scrollIntoView({ block: "nearest" });
    if ($("field-guide").classList.contains("field-guide-image")) {
      $("field-guide").scrollIntoView({ block: "nearest" });
    } else positionGuide();
  }
  function scheduleGuideScroll() {
    if (pointerDown) {
      guideScrollPending = true;
      return;
    }
    const step = guideStep;
    const index = guideIndex;
    requestAnimationFrame(() => {
      if (guideStep === step && guideIndex === index) scrollGuideIntoView();
    });
  }
  document.addEventListener("pointerdown", () => { pointerDown = true; }, true);
  ["pointerup", "pointercancel"].forEach((type) => document.addEventListener(type, () => {
    pointerDown = false;
    if (guideScrollPending) {
      guideScrollPending = false;
      setTimeout(scheduleGuideScroll, 0);
    }
  }, true));

  function stopGuide(restoreFocus = true) {
    if (!guideStep) return;
    const target = highlightedField;
    if (target) target.classList.remove("guide-highlight");
    highlightedField = null;
    guideStep = null;
    guideDimensionDraft = null;
    pendingNativeChoice = null;
    $("field-guide").hidden = true;
    if (restoreFocus && target && target.getClientRects().length) {
      const focusTarget = target.matches("button, input, select, textarea")
        ? target : target.querySelector("button:not([hidden])");
      if (focusTarget) focusTarget.focus({ preventScroll: true });
    }
  }
  function renderGuide(focusButton, automatic = false) {
    if (pendingNativeChoice && (pendingNativeChoice.step !== guideStep || pendingNativeChoice.index !== guideIndex)) {
      pendingNativeChoice = null;
    }
    const current = guideSteps[guideStep][guideIndex];
    const dimensions = $("dimensions-dialog");
    if (!current.dimension && dimensions.open) {
      guideDimensionDraft = Object.fromEntries(dimensionKeys.map((key) => [key, $(`dimension-${key}`).value]));
      guideClosingDimensions = true;
      dimensions.close();
    }
    if (highlightedField) highlightedField.classList.remove("guide-highlight");
    highlightedField = $(current.target);
    highlightedField.classList.add("guide-highlight");
    const guide = $("field-guide");
    guide.classList.toggle("field-guide-image", Boolean(current.image));
    guide.classList.toggle("field-guide-floating", !current.image);
    guide.style.removeProperty("top");
    guide.style.removeProperty("left");
    guide.style.removeProperty("max-width");
    guide.style.removeProperty("max-height");
    guide.style.removeProperty("visibility");
    if (current.image) {
      const container = $(current.image);
      (container.id === "photo-actions" ? container.parentElement : container).append(guide);
    } else {
      const anchor = highlightedField.closest(".field") || highlightedField.parentElement;
      anchor.before(guide);
    }
    $("field-guide-title").textContent = current.title;
    $("field-guide-message").textContent = current.message;
    $("field-guide-progress").textContent = `${guideIndex + 1} de ${guideSteps[guideStep].length}`;
    $("field-guide-previous").disabled = guideIndex === 0;
    const lastTip = guideIndex === guideSteps[guideStep].length - 1;
    const nextButton = $("field-guide-next");
    nextButton.disabled = current.target === "dimensions-open";
    nextButton.textContent = lastTip ? "✓" : "→";
    nextButton.setAttribute("aria-label", lastTip ? "Concluir guia de preenchimento" : "Próxima dica");
    nextButton.title = lastTip ? "Concluir guia" : "Próxima dica";
    $("field-guide").hidden = false;
    positionGuide();
    if (automatic) {
      scheduleGuideScroll();
      return;
    }
    scrollGuideIntoView();
    if (focusButton) {
      const button = $(focusButton);
      (button.disabled ? highlightedField : button).focus({ preventScroll: true });
    } else $("field-guide").focus({ preventScroll: true });
  }
  function startGuide() {
    if (!guideSteps[state.step] || state.guideSeen.includes(state.step)) return;
    state.guideSeen.push(state.step);
    if (!save()) {
      state.guideSeen.pop();
      return;
    }
    guideStep = state.step;
    guideIndex = 0;
    renderGuide();
  }
  $("field-guide-close").addEventListener("click", () => stopGuide());
  $("field-guide-previous").addEventListener("click", () => {
    if (guideIndex > 0) { guideIndex -= 1; renderGuide("field-guide-previous"); }
  });
  $("field-guide-next").addEventListener("click", () => {
    if (guideIndex === guideSteps[guideStep].length - 1) stopGuide();
    else { guideIndex += 1; renderGuide("field-guide-next"); }
  });
  function advanceGuideAutomatically() {
    if (guideIndex === guideSteps[guideStep].length - 1) stopGuide(false);
    else { guideIndex += 1; renderGuide(null, true); }
  }
  function finishNativeChoice() {
    const pending = pendingNativeChoice;
    if (!pending || !pending.completed || !document.hasFocus()) return;
    pendingNativeChoice = null;
    if (guideStep === pending.step && guideIndex === pending.index) advanceGuideAutomatically();
  }
  document.addEventListener("click", (event) => {
    if (!guideStep || !highlightedField) return;
    const button = event.target.closest("button");
    if (highlightedField.id === "banner-action" && button === highlightedField
        || highlightedField.id === "photo-actions" && button && highlightedField.contains(button)
        || highlightedField.id === "store-color" && event.target === highlightedField) {
      const input = button === $("banner-action") ? $("store-banner")
        : button === $("photo-add") ? $("product-images")
        : event.target === $("store-color") ? $("store-color") : null;
      if (input) {
        pendingNativeChoice = { input, step: guideStep, index: guideIndex, completed: false, lostFocus: false };
      }
    }
  }, true);
  document.addEventListener("click", (event) => {
    if (!guideStep || !highlightedField) return;
    const button = event.target.closest("button");
    if (highlightedField.id === "photo-actions" && button && button !== $("photo-add")
        && highlightedField.contains(button)) {
      advanceGuideAutomatically();
    }
  });
  window.addEventListener("blur", () => {
    pointerDown = false;
    if (guideScrollPending) {
      guideScrollPending = false;
      scheduleGuideScroll();
    }
    if (pendingNativeChoice) pendingNativeChoice.lostFocus = true;
  });
  window.addEventListener("focus", () => {
    if (pendingNativeChoice && pendingNativeChoice.input.type === "color" && pendingNativeChoice.lostFocus) {
      pendingNativeChoice.completed = true;
    }
    finishNativeChoice();
  });
  [$("store-banner"), $("product-images")].forEach((input) => {
    input.addEventListener("cancel", () => {
      if (pendingNativeChoice && pendingNativeChoice.input === input) {
        pendingNativeChoice.completed = true;
        finishNativeChoice();
      }
    });
  });
  document.addEventListener("change", (event) => {
    const field = event.target;
    if (pendingNativeChoice && pendingNativeChoice.input === field) {
      pendingNativeChoice.completed = true;
      finishNativeChoice();
      return;
    }
    if (!guideStep || field !== highlightedField) return;
    if ((field.matches("select") || field.type === "color") && field.value && field.checkValidity()) {
      advanceGuideAutomatically();
    }
  });
  function canAdvanceFromField(field) {
    if (!guideStep || field !== highlightedField || !field.matches("input:not([type=color]), textarea")) return false;
    if (!field.value.trim() || !field.checkValidity()) return false;
    if (field.id === "product-price" && !state.product.priceCents) return false;
    if (field.id === "production-max" && Number(field.value) < Number($("production-min").value)) return false;
    return true;
  }
  document.addEventListener("keydown", (event) => {
    if (event.key === "Tab" && !event.shiftKey && !event.ctrlKey && !event.altKey && !event.metaKey
        && canAdvanceFromField(event.target)) {
      advanceGuideAutomatically();
      if (highlightedField && highlightedField.matches("button, input, select, textarea")) {
        event.preventDefault();
        highlightedField.focus();
      }
    }
  });
  document.addEventListener("focusout", (event) => {
    if (!canAdvanceFromField(event.target)) return;
    if (event.relatedTarget && (event.relatedTarget.closest("#field-guide") || event.relatedTarget.closest("button, a"))) return;
    advanceGuideAutomatically();
  });
  $("dimensions-dialog").addEventListener("close", () => {
    if (guideClosingDimensions) {
      guideClosingDimensions = false;
      return;
    }
    if (guideStep && guideSteps[guideStep][guideIndex].dimension) stopGuide(false);
  });
  function applyStoreTheme() {
    window.AtelieStoreTheme.apply({ theme: window.AtelieStoreTheme.fromColor(state.store.color) });
  }
  function renderHero(prefix) {
    const image = $(`${prefix}-image`);
    image.hidden = !state.store.banner;
    if (state.store.banner) image.src = state.store.banner;
    else image.removeAttribute("src");
  }
  function renderStorePreview() {
    $("store-preview-name").textContent = state.store.name || "Sua loja";
    $("store-preview-description").textContent = state.store.description || "Seu trabalho em destaque";
    const action = state.store.banner ? "Trocar" : "Incluir";
    $("banner-action").textContent = action;
    $("banner-action").setAttribute("aria-label", `${action} imagem do banner`);
    renderHero("store-preview");
  }
  function renderStore() {
    $("final-name").textContent = state.store.name;
    $("final-description").textContent = state.store.description;
    $("final-banner").hidden = !state.store.banner;
    if (state.store.banner) $("final-banner").src = state.store.banner;
    else $("final-banner").removeAttribute("src");
    $("final-label").textContent = state.product.label;
    $("final-product").textContent = state.product.name;
    $("final-category").textContent = state.product.category;
    const min = Number(state.product.min);
    const max = Number(state.product.max);
    const production = max === 0 ? "Pronta entrega" : min === max ? `${max} dias úteis` : `${min} a ${max} dias úteis`;
    $("final-production").textContent = `Produção estimada: ${production}`;
    $("final-price").textContent = money.format(state.product.priceCents / 100);
    $("final-photo").src = state.product.photos[0];
    $("final-photo").alt = state.product.name;
  }
  function renderMoney() {
    const cents = state.product.priceCents;
    $("product-price").value = money.format(cents / 100);
    const commission = Math.round(cents * 0.08);
    $("commission").textContent = money.format(-commission / 100);
    $("net").textContent = money.format((cents - commission) / 100);
  }
  function renderPhotos() {
    const photos = state.product.photos;
    selectedPhoto = Math.max(0, Math.min(selectedPhoto, photos.length - 1));
    $("photo-preview").hidden = !photos.length;
    $("photo-empty").hidden = !!photos.length;
    $("photo-add").hidden = photos.length >= 2;
    $("photo-remove").hidden = $("photo-cover").hidden = !photos.length;
    $("photo-previous").hidden = $("photo-next").hidden = photos.length < 2;
    $("photo-cover").setAttribute("aria-pressed", String(photos.length > 0 && selectedPhoto === 0));
    $("photo-status").textContent = photos.length ? `Foto ${selectedPhoto + 1} de ${photos.length}${selectedPhoto === 0 ? " · capa" : ""}` : "Inclua uma ou duas imagens.";
    if (photos.length) {
      $("photo-preview").src = photos[selectedPhoto];
      $("photo-preview").alt = `Imagem ${selectedPhoto + 1} do produto`;
    } else $("photo-preview").removeAttribute("src");
  }
  function renderDimensions() {
    const d = state.product.dimensions;
    $("dimensions-status").textContent = d
      ? `Peso: ${d.weight}g · Altura: ${d.height}cm · Largura: ${d.width}cm · Comprimento: ${d.depth}cm`
      : "Preencha as dimensões do produto.";
  }
  function setImageProcessing(value) {
    processing = value;
    document.querySelectorAll("[data-next], #store-form button[type=submit], #product-form button[type=submit], #photo-add, #banner-action, #store-banner, #product-images").forEach((control) => { control.disabled = value; });
  }
  function readFields() {
    ["name", "description", "story", "color"].forEach((key) => { $(`store-${key}`).value = state.store[key]; });
    ["category", "name", "label", "description"].forEach((key) => { $(`product-${key}`).value = state.product[key]; });
    $("production-min").value = state.product.min;
    $("production-max").value = state.product.max;
    document.querySelector(`input[name="plan"][value="${state.plan}"]`).checked = true;
    renderStorePreview(); renderMoney(); renderPhotos(); renderDimensions(); renderStep();
  }
  categories.forEach((value) => {
    const option = document.createElement("option");
    option.value = value;
    option.textContent = value;
    $("product-category").append(option);
  });
  readFields();
  window.AtelieMetrics.trackOnConsent("artisan_journey_opened", {});

  document.querySelectorAll("[data-back]").forEach((button) => button.addEventListener("click", () => {
    navigate(steps[steps.indexOf(state.step) - 1], "back");
  }));
  document.querySelectorAll("[data-next]").forEach((button) => button.addEventListener("click", () => {
    navigate(steps[steps.indexOf(state.step) + 1], "next");
  }));
  ["name", "description", "story", "color"].forEach((key) => {
    $(`store-${key}`).addEventListener("input", (event) => {
      event.target.setCustomValidity("");
      state.store[key] = event.target.value;
      if (key === "color") applyStoreTheme();
      renderStorePreview();
      save();
    });
  });
  $("banner-action").addEventListener("click", () => $("store-banner").click());
  $("store-banner").addEventListener("change", async (event) => {
    const file = event.target.files[0];
    if (!file) return;
    setImageProcessing(true);
    try {
      if (!file.type.startsWith("image/")) throw new Error("Escolha um arquivo de imagem válido.");
      const banner = await window.AtelieImages.compress(file, 1600);
      const previous = state.store.banner;
      state.store.banner = banner;
      if (!save()) state.store.banner = previous;
      renderStorePreview();
    } catch (imageError) {
      showError(imageError.message);
    } finally {
      event.target.value = "";
      setImageProcessing(false);
    }
  });
  $("store-form").addEventListener("submit", (event) => {
    event.preventDefault();
    for (const key of ["name", "description", "story"]) {
      const field = $(`store-${key}`);
      field.setCustomValidity(field.value.trim() ? "" : "Preencha este campo.");
      if (!field.reportValidity()) return;
      state.store[key] = field.value.trim();
    }
    navigate("product", "next");
  });
  ["category", "name", "label", "description"].forEach((key) => {
    $(`product-${key}`).addEventListener("input", (event) => {
      event.target.setCustomValidity("");
      state.product[key] = event.target.value;
      save();
    });
  });
  ["min", "max"].forEach((key) => {
    $(`production-${key}`).addEventListener("input", (event) => {
      $("production-max").setCustomValidity("");
      state.product[key] = event.target.value;
      save();
    });
  });
  $("product-price").addEventListener("input", (event) => {
    state.product.priceCents = Number(event.target.value.replace(/\D/g, "").slice(0, 8) || 0);
    renderMoney();
    save();
  });
  $("photo-add").addEventListener("click", () => $("product-images").click());
  $("photo-remove").addEventListener("click", () => {
    state.product.photos.splice(selectedPhoto, 1);
    save(); renderPhotos();
    if (!state.product.photos.length) $("photo-add").focus();
  });
  $("photo-cover").addEventListener("click", () => {
    if (selectedPhoto === 0) return;
    state.product.photos.unshift(state.product.photos.splice(selectedPhoto, 1)[0]);
    selectedPhoto = 0; save(); renderPhotos();
  });
  ["photo-previous", "photo-next"].forEach((id) => $(id).addEventListener("click", () => {
    selectedPhoto = (selectedPhoto + 1) % state.product.photos.length;
    renderPhotos();
  }));
  $("product-images").addEventListener("change", async (event) => {
    const files = Array.from(event.target.files);
    if (!files.length) return;
    if (files.length + state.product.photos.length > 2) {
      showError("Selecione no máximo duas imagens. Remova uma imagem para substituí-la.");
      event.target.value = "";
      return;
    }
    setImageProcessing(true);
    try {
      if (files.some((file) => !file.type.startsWith("image/"))) throw new Error("Escolha arquivos de imagem válidos.");
      const results = await Promise.all(files.map((file) => window.AtelieImages.compress(file, 1600)));
      const previous = state.product.photos.slice();
      selectedPhoto = previous.length;
      state.product.photos.push(...results);
      if (!save()) state.product.photos = previous;
      renderPhotos();
    } catch (imageError) {
      showError(imageError.message);
    } finally {
      event.target.value = "";
      setImageProcessing(false);
    }
  });
  $("dimensions-open").addEventListener("click", () => {
    dimensionKeys.forEach((key) => { $(`dimension-${key}`).value = state.product.dimensions ? state.product.dimensions[key] : ""; });
    if (guideStep === "product" && guideDimensionDraft) {
      dimensionKeys.forEach((key) => { $(`dimension-${key}`).value = guideDimensionDraft[key]; });
    }
    $("dimensions-dialog").showModal();
    if (guideStep === "product") {
      guideIndex = guideSteps.product.findIndex((step) => step.dimension);
      renderGuide("field-guide-next");
    }
  });
  $("dimensions-cancel").addEventListener("click", () => $("dimensions-dialog").close());
  $("dimensions-form").addEventListener("submit", (event) => {
    event.preventDefault();
    state.product.dimensions = Object.fromEntries(dimensionKeys.map((key) => [key, Number($(`dimension-${key}`).value)]));
    if (!save()) return;
    renderDimensions();
    $("dimensions-dialog").close();
  });
  $("product-form").addEventListener("submit", (event) => {
    event.preventDefault();
    for (const key of ["name", "label", "description"]) {
      const field = $(`product-${key}`);
      field.setCustomValidity(field.value.trim() ? "" : "Preencha este campo.");
      if (!field.reportValidity()) return;
      state.product[key] = field.value.trim();
    }
    if (!state.product.priceCents) { showError("Informe um preço maior que zero."); $("product-price").focus(); return; }
    if (!state.product.photos.length) { showError("Inclua pelo menos uma imagem."); $("photo-add").focus(); return; }
    if (!state.product.dimensions || dimensionKeys.some((key) => !state.product.dimensions[key])) {
      showError("Preencha e salve todas as dimensões do produto."); $("dimensions-open").focus(); return;
    }
    if (Number(state.product.min) > Number(state.product.max)) {
      $("production-max").setCustomValidity("O prazo máximo deve ser maior ou igual ao mínimo.");
      $("production-max").reportValidity(); return;
    }
    navigate("plan", "next");
  });
  $("plan-form").addEventListener("change", (event) => {
    if (event.target.name === "plan") { state.plan = event.target.value; save(); }
  });
  $("plan-form").addEventListener("submit", (event) => { event.preventDefault(); navigate("benefits", "next"); });
  document.querySelectorAll("[data-benefit]").forEach((button) => button.addEventListener("click", () => {
    $("benefit-title").textContent = button.textContent;
    $("benefit-dialog").showModal();
  }));
  $("story-open").addEventListener("click", () => {
    $("story-title").textContent = state.store.name;
    $("story-copy").textContent = state.store.story;
    $("story-dialog").showModal();
  });
  document.querySelectorAll("[data-close]").forEach((button) => button.addEventListener("click", () => $(button.dataset.close).close()));
  $("finish").addEventListener("click", () => $("finish-dialog").showModal());
  const contact = $("contact-value");
  contact.addEventListener("input", () => contact.setCustomValidity(""));
  contact.addEventListener("blur", () => {
    if (/[a-z@]/i.test(contact.value)) return;
    const digits = contact.value.replace(/\D/g, "").slice(0, 13);
    const hasCountry = digits.startsWith("55") && digits.length > 11;
    const national = hasCountry ? digits.slice(2) : digits;
    const area = national.slice(0, 2);
    const number = national.slice(2, 11);
    const split = number.length > 8 ? 5 : 4;
    contact.value = `${hasCountry ? "+55 " : ""}${area ? `(${area}${area.length === 2 ? ")" : ""}` : ""}${number ? ` ${number.slice(0, split)}${number.length > split ? `-${number.slice(split)}` : ""}` : ""}`;
  });
  function finish(choice) {
    try {
      sessionStorage.removeItem(KEY);
    } catch (removeError) {
      showError(`Não foi possível limpar os dados da jornada: ${removeError.message}`);
      $("finish-dialog").close();
      return;
    }
    contact.value = "";
    track("artisan_contact_choice", { choice });
    track("artisan_step_completed", { step: "preview" });
    track("artisan_journey_finished");
    window.location.href = "jornada-artesao.html";
  }
  $("contact-form").addEventListener("submit", (event) => {
    event.preventDefault();
    const value = contact.value.trim();
    const digits = value.replace(/\D/g, "");
    const valid = value.includes("@") ? /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value) : digits.length >= 10 && digits.length <= 13;
    if (!valid) {
      contact.setCustomValidity(value.includes("@") ? "Informe um e-mail válido." : "Informe um WhatsApp com DDD.");
      contact.reportValidity();
      return;
    }
    finish("wanted");
  });
  $("contact-decline").addEventListener("click", () => finish("declined"));
  $("finish-dialog").addEventListener("close", () => { contact.value = ""; contact.setCustomValidity(""); });
})();
