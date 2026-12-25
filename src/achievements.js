"use strict";
// Achievement engine: storage, toast queue and the menu page. The list itself lives in achievementList.js.
(() => {
  const STORAGE_KEY = "bladesong2.achievements.v1";
  const TOAST_TIME = 5;
  const TOAST_GAP = 0.35;
  const COLUMNS = 3;
  const ROWS = 7;
  const PER_PAGE = COLUMNS * ROWS;
  const COLORS = { story: "#e8c365", skill: "#8fc7ea", life: "#94d8a4" };
  const WORDS = {
    title: { ru: "Достижения", en: "Achievements", uk: "Досягнення" },
    unlocked: { ru: "Достижение получено", en: "Achievement unlocked", uk: "Досягнення отримано" },
    secret: { ru: "Секретное достижение.", en: "A secret achievement.", uk: "Секретне досягнення." },
    after: { ru: "Откроется после достижения «{name}».", en: "Revealed after “{name}”.", uk: "Відкриється після досягнення «{name}»." },
  };
  const say = (words, lang) => words[lang] || words.ru || words.en || "";

  // storage: localStorage, or null to keep everything in memory (developer scenes and tests).
  function create({ list, storage = null, onUnlock = () => {} }) {
    const byId = new Map(list.map((item) => [item.id, item]));
    const saved = { unlocked: {}, parts: {} };
    const queue = [];
    const view = { page: 0, toast: null, gap: 0 };

    try {
      const data = JSON.parse(storage?.getItem(STORAGE_KEY) || "null");
      for (const [id, date] of Object.entries(data?.unlocked || {})) saved.unlocked[id] = date;
      for (const [id, parts] of Object.entries(data?.parts || {})) if (Array.isArray(parts)) saved.parts[id] = parts.map(String);
    } catch (error) {
      console.warn("Could not read achievements.", error);
    }

    function save() {
      try {
        storage?.setItem(STORAGE_KEY, JSON.stringify(saved));
      } catch (error) {
        console.warn("Could not save achievements.", error);
      }
    }

    const has = (id) => Object.hasOwn(saved.unlocked, id);
    const progress = (id) => (has(id) ? byId.get(id)?.steps || 1 : saved.parts[id]?.length || 0);
    const isSecret = (item) => !has(item.id) && (item.hidden === true || Boolean(item.after && !has(item.after)));

    // quiet: no toast, for things the player did before achievements existed.
    function unlock(id, { quiet = false } = {}) {
      const item = byId.get(id);
      if (!item) {
        console.warn(`Unknown achievement: ${id}`);
        return false;
      }
      if (has(id)) return false;
      saved.unlocked[id] = new Date().toISOString();
      delete saved.parts[id];
      save();
      if (!quiet) queue.push(item);
      return true;
    }

    // For achievements with steps: the same part never counts twice.
    function collect(id, part) {
      const item = byId.get(id);
      if (!item || has(id)) return item ? false : unlock(id);
      const parts = saved.parts[id] ||= [];
      if (parts.includes(String(part))) return false;
      parts.push(String(part));
      if (parts.length >= (item.steps || 1)) return unlock(id);
      save();
      return false;
    }

    // hold: a cutscene is running, keep the toasts for later.
    function update(dt, hold = false) {
      if (view.toast) {
        view.toast.time += dt;
        if (view.toast.time >= TOAST_TIME) {
          view.toast = null;
          view.gap = TOAST_GAP;
        }
        return;
      }
      view.gap = Math.max(0, view.gap - dt);
      if (hold || view.gap > 0 || !queue.length) return;
      view.toast = { item: queue.shift(), time: 0 };
      onUnlock(view.toast.item);
    }

    const pages = () => Math.max(1, Math.ceil(list.length / PER_PAGE));
    function turnPage(step) {
      view.page = (view.page + step + pages()) % pages();
    }

    const icons = new Map();
    function icon(id) {
      if (!icons.has(id)) {
        const image = new Image();
        image.src = `./assets/ui/achievements/${id}.webp?v=1`;
        icons.set(id, { image, gray: null });
      }
      return icons.get(id);
    }
    function preload() {
      for (const item of list) icon(item.id);
    }

    // Blend modes instead of reading pixels, so it also works when the game is opened from disk.
    function grayIcon(entry) {
      if (entry.gray) return entry.gray;
      const { image } = entry;
      const copy = document.createElement("canvas");
      copy.width = image.naturalWidth;
      copy.height = image.naturalHeight;
      const c = copy.getContext("2d");
      c.drawImage(image, 0, 0);
      c.globalCompositeOperation = "saturation";
      c.fillStyle = "#000000";
      c.fillRect(0, 0, copy.width, copy.height);
      c.globalCompositeOperation = "destination-in";
      c.drawImage(image, 0, 0);
      entry.gray = copy;
      return copy;
    }

    function drawStar(ctx, x, y, r, color) {
      ctx.beginPath();
      for (let i = 0; i < 10; i += 1) {
        const a = -Math.PI / 2 + i * Math.PI / 5;
        const d = i % 2 ? r * 0.44 : r;
        ctx.lineTo(x + Math.cos(a) * d, y + Math.sin(a) * d);
      }
      ctx.closePath();
      ctx.fillStyle = color;
      ctx.fill();
    }

    function drawIcon(ctx, ui, item, x, y, size) {
      const open = has(item.id);
      ctx.save();
      ui.roundedRect(x, y, size, size, 8);
      ctx.fillStyle = open ? "rgba(36, 74, 60, 0.95)" : "rgba(12, 22, 21, 0.92)";
      ctx.fill();
      ctx.lineWidth = 2;
      ctx.strokeStyle = open ? COLORS[item.kind] || COLORS.story : "rgba(150, 160, 150, 0.30)";
      ctx.stroke();
      if (isSecret(item)) {
        ui.text("?", x + size / 2, y + size / 2 + size * 0.17, Math.round(size * 0.5), "#77877c", "center");
      } else {
        const entry = icon(item.id);
        const inner = size - 8;
        if (entry.image.complete && entry.image.naturalWidth > 0) {
          ctx.imageSmoothingEnabled = true;
          if (!open) ctx.globalAlpha *= 0.5;
          ctx.drawImage(open ? entry.image : grayIcon(entry), x + 4, y + 4, inner, inner);
        } else drawStar(ctx, x + size / 2, y + size / 2 + 2, size * 0.32, open ? "#ffe38d" : "#5d6a62");
      }
      ctx.restore();
    }

    function describe(item, lang) {
      if (!isSecret(item)) return { name: say(item.name, lang), text: say(item.text, lang) };
      const key = item.hidden ? null : byId.get(item.after);
      return { name: "???", text: key ? say(WORDS.after, lang).replace("{name}", say(key.name, lang)) : say(WORDS.secret, lang) };
    }

    // ui: { ctx, lang, panel, roundedRect, text, wrap, button, rects, back }
    function drawPage(ui) {
      const { ctx, lang } = ui;
      const x = 120;
      const y = 28;
      const w = 1040;
      ui.panel(x, y, w, 664, 0.8);
      ui.text(say(WORDS.title, lang), x + 40, y + 54, 30, "#ffe38d", "left");
      const done = list.filter((item) => has(item.id)).length;
      ui.text(`${done} / ${list.length}`, x + w - 40, y + 52, 24, "#bfe8a2", "right");

      const cardW = 312;
      const cardH = 68;
      list.slice(view.page * PER_PAGE, (view.page + 1) * PER_PAGE).forEach((item, index) => {
        const cx = x + 40 + (index % COLUMNS) * (cardW + 12);
        const cy = y + 78 + Math.floor(index / COLUMNS) * (cardH + 6);
        const open = has(item.id);
        const { name, text } = describe(item, lang);
        ctx.save();
        ui.roundedRect(cx, cy, cardW, cardH, 8);
        ctx.fillStyle = open ? "rgba(30, 66, 52, 0.86)" : "rgba(6, 18, 17, 0.72)";
        ctx.fill();
        ctx.lineWidth = 1.25;
        ctx.strokeStyle = open ? "rgba(232, 195, 101, 0.62)" : "rgba(130, 207, 169, 0.16)";
        ctx.stroke();
        ctx.fillStyle = COLORS[item.kind] || COLORS.story;
        ctx.globalAlpha *= open ? 1 : 0.35;
        ctx.fillRect(cx + 5, cy + 10, 3, cardH - 20);
        ctx.restore();
        drawIcon(ctx, ui, item, cx + 14, cy + 6, 56);
        ui.text(name, cx + 80, cy + 22, 15, open ? "#fff2be" : "#a9b3a4", "left");
        ui.wrap(text, cx + 80, cy + 30, cardW - 88, 14, 12, open ? "#e4ead0" : "#87938a", "left");
        if (item.steps && !open && !isSecret(item)) {
          ui.text(`${progress(item.id)} / ${item.steps}`, cx + cardW - 10, cy + cardH - 9, 12, "#bfe8a2", "right");
        }
      });

      ui.back(x + 40, y + 598);
      if (pages() > 1) {
        ui.button(x + w - 250, y + 598, 50, 50, "<", "achievementPage", -1);
        ui.text(`${view.page + 1} / ${pages()}`, x + w - 145, y + 630, 18, "#f7ecd1", "center");
        ui.button(x + w - 90, y + 598, 50, 50, ">", "achievementPage", 1);
      }
    }

    function drawToast(ui) {
      if (!view.toast) return;
      const { ctx, lang } = ui;
      const { item, time } = view.toast;
      const slide = Math.min(1, time / 0.35, (TOAST_TIME - time) / 0.35);
      const ease = 1 - (1 - Math.max(0, slide)) ** 3;
      // From the right, under the exit buttons and the save notice, so it never covers the characters in the middle.
      const w = 400;
      const h = 84;
      const x = Math.round(ui.width - ease * (w + 24));
      const y = ui.toastY ?? 84;
      ctx.save();
      ui.panel(x, y, w, h, 0.92);
      drawIcon(ctx, ui, item, x + 14, y + 12, 60);
      ui.text(say(WORDS.unlocked, lang), x + 90, y + 33, 14, COLORS[item.kind] || COLORS.story, "left");
      ui.text(say(item.name, lang), x + 90, y + 61, 19, "#fff2be", "left");
      ctx.restore();
    }

    return { list, view, queue, has, progress, isSecret, unlock, collect, update, turnPage, pages, preload, drawPage, drawToast };
  }

  // Three soft bells, made in code. volume: function returning 0..1.
  function createChime(volume) {
    let audio = null;
    return () => {
      const Audio = window.AudioContext || window.webkitAudioContext;
      if (!Audio || !volume()) return;
      audio ??= new Audio();
      if (audio.state === "suspended") audio.resume();
      [659.25, 830.61, 987.77].forEach((pitch, i) => {
        const at = audio.currentTime + i * 0.11;
        const osc = audio.createOscillator();
        const gain = audio.createGain();
        osc.type = "triangle";
        osc.frequency.setValueAtTime(pitch, at);
        gain.gain.setValueAtTime(0.0001, at);
        gain.gain.exponentialRampToValueAtTime(0.11 * volume(), at + 0.015);
        gain.gain.exponentialRampToValueAtTime(0.0001, at + 0.7);
        osc.connect(gain).connect(audio.destination);
        osc.start(at);
        osc.stop(at + 0.75);
      });
    };
  }

  const api = { create, createChime, WORDS, STORAGE_KEY, TOAST_TIME, PER_PAGE };
  if (typeof window !== "undefined") window.achievementEngine = api;
  if (typeof module !== "undefined" && module.exports) module.exports = api;
})();
