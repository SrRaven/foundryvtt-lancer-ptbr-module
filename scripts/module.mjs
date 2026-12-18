// LANCER pt-BR — módulo de tradução para o sistema original Eranziel/foundryvtt-lancer
// Requer Foundry VTT v13 e system lancer 3.1.3+ (dados 3.1.7).
// Sem dependências externas; ESM nativo servido por modules/lancer-ptbr/scripts/module.mjs.

import ptBR from "../lang/pt-BR.mjs";
import { phrases as overlayPhrases, patternSpecs } from "../lang/overlay.mjs";
import templateSources from "../data/template-sources.mjs";
import { tourI18n } from "../data/tours.mjs";
import packs from "../data/packs.mjs";

export const MODULE_ID = "lancer-ptbr";
export const MODULE_VERSION = "1.0.1";
export const SYSTEM_ID = "lancer";
const TEMPLATE_PREFIX = "systems/lancer/templates/";

let importInProgress = false;
let cachedImportCP = null;

/* ------------------------------------------------------------------ */
/* i18n                                                                */
/* ------------------------------------------------------------------ */

function isPlainObject(value) {
  return Boolean(value) && typeof value === "object" && !Array.isArray(value);
}

function deepMerge(target, source) {
  if (!isPlainObject(target) || !isPlainObject(source)) return target;
  for (const [key, value] of Object.entries(source)) {
    if (isPlainObject(value)) {
      if (!isPlainObject(target[key])) target[key] = {};
      deepMerge(target[key], value);
    } else {
      target[key] = value;
    }
  }
  return target;
}

export function mergeTranslations() {
  const i18n = globalThis.game?.i18n;
  if (!i18n) return false;
  if (!isPlainObject(i18n.translations)) i18n.translations = {};
  deepMerge(i18n.translations, ptBR);
  deepMerge(i18n.translations, tourI18n);
  return true;
}

/* ------------------------------------------------------------------ */
/* Overrides síncronos de templates do sistema                         */
/* ------------------------------------------------------------------ */

export function installTemplatePartials() {
  const H = globalThis.Handlebars;
  if (!H || typeof H.compile !== "function") {
    console.warn(`${MODULE_ID} | Handlebars indisponível; templates traduzidos não instalados.`);
    return 0;
  }
  if (!H.partials || typeof H.partials !== "object") H.partials = {};
  let installed = 0;
  for (const [relativePath, source] of Object.entries(templateSources)) {
    const key = `${TEMPLATE_PREFIX}${relativePath}`;
    let compiled;
    try {
      compiled = H.compile(source);
    } catch (err) {
      console.error(`${MODULE_ID} | Falha ao compilar template ${relativePath}`, err);
      continue;
    }
    try {
      const current = Object.getOwnPropertyDescriptor(H.partials, key);
      if (current && typeof current.get === "function" && current.get.__lancerPtbr) {
        installed++;
        continue;
      }
      const getter = function lancerPtbrTemplate() {
        return compiled;
      };
      getter.__lancerPtbr = true;
      Object.defineProperty(H.partials, key, {
        configurable: true,
        enumerable: true,
        get: getter,
        set() {
          // Impede que preloadTemplates()/loadTemplates() do sistema substitua o template traduzido.
        },
      });
      installed++;
    } catch (err) {
      console.error(`${MODULE_ID} | Não foi possível sobrescrever o partial ${key}`, err);
    }
  }
  return installed;
}

/* ------------------------------------------------------------------ */
/* Runtime overlay para strings fixas em TS/Svelte do sistema          */
/* ------------------------------------------------------------------ */

const normalizeText = value => value.replace(/\s+/g, " ").trim();
const hasOwn = (obj, key) => Object.prototype.hasOwnProperty.call(obj, key);

const compiledPatterns = patternSpecs.map(spec => ({
  re: new RegExp(spec.source),
  names: spec.names,
  pt: spec.pt,
}));

function translateCore(core) {
  if (!core) return core;
  const normalized = normalizeText(core);
  if (!normalized) return core;
  if (hasOwn(overlayPhrases, normalized)) return overlayPhrases[normalized];
  for (const pattern of compiledPatterns) {
    const match = pattern.re.exec(normalized);
    if (!match) continue;
    const values = Object.create(null);
    for (let i = 0; i < pattern.names.length; i++) {
      const name = pattern.names[i];
      if (!(name in values)) values[name] = match[i + 1];
    }
    return pattern.pt.replace(/\{([A-Za-z0-9_]+)\}/g, (whole, name) =>
      name in values ? values[name] : whole
    );
  }
  return core;
}

export function translateString(input) {
  if (typeof input !== "string" || !input) return input;
  const leading = (input.match(/^\s*/) || [""])[0];
  const trailing = (input.match(/\s*$/) || [""])[0];
  const end = input.length - trailing.length;
  const core = input.slice(leading.length, Math.max(leading.length, end));
  if (!core) return input;
  let translated = translateCore(core);
  const prefix = "LANCER | ";
  if (translated === core && core.startsWith(prefix)) {
    const rest = core.slice(prefix.length);
    const restTranslated = translateCore(rest);
    if (restTranslated !== rest) translated = prefix + restTranslated;
  }
  if (translated === core) return input;
  return leading + translated + trailing;
}

const OVERLAY_SKIP_SELECTOR =
  "script, style, code, pre, textarea, [contenteditable='true'], .editor-content, .prosemirror, [data-lancer-ptbr-skip]";
const OVERLAY_SCOPE_SELECTOR =
  ".lancer, .lancer-sheet, [class*='lancer-'], [id^='lancer-'], #accdiff-hud, #damage-hud, #structstress, #hudzone, .lcp-manager, .lancer-hud, .lancer-hud-body";
const OVERLAY_ATTRS = ["title", "placeholder", "aria-label", "data-tooltip", "alt"];
const OVERLAY_ATTR_FILTER = [...OVERLAY_ATTRS, "value"];

function isOverlayEnabled() {
  try {
    return globalThis.game?.settings?.get(MODULE_ID, "runtimeOverlay") !== false;
  } catch {
    return true;
  }
}

function translateAttributes(element) {
  for (const attr of OVERLAY_ATTRS) {
    const value = element.getAttribute?.(attr);
    if (!value) continue;
    const translated = translateString(value);
    if (translated !== value) element.setAttribute(attr, translated);
  }
  if (
    element.tagName === "INPUT" &&
    element.value &&
    ["button", "submit", "reset"].includes(String(element.type || "").toLowerCase())
  ) {
    const translated = translateString(element.value);
    if (translated !== element.value) element.value = translated;
  }
}

function translateSubtree(root) {
  if (!root || !isOverlayEnabled()) return;
  const doc = root.ownerDocument || globalThis.document;
  if (root.nodeType === 3) {
    const parent = root.parentElement;
    if (parent && parent.closest(OVERLAY_SKIP_SELECTOR)) return;
    const translated = translateString(root.nodeValue || "");
    if (translated !== root.nodeValue) root.nodeValue = translated;
    return;
  }
  if (root.nodeType !== 1) return;
  if (root.matches?.(OVERLAY_SKIP_SELECTOR)) return;
  translateAttributes(root);
  const walker = doc.createTreeWalker(root, 4 /* NodeFilter.SHOW_TEXT */, {
    acceptNode(node) {
      const parent = node.parentElement;
      if (parent && parent.closest(OVERLAY_SKIP_SELECTOR)) return 2; // FILTER_REJECT
      return 1; // FILTER_ACCEPT
    },
  });
  let node;
  while ((node = walker.nextNode())) {
    const translated = translateString(node.nodeValue || "");
    if (translated !== node.nodeValue) node.nodeValue = translated;
  }
  for (const element of root.querySelectorAll("*")) {
    if (element.closest(OVERLAY_SKIP_SELECTOR)) continue;
    translateAttributes(element);
  }
}

export const runtimeOverlay = {
  observer: null,
  pending: null,
  timer: null,
  chatHookRegistered: false,

  collectScopesForMutation(mutation, scopes) {
    if (mutation.type === "characterData") {
      const parent = mutation.target.parentElement;
      const scope = parent?.closest?.(OVERLAY_SCOPE_SELECTOR);
      if (scope) scopes.add(scope);
      return;
    }
    if (mutation.type === "attributes") {
      const scope = mutation.target.closest?.(OVERLAY_SCOPE_SELECTOR);
      if (scope) scopes.add(scope);
      return;
    }
    for (const added of mutation.addedNodes) {
      if (added.nodeType === 3) {
        const scope = added.parentElement?.closest?.(OVERLAY_SCOPE_SELECTOR);
        if (scope) scopes.add(scope);
      } else if (added.nodeType === 1) {
        const scope = added.closest?.(OVERLAY_SCOPE_SELECTOR);
        if (scope) scopes.add(scope);
        else if (added.querySelectorAll) {
          for (const inner of added.querySelectorAll(OVERLAY_SCOPE_SELECTOR)) scopes.add(inner);
        }
      }
    }
  },

  flush() {
    this.timer = null;
    const scopes = this.pending;
    this.pending = null;
    if (!scopes || !scopes.size) return;
    for (const scope of scopes) translateSubtree(scope);
  },

  start() {
    if (typeof document === "undefined" || typeof MutationObserver === "undefined") return false;
    if (!isOverlayEnabled()) return false;
    if (this.observer) return true;
    const body = document.body || document.documentElement;
    if (!body) return false;
    this.observer = new MutationObserver(mutations => {
      if (!this.pending) this.pending = new Set();
      for (const mutation of mutations) this.collectScopesForMutation(mutation, this.pending);
      if (this.pending.size && !this.timer) {
        this.timer = setTimeout(() => this.flush(), 16);
      }
    });
    this.observer.observe(body, {
      subtree: true,
      childList: true,
      characterData: true,
      attributes: true,
      attributeFilter: OVERLAY_ATTR_FILTER,
    });
    if (!this.chatHookRegistered && globalThis.Hooks?.on) {
      this.chatHookRegistered = true;
      globalThis.Hooks.on("renderChatMessageHTML", (_message, html) => {
        if (!isOverlayEnabled()) return;
        if (html?.nodeType === 1) translateSubtree(html);
      });
    }
    for (const element of document.querySelectorAll(OVERLAY_SCOPE_SELECTOR)) translateSubtree(element);
    return true;
  },

  stop() {
    if (this.observer) {
      this.observer.disconnect();
      this.observer = null;
    }
    if (this.timer) {
      clearTimeout(this.timer);
      this.timer = null;
    }
    this.pending = null;
  },
};

export function patchNotifications() {
  const notifications = globalThis.ui?.notifications;
  if (!notifications || notifications.__lancerPtbrPatched) return false;
  for (const level of ["info", "warn", "error"]) {
    const original = notifications[level];
    if (typeof original !== "function") continue;
    notifications[level] = function patchedNotification(message, ...args) {
      let output = message;
      try {
        if (isOverlayEnabled() && typeof message === "string") output = translateString(message);
      } catch {
        output = message;
      }
      return original.call(this, output, ...args);
    };
  }
  try {
    Object.defineProperty(notifications, "__lancerPtbrPatched", { value: true, enumerable: false });
  } catch {
    notifications.__lancerPtbrPatched = true;
  }
  return true;
}

/* ------------------------------------------------------------------ */
/* Settings do módulo                                                  */
/* ------------------------------------------------------------------ */

function registerSettings() {
  const s = globalThis.game.settings;
  s.register(MODULE_ID, "installedVersion", {
    name: "Versão dos dados pt-BR instalada",
    hint: "Controle interno do módulo.",
    scope: "world",
    config: false,
    type: String,
    default: "",
  });
  s.register(MODULE_ID, "lastImport", {
    name: "Última importação dos dados pt-BR",
    hint: "Controle interno do módulo.",
    scope: "world",
    config: false,
    type: Object,
    default: {},
  });
  s.register(MODULE_ID, "forceReimport", {
    name: "Reimportar dados pt-BR ao carregar",
    hint: "Marque para regravar os 9 pacotes de dados traduzidos nos compêndios world.* no próximo carregamento. A opção volta a false após a importação.",
    scope: "world",
    config: true,
    type: Boolean,
    default: false,
  });
  s.register(MODULE_ID, "runtimeOverlay", {
    name: "Traduzir textos fixos da interface (runtime)",
    hint: "Substitui em tempo de execução textos hardcoded do sistema (TS/Svelte) usando o dicionário pt-BR. Desative se usar outro módulo de tradução ou notar conflitos.",
    scope: "client",
    config: true,
    type: Boolean,
    default: true,
    onChange: value => {
      if (value) {
        if (globalThis.game?.ready) {
          patchNotifications();
          runtimeOverlay.start();
        }
      } else {
        runtimeOverlay.stop();
      }
    },
  });
}

/* ------------------------------------------------------------------ */
/* Descoberta e chamada do importCP do sistema original               */
/* ------------------------------------------------------------------ */

export function resolveSiteRoot(moduleUrl = import.meta.url) {
  return new URL("../../../", moduleUrl).href;
}

export async function discoverImportCP(rootUrl) {
  if (cachedImportCP && !rootUrl) return cachedImportCP;
  const root = rootUrl || resolveSiteRoot();
  const systemBase = new URL("systems/lancer/", root).href;
  let entry = "lancer.mjs";
  try {
    const manifestResponse = await fetch(new URL("systems/lancer/system.json", root));
    if (manifestResponse.ok) {
      const manifest = await manifestResponse.json();
      if (Array.isArray(manifest.esmodules) && typeof manifest.esmodules[0] === "string") {
        entry = manifest.esmodules[0];
      }
    }
  } catch (err) {
    console.warn(`${MODULE_ID} | system.json do sistema lancer não pôde ser lido; usando lancer.mjs.`, err);
  }
  const entryUrl = new URL(entry, systemBase).href;
  const entryResponse = await fetch(entryUrl);
  if (!entryResponse.ok) {
    throw new Error(`Não foi possível baixar ${entryUrl} (HTTP ${entryResponse.status})`);
  }
  const source = await entryResponse.text();
  const match = source.match(/["']\.\/([^"']*comp-builder[^"']*\.mjs)["']/);
  if (!match) {
    throw new Error("Chunk comp-builder não encontrado no bundle do sistema lancer.");
  }
  const chunkUrl = new URL(match[1], entryUrl).href;
  const namespace = await import(/* webpackIgnore: true */ chunkUrl);
  let importer = null;
  if (typeof namespace.importCP === "function") importer = namespace.importCP;
  if (!importer) {
    const found = Object.entries(namespace).find(
      ([key, value]) => key !== "default" && typeof value === "function" && value.name === "importCP"
    );
    if (found) importer = found[1];
  }
  if (!importer && typeof namespace.n === "function") importer = namespace.n;
  if (!importer) {
    throw new Error("Função importCP não encontrada no chunk comp-builder do sistema lancer.");
  }
  if (!rootUrl) cachedImportCP = importer;
  return importer;
}

export function countDataEntries(data) {
  let total = 0;
  for (const value of Object.values(data || {})) {
    if (Array.isArray(value)) total += value.length;
  }
  return total;
}

export function upsertLcpManifest(index, manifest) {
  if (!manifest || typeof manifest !== "object") return index;
  const existing = index.findIndex(item => item && item.name === manifest.name && item.author === manifest.author);
  if (existing >= 0) index.splice(existing, 1);
  index.push({ ...manifest });
  return index;
}

export function readLcpIndex() {
  const raw = globalThis.game.settings.get(SYSTEM_ID, "installedLCPs");
  if (Array.isArray(raw?.index)) return raw.index.map(item => ({ ...item }));
  if (Array.isArray(raw)) return raw.map(item => ({ ...item }));
  return [];
}

async function runImportCP(importer, cp, progress) {
  let lastProgress = null;
  let capturedError = null;
  const originalConsoleError = console.error;
  console.error = function captureImportErrors(...args) {
    if (!capturedError) {
      capturedError = args[0] instanceof Error ? args[0] : new Error(args.map(String).join(" "));
    }
    return originalConsoleError.apply(console, args);
  };
  try {
    await importer(cp, (done, outOf) => {
      lastProgress = { done, outOf };
      try {
        progress(done, outOf);
      } catch {
        // progresso é apenas visual
      }
    });
  } catch (err) {
    capturedError = capturedError || err;
  } finally {
    console.error = originalConsoleError;
  }
  if (capturedError) return { ok: false, error: capturedError, lastProgress };
  if (!lastProgress) return { ok: false, error: new Error("importCP não chamou o callback de progresso"), lastProgress };
  return { ok: true, lastProgress };
}

/* ------------------------------------------------------------------ */
/* Normalização dos compêndios world.* após a importação               */
/* ------------------------------------------------------------------ */

const WORLD_ITEM_PACK_IDS = ["world.mech-items", "world.pilot-items", "world.npc-items"];
const WORLD_ACTOR_PACK_ID = "world.player-actors";
const WORLD_STATUS_PACK_ID = "world.status-items";

export function foldLid(value) {
  return String(value || "").normalize("NFD").replace(/[\u0300-\u036f]/g, "").toLowerCase();
}

export function expectedStatusLids(packList = packs) {
  const lids = new Set();
  for (const entry of packList) {
    for (const status of entry.cp?.data?.statuses || []) {
      const lid = status.id || String(status.icon || "").replace("-", "") || String(status.name || "").toLowerCase();
      if (lid) lids.add(lid);
    }
  }
  return lids;
}

export function statusLidAliases(packList = packs) {
  const aliases = new Set();
  for (const entry of packList) {
    for (const status of entry.cp?.data?.statuses || []) {
      const lid = status.id || String(status.icon || "").replace("-", "") || String(status.name || "").toLowerCase();
      for (const value of [lid, status.id, status.name, String(status.icon || "").replace("-", "")]) {
        if (value) aliases.add(foldLid(value));
      }
    }
  }
  return aliases;
}

function isWorldPack(pack) {
  return pack?.metadata?.packageType === "world" || pack?.metadata?.package === "world";
}

function compendiumConfigEntry(pack) {
  try {
    return globalThis.game?.settings?.get?.("core", "compendiumConfiguration")?.[pack.collection];
  } catch {
    return undefined;
  }
}

function syncPackLockCache(pack, locked) {
  const entry = compendiumConfigEntry(pack);
  if (entry) entry.locked = locked;
}

function collectDeployableRefs(value, refs, seen = new Set()) {
  if (typeof value === "string") {
    if (value.startsWith("dep_")) refs.add(value);
    return;
  }
  if (!value || typeof value !== "object" || seen.has(value)) return;
  seen.add(value);
  if (Array.isArray(value)) {
    for (const item of value) collectDeployableRefs(item, refs, seen);
    return;
  }
  for (const item of Object.values(value)) collectDeployableRefs(item, refs, seen);
}

export async function normalizeImportedWorldData() {
  const game = globalThis.game;
  const summary = { folders: 0, statusEffects: 0, staleStatuses: 0, staleDeployables: 0 };
  if (!game?.packs) return summary;

  // O importCP do sistema trava todos os packs ao final. Destravamos apenas os
  // packs do mundo durante o saneamento e restauramos o estado original depois.
  const changedLocks = [];
  for (const pack of game.packs) {
    if (!isWorldPack(pack) || typeof pack.configure !== "function") continue;
    const config = compendiumConfigEntry(pack);
    const wasLocked = typeof config?.locked === "boolean" ? config.locked : Boolean(pack.locked);
    if (!wasLocked) continue;
    await pack.configure({ locked: false });
    syncPackLockCache(pack, false);
    changedLocks.push(pack);
  }

  try {
    for (const pack of game.packs) {
      if (!isWorldPack(pack)) continue;
      const i18n = game.i18n;
      for (const folder of Array.from(pack.folders ?? [])) {
        const entrytype = folder.flags?.[SYSTEM_ID]?.entrytype ?? folder.getFlag?.(SYSTEM_ID, "entrytype");
        if (!entrytype) continue;
        const key = `TYPES.${pack.metadata.type}.${entrytype}`;
        const localized = i18n?.localize?.(key);
        if (!localized || localized === key || localized === folder.name) continue;
        await folder.update({ name: localized });
        summary.folders++;
      }
    }

    const statusPack = game.packs.get?.(WORLD_STATUS_PACK_ID);
    if (statusPack?.getDocuments) {
      const expected = expectedStatusLids();
      const expectedAliases = statusLidAliases();
      const staleStatusIds = [];
      for (const doc of await statusPack.getDocuments()) {
        if (doc.type !== "status") continue;
        const staleEffects = [];
        const seenEffectNames = new Set();
        for (const effect of Array.from(doc.effects ?? [])) {
          if (!effect?.id) continue;
          if (effect.name && doc.name && effect.name !== doc.name) {
            staleEffects.push(effect.id);
            continue;
          }
          const key = effect.name || effect.id;
          if (seenEffectNames.has(key)) staleEffects.push(effect.id);
          else seenEffectNames.add(key);
        }
        if (staleEffects.length && doc.deleteEmbeddedDocuments) {
          await doc.deleteEmbeddedDocuments("ActiveEffect", staleEffects);
          summary.statusEffects += staleEffects.length;
        }
        const lid = doc.system?.lid;
        if (lid && !expected.has(lid) && expectedAliases.has(foldLid(lid))) {
          staleStatusIds.push(doc.id);
        }
      }
      if (staleStatusIds.length) {
        const statusClass = statusPack.documentClass;
        if (statusClass?.deleteDocuments) await statusClass.deleteDocuments(staleStatusIds, { pack: statusPack.collection });
        else for (const id of staleStatusIds) await statusPack.getDocument?.(id)?.delete?.();
        summary.staleStatuses += staleStatusIds.length;
      }
    }

    const actorPack = game.packs.get?.(WORLD_ACTOR_PACK_ID);
    if (actorPack?.getDocuments) {
      const referenced = new Set();
      for (const id of WORLD_ITEM_PACK_IDS) {
        const itemPack = game.packs.get?.(id);
        if (!itemPack?.getDocuments) continue;
        for (const doc of await itemPack.getDocuments()) {
          collectDeployableRefs(doc.system, referenced);
        }
      }
      if (referenced.size > 0) {
        const actors = await actorPack.getDocuments();
        const staleActorIds = actors
          .filter(actor => actor.type === "deployable" && typeof actor.system?.lid === "string" && actor.system.lid.startsWith("dep_") && !referenced.has(actor.system.lid))
          .map(actor => actor.id);
        if (staleActorIds.length) {
          const actorClass = actorPack.documentClass;
          if (actorClass?.deleteDocuments) await actorClass.deleteDocuments(staleActorIds, { pack: actorPack.collection });
          else for (const id of staleActorIds) await actorPack.getDocument?.(id)?.delete?.();
          summary.staleDeployables += staleActorIds.length;
        }
      }
    }

    return summary;
  } finally {
    for (const pack of changedLocks) {
      try {
        await pack.configure({ locked: true });
        syncPackLockCache(pack, true);
      } catch (err) {
        console.warn(`${MODULE_ID} | não foi possível travar novamente ${pack.collection}.`, err);
      }
    }
  }
}

export async function ensurePacksInstalled(options = {}) {
  if (!options.test && !globalThis.game?.user?.isGM) return false;
  if (importInProgress) return false;
  const settings = globalThis.game.settings;
  const installedVersion = settings.get(MODULE_ID, "installedVersion");
  const forceSetting = settings.get(MODULE_ID, "forceReimport");
  const coreMissing = !settings.get(SYSTEM_ID, "coreDataVersion");
  const shouldRun = Boolean(options.force) || forceSetting || installedVersion !== MODULE_VERSION || coreMissing;
  if (!shouldRun) return false;

  importInProgress = true;
  const ui = globalThis.ui;
  const notification = ui?.notifications?.info?.(
    `LANCER pt-BR: importando ${packs.length} pacotes de dados traduzidos...`,
    { progress: true }
  );
  try {
    const importer = options.importCP || (await discoverImportCP(options.rootUrl));
    if (typeof importer !== "function") throw new Error("importCP inválido");
    const lcpIndex = readLcpIndex();
    let coreVersion = "";
    let totalEntries = 0;
    for (let index = 0; index < packs.length; index++) {
      const entry = packs[index];
      const cp = entry.cp;
      if (!cp) continue;
      const result = await runImportCP(importer, cp, (done, outOf) => {
        const fraction = outOf > 0 ? Math.min(done / outOf, 1) : 1;
        notification?.update?.({ pct: (index + fraction) / packs.length });
      });
      if (!result.ok) {
        const reason = result.error?.message || String(result.error);
        throw new Error(`pacote ${entry.id}: ${reason}`);
      }
      totalEntries += countDataEntries(cp.data);
      if (entry.id === "core") {
        coreVersion = cp.manifest?.version || entry.manifest?.version || "";
      } else {
        upsertLcpManifest(lcpIndex, cp.manifest || entry.manifest);
      }
      notification?.update?.({ pct: (index + 1) / packs.length });
    }
    if (!coreVersion) throw new Error("manifesto do pacote core sem versão");
    const cleanup = await normalizeImportedWorldData();
    await settings.set(SYSTEM_ID, "installedLCPs", { index: lcpIndex });
    await settings.set(SYSTEM_ID, "coreDataVersion", coreVersion);
    await settings.set(MODULE_ID, "installedVersion", MODULE_VERSION);
    await settings.set(MODULE_ID, "lastImport", {
      at: new Date().toISOString(),
      moduleVersion: MODULE_VERSION,
      systemVersion: globalThis.game.system?.version || "",
      coreDataVersion: coreVersion,
      packs: packs.length,
      entries: totalEntries,
      cleanup,
    });
    if (forceSetting || options.force) await settings.set(MODULE_ID, "forceReimport", false);
    notification?.update?.({ pct: 1 });
    ui?.notifications?.info?.(`LANCER pt-BR: ${packs.length} pacotes importados (${totalEntries} entradas).`);
    return true;
  } catch (err) {
    console.error(`${MODULE_ID} | Falha ao importar dados pt-BR`, err);
    notification?.update?.({ pct: 1 });
    ui?.notifications?.error?.(
      `LANCER pt-BR: falha ao importar os dados traduzidos — ${err?.message || err}`,
      { permanent: true }
    );
    return false;
  } finally {
    importInProgress = false;
  }
}

/* ------------------------------------------------------------------ */
/* Hooks Foundry                                                       */
/* ------------------------------------------------------------------ */

Hooks.once("init", () => {
  if (globalThis.game?.system?.id !== SYSTEM_ID) return;
  registerSettings();
  mergeTranslations();
  const count = installTemplatePartials();
  console.log(`${MODULE_ID} | init: i18n mesclado; ${count} templates pt-BR registrados.`);
});

Hooks.on("i18nInit", () => {
  if (globalThis.game?.system?.id !== SYSTEM_ID) return;
  mergeTranslations();
});

Hooks.once("setup", () => {
  if (globalThis.game?.system?.id !== SYSTEM_ID) return;
  if (isOverlayEnabled()) patchNotifications();
});

Hooks.once("ready", async () => {
  if (globalThis.game?.system?.id !== SYSTEM_ID) return;
  if (isOverlayEnabled()) {
    patchNotifications();
    runtimeOverlay.start();
  }
  if (!globalThis.game?.user?.isGM) return;
  await ensurePacksInstalled();
});

export { packs as bundledPacks };
