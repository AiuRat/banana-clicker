(() => {
  'use strict';

  const SAVE_KEY = 'neon_banana_clicker_save_v1';
  const COST_MULT = 1.15;

  // ===================== DEFINITIONS =====================
  const BUILDINGS = [
    { id: 'cursor',   icon: '🖱️', name: 'Автокурсор',       desc: 'Сам кликает по банану',              baseCost: 15,            baseCps: 0.2 },
    { id: 'monkey',   icon: '🐒', name: 'Обезьянка',        desc: 'Ловко срывает свежие бананы',        baseCost: 100,           baseCps: 1.5 },
    { id: 'farm',     icon: '🌴', name: 'Пальмовая ферма',  desc: 'Выращивает неоновые связки',         baseCost: 1100,          baseCps: 12 },
    { id: 'mine',     icon: '⛏️', name: 'Банановая шахта',  desc: 'Добывает кристаллы калия',           baseCost: 12000,         baseCps: 65 },
    { id: 'factory',  icon: '🏭', name: 'Завод смузи',      desc: 'Массовый выпуск пюре 24/7',          baseCost: 130000,        baseCps: 360 },
    { id: 'bank',     icon: '🏦', name: 'Банановый банк',   desc: 'Инвестирует бананы под проценты',    baseCost: 1400000,       baseCps: 1900 },
    { id: 'temple',   icon: '⛩️', name: 'Храм калия',       desc: 'Молится богам спелости',             baseCost: 20000000,      baseCps: 9800 },
    { id: 'wizard',   icon: '🔮', name: 'Башня алхимика',   desc: 'Превращает пыльцу в бананы',         baseCost: 330000000,     baseCps: 52000 },
    { id: 'ship',     icon: '🚀', name: 'Космопорт',        desc: 'Возит урожай с банановой луны',      baseCost: 5100000000,    baseCps: 290000 },
    { id: 'prism',    icon: '💎', name: 'Квантовый клон',   desc: 'Дублирует бананы из света',          baseCost: 75000000000,   baseCps: 1650000 },
    { id: 'portal',   icon: '🌀', name: 'Портал измерений', desc: 'Тянет связки из соседних миров',     baseCost: 1000000000000, baseCps: 9600000 },
    { id: 'timemach', icon: '⏳', name: 'Машина времени',   desc: 'Клонирует бананы из прошлого',       baseCost: 14000000000000,baseCps: 58000000 },
  ];

  const UPGRADES = [
    // Click upgrades
    { id: 'click_1', icon: '👆', name: 'Неоновый палец',     desc: 'Клик ×2',                         cost: 100,          type: 'clickMult', mult: 2, req: s => s.stats.totalClicks >= 15 },
    { id: 'click_2', icon: '⚡', name: 'Турбо-тап',          desc: 'Клик ×2',                         cost: 500,          type: 'clickMult', mult: 2, req: s => s.stats.totalClicks >= 50 },
    { id: 'click_3', icon: '💫', name: 'Плазменный коготь',  desc: 'Клик ×2',                         cost: 10000,        type: 'clickMult', mult: 2, req: s => s.stats.totalClicks >= 150 },
    { id: 'click_4', icon: '🌟', name: 'Сверхновый клик',    desc: 'Клик ×3',                         cost: 150000,       type: 'clickMult', mult: 3, req: s => s.stats.totalClicks >= 400 },
    { id: 'click_cps_1', icon: '🧲', name: 'Синергия тапа',  desc: '+2% от БПК к каждому клику',      cost: 50000,        type: 'clickCps', add: 0.02, req: s => s.stats.totalEarned >= 10000 },
    { id: 'click_cps_2', icon: '⚛️', name: 'Квантовый тап',  desc: '+4% от БПК к каждому клику',      cost: 2500000,      type: 'clickCps', add: 0.04, req: s => s.stats.totalEarned >= 500000 },

    // Crit upgrades
    { id: 'crit_1', icon: '🎯', name: 'Меткий удар',         desc: 'Шанс крита +5% (×7 за клик)',     cost: 7500,         type: 'critChance', add: 0.05, req: s => s.stats.totalClicks >= 80 },
    { id: 'crit_2', icon: '💥', name: 'Лазерный прицел',     desc: 'Шанс крита +5% (×7 за клик)',     cost: 450000,       type: 'critChance', add: 0.05, req: s => s.stats.totalCrits >= 10 },

    // Golden Banana upgrades
    { id: 'gold_1', icon: '✨', name: 'Золотая удача',       desc: 'Золотые бананы появляются чаще',  cost: 15000,        type: 'goldFreq', mult: 0.72, req: s => s.stats.goldenClicks >= 1 },
    { id: 'gold_2', icon: '👑', name: 'Корона сияния',       desc: 'Эффекты золотых бананов +50% дольше', cost: 220000,   type: 'goldDur', mult: 1.5, req: s => s.stats.goldenClicks >= 4 },

    // Global CpS
    { id: 'global_1', icon: '🫐', name: 'Черничный сироп',   desc: 'Весь БПК +15%',                   cost: 25000,        type: 'globalMult', mult: 1.15, req: s => s.stats.totalEarned >= 8000 },
    { id: 'global_2', icon: '🌌', name: 'Звёздная глазурь',  desc: 'Весь БПК +25%',                   cost: 1200000,      type: 'globalMult', mult: 1.25, req: s => s.stats.totalEarned >= 400000 },
    { id: 'global_3', icon: '🪐', name: 'Галактический микс',desc: 'Весь БПК +40%',                   cost: 180000000,    type: 'globalMult', mult: 1.4, req: s => s.stats.totalEarned >= 50000000 },
  ];

  // Auto-generate building tier upgrades (×2 at 1, 10, 25 owned)
  BUILDINGS.forEach((b) => {
    [
      { need: 1,  costMult: 10,   label: 'Улучшение I' },
      { need: 10, costMult: 65,   label: 'Улучшение II' },
      { need: 25, costMult: 420,  label: 'Улучшение III' },
    ].forEach((tier, idx) => {
      UPGRADES.push({
        id: `bld_${b.id}_${idx + 1}`,
        icon: b.icon,
        name: `${b.name}: ${tier.label}`,
        desc: `Доход «${b.name}» ×2`,
        cost: Math.round(b.baseCost * tier.costMult),
        type: 'bldMult',
        buildingId: b.id,
        mult: 2,
        req: (s) => (s.buildings[b.id] || 0) >= tier.need,
      });
    });
  });

  const ACHIEVEMENTS = [
    { id: 'a_click_1',   icon: '🍌', name: 'Первый укус',        desc: 'Кликни по банану 1 раз',        check: s => s.stats.totalClicks >= 1 },
    { id: 'a_click_100', icon: '👆', name: 'Разогрев пальцев',   desc: '100 кликов',                    check: s => s.stats.totalClicks >= 100 },
    { id: 'a_click_500', icon: '⚡', name: 'Молниеносный',       desc: '500 кликов',                    check: s => s.stats.totalClicks >= 500 },
    { id: 'a_click_2k',  icon: '🔥', name: 'Тап-машина',         desc: '2 000 кликов',                  check: s => s.stats.totalClicks >= 2000 },
    { id: 'a_earn_100',  icon: '💜', name: 'Первая сотня',       desc: 'Собери 100 бананов',            check: s => s.stats.totalEarned >= 100 },
    { id: 'a_earn_10k',  icon: '💙', name: 'Банановый мешок',    desc: 'Собери 10 000 бананов',         check: s => s.stats.totalEarned >= 10000 },
    { id: 'a_earn_1m',   icon: '💎', name: 'Миллионер',          desc: 'Собери 1 млн бананов',          check: s => s.stats.totalEarned >= 1e6 },
    { id: 'a_earn_1b',   icon: '🌌', name: 'Миллиардер',         desc: 'Собери 1 млрд бананов',         check: s => s.stats.totalEarned >= 1e9 },
    { id: 'a_earn_1t',   icon: '👑', name: 'Банановый бог',      desc: 'Собери 1 трлн бананов',         check: s => s.stats.totalEarned >= 1e12 },
    { id: 'a_cps_10',    icon: '⏱️', name: 'Поток пошёл',        desc: 'Достигни 10 БПК',               check: (s, ctx) => ctx.cps >= 10 },
    { id: 'a_cps_1k',    icon: '🚀', name: 'На всех парах',      desc: 'Достигни 1 000 БПК',            check: (s, ctx) => ctx.cps >= 1000 },
    { id: 'a_cps_100k',  icon: '🌠', name: 'Гиперскорость',      desc: 'Достигни 100 000 БПК',          check: (s, ctx) => ctx.cps >= 100000 },
    { id: 'a_cursor_10', icon: '🖱️', name: 'Армия курсоров',     desc: 'Купи 10 автокурсоров',          check: s => (s.buildings.cursor || 0) >= 10 },
    { id: 'a_monkey_10', icon: '🐒', name: 'Стая обезьян',       desc: 'Найми 10 обезьянок',            check: s => (s.buildings.monkey || 0) >= 10 },
    { id: 'a_farm_10',   icon: '🌴', name: 'Тропический рай',    desc: 'Построй 10 ферм',               check: s => (s.buildings.farm || 0) >= 10 },
    { id: 'a_bld_50',    icon: '🏙️', name: 'Империя',            desc: 'Имей 50 зданий всего',          check: (s, ctx) => ctx.totalBuildings >= 50 },
    { id: 'a_bld_150',   icon: '🌆', name: 'Мегаполис',          desc: 'Имей 150 зданий всего',         check: (s, ctx) => ctx.totalBuildings >= 150 },
    { id: 'a_upg_5',     icon: '🧪', name: 'Прокачка',           desc: 'Купи 5 улучшений',              check: s => s.upgrades.length >= 5 },
    { id: 'a_upg_15',    icon: '🧬', name: 'Кибер-апгрейд',      desc: 'Купи 15 улучшений',             check: s => s.upgrades.length >= 15 },
    { id: 'a_gold_1',    icon: '✨', name: 'Золотая жила',       desc: 'Поймай 1 золотой банан',        check: s => s.stats.goldenClicks >= 1 },
    { id: 'a_gold_10',   icon: '🌟', name: 'Ловец удачи',        desc: 'Поймай 10 золотых бананов',     check: s => s.stats.goldenClicks >= 10 },
    { id: 'a_crit_10',   icon: '💥', name: 'Снайпер',            desc: 'Сделай 10 критических кликов',  check: s => s.stats.totalCrits >= 10 },
    { id: 'a_combo',     icon: '🎸', name: 'В ритме неона',      desc: 'Доберись до комбо ×2.0',        check: (s, ctx) => ctx.combo >= 2.0 },
    { id: 'a_prestige',  icon: '🪐', name: 'Перерождение',       desc: 'Соверши 1 вознесение',          check: s => s.stats.ascensions >= 1 },
  ];

  const NEWS = [
    'Учёные подтвердили: фиолетово-голубые бананы на 400% вкуснее обычных.',
    'На Pixel 8a и CMF Phone 1 зафиксирован рекорд скорости тапов!',
    'Местная обезьянка освоила смартфон и уже купила третью ферму.',
    'Курс банана на галактической бирже обновил исторический максимум.',
    'Эксперты советуют: ловите золотые бананы, пока они не остыли!',
    'Неоновая глазурь официально признана топливом будущего.',
    'Секретный рецепт: клик + комбо + безумие = космический банан.',
    'Астрономы обнаружили туманность в форме гигантского банана.',
    'Внимание! Квантовые клоны начинают тапать быстрее хозяина.',
    'Кто-то только что открыл портал прямо в фруктовый отдел.',
  ];

  // ===================== STATE =====================
  function defaultState() {
    return {
      version: 1,
      farmName: 'Неоновая ферма',
      bananas: 0,
      heavenlyChips: 0,
      buildings: {},
      upgrades: [],
      achievements: [],
      settings: {
        sound: true,
        haptics: true,
      },
      stats: {
        totalClicks: 0,
        totalCrits: 0,
        goldenClicks: 0,
        totalEarned: 0,
        lifetimeEarned: 0,
        ascensions: 0,
        startedAt: Date.now(),
      },
      lastSavedAt: Date.now(),
    };
  }

  let state = defaultState();
  let activeTab = null;
  let buyMode = '1'; // '1' | '10' | 'max'
  let combo = 1.0;
  let comboTimer = 0;
  let frenzyMult = 1;
  let frenzyEnd = 0;
  let clickBuffMult = 1;
  let clickBuffEnd = 0;
  let goldenActive = false;
  let goldenTimeout = null;
  let nextGoldenTimer = 28;
  let newsIndex = 0;
  let saveAccum = 0;
  let uiAccum = 0;
  let lastFrame = performance.now();
  let isPaused = false;
  let mainRafId = null;
  let starsRafId = null;
  let drawStarsFrame = null;
  let newsIntervalId = null;
  let particleCount = 0;
  const MAX_PARTICLES = 36;
  const MAX_IMPORT_CHARS = 100000;
  const BUILDING_IDS = new Set(BUILDINGS.map(b => b.id));
  const UPGRADE_IDS = new Set(UPGRADES.map(u => u.id));
  const ACHIEVEMENT_IDS = new Set(ACHIEVEMENTS.map(a => a.id));

  function escapeHtml(str) {
    return String(str)
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;')
      .replace(/'/g, '&#39;');
  }

  function safeNonNegNumber(val, fallback = 0) {
    return (typeof val === 'number' && Number.isFinite(val) && val >= 0) ? val : fallback;
  }

  function encodeSaveCode(obj) {
    const json = JSON.stringify(obj);
    const bytes = new TextEncoder().encode(json);
    let bin = '';
    for (let i = 0; i < bytes.length; i++) bin += String.fromCharCode(bytes[i]);
    return btoa(bin);
  }

  function decodeSaveCode(code) {
    if (typeof code !== 'string' || !code.length || code.length > MAX_IMPORT_CHARS) {
      throw new Error('bad length');
    }
    const bin = atob(code);
    const bytes = new Uint8Array(bin.length);
    for (let i = 0; i < bin.length; i++) bytes[i] = bin.charCodeAt(i);
    return JSON.parse(new TextDecoder().decode(bytes));
  }

  function sanitizeState(parsed) {
    const def = defaultState();
    if (!parsed || typeof parsed !== 'object' || Array.isArray(parsed)) return def;

    const cleanBuildings = {};
    if (parsed.buildings && typeof parsed.buildings === 'object') {
      for (const id of BUILDING_IDS) {
        const count = parsed.buildings[id];
        if (typeof count === 'number' && Number.isFinite(count) && count >= 0) {
          cleanBuildings[id] = Math.min(10000, Math.floor(count));
        }
      }
    }

    const cleanUpgrades = Array.isArray(parsed.upgrades)
      ? Array.from(new Set(parsed.upgrades.filter(id => typeof id === 'string' && UPGRADE_IDS.has(id))))
      : [];
    const cleanAchievements = Array.isArray(parsed.achievements)
      ? Array.from(new Set(parsed.achievements.filter(id => typeof id === 'string' && ACHIEVEMENT_IDS.has(id))))
      : [];

    const ps = (parsed.settings && typeof parsed.settings === 'object') ? parsed.settings : {};
    const pst = (parsed.stats && typeof parsed.stats === 'object') ? parsed.stats : {};
    const rawName = typeof parsed.farmName === 'string' ? parsed.farmName.trim().slice(0, 24) : '';

    return {
      version: 1,
      farmName: rawName || def.farmName,
      bananas: safeNonNegNumber(parsed.bananas, 0),
      heavenlyChips: Math.floor(safeNonNegNumber(parsed.heavenlyChips, 0)),
      buildings: cleanBuildings,
      upgrades: cleanUpgrades,
      achievements: cleanAchievements,
      settings: {
        sound: typeof ps.sound === 'boolean' ? ps.sound : def.settings.sound,
        haptics: typeof ps.haptics === 'boolean' ? ps.haptics : def.settings.haptics,
      },
      stats: {
        totalClicks: Math.floor(safeNonNegNumber(pst.totalClicks, 0)),
        totalCrits: Math.floor(safeNonNegNumber(pst.totalCrits, 0)),
        goldenClicks: Math.floor(safeNonNegNumber(pst.goldenClicks, 0)),
        totalEarned: safeNonNegNumber(pst.totalEarned, 0),
        lifetimeEarned: safeNonNegNumber(pst.lifetimeEarned, 0),
        ascensions: Math.floor(safeNonNegNumber(pst.ascensions, 0)),
        startedAt: safeNonNegNumber(pst.startedAt, def.stats.startedAt),
      },
      lastSavedAt: safeNonNegNumber(parsed.lastSavedAt, Date.now()),
    };
  }

  // ===================== AUDIO =====================
  let audioCtx = null;
  function getAudio() {
    if (!state.settings.sound) return null;
    if (!audioCtx) {
      const AC = window.AudioContext || window.webkitAudioContext;
      if (AC) audioCtx = new AC();
    }
    if (audioCtx && audioCtx.state === 'suspended') {
      audioCtx.resume().catch(() => {});
    }
    return audioCtx;
  }

  function playTone(freq, dur, type = 'sine', gainVal = 0.06, slideTo = null) {
    const ctx = getAudio();
    if (!ctx) return;
    const now = ctx.currentTime;
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    osc.type = type;
    osc.frequency.setValueAtTime(freq, now);
    if (slideTo) osc.frequency.exponentialRampToValueAtTime(slideTo, now + dur);
    gain.gain.setValueAtTime(gainVal, now);
    gain.gain.exponentialRampToValueAtTime(0.0001, now + dur);
    osc.connect(gain);
    gain.connect(ctx.destination);
    osc.start(now);
    osc.stop(now + dur + 0.01);
  }

  function sfxClick(isCrit) {
    if (isCrit) {
      playTone(580, 0.14, 'triangle', 0.09, 1080);
      setTimeout(() => playTone(880, 0.16, 'sine', 0.07, 1320), 40);
    } else {
      const pitch = 290 + Math.min(240, (combo - 1) * 160) + (Math.random() * 28 - 14);
      playTone(pitch, 0.075, 'triangle', 0.06, pitch * 1.45);
    }
  }

  function sfxBuy() {
    playTone(440, 0.09, 'sine', 0.07, 660);
    setTimeout(() => playTone(660, 0.12, 'sine', 0.06, 880), 45);
  }

  function sfxGolden() {
    [523, 659, 784, 1046].forEach((f, i) => {
      setTimeout(() => playTone(f, 0.2, 'triangle', 0.08, f * 1.05), i * 55);
    });
  }

  function sfxAchieve() {
    [392, 523, 659, 784].forEach((f, i) => {
      setTimeout(() => playTone(f, 0.18, 'sine', 0.065), i * 65);
    });
  }

  function haptic(ms = 12) {
    if (!state.settings.haptics) return;
    if (window.BananaNative && typeof window.BananaNative.vibrate === 'function') {
      try {
        window.BananaNative.vibrate(ms);
        return;
      } catch (_) {}
    }
    if (navigator.vibrate) {
      try { navigator.vibrate(ms); } catch (_) {}
    }
  }

  // ===================== NUMBER FORMATTING =====================
  const SUFFIXES = ['', 'K', 'M', 'B', 'T', 'Qa', 'Qi', 'Sx', 'Sp', 'Oc'];
  function fmt(n) {
    if (!Number.isFinite(n)) return '∞';
    if (n < 0) return '-' + fmt(-n);
    if (n < 1000) {
      return n < 10 && n % 1 !== 0 ? n.toFixed(1) : Math.floor(n).toLocaleString('ru-RU');
    }
    const tier = Math.floor(Math.log10(n) / 3);
    if (tier < SUFFIXES.length) {
      const scaled = n / Math.pow(1000, tier);
      return (scaled >= 100 ? scaled.toFixed(0) : scaled >= 10 ? scaled.toFixed(1) : scaled.toFixed(2)) + SUFFIXES[tier];
    }
    return n.toExponential(2);
  }

  // ===================== ECONOMY CALCULATIONS =====================
  function hasUpgrade(id) {
    return state.upgrades.includes(id);
  }

  function getBuildingMult(id) {
    let m = 1;
    for (const u of UPGRADES) {
      if (u.type === 'bldMult' && u.buildingId === id && hasUpgrade(u.id)) {
        m *= u.mult;
      }
    }
    return m;
  }

  function getGlobalMult() {
    let m = 1;
    // Milk bonus from achievements (+2% each)
    m *= 1 + state.achievements.length * 0.02;
    // Heavenly chips bonus (+10% each)
    m *= 1 + state.heavenlyChips * 0.1;
    // Global upgrades
    for (const u of UPGRADES) {
      if (u.type === 'globalMult' && hasUpgrade(u.id)) m *= u.mult;
    }
    // Active Frenzy buff
    if (Date.now() < frenzyEnd) m *= frenzyMult;
    return m;
  }

  function getBuildingCps(b) {
    const owned = state.buildings[b.id] || 0;
    return owned * b.baseCps * getBuildingMult(b.id) * getGlobalMult();
  }

  function getTotalCps() {
    let sum = 0;
    for (const b of BUILDINGS) {
      sum += getBuildingCps(b);
    }
    return sum;
  }

  function getCritChance() {
    let chance = 0.05;
    for (const u of UPGRADES) {
      if (u.type === 'critChance' && hasUpgrade(u.id)) chance += u.add;
    }
    return chance;
  }

  function getClickPower() {
    let base = 1;
    for (const u of UPGRADES) {
      if (u.type === 'clickMult' && hasUpgrade(u.id)) base *= u.mult;
    }
    let cpsBonus = 0;
    for (const u of UPGRADES) {
      if (u.type === 'clickCps' && hasUpgrade(u.id)) cpsBonus += u.add;
    }
    base += getTotalCps() * cpsBonus;
    base *= 1 + state.heavenlyChips * 0.05;
    base *= combo;
    if (Date.now() < clickBuffEnd) base *= clickBuffMult;
    return Math.max(1, base);
  }

  function getSingleCost(b, count) {
    return Math.ceil(b.baseCost * Math.pow(COST_MULT, count));
  }

  function getBulkCost(b, owned, qty) {
    if (qty <= 0) return { qty: 0, cost: 0 };
    const r = COST_MULT;
    const first = b.baseCost * Math.pow(r, owned);
    const total = first * ((Math.pow(r, qty) - 1) / (r - 1));
    return { qty, cost: Math.ceil(total) };
  }

  function getBuyPlan(b) {
    const owned = state.buildings[b.id] || 0;
    if (buyMode === '1') return getBulkCost(b, owned, 1);
    if (buyMode === '10') return getBulkCost(b, owned, 10);
    // MAX
    const r = COST_MULT;
    const first = b.baseCost * Math.pow(r, owned);
    if (state.bananas < Math.ceil(first)) {
      return { qty: 1, cost: Math.ceil(first), cantAfford: true };
    }
    const maxQty = Math.floor(Math.log((state.bananas * (r - 1)) / first + 1) / Math.log(r));
    const safeQty = Math.max(1, maxQty);
    return getBulkCost(b, owned, safeQty);
  }

  function getTotalBuildings() {
    return Object.values(state.buildings).reduce((a, b) => a + (b || 0), 0);
  }

  function getPendingHeavenlyChips() {
    const totalLife = Math.max(state.stats.lifetimeEarned, state.stats.totalEarned);
    const possible = Math.floor(Math.cbrt(totalLife / 1000000));
    return Math.max(0, possible - state.heavenlyChips);
  }

  // ===================== DOM REFS =====================
  const $ = (id) => document.getElementById(id);
  const el = {
    app: $('app'),
    arena: $('arena'),
    farmNameBtn: $('farmNameBtn'),
    farmNameText: $('farmNameText'),
    soundBtn: $('soundBtn'),
    soundIconOn: $('soundIconOn'),
    soundIconOff: $('soundIconOff'),
    hapticBtn: $('hapticBtn'),
    newsTicker: $('newsTicker'),
    bananaCount: $('bananaCount'),
    bpsText: $('bpsText'),
    clickPowerText: $('clickPowerText'),
    buffContainer: $('buffContainer'),
    milkWrap: $('milkWrap'),
    cursorRing: $('cursorRing'),
    bananaBtn: $('bananaBtn'),
    fxLayer: $('fxLayer'),
    goldenBanana: $('goldenBanana'),
    comboPill: $('comboPill'),
    comboText: $('comboText'),
    comboBarFill: $('comboBarFill'),
    nextUpgradeStrip: $('nextUpgradeStrip'),
    quickStripText: $('quickStripText'),
    quickStripBtn: $('quickStripBtn'),
    drawer: $('drawer'),
    drawerTitle: $('drawerTitle'),
    drawerBody: $('drawerBody'),
    buyModeGroup: $('buyModeGroup'),
    drawerCloseBtn: $('drawerCloseBtn'),
    badgeBuildings: $('badgeBuildings'),
    badgeUpgrades: $('badgeUpgrades'),
    badgeAchievements: $('badgeAchievements'),
    badgePrestige: $('badgePrestige'),
    toastStack: $('toastStack'),
    modalBackdrop: $('modalBackdrop'),
    modalTitle: $('modalTitle'),
    modalContent: $('modalContent'),
    modalActions: $('modalActions'),
    starsCanvas: $('starsCanvas'),
  };

  // ===================== STARFIELD CANVAS =====================
  function initStars() {
    const canvas = el.starsCanvas;
    const ctx = canvas.getContext('2d');
    let stars = [];

    function resize() {
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = Math.floor(window.innerWidth * dpr);
      canvas.height = Math.floor(window.innerHeight * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      stars = Array.from({ length: 58 }, () => ({
        x: Math.random() * window.innerWidth,
        y: Math.random() * window.innerHeight,
        r: Math.random() * 1.9 + 0.5,
        a: Math.random() * 0.7 + 0.25,
        sp: Math.random() * 0.015 + 0.005,
        hue: Math.random() > 0.45 ? '196,181,253' : '125,211,252',
      }));
    }

    resize();
    window.addEventListener('resize', resize);

    let lastStarDraw = 0;
    const STAR_FRAME_MS = 33; // Cap starfield at ~30 FPS to save battery on 90/120Hz screens

    function draw(t) {
      if (isPaused) {
        starsRafId = null;
        return;
      }
      if (t - lastStarDraw >= STAR_FRAME_MS) {
        lastStarDraw = t;
        ctx.clearRect(0, 0, window.innerWidth, window.innerHeight);
        for (const s of stars) {
          const alpha = s.a * (0.6 + 0.4 * Math.sin(t * s.sp + s.x));
          ctx.fillStyle = `rgba(${s.hue},${alpha.toFixed(2)})`;
          ctx.beginPath();
          ctx.arc(s.x, s.y, s.r, 0, Math.PI * 2);
          ctx.fill();
        }
      }
      starsRafId = requestAnimationFrame(draw);
    }
    drawStarsFrame = draw;
    if (!isPaused) starsRafId = requestAnimationFrame(draw);
  }

  // ===================== VISUAL FX =====================
  function spawnFloatText(x, y, text, isCrit = false) {
    if (particleCount > MAX_PARTICLES) return;
    particleCount++;
    const div = document.createElement('div');
    div.className = 'float-num' + (isCrit ? ' crit' : '');
    div.textContent = text;
    div.style.left = x + 'px';
    div.style.top = y + 'px';
    el.fxLayer.appendChild(div);
    setTimeout(() => {
      div.remove();
      particleCount = Math.max(0, particleCount - 1);
    }, 900);
  }

  function spawnRipple(x, y) {
    const div = document.createElement('div');
    div.className = 'ripple-ring';
    div.style.left = x + 'px';
    div.style.top = y + 'px';
    el.fxLayer.appendChild(div);
    setTimeout(() => div.remove(), 560);
  }

  function spawnParticles(x, y, count, emoji = '🍌') {
    for (let i = 0; i < count; i++) {
      if (particleCount > MAX_PARTICLES) break;
      particleCount++;
      const p = document.createElement('div');
      p.className = 'mini-particle';
      p.textContent = i % 3 === 0 ? '✨' : emoji;
      const angle = Math.random() * Math.PI * 2;
      const dist = 48 + Math.random() * 68;
      p.style.left = x + 'px';
      p.style.top = y + 'px';
      p.style.setProperty('--dx', `${Math.cos(angle) * dist}px`);
      p.style.setProperty('--dy', `${Math.sin(angle) * dist - 22}px`);
      p.style.setProperty('--rot', `${Math.round(Math.random() * 240 - 120)}deg`);
      el.fxLayer.appendChild(p);
      setTimeout(() => {
        p.remove();
        particleCount = Math.max(0, particleCount - 1);
      }, 860);
    }
  }

  function updateCursorRing() {
    const count = Math.min(20, state.buildings.cursor || 0);
    if (el.cursorRing.childElementCount === count) return;
    el.cursorRing.innerHTML = '';
    const radius = Math.min(window.innerWidth * 0.36, 148);
    for (let i = 0; i < count; i++) {
      const span = document.createElement('span');
      span.className = 'orbit-cursor';
      span.textContent = '✨';
      const angle = (i / count) * 360;
      span.style.transform = `translate(-50%, -50%) rotate(${angle}deg) translateY(-${radius}px)`;
      el.cursorRing.appendChild(span);
    }
  }

  function showToast(text, icon = '✨', gold = false) {
    const t = document.createElement('div');
    t.className = 'toast' + (gold ? ' gold' : '');
    t.innerHTML = `<span>${icon}</span><span>${text}</span>`;
    el.toastStack.appendChild(t);
    setTimeout(() => {
      t.style.transition = 'opacity 0.3s ease, transform 0.3s ease';
      t.style.opacity = '0';
      t.style.transform = 'translateY(-8px)';
      setTimeout(() => t.remove(), 320);
    }, 2800);
  }

  // ===================== CLICK HANDLER =====================
  function handleBananaTap(e) {
    const rect = el.arena.getBoundingClientRect();
    const cx = e.clientX != null ? e.clientX - rect.left : rect.width / 2;
    const cy = e.clientY != null ? e.clientY - rect.top : rect.height / 2;

    // Combo update
    combo = Math.min(2.5, +(combo + 0.08).toFixed(2));
    comboTimer = 2.4;

    const isCrit = Math.random() < getCritChance();
    const gain = getClickPower() * (isCrit ? 7 : 1);

    state.bananas += gain;
    state.stats.totalEarned += gain;
    state.stats.lifetimeEarned += gain;
    state.stats.totalClicks += 1;
    if (isCrit) state.stats.totalCrits += 1;

    // Visual punch
    el.bananaBtn.classList.remove('pop');
    void el.bananaBtn.offsetWidth;
    el.bananaBtn.classList.add('pop');

    el.bananaCount.classList.add('bump');
    setTimeout(() => el.bananaCount.classList.remove('bump'), 80);

    spawnRipple(cx, cy);
    spawnFloatText(cx + (Math.random() * 26 - 13), cy - 20, isCrit ? `КРИТ! +${fmt(gain)}` : `+${fmt(gain)}`, isCrit);
    spawnParticles(cx, cy, isCrit ? 6 : 2, isCrit ? '💫' : '🍌');

    sfxClick(isCrit);
    haptic(isCrit ? 28 : 10);

    checkAchievements();
    renderCounters();
  }

  // ===================== GOLDEN BANANA =====================
  function scheduleNextGolden() {
    const freqMult = hasUpgrade('gold_1') ? 0.72 : 1;
    nextGoldenTimer = (30 + Math.random() * 35) * freqMult;
  }

  function spawnGoldenBanana() {
    if (goldenActive) return;
    goldenActive = true;
    const rect = el.arena.getBoundingClientRect();
    const pad = 44;
    const x = pad + Math.random() * Math.max(40, rect.width - pad * 2 - 66);
    const y = pad + Math.random() * Math.max(40, rect.height - pad * 2 - 66);
    el.goldenBanana.style.left = x + 'px';
    el.goldenBanana.style.top = y + 'px';
    el.goldenBanana.classList.remove('hidden');

    clearTimeout(goldenTimeout);
    goldenTimeout = setTimeout(() => {
      el.goldenBanana.classList.add('hidden');
      goldenActive = false;
      scheduleNextGolden();
    }, 11000);
  }

  function claimGoldenBanana(e) {
    e.stopPropagation();
    if (!goldenActive) return;
    goldenActive = false;
    clearTimeout(goldenTimeout);
    el.goldenBanana.classList.add('hidden');
    state.stats.goldenClicks += 1;

    const durMult = hasUpgrade('gold_2') ? 1.5 : 1;
    const rect = el.arena.getBoundingClientRect();
    const roll = Math.random();

    if (roll < 0.36) {
      frenzyMult = 7;
      frenzyEnd = Date.now() + 30000 * durMult;
      showToast(`БЕЗУМИЕ! Весь БПК ×7 на ${Math.round(30 * durMult)} сек`, '🔥', true);
    } else if (roll < 0.68) {
      clickBuffMult = 77;
      clickBuffEnd = Date.now() + 13000 * durMult;
      showToast(`БУМ КЛИКОВ! Сила клика ×77 на ${Math.round(13 * durMult)} сек`, '⚡', true);
    } else {
      const bonus = Math.max(100, Math.floor(Math.min(state.bananas * 0.15 + 150, getTotalCps() * 900 + 250)));
      state.bananas += bonus;
      state.stats.totalEarned += bonus;
      state.stats.lifetimeEarned += bonus;
      showToast(`УДАЧА! +${fmt(bonus)} бананов!`, '🍀', true);
    }

    spawnParticles(rect.width / 2, rect.height / 2, 10, '✨');
    sfxGolden();
    haptic(40);
    scheduleNextGolden();
    checkAchievements();
    renderCounters();
  }

  // ===================== PURCHASES =====================
  function buyBuilding(id) {
    const b = BUILDINGS.find(x => x.id === id);
    if (!b) return;
    const plan = getBuyPlan(b);
    if (plan.cantAfford || state.bananas < plan.cost) {
      haptic(8);
      return;
    }
    state.bananas -= plan.cost;
    state.buildings[b.id] = (state.buildings[b.id] || 0) + plan.qty;
    sfxBuy();
    haptic(18);
    updateCursorRing();
    checkAchievements();
    renderCounters();
    if (activeTab === 'buildings') renderDrawerContent();
  }

  function buyUpgrade(id) {
    const u = UPGRADES.find(x => x.id === id);
    if (!u || hasUpgrade(id)) return;
    if (state.bananas < u.cost) return;
    state.bananas -= u.cost;
    state.upgrades.push(u.id);
    sfxBuy();
    haptic(22);
    showToast(`Куплено: ${u.name}`, u.icon);
    checkAchievements();
    renderCounters();
    if (activeTab === 'upgrades') renderDrawerContent();
  }

  // ===================== ACHIEVEMENTS =====================
  function checkAchievements() {
    const ctx = {
      cps: getTotalCps(),
      totalBuildings: getTotalBuildings(),
      combo,
    };
    let unlockedAny = false;
    for (const a of ACHIEVEMENTS) {
      if (!state.achievements.includes(a.id) && a.check(state, ctx)) {
        state.achievements.push(a.id);
        unlockedAny = true;
        showToast(`Ачивка: ${a.name} (+2% БПК)`, a.icon, true);
      }
    }
    if (unlockedAny) {
      sfxAchieve();
      updateMilkLevel();
    }
  }

  function updateMilkLevel() {
    const ratio = state.achievements.length / ACHIEVEMENTS.length;
    const h = Math.round(5 + ratio * 28);
    el.milkWrap.style.height = h + '%';
  }

  // ===================== PRESTIGE =====================
  function performAscension() {
    const gain = getPendingHeavenlyChips();
    if (gain <= 0) return;

    const keepChips = state.heavenlyChips + gain;
    const keepAch = [...state.achievements];
    const keepSettings = { ...state.settings };
    const keepFarmName = state.farmName;
    const keepLife = state.stats.lifetimeEarned;
    const keepAsc = state.stats.ascensions + 1;
    const keepStarted = state.stats.startedAt;

    state = defaultState();
    state.heavenlyChips = keepChips;
    state.achievements = keepAch;
    state.settings = keepSettings;
    state.farmName = keepFarmName;
    state.stats.lifetimeEarned = keepLife;
    state.stats.ascensions = keepAsc;
    state.stats.startedAt = keepStarted;

    frenzyEnd = 0;
    clickBuffEnd = 0;
    combo = 1.0;

    saveGame();
    updateCursorRing();
    updateMilkLevel();
    sfxGolden();
    haptic(60);
    showToast(`Вознесение! +${fmt(gain)} космических бананов`, '🌌', true);
    renderCounters();
    renderDrawerContent();
  }

  // ===================== RENDERING =====================
  function fmtInt(n) {
    if (!Number.isFinite(n)) return '∞';
    if (n < 1000) return Math.floor(n).toLocaleString('ru-RU');
    return fmt(n);
  }

  function renderCounters() {
    const cps = getTotalCps();
    const clickPwr = getClickPower();
    el.bananaCount.textContent = fmtInt(state.bananas);
    el.bpsText.textContent = `${fmt(cps)} / сек`;
    el.clickPowerText.textContent = `+${fmt(clickPwr)} / клик`;
    el.farmNameText.textContent = state.farmName;

    // Buff pills
    const now = Date.now();
    const pills = [];
    if (now < frenzyEnd) {
      pills.push(`<span class="buff-pill">🔥 ×7 БПК · ${Math.ceil((frenzyEnd - now) / 1000)}с</span>`);
      el.arena.classList.add('frenzy');
    } else {
      el.arena.classList.remove('frenzy');
    }
    if (now < clickBuffEnd) {
      pills.push(`<span class="buff-pill click-buff">⚡ ×77 КЛИК · ${Math.ceil((clickBuffEnd - now) / 1000)}с</span>`);
    }
    el.buffContainer.innerHTML = pills.join('');

    // Combo pill
    if (combo > 1.05 && comboTimer > 0) {
      el.comboPill.classList.remove('hidden');
      el.comboText.textContent = `×${combo.toFixed(1)}`;
      el.comboBarFill.style.width = `${Math.min(100, (comboTimer / 2.4) * 100)}%`;
    } else {
      el.comboPill.classList.add('hidden');
    }

    // Tab badges
    const affBld = BUILDINGS.filter(b => state.bananas >= getSingleCost(b, state.buildings[b.id] || 0)).length;
    el.badgeBuildings.textContent = affBld;
    el.badgeBuildings.classList.toggle('hidden', affBld === 0);

    const affUpg = UPGRADES.filter(u => !hasUpgrade(u.id) && u.req(state) && state.bananas >= u.cost).length;
    el.badgeUpgrades.textContent = affUpg;
    el.badgeUpgrades.classList.toggle('hidden', affUpg === 0);

    const pendPrestige = getPendingHeavenlyChips();
    el.badgePrestige.textContent = `+${fmt(pendPrestige)}`;
    el.badgePrestige.classList.toggle('hidden', pendPrestige === 0);

    // Quick hint strip
    if (!activeTab && affUpg > 0) {
      el.nextUpgradeStrip.classList.remove('hidden');
      el.quickStripText.textContent = `⚡ Доступно улучшений: ${affUpg}`;
      el.quickStripBtn.onclick = () => openTab('upgrades');
    } else if (!activeTab && affBld > 0) {
      const cheapest = BUILDINGS.find(b => state.bananas >= getSingleCost(b, state.buildings[b.id] || 0));
      el.nextUpgradeStrip.classList.remove('hidden');
      el.quickStripText.textContent = `${cheapest.icon} Можно купить: ${cheapest.name}`;
      el.quickStripBtn.onclick = () => openTab('buildings');
    } else {
      el.nextUpgradeStrip.classList.add('hidden');
    }

    // Sound / haptic button visuals
    el.soundIconOn.classList.toggle('hidden', !state.settings.sound);
    el.soundIconOff.classList.toggle('hidden', state.settings.sound);
    el.soundBtn.classList.toggle('muted', !state.settings.sound);
    el.hapticBtn.classList.toggle('muted', !state.settings.haptics);
  }

  function openTab(tab) {
    if (activeTab === tab) {
      closeDrawer();
      return;
    }
    activeTab = tab;
    document.querySelectorAll('.tab-btn').forEach(btn => {
      btn.classList.toggle('active', btn.dataset.tab === tab);
    });
    el.drawer.classList.remove('hidden');
    el.buyModeGroup.classList.toggle('hidden', tab !== 'buildings');

    const titles = {
      buildings: 'Здания',
      upgrades: 'Улучшения',
      achievements: 'Достижения',
      prestige: 'Вознесение',
      more: 'Ещё и сейв',
    };
    el.drawerTitle.textContent = titles[tab] || '';
    renderDrawerContent();
    renderCounters();
  }

  function closeDrawer() {
    activeTab = null;
    el.drawer.classList.add('hidden');
    document.querySelectorAll('.tab-btn').forEach(btn => btn.classList.remove('active'));
    renderCounters();
  }

  function renderDrawerContent() {
    if (!activeTab) return;

    if (activeTab === 'buildings') {
      const html = BUILDINGS.map(b => {
        const owned = state.buildings[b.id] || 0;
        const plan = getBuyPlan(b);
        const can = !plan.cantAfford && state.bananas >= plan.cost;
        const unitCps = b.baseCps * getBuildingMult(b.id) * getGlobalMult();
        return `
          <button class="shop-card ${can ? 'affordable' : 'locked'}" data-buy-bld="${b.id}" type="button">
            <div class="card-icon">${b.icon}</div>
            <div class="card-info">
              <div class="card-title-row">
                <span class="card-title">${b.name}</span>
                <span class="card-count">${owned}</span>
              </div>
              <div class="card-desc">${b.desc}</div>
              <div class="card-meta">
                <span class="card-cost ${can ? '' : 'cant'}">🍌 ${fmt(plan.cost)} ${plan.qty > 1 ? `(×${plan.qty})` : ''}</span>
                <span class="card-gain">+${fmt(unitCps)} / сек</span>
              </div>
            </div>
          </button>
        `;
      }).join('');
      el.drawerBody.innerHTML = `<div class="list-col">${html}</div>`;
      el.drawerBody.querySelectorAll('[data-buy-bld]').forEach(btn => {
        btn.addEventListener('click', () => buyBuilding(btn.dataset.buyBld));
      });
      return;
    }

    if (activeTab === 'upgrades') {
      const avail = UPGRADES.filter(u => !hasUpgrade(u.id) && u.req(state)).sort((a, b) => a.cost - b.cost);
      if (avail.length === 0) {
        el.drawerBody.innerHTML = `<div class="empty-note">Пока нет новых улучшений.<br/>Кликай по банану и покупай здания!</div>`;
        return;
      }
      const html = avail.map(u => {
        const can = state.bananas >= u.cost;
        return `
          <button class="shop-card ${can ? 'affordable' : 'locked'}" data-buy-upg="${u.id}" type="button">
            <div class="card-icon">${u.icon}</div>
            <div class="card-info">
              <div class="card-title-row">
                <span class="card-title">${u.name}</span>
              </div>
              <div class="card-desc">${u.desc}</div>
              <div class="card-meta">
                <span class="card-cost ${can ? '' : 'cant'}">🍌 ${fmt(u.cost)}</span>
                <span class="card-gain">${can ? 'Купить' : 'Копим'}</span>
              </div>
            </div>
          </button>
        `;
      }).join('');
      el.drawerBody.innerHTML = `<div class="list-col">${html}</div>`;
      el.drawerBody.querySelectorAll('[data-buy-upg]').forEach(btn => {
        btn.addEventListener('click', () => buyUpgrade(btn.dataset.buyUpg));
      });
      return;
    }

    if (activeTab === 'achievements') {
      const unlocked = state.achievements.length;
      const pct = Math.round((unlocked / ACHIEVEMENTS.length) * 100);
      const grid = ACHIEVEMENTS.map(a => {
        const ok = state.achievements.includes(a.id);
        return `
          <div class="ach-card ${ok ? 'unlocked' : ''}">
            <div class="ach-emoji">${ok ? a.icon : '🔒'}</div>
            <div class="ach-name">${ok ? a.name : 'Секрет'}</div>
            <div class="ach-desc">${a.desc}</div>
          </div>
        `;
      }).join('');
      el.drawerBody.innerHTML = `
        <div class="ach-summary">
          <div class="ach-summary-top">
            <span>Открыто: ${unlocked} / ${ACHIEVEMENTS.length}</span>
            <span>Бонус БПК: +${unlocked * 2}%</span>
          </div>
          <div class="progress-track"><div class="progress-fill" style="width:${pct}%"></div></div>
        </div>
        <div class="ach-grid">${grid}</div>
      `;
      return;
    }

    if (activeTab === 'prestige') {
      const pending = getPendingHeavenlyChips();
      const totalLife = Math.max(state.stats.lifetimeEarned, state.stats.totalEarned);
      const nextChipTarget = Math.pow(state.heavenlyChips + pending + 1, 3) * 1000000;
      const need = Math.max(0, nextChipTarget - totalLife);
      el.drawerBody.innerHTML = `
        <div class="hero-box">
          <div class="hero-sub">Космические бананы</div>
          <div class="hero-num">${fmt(state.heavenlyChips)}</div>
          <div class="hero-sub">Постоянный бонус: +${fmt(state.heavenlyChips * 10)}% БПК</div>
        </div>
        <div class="stat-grid">
          <div class="stat-tile">
            <div class="stat-label">Получишь при сбросе</div>
            <div class="stat-value">+${fmt(pending)}</div>
          </div>
          <div class="stat-tile">
            <div class="stat-label">Вознесений</div>
            <div class="stat-value">${state.stats.ascensions}</div>
          </div>
        </div>
        <div class="hero-sub" style="text-align:center;margin-bottom:8px;">
          До следующего космического банана: <b>${fmt(need)}</b> за всё время
        </div>
        <button id="ascendBtn" class="primary-btn" ${pending > 0 ? '' : 'disabled'} type="button">
          🌌 Вознестись (+${fmt(pending)})
        </button>
      `;
      const ascendBtn = $('ascendBtn');
      if (ascendBtn) {
        ascendBtn.addEventListener('click', () => {
          showModal(
            'Вознесение',
            `Сбросить бананы, здания и апгрейды ради <b>+${fmt(pending)}</b> космических бананов?<br/>Ачивки и постоянный множитель (+10% за каждый) останутся навсегда.`,
            [
              { label: 'Отмена', className: 'secondary-btn', onClick: closeModal },
              { label: 'Вознестись!', className: 'primary-btn', onClick: () => { closeModal(); performAscension(); } },
            ]
          );
        });
      }
      return;
    }

    if (activeTab === 'more') {
      const devInfo = (window.BananaNative && window.BananaNative.getDeviceInfo)
        ? window.BananaNative.getDeviceInfo()
        : `${navigator.userAgent.slice(0, 48)}…`;
      el.drawerBody.innerHTML = `
        <div class="stat-grid">
          <div class="stat-tile">
            <div class="stat-label">Собрано за забег</div>
            <div class="stat-value">${fmt(state.stats.totalEarned)}</div>
          </div>
          <div class="stat-tile">
            <div class="stat-label">За всё время</div>
            <div class="stat-value">${fmt(state.stats.lifetimeEarned)}</div>
          </div>
          <div class="stat-tile">
            <div class="stat-label">Всего кликов</div>
            <div class="stat-value">${fmt(state.stats.totalClicks)}</div>
          </div>
          <div class="stat-tile">
            <div class="stat-label">Крит. кликов</div>
            <div class="stat-value">${fmt(state.stats.totalCrits)}</div>
          </div>
          <div class="stat-tile">
            <div class="stat-label">Золотых бананов</div>
            <div class="stat-value">${state.stats.goldenClicks}</div>
          </div>
          <div class="stat-tile">
            <div class="stat-label">Зданий всего</div>
            <div class="stat-value">${getTotalBuildings()}</div>
          </div>
        </div>
        <div class="btn-stack">
          <button id="exportBtn" class="secondary-btn" type="button">📤 Экспортировать сейв</button>
          <button id="importBtn" class="secondary-btn" type="button">📥 Импортировать сейв</button>
          <button id="saveNowBtn" class="secondary-btn" type="button">💾 Сохранить сейчас</button>
          <button id="resetBtn" class="danger-btn" type="button">🗑️ Сбросить весь прогресс</button>
        </div>
        <div class="hero-sub" style="text-align:center;margin-top:14px;font-size:11px;opacity:0.65;">
          Neon Banana v1.1.1<br/>${escapeHtml(devInfo)}
        </div>
      `;
      $('saveNowBtn').addEventListener('click', () => {
        saveGame();
        showToast('Прогресс сохранён!', '💾');
      });
      $('exportBtn').addEventListener('click', () => {
        const code = encodeSaveCode(state);
        showModal(
          'Экспорт сейва',
          `Скопируй код или поделись им:<textarea rows="4" readonly id="expBox">${escapeHtml(code)}</textarea>`,
          [
            { label: 'Поделиться', className: 'secondary-btn', onClick: () => {
              if (window.BananaNative && window.BananaNative.shareText) {
                window.BananaNative.shareText(code);
              } else if (navigator.clipboard) {
                navigator.clipboard.writeText(code).catch(() => {});
                showToast('Скопировано!', '📋');
              }
            }},
            { label: 'Закрыть', className: 'primary-btn', onClick: closeModal },
          ]
        );
      });
      $('importBtn').addEventListener('click', () => {
        showModal(
          'Импорт сейва',
          `Вставь код сохранения:<textarea rows="4" id="impBox" placeholder="Вставь сюда..."></textarea>`,
          [
            { label: 'Отмена', className: 'secondary-btn', onClick: closeModal },
            { label: 'Загрузить', className: 'primary-btn', onClick: () => {
              try {
                const raw = $('impBox').value.trim();
                const parsed = decodeSaveCode(raw);
                if (!parsed || typeof parsed.bananas !== 'number' || !Number.isFinite(parsed.bananas)) {
                  throw new Error('bad');
                }
                state = sanitizeState(parsed);
                saveGame();
                updateCursorRing();
                updateMilkLevel();
                renderCounters();
                renderDrawerContent();
                closeModal();
                showToast('Сейв загружен!', '✅');
              } catch (_) {
                showToast('Неверный код сохранения', '❌');
              }
            }},
          ]
        );
      });
      $('resetBtn').addEventListener('click', () => {
        showModal(
          'Полный сброс',
          'Точно удалить ВСЕ бананы, ачивки и космические бананы?',
          [
            { label: 'Отмена', className: 'secondary-btn', onClick: closeModal },
            { label: 'Удалить', className: 'danger-btn', onClick: () => {
              state = defaultState();
              frenzyEnd = 0;
              clickBuffEnd = 0;
              combo = 1.0;
              try { localStorage.removeItem(SAVE_KEY); } catch (_) {}
              if (window.BananaNative && window.BananaNative.clearData) window.BananaNative.clearData();
              updateCursorRing();
              updateMilkLevel();
              renderCounters();
              renderDrawerContent();
              closeModal();
              showToast('Игра сброшена', '🔄');
            }},
          ]
        );
      });
    }
  }

  // ===================== MODAL =====================
  function showModal(title, htmlContent, actions) {
    el.modalTitle.textContent = title;
    el.modalContent.innerHTML = htmlContent;
    el.modalActions.innerHTML = '';
    actions.forEach(a => {
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = a.className || 'primary-btn';
      btn.textContent = a.label;
      btn.addEventListener('click', a.onClick);
      el.modalActions.appendChild(btn);
    });
    el.modalBackdrop.classList.remove('hidden');
  }

  function closeModal() {
    el.modalBackdrop.classList.add('hidden');
  }

  // ===================== SAVE / LOAD =====================
  function saveGame() {
    state.lastSavedAt = Date.now();
    const json = JSON.stringify(state);
    try { localStorage.setItem(SAVE_KEY, json); } catch (_) {}
    if (window.BananaNative && typeof window.BananaNative.saveData === 'function') {
      try { window.BananaNative.saveData(json); } catch (_) {}
    }
  }

  function loadGame() {
    let raw = '';
    if (window.BananaNative && typeof window.BananaNative.loadData === 'function') {
      try { raw = window.BananaNative.loadData() || ''; } catch (_) {}
    }
    if (!raw) {
      try { raw = localStorage.getItem(SAVE_KEY) || ''; } catch (_) {}
    }
    if (raw) {
      try {
        const parsed = JSON.parse(raw);
        state = sanitizeState(parsed);
      } catch (_) {
        state = defaultState();
      }
    }
    applyOfflineEarnings();
  }

  function applyOfflineEarnings() {
    const elapsedSec = Math.floor((Date.now() - (state.lastSavedAt || Date.now())) / 1000);
    const capped = Math.min(elapsedSec, 8 * 3600);
    const cps = getTotalCps();
    if (capped >= 60 && cps > 0) {
      const earned = Math.floor(cps * capped * 0.5);
      if (earned > 0) {
        state.bananas += earned;
        state.stats.totalEarned += earned;
        state.stats.lifetimeEarned += earned;
        const mins = Math.floor(capped / 60);
        showToast(`Оффлайн (${mins} мин): +${fmt(earned)} бананов`, '🌙', true);
      }
    }
  }

  // ===================== MAIN LOOP =====================
  function tick(now) {
    if (isPaused) {
      mainRafId = null;
      return;
    }
    const dt = Math.min(0.1, Math.max(0, (now - lastFrame) / 1000));
    lastFrame = now;

    // Passive income
    const cps = getTotalCps();
    if (cps > 0) {
      const gain = cps * dt;
      state.bananas += gain;
      state.stats.totalEarned += gain;
      state.stats.lifetimeEarned += gain;
    }

    // Combo decay
    if (comboTimer > 0) {
      comboTimer -= dt;
      if (comboTimer <= 0) {
        combo = 1.0;
        comboTimer = 0;
      }
    }

    // Golden banana timer
    if (!goldenActive) {
      nextGoldenTimer -= dt;
      if (nextGoldenTimer <= 0) spawnGoldenBanana();
    }

    // Autosave every 5s
    saveAccum += dt;
    if (saveAccum >= 5) {
      saveAccum = 0;
      saveGame();
    }

    // UI refresh ~10Hz
    uiAccum += dt;
    if (uiAccum >= 0.1) {
      uiAccum = 0;
      checkAchievements();
      renderCounters();
      if (activeTab === 'buildings' || activeTab === 'upgrades') {
        updateDrawerAffordability();
      }
    }

    mainRafId = requestAnimationFrame(tick);
  }

  function updateDrawerAffordability() {
    el.drawerBody.querySelectorAll('[data-buy-bld]').forEach(btn => {
      const b = BUILDINGS.find(x => x.id === btn.dataset.buyBld);
      if (!b) return;
      const plan = getBuyPlan(b);
      const can = !plan.cantAfford && state.bananas >= plan.cost;
      btn.classList.toggle('affordable', can);
      btn.classList.toggle('locked', !can);
      const costEl = btn.querySelector('.card-cost');
      if (costEl) costEl.classList.toggle('cant', !can);
    });
    el.drawerBody.querySelectorAll('[data-buy-upg]').forEach(btn => {
      const u = UPGRADES.find(x => x.id === btn.dataset.buyUpg);
      if (!u) return;
      const can = state.bananas >= u.cost;
      btn.classList.toggle('affordable', can);
      btn.classList.toggle('locked', !can);
      const costEl = btn.querySelector('.card-cost');
      if (costEl) costEl.classList.toggle('cant', !can);
    });
  }

  // ===================== NATIVE HOOKS =====================
  window.__setSafeInsets = (top, bottom, left, right) => {
    const root = document.documentElement.style;
    root.setProperty('--inset-top', `${top}px`);
    root.setProperty('--inset-bottom', `${bottom}px`);
    root.setProperty('--inset-left', `${left}px`);
    root.setProperty('--inset-right', `${right}px`);
  };
  function pauseLoops() {
    if (isPaused) return;
    isPaused = true;
    saveGame();
    if (mainRafId !== null) { cancelAnimationFrame(mainRafId); mainRafId = null; }
    if (starsRafId !== null) { cancelAnimationFrame(starsRafId); starsRafId = null; }
    if (audioCtx && audioCtx.state === 'running') {
      audioCtx.suspend().catch(() => {});
    }
  }

  function resumeLoops() {
    if (!isPaused) return;
    isPaused = false;
    lastFrame = performance.now();
    renderCounters();
    if (mainRafId === null) mainRafId = requestAnimationFrame(tick);
    if (starsRafId === null && drawStarsFrame) starsRafId = requestAnimationFrame(drawStarsFrame);
  }

  window.__bananaSave = () => saveGame();
  window.__bananaPause = pauseLoops;
  window.__bananaResume = resumeLoops;
  document.addEventListener('visibilitychange', () => {
    if (document.hidden) pauseLoops();
    else resumeLoops();
  });
  window.__bananaBack = () => {
    if (!el.modalBackdrop.classList.contains('hidden')) {
      closeModal();
      return true;
    }
    if (activeTab) {
      closeDrawer();
      return true;
    }
    return false;
  };

  // ===================== BIND EVENTS =====================
  function bindEvents() {
    // Multi-touch friendly pointerdown
    el.bananaBtn.addEventListener('pointerdown', (e) => {
      el.bananaBtn.classList.add('pressing');
      handleBananaTap(e);
    });
    ['pointerup', 'pointercancel', 'pointerleave'].forEach(ev => {
      el.bananaBtn.addEventListener(ev, () => el.bananaBtn.classList.remove('pressing'));
    });

    el.goldenBanana.addEventListener('pointerdown', claimGoldenBanana);

    // Tabs
    document.querySelectorAll('.tab-btn').forEach(btn => {
      btn.addEventListener('click', () => openTab(btn.dataset.tab));
    });
    el.drawerCloseBtn.addEventListener('click', closeDrawer);

    // Buy modes
    el.buyModeGroup.querySelectorAll('.mode-btn').forEach(btn => {
      btn.addEventListener('click', () => {
        buyMode = btn.dataset.mode;
        el.buyModeGroup.querySelectorAll('.mode-btn').forEach(b => b.classList.toggle('active', b === btn));
        renderDrawerContent();
      });
    });

    // Sound / haptic toggles
    el.soundBtn.addEventListener('click', () => {
      state.settings.sound = !state.settings.sound;
      saveGame();
      renderCounters();
      if (state.settings.sound) sfxBuy();
    });
    el.hapticBtn.addEventListener('click', () => {
      state.settings.haptics = !state.settings.haptics;
      saveGame();
      renderCounters();
      if (state.settings.haptics) haptic(18);
    });

    // Rename farm
    el.farmNameBtn.addEventListener('click', () => {
      showModal(
        'Название фермы',
        `<input id="nameInput" maxlength="24" value="${escapeHtml(state.farmName)}" />`,
        [
          { label: 'Отмена', className: 'secondary-btn', onClick: closeModal },
          { label: 'Сохранить', className: 'primary-btn', onClick: () => {
            const val = $('nameInput').value.trim().slice(0, 24);
            if (val) {
              state.farmName = val;
              saveGame();
              renderCounters();
            }
            closeModal();
          }},
        ]
      );
    });

    // Close modal on backdrop tap
    el.modalBackdrop.addEventListener('click', (e) => {
      if (e.target === el.modalBackdrop) closeModal();
    });

    // Rotating news ticker (skipped when paused in background)
    newsIntervalId = setInterval(() => {
      if (isPaused) return;
      el.newsTicker.style.opacity = '0';
      setTimeout(() => {
        if (isPaused) return;
        newsIndex = (newsIndex + 1) % NEWS.length;
        el.newsTicker.textContent = NEWS[newsIndex];
        el.newsTicker.style.opacity = '1';
      }, 360);
    }, 6500);
  }

  // ===================== BOOT =====================
  loadGame();
  initStars();
  bindEvents();
  updateCursorRing();
  updateMilkLevel();
  scheduleNextGolden();
  renderCounters();
  mainRafId = requestAnimationFrame(tick);
})();
