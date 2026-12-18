const SPREADSHEET_ID = "REPLACE_WITH_GOOGLE_SHEET_ID";
const SHEET_NAME = "Eventos";
const SUMMARY_SHEET_NAME = "Resumo";
const HEADERS = [
  "received_at",
  "event_timestamp",
  "session_id",
  "event_id",
  "event",
  "page",
  "data_json"
];
const SUMMARY_HEADERS = [
  "session_id",
  "buscas",
  "produtos_visualizados",
  "adicoes_a_sacola",
  "calculos_de_frete",
  "solicitacoes_de_checkout",
  "checkouts_iniciados",
  "checkouts_demonstrativos_concluidos",
  "jornadas_vendedor_iniciadas",
  "cadastros_loja_concluidos",
  "cadastros_produto_concluidos",
  "planos_selecionados",
  "interesse_em_contato",
  "contato_recusado",
  "selecoes_de_servicos",
  "visualizacoes_da_loja",
  "visualizacoes_de_produto_vendedor",
  "tentativas_de_edicao",
  "tentativas_de_novo_produto",
  "aberturas_do_painel_de_vendas",
  "testes_de_vendedor_finalizados",
  "customizacoes_abertas",
  "customizacoes_salvas",
  "customizacoes_canceladas",
  "lojas_visualizadas",
  "cadastros_produto_abertos",
  "cadastros_produto_salvos",
  "cadastros_produto_cancelados",
  "edicoes_produto_abertas",
  "edicoes_produto_salvas",
  "edicoes_produto_canceladas",
  "planos_loja_abertos",
  "planos_loja_salvos",
  "planos_loja_cancelados",
  "jornadas_artesao_abertas",
  "etapas_artesao_welcome_concluidas",
  "etapas_artesao_store_concluidas",
  "etapas_artesao_product_concluidas",
  "etapas_artesao_plan_concluidas",
  "etapas_artesao_benefits_concluidas",
  "etapas_artesao_preview_concluidas",
  "retornos_artesao_welcome",
  "retornos_artesao_store",
  "retornos_artesao_product",
  "retornos_artesao_plan",
  "retornos_artesao_benefits",
  "retornos_artesao_preview",
  "jornadas_artesao_finalizadas",
  "contato_artesao_desejado",
  "contato_artesao_recusado"
];
const ALLOWED_PAGES = [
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
];
const ALLOWED_PRODUCT_IDS = [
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
];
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
const ALLOWED_SELLER_SERVICE_IDS = ["accounting", "marketing", "courses"];
const ALLOWED_ARTISAN_STEPS = ["welcome", "store", "product", "plan", "benefits", "preview"];
const ALLOWED_ARTISAN_CONTACT_CHOICES = ["wanted", "declined"];

function setupEventSheet() {
  const spreadsheet = SpreadsheetApp.openById(SPREADSHEET_ID);
  getOrCreateSheet_(spreadsheet, SHEET_NAME, HEADERS);
  getOrCreateSheet_(spreadsheet, SUMMARY_SHEET_NAME, SUMMARY_HEADERS);
}

function doGet() {
  return jsonResponse_({ ok: true, service: "atelie-metrics" });
}

function doPost(request) {
  const contents = request && request.postData && request.postData.contents;
  if (!contents) return jsonResponse_({ ok: false, error: "missing_body" });

  let payload;
  try {
    payload = JSON.parse(contents);
  } catch (error) {
    return jsonResponse_({ ok: false, error: "invalid_json" });
  }

  const validation = validateEvent_(payload);
  if (!validation.ok) {
    console.warn("Rejected metrics event:", validation.error);
    return jsonResponse_(validation);
  }

  const spreadsheet = SpreadsheetApp.openById(SPREADSHEET_ID);
  const sheet = spreadsheet.getSheetByName(SHEET_NAME);
  if (!sheet) throw new Error("Run setupEventSheet() before collecting events.");
  const summarySheet = spreadsheet.getSheetByName(SUMMARY_SHEET_NAME);
  if (!summarySheet) throw new Error("Run setupEventSheet() before collecting events.");

  const lock = LockService.getScriptLock();
  lock.waitLock(10000);
  try {
    sheet.appendRow([
      new Date(),
      validation.event.timestamp,
      validation.event.sessionId,
      validation.event.eventId,
      validation.event.name,
      validation.event.page,
      JSON.stringify(validation.event.data)
    ]);
    refreshSummary_(sheet, summarySheet);
  } finally {
    lock.releaseLock();
  }

  return jsonResponse_({ ok: true });
}

function getOrCreateSheet_(spreadsheet, name, headers) {
  let sheet = spreadsheet.getSheetByName(name);
  if (!sheet) sheet = spreadsheet.insertSheet(name);
  if (sheet.getLastRow() === 0) sheet.appendRow(headers);
  return sheet;
}

function refreshSummary_(eventsSheet, summarySheet) {
  const lastRow = eventsSheet.getLastRow();
  const eventRows = lastRow > 1
    ? eventsSheet.getRange(2, 1, lastRow - 1, HEADERS.length).getValues()
    : [];
  const sessions = new Map();
  const countColumns = {
    search_performed: 1,
    product_viewed: 2,
    product_added_to_cart: 3,
    shipping_calculated: 4,
    checkout_requested: 5,
    checkout_started: 6,
    demo_checkout_completed: 7,
    seller_journey_started: 8,
    seller_store_completed: 9,
    seller_product_completed: 10,
    seller_plan_selected: 11,
    seller_contact_wanted: 12,
    seller_contact_declined: 13,
    seller_services_selected: 14,
    seller_store_viewed: 15,
    seller_product_detail_opened: 16,
    seller_edit_unavailable_clicked: 17,
    seller_new_product_unavailable_clicked: 18,
    seller_sales_panel_opened: 19,
    seller_test_finished: 20,
    store_customization_opened: 21,
    store_customization_saved: 22,
    store_customization_canceled: 23,
    store_viewed: 24,
    store_plan_opened: 31,
    store_plan_saved: 32,
    store_plan_canceled: 33,
    artisan_journey_opened: 34,
    artisan_journey_finished: 47
  };

  eventRows.forEach((row) => {
    const sessionId = row[2];
    const eventName = row[4];
    if (!sessions.has(sessionId)) {
      sessions.set(sessionId, [sessionId, ...Array(SUMMARY_HEADERS.length - 1).fill(0)]);
    }
    let countColumn = countColumns[eventName];
    if (eventName === "product_editor_opened" || eventName === "product_editor_saved" || eventName === "product_editor_canceled") {
      let data;
      try {
        data = JSON.parse(row[6]);
      } catch (error) {
        console.warn("Invalid product editor event data in summary:", error);
        return;
      }
      const offset = eventName === "product_editor_opened" ? 0 : eventName === "product_editor_saved" ? 1 : 2;
      if (data.mode === "create") countColumn = 25 + offset;
      else if (data.mode === "edit") countColumn = 28 + offset;
    }
    if (eventName === "artisan_step_completed" || eventName === "artisan_step_returned" || eventName === "artisan_contact_choice") {
      let data;
      try {
        data = JSON.parse(row[6]);
      } catch (error) {
        console.warn("Invalid artisan event data in summary:", error);
        return;
      }
      if (!data || typeof data !== "object") return;
      if (eventName === "artisan_contact_choice") {
        const choiceIndex = ALLOWED_ARTISAN_CONTACT_CHOICES.indexOf(data.choice);
        if (choiceIndex !== -1) countColumn = 48 + choiceIndex;
      } else {
        const stepIndex = ALLOWED_ARTISAN_STEPS.indexOf(data.step);
        if (stepIndex !== -1) countColumn = (eventName === "artisan_step_completed" ? 35 : 41) + stepIndex;
      }
    }
    if (countColumn !== undefined) sessions.get(sessionId)[countColumn] += 1;
  });

  summarySheet.clearContents();
  summarySheet.appendRow(SUMMARY_HEADERS);
  const summaryRows = Array.from(sessions.values());
  if (summaryRows.length) {
    summarySheet.getRange(2, 1, summaryRows.length, SUMMARY_HEADERS.length).setValues(summaryRows);
  }
}

function validateEvent_(payload) {
  const topLevelKeys = ["eventId", "sessionId", "event", "page", "timestamp", "data"];
  if (!isPlainObject_(payload) || !hasExactKeys_(payload, topLevelKeys)) {
    return { ok: false, error: "invalid_event_shape" };
  }
  if (!isUuid_(payload.eventId) || !isUuid_(payload.sessionId)) {
    return { ok: false, error: "invalid_identifier" };
  }
  if (!Object.prototype.hasOwnProperty.call(EVENT_DATA_KEYS, payload.event)) {
    return { ok: false, error: "event_not_allowed" };
  }
  if (ALLOWED_PAGES.indexOf(payload.page) === -1) {
    return { ok: false, error: "page_not_allowed" };
  }
  if (typeof payload.timestamp !== "string" || Number.isNaN(Date.parse(payload.timestamp))) {
    return { ok: false, error: "invalid_timestamp" };
  }

  const data = payload.data;
  if (!isPlainObject_(data) || !hasExactKeys_(data, EVENT_DATA_KEYS[payload.event])) {
    return { ok: false, error: "invalid_event_data" };
  }
  if (payload.event === "search_performed" && !isIntegerInRange_(data.resultCount, 0, 15)) {
    return { ok: false, error: "invalid_result_count" };
  }
  if ((payload.event === "product_viewed" || payload.event === "product_added_to_cart")
      && ALLOWED_PRODUCT_IDS.indexOf(data.productId) === -1) {
    return { ok: false, error: "product_not_allowed" };
  }
  if ((payload.event === "product_editor_opened" || payload.event === "product_editor_saved" || payload.event === "product_editor_canceled")
      && data.mode !== "create" && data.mode !== "edit") {
    return { ok: false, error: "invalid_editor_mode" };
  }
  if (payload.event === "shipping_calculated") {
    if (data.context !== "product_detail" && data.context !== "cart") {
      return { ok: false, error: "shipping_context_not_allowed" };
    }
    if (!isIntegerInRange_(data.itemCount, 1, 100)) {
      return { ok: false, error: "invalid_item_count" };
    }
  }
  if ((payload.event === "checkout_requested"
      || payload.event === "checkout_started"
      || payload.event === "demo_checkout_completed")
      && !isIntegerInRange_(data.itemCount, 1, 100)) {
    return { ok: false, error: "invalid_item_count" };
  }
  if (payload.event === "seller_product_completed" && typeof data.madeToOrder !== "boolean") {
    return { ok: false, error: "invalid_product_production_time" };
  }
  if ((payload.event === "artisan_step_completed" || payload.event === "artisan_step_returned")
      && ALLOWED_ARTISAN_STEPS.indexOf(data.step) === -1) {
    return { ok: false, error: "invalid_artisan_step" };
  }
  if (payload.event === "artisan_contact_choice"
      && ALLOWED_ARTISAN_CONTACT_CHOICES.indexOf(data.choice) === -1) {
    return { ok: false, error: "invalid_artisan_contact_choice" };
  }
  if ((payload.event === "seller_plan_selected" || payload.event === "store_plan_saved")
      && data.plan !== "basic"
      && data.plan !== "premium") {
    return { ok: false, error: "invalid_seller_plan" };
  }
  if (payload.event === "seller_services_selected") {
    if (!Array.isArray(data.serviceIds)
        || data.serviceIds.length > ALLOWED_SELLER_SERVICE_IDS.length
        || new Set(data.serviceIds).size !== data.serviceIds.length
        || data.serviceIds.some((serviceId) => ALLOWED_SELLER_SERVICE_IDS.indexOf(serviceId) === -1)) {
      return { ok: false, error: "invalid_seller_services" };
    }
  }

  return {
    ok: true,
    event: {
      eventId: payload.eventId,
      sessionId: payload.sessionId,
      name: payload.event,
      page: payload.page,
      timestamp: new Date(payload.timestamp).toISOString(),
      data: data
    }
  };
}

function isPlainObject_(value) {
  return value !== null && typeof value === "object" && !Array.isArray(value);
}

function hasExactKeys_(value, expectedKeys) {
  const actualKeys = Object.keys(value).sort();
  const sortedExpectedKeys = expectedKeys.slice().sort();
  return actualKeys.length === sortedExpectedKeys.length
    && actualKeys.every((key, index) => key === sortedExpectedKeys[index]);
}

function isUuid_(value) {
  return typeof value === "string"
    && /^[a-f0-9]{8}-[a-f0-9]{4}-[a-f0-9]{4}-[a-f0-9]{4}-[a-f0-9]{12}$/i.test(value);
}

function isIntegerInRange_(value, minimum, maximum) {
  return Number.isInteger(value) && value >= minimum && value <= maximum;
}

function jsonResponse_(value) {
  return ContentService.createTextOutput(JSON.stringify(value))
    .setMimeType(ContentService.MimeType.JSON);
}
