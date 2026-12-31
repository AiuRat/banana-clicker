(() => {
  'use strict';

  const D = window.CLICKER_DATA;
  const {
    UI_ICONS, HERO_SVGS, HEROES, BUILDINGS, UPGRADES,
    HEAVENLY_UPGRADES, SEASONS, ACHIEVEMENTS, MILK_TIERS,
  } = D;

  const SAVE_KEY = 'neon_banana_clicker_save_v1';
  const WEB_VERSION = '2.2.0';

  function ic(name) {
    return (UI_ICONS && UI_ICONS[name]) || (UI_ICONS && UI_ICONS.spark) || '';
  }

  function getHeroGlyphSvg(hero) {
    return ic('h_' + (hero ? hero.id : 'banana'));
  }

  function getBuildingSvg(b) {
    return ic('b_' + (b ? b.id : 'cursor'));
  }

  function getUpgradeSvg(u) {
    if (!u) return ic('bolt');
    if (u.buildingId) return ic('b_' + u.buildingId);
    if (u.cat === 'click') return ic('target');
    if (u.cat === 'kitten') return ic('layers');
    if (u.cat === 'synergy') return ic('orbit');
    if (u.cat === 'event') return ic('spark');
    return ic('bolt');
  }

  function getAchievementSvg(a) {
    if (!a) return ic('award');
    if (a.id.startsWith('a_click_')) return ic('target');
    if (a.id.startsWith('a_earn_')) return ic('diamond');
    if (a.id.startsWith('a_cps_')) return ic('bolt');
    if (a.id.startsWith('a_cursor_')) return ic('b_cursor');
    if (a.id.startsWith('a_monkey_')) return ic('b_monkey');
    if (a.id.startsWith('a_farm_')) return ic('b_farm');
    if (a.id.startsWith('a_mine_')) return ic('b_mine');
    if (a.id.startsWith('a_factory_')) return ic('b_factory');
    if (a.id.startsWith('a_bank_')) return ic('b_bank');
    if (a.id.startsWith('a_temple_')) return ic('b_temple');
    if (a.id.startsWith('a_wizard_')) return ic('b_wizard');
    if (a.id.startsWith('a_ship_')) return ic('b_ship');
    if (a.id.startsWith('a_portal_')) return ic('b_portal');
    if (a.id.startsWith('a_timemach_')) return ic('b_timemach');
    if (a.id.startsWith('a_cortex_')) return ic('b_cortex');
    if (a.id.startsWith('a_bld_')) return ic('grid');
    if (a.id.startsWith('a_upg_')) return ic('sliders');
    if (a.id.startsWith('a_gold_') || a.id.startsWith('a_fly_')) return ic('star');
    if (a.id.startsWith('a_crit_')) return ic('flame');
    if (a.id.startsWith('a_combo')) return ic('radio');
    if (a.id === 'a_spell_3') return ic('spark');
    if (a.id === 'a_lump_1') return ic('diamond');
    if (a.id === 'a_prestige') return ic('orbit');
    return ic('award');
  }

  function getHeavenlySvg(hu) {
    const map = {
      hv_legacy: 'orbit',
      hv_luck: 'star',
      hv_combo: 'bolt',
      hv_discount: 'tag',
      hv_milk: 'layers',
      hv_lump: 'diamond',
      hv_click: 'target',
      hv_surge: 'award',
    };
    return ic(map[hu && hu.id] || 'orbit');
  }
  const UI_THEME_KEY = 'capc_theme_v1';
  let uiTheme = 'dark';
  try {
    const savedTheme = localStorage.getItem(UI_THEME_KEY);
    if (savedTheme === 'light' || savedTheme === 'dark') uiTheme = savedTheme;
  } catch (_) {}

  function applyUiTheme(mode) {
    uiTheme = mode === 'light' ? 'light' : 'dark';
    document.body.dataset.theme = uiTheme;
    try { localStorage.setItem(UI_THEME_KEY, uiTheme); } catch (_) {}
    const isLight = uiTheme === 'light';
    const metaTheme = document.querySelector('meta[name="theme-color"]');
    const bg1 = getComputedStyle(document.body).getPropertyValue('--bg-1').trim();
    if (metaTheme && bg1) metaTheme.setAttribute('content', bg1);
    if (window.BananaNative && typeof window.BananaNative.setLightSystemBars === 'function') {
      try { window.BananaNative.setLightSystemBars(isLight); } catch (_) {}
    }
  }
  const COST_MULT = 1.15;
  const LUMP_GROW_SEC = 4 * 3600; // 1 star crystal every 4h (+ faster via prestige/events)

  const HERO_IDS = new Set(HEROES.map(h => h.id));
  const SEASON_IDS = new Set(SEASONS.map(s => s.id));
  const BUILDING_IDS = new Set(BUILDINGS.map(b => b.id));
  const UPGRADE_IDS = new Set(UPGRADES.map(u => u.id));
  const HEAVENLY_IDS = new Set(HEAVENLY_UPGRADES.map(u => u.id));
  const ACHIEVEMENT_IDS = new Set(ACHIEVEMENTS.map(a => a.id));

  const UPGRADE_CATS = [
    { id: 'all',      label: 'Все' },
    { id: 'click',    label: 'Клик' },
    { id: 'building', label: 'Здания' },
    { id: 'kitten',   label: 'Помощники' },
    { id: 'synergy',  label: 'Синергии' },
    { id: 'event',    label: 'События' },
    { id: 'global',   label: 'Бонусы' },
  ];

  function getHelperTabLabel(hero = getHero()) {
    return hero.helperTabLabel || 'Помощники';
  }

  function getBuildingIcon(b, hero = getHero()) {
    if (b.id === 'monkey') return hero.helperBuildingIcon || b.icon;
    return b.icon;
  }

  function getAchievementIcon(a, hero = getHero()) {
    if (a.id === 'a_click_1') return hero.icon || a.icon;
    if (a.id === 'a_monkey_10') return hero.helperBuildingIcon || a.icon;
    return a.icon;
  }

  function getUpgradeDisplay(u, hero = getHero()) {
    if (u.type === 'kitten' && Array.isArray(hero.helpers)) {
      const m = /^kitten_(\d+)$/.exec(u.id);
      const idx = m ? Number(m[1]) - 1 : -1;
      const themed = hero.helpers[idx];
      if (themed) return { icon: themed.icon, name: themed.name };
    }
    if (u.buildingId === 'monkey') {
      return { icon: hero.helperBuildingIcon || u.icon, name: u.name };
    }
    return { icon: u.icon, name: u.name };
  }

  // Positive-only random events guide (displayed in Grimoire)
  const EVENT_LIST = [
    '🔥 Безумие: весь доход ×7 на 30 сек',
    '⚡ Бум кликов: сила клика ×77 на 13 сек',
    '🍀 Удача: мгновенно +20–35% запасов (только плюс!)',
    '🏗️ Здание-звезда: случайное здание разгоняет весь доход',
    '☄️ Цепочка комет: серия из 5–7 бонусных сфер подряд',
    '🎉 Фестиваль: одновременно ×5 доход и ×15 клик',
    '🚀 Мега-полёт: сила клика ×222 на 8 сек (редкое)',
    '🏷️ Скидка 20%: все здания дешевле на 20 сек',
    '🌠 Дождь тапов: каждый 5-й клик даёт волну ×4',
    '💠 Звёздный кристалл: +1 кристалл уровня (очень редкое)',
  ];

  // ===================== STATE =====================
  function defaultState() {
    return {
      version: 2,
      heroId: 'banana',
      season: 'cosmic',
      farmName: 'Неоновая ферма',
      bananas: 0,
      heavenlyChips: 0,
      spentHeavenlyChips: 0,
      heavenlyUpgrades: [],
      sugarLumps: 1, // gift 1 starter crystal so players can try building leveling right away
      lumpProgress: 0,
      buildingLevels: {},
      buildings: {},
      upgrades: [],
      achievements: [],
      mana: 35,
      settings: {
        sound: true,
        haptics: true,
      },
      stats: {
        totalClicks: 0,
        totalCrits: 0,
        goldenClicks: 0,
        flyClicks: 0,
        spellsCast: 0,
        maxCombo: 1.0,
        heroesUsed: ['banana'],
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
  let upgFilter = 'all';

  let combo = 1.0;
  let comboTimer = 0;

  // Active strictly-positive buffs
  let frenzyMult = 1;
  let frenzyEnd = 0;
  let clickBuffMult = 1;
  let clickBuffEnd = 0;
  let bldBuffName = '';
  let bldBuffBonus = 0;
  let bldBuffEnd = 0;
  let discountEnd = 0;
  let rainTapEnd = 0;
  let rainTapCounter = 0;

  // Golden orb & chain storm
  let goldenActive = false;
  let goldenTimeout = null;
  let goldenIsChain = false;
  let goldenIsRare = false;
  let chainRemaining = 0;
  let chainStep = 0;
  let nextGoldenTimer = 24;

  // Flying mini-event (Reindeer-style)
  let flyingActive = false;
  let flyingX = -70;
  let flyingY = 120;
  let flyingPhase = 0;
  let nextFlyingTimer = 46;

  // Loop / UI state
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
  const MAX_IMPORT_CHARS = 120000;

  let otaReadyInfo = null; // { kind: 'web'|'apk', version: string }

  // ===================== SAFE HELPERS =====================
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
          cleanBuildings[id] = Math.min(20000, Math.floor(count));
        }
      }
    }

    const cleanLevels = {};
    if (parsed.buildingLevels && typeof parsed.buildingLevels === 'object') {
      for (const id of BUILDING_IDS) {
        const lv = parsed.buildingLevels[id];
        if (typeof lv === 'number' && Number.isFinite(lv) && lv >= 0) {
          cleanLevels[id] = Math.min(100, Math.floor(lv));
        }
      }
    }

    const cleanUpgrades = Array.isArray(parsed.upgrades)
      ? Array.from(new Set(parsed.upgrades.filter(id => typeof id === 'string' && UPGRADE_IDS.has(id))))
      : [];
    const cleanHeavenly = Array.isArray(parsed.heavenlyUpgrades)
      ? Array.from(new Set(parsed.heavenlyUpgrades.filter(id => typeof id === 'string' && HEAVENLY_IDS.has(id))))
      : [];
    const cleanAchievements = Array.isArray(parsed.achievements)
      ? Array.from(new Set(parsed.achievements.filter(id => typeof id === 'string' && ACHIEVEMENT_IDS.has(id))))
      : [];

    const ps = (parsed.settings && typeof parsed.settings === 'object') ? parsed.settings : {};
    const pst = (parsed.stats && typeof parsed.stats === 'object') ? parsed.stats : {};
    const rawName = typeof parsed.farmName === 'string' ? parsed.farmName.trim().slice(0, 24) : '';
    const heroId = (typeof parsed.heroId === 'string' && HERO_IDS.has(parsed.heroId)) ? parsed.heroId : 'banana';
    const season = (typeof parsed.season === 'string' && SEASON_IDS.has(parsed.season)) ? parsed.season : 'cosmic';
    const rawHeroesUsed = Array.isArray(pst.heroesUsed)
      ? pst.heroesUsed.filter(id => typeof id === 'string' && HERO_IDS.has(id))
      : [];
    const heroesUsed = Array.from(new Set([heroId, ...rawHeroesUsed]));

    const isV1 = !parsed.version || parsed.version < 2;

    return {
      version: 2,
      heroId,
      season,
      farmName: rawName || def.farmName,
      bananas: safeNonNegNumber(parsed.bananas, 0),
      heavenlyChips: Math.floor(safeNonNegNumber(parsed.heavenlyChips, 0)),
      spentHeavenlyChips: Math.floor(safeNonNegNumber(parsed.spentHeavenlyChips, 0)),
      heavenlyUpgrades: cleanHeavenly,
      sugarLumps: isV1 ? 1 : Math.floor(safeNonNegNumber(parsed.sugarLumps, 0)),
      lumpProgress: safeNonNegNumber(parsed.lumpProgress, 0),
      buildingLevels: cleanLevels,
      buildings: cleanBuildings,
      upgrades: cleanUpgrades,
      achievements: cleanAchievements,
      mana: safeNonNegNumber(parsed.mana, def.mana),
      settings: {
        sound: typeof ps.sound === 'boolean' ? ps.sound : def.settings.sound,
        haptics: typeof ps.haptics === 'boolean' ? ps.haptics : def.settings.haptics,
      },
      stats: {
        totalClicks: Math.floor(safeNonNegNumber(pst.totalClicks, 0)),
        totalCrits: Math.floor(safeNonNegNumber(pst.totalCrits, 0)),
        goldenClicks: Math.floor(safeNonNegNumber(pst.goldenClicks, 0)),
        flyClicks: Math.floor(safeNonNegNumber(pst.flyClicks, 0)),
        spellsCast: Math.floor(safeNonNegNumber(pst.spellsCast, 0)),
        maxCombo: Math.max(1.0, Math.min(4.0, safeNonNegNumber(pst.maxCombo, 1.0))),
        heroesUsed,
        totalEarned: safeNonNegNumber(pst.totalEarned, 0),
        lifetimeEarned: safeNonNegNumber(pst.lifetimeEarned, 0),
        ascensions: Math.floor(safeNonNegNumber(pst.ascensions, 0)),
        startedAt: safeNonNegNumber(pst.startedAt, def.stats.startedAt),
      },
      lastSavedAt: safeNonNegNumber(parsed.lastSavedAt, Date.now()),
    };
  }

  function getHero() {
    return HEROES.find(h => h.id === state.heroId) || HEROES[0];
  }

  function getSeason() {
    return SEASONS.find(s => s.id === state.season) || SEASONS[0];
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

  function playTone(freq, dur, type = 'sine', gainVal = 0.055, slideTo = null) {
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
    const hero = getHero();
    if (isCrit) {
      playTone(580, 0.14, 'triangle', 0.085, 1120);
      setTimeout(() => playTone(880, 0.15, 'sine', 0.065, 1340), 40);
      return;
    }
    const base = hero.sfx.base + Math.min(240, (combo - 1) * 140) + (Math.random() * 26 - 13);
    if (hero.id === 'rooster') {
      playTone(base, 0.065, 'triangle', 0.055, base * 1.65);
    } else if (hero.id === 'cat') {
      playTone(base, 0.09, 'sine', 0.055, base * 1.24);
    } else if (hero.id === 'peach') {
      playTone(base, 0.08, 'sine', 0.06, base * 1.55);
    } else {
      playTone(base, 0.075, 'triangle', 0.06, base * 1.45);
    }
  }

  function sfxBuy() {
    playTone(440, 0.085, 'sine', 0.065, 660);
    setTimeout(() => playTone(660, 0.11, 'sine', 0.055, 880), 45);
  }

  function sfxGolden() {
    [523, 659, 784, 1046].forEach((f, i) => {
      setTimeout(() => playTone(f, 0.18, 'triangle', 0.075, f * 1.04), i * 50);
    });
  }

  function sfxAchieve() {
    [392, 523, 659, 784].forEach((f, i) => {
      setTimeout(() => playTone(f, 0.16, 'sine', 0.06), i * 60);
    });
  }

  function haptic(ms = 12) {
    if (!state.settings.haptics) return;
    if (window.BananaNative && typeof window.BananaNative.vibrate === 'function') {
      try { window.BananaNative.vibrate(ms); return; } catch (_) {}
    }
    if (navigator.vibrate) {
      try { navigator.vibrate(ms); } catch (_) {}
    }
  }

  // ===================== NUMBER FORMATTING =====================
  const SUFFIXES = ['', 'K', 'M', 'B', 'T', 'Qa', 'Qi', 'Sx', 'Sp', 'Oc', 'No', 'Dc'];
  function fmt(n) {
    if (!Number.isFinite(n)) return '∞';
    if (n < 0) return '0'; // strictly non-negative display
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

  function fmtInt(n) {
    if (!Number.isFinite(n)) return '∞';
    if (n < 1000) return Math.floor(Math.max(0, n)).toLocaleString('ru-RU');
    return fmt(n);
  }

  function fmtDuration(sec) {
    const s = Math.max(0, Math.ceil(sec));
    const h = Math.floor(s / 3600);
    const m = Math.floor((s % 3600) / 60);
    const rem = s % 60;
    if (h > 0) return `${h}ч ${m}м`;
    if (m > 0) return `${m}м ${rem}с`;
    return `${rem}с`;
  }

  // ===================== ECONOMY CALCULATIONS =====================
  function hasUpgrade(id) { return state.upgrades.includes(id); }
  function hasHeavenly(id) { return state.heavenlyUpgrades.includes(id); }

  function getTotalPrestigeChips() {
    return state.heavenlyChips + state.spentHeavenlyChips;
  }

  function getNonCursorBuildings() {
    let sum = 0;
    for (const b of BUILDINGS) {
      if (b.id !== 'cursor') sum += (state.buildings[b.id] || 0);
    }
    return sum;
  }

  function getTotalBuildings() {
    let sum = 0;
    for (const b of BUILDINGS) sum += (state.buildings[b.id] || 0);
    return sum;
  }

  function getFingersBonus() {
    let perBld = 0;
    for (const u of UPGRADES) {
      if (u.type === 'fingers' && hasUpgrade(u.id)) perBld += u.add;
    }
    return perBld * getNonCursorBuildings();
  }

  function getMaxMana() {
    let m = 100 + Math.floor(Math.sqrt(state.buildings.wizard || 0) * 6);
    for (const u of UPGRADES) {
      if (u.type === 'manaMax' && hasUpgrade(u.id)) m += u.add;
    }
    return m;
  }

  function getManaRegenPerSec() {
    let r = 0.75 + (state.buildings.wizard || 0) * 0.05;
    for (const u of UPGRADES) {
      if (u.type === 'manaRegen' && hasUpgrade(u.id)) r *= u.mult;
    }
    return r;
  }

  function getComboCap() {
    let cap = 2.5;
    for (const u of UPGRADES) {
      if (u.type === 'comboCap' && hasUpgrade(u.id)) cap = Math.max(cap, u.set);
    }
    return cap;
  }

  function getComboMaxTimer() {
    return hasHeavenly('hv_combo') ? 3.8 : 2.4;
  }

  function getMilkFactor() {
    const hero = getHero();
    const perAch = hasHeavenly('hv_milk') ? 0.03 : 0.02;
    let milk = state.achievements.length * perAch;
    if (hero.perkType === 'milkBonus') milk *= (1 + hero.perkValue);
    return milk;
  }

  function getBuildingMult(id) {
    let m = 1;
    for (const u of UPGRADES) {
      if (u.type === 'bldMult' && u.buildingId === id && hasUpgrade(u.id)) m *= u.mult;
      if (u.type === 'synergy' && hasUpgrade(u.id)) {
        if (u.a === id) m *= 1 + (state.buildings[u.b] || 0) * u.pctA;
        if (u.b === id) m *= 1 + (state.buildings[u.a] || 0) * u.pctB;
      }
    }
    const level = state.buildingLevels[id] || 0;
    if (level > 0) m *= 1 + level * 0.10;
    return m;
  }

  function getGlobalMult() {
    const hero = getHero();
    const milk = getMilkFactor();
    let m = 1 + milk;

    // Cookie Clicker Kittens: multiplicative scaling from milk!
    for (const u of UPGRADES) {
      if (u.type === 'kitten' && hasUpgrade(u.id)) {
        m *= 1 + milk * u.factor * 2.4;
      }
    }

    // Prestige chips bonus (spent + unspent total chips both count so spending never hurts CpS!)
    m *= 1 + getTotalPrestigeChips() * 0.10;

    // Unspent crystal baking bonus (+1% per crystal, capped at +100%)
    m *= 1 + Math.min(100, state.sugarLumps) * 0.01;

    // Hero passive perk (Banana: +10% global)
    if (hero.perkType === 'globalBonus') m *= (1 + hero.perkValue);

    // Heavenly surge
    if (hasHeavenly('hv_surge')) m *= 2;

    // Global treats
    for (const u of UPGRADES) {
      if (u.type === 'globalMult' && hasUpgrade(u.id)) m *= u.mult;
    }

    // Active Frenzy & Building Special buffs
    const now = Date.now();
    if (now < frenzyEnd) m *= frenzyMult;
    if (now < bldBuffEnd) m *= 1 + bldBuffBonus;

    return m;
  }

  function getBuildingUnitCps(b) {
    let base = b.baseCps;
    if (b.id === 'cursor') base += getFingersBonus() * 0.5;
    return base * getBuildingMult(b.id) * getGlobalMult();
  }

  function getBuildingCps(b) {
    const owned = state.buildings[b.id] || 0;
    return owned * getBuildingUnitCps(b);
  }

  function getTotalCps() {
    let sum = 0;
    for (const b of BUILDINGS) sum += getBuildingCps(b);
    return sum;
  }

  function getCritChance() {
    const hero = getHero();
    let chance = 0.05;
    for (const u of UPGRADES) {
      if (u.type === 'critChance' && hasUpgrade(u.id)) chance += u.add;
    }
    if (hero.perkType === 'critBonus') chance += hero.perkValue;
    return Math.min(0.65, chance);
  }

  function getCritPower() {
    const hero = getHero();
    let pwr = 7;
    for (const u of UPGRADES) {
      if (u.type === 'critPower' && hasUpgrade(u.id)) pwr += u.add;
    }
    if (hero.perkType === 'critBonus') pwr *= 1.2;
    return pwr;
  }

  function getClickPower() {
    let base = 1;
    for (const u of UPGRADES) {
      if (u.type === 'clickMult' && hasUpgrade(u.id)) base *= u.mult;
    }
    if (hasHeavenly('hv_click')) base *= 2;

    base += getFingersBonus();

    let cpsBonus = 0;
    for (const u of UPGRADES) {
      if (u.type === 'clickCps' && hasUpgrade(u.id)) cpsBonus += u.add;
    }
    base += getTotalCps() * cpsBonus;
    base *= 1 + getTotalPrestigeChips() * 0.05;
    base *= combo;
    if (Date.now() < clickBuffEnd) base *= clickBuffMult;
    return Math.max(1, base);
  }

  function getDiscountMult() {
    let m = 1;
    if (hasHeavenly('hv_discount')) m *= 0.92;
    if (Date.now() < discountEnd) m *= 0.80;
    return m;
  }

  function getSingleCost(b, count) {
    return Math.max(1, Math.ceil(b.baseCost * Math.pow(COST_MULT, count) * getDiscountMult()));
  }

  function getBulkCost(b, owned, qty) {
    if (qty <= 0) return { qty: 0, cost: 0 };
    const r = COST_MULT;
    const first = b.baseCost * Math.pow(r, owned) * getDiscountMult();
    const total = first * ((Math.pow(r, qty) - 1) / (r - 1));
    return { qty, cost: Math.max(1, Math.ceil(total)) };
  }

  function getBuyPlan(b) {
    const owned = state.buildings[b.id] || 0;
    if (buyMode === '1') return getBulkCost(b, owned, 1);
    if (buyMode === '10') return getBulkCost(b, owned, 10);
    const r = COST_MULT;
    const first = b.baseCost * Math.pow(r, owned) * getDiscountMult();
    if (state.bananas < Math.ceil(first)) {
      return { qty: 1, cost: Math.max(1, Math.ceil(first)), cantAfford: true };
    }
    const maxQty = Math.floor(Math.log((state.bananas * (r - 1)) / first + 1) / Math.log(r));
    return getBulkCost(b, owned, Math.max(1, maxQty));
  }

  function getPendingHeavenlyChips() {
    const totalLife = Math.max(state.stats.lifetimeEarned, state.stats.totalEarned);
    const possible = Math.floor(Math.cbrt(totalLife / 1000000));
    return Math.max(0, possible - getTotalPrestigeChips());
  }

  function getGoldFreqMult() {
    const hero = getHero();
    let m = 1;
    for (const u of UPGRADES) {
      if (u.type === 'goldFreq' && hasUpgrade(u.id)) m *= u.mult;
    }
    if (hasHeavenly('hv_luck')) m *= 0.80;
    if (hero.perkType === 'goldBonus') m *= (1 - hero.perkValue);
    return Math.max(0.32, m);
  }

  function getGoldDurMult() {
    let m = 1;
    for (const u of UPGRADES) {
      if (u.type === 'goldDur' && hasUpgrade(u.id)) m *= u.mult;
    }
    return m;
  }

  // ===================== DOM REFS =====================
  const $ = (id) => document.getElementById(id);
  const el = {
    body: document.body,
    arena: $('arena'),
    heroSwitchBtn: $('heroSwitchBtn'),
    heroSwitchIcon: $('heroSwitchIcon'),
    heroSwitchName: $('heroSwitchName'),
    heroSwitchPerk: $('heroSwitchPerk'),
    heroSvgHost: $('heroSvgHost'),
    heroUnitLabel: $('heroUnitLabel'),
    lumpBtn: $('lumpBtn'),
    lumpCount: $('lumpCount'),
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
    goldenEmoji: $('goldenEmoji'),
    goldenBadge: $('goldenBadge'),
    flyingEvent: $('flyingEvent'),
    flyingEmoji: $('flyingEmoji'),
    magicBtn: $('magicBtn'),
    magicFabBar: $('magicFabBar'),
    comboPill: $('comboPill'),
    comboText: $('comboText'),
    comboBarFill: $('comboBarFill'),
    otaBanner: $('otaBanner'),
    otaBannerText: $('otaBannerText'),
    nextUpgradeStrip: $('nextUpgradeStrip'),
    quickStripText: $('quickStripText'),
    quickStripBtn: $('quickStripBtn'),
    drawer: $('drawer'),
    drawerBackdrop: $('drawerBackdrop'),
    drawerTitle: $('drawerTitle'),
    drawerSubBar: $('drawerSubBar'),
    drawerBody: $('drawerBody'),
    buyModeGroup: $('buyModeGroup'),
    buyAllUpgBtn: $('buyAllUpgBtn'),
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
    padCodeLabel: $('padCodeLabel'),
    padStateLabel: $('padStateLabel'),
    milkMeterFill: $('milkMeterFill'),
  };

  // ===================== HERO THEME APPLY =====================
  function applyHeroTheme() {
    const hero = getHero();
    el.body.dataset.hero = hero.id;
    applyUiTheme(uiTheme);

    el.heroSwitchIcon.innerHTML = getHeroGlyphSvg(hero);
    el.heroSwitchName.textContent = hero.name;
    el.heroSwitchPerk.textContent = hero.perkTitle.replace('ко всему доходу', 'доход').replace('сильнее бонус молока ачивок', 'молоко').replace('чаще золотые и редкие события', 'события').replace('шанс крита и +20% сила крита', 'крит');
    el.heroUnitLabel.textContent = hero.unit.toUpperCase();
    el.heroSvgHost.innerHTML = HERO_SVGS[hero.id] || HERO_SVGS.banana;
    el.bananaBtn.setAttribute('aria-label', `Кликнуть: ${hero.name}`);
    if (el.padCodeLabel) el.padCodeLabel.textContent = (hero.theme && hero.theme.code) || 'FIG.01';
    if (typeof drawStarsFrame === 'function') drawStarsFrame(0);
  }

  function selectHero(id) {
    if (!HERO_IDS.has(id) || state.heroId === id) {
      closeModal();
      return;
    }
    state.heroId = id;
    if (!state.stats.heroesUsed.includes(id)) state.stats.heroesUsed.push(id);
    applyHeroTheme();
    updateMilkLevel();
    sfxBuy();
    haptic(20);
    const hero = getHero();
    newsIndex = 0;
    el.newsTicker.textContent = hero.news[0];
    showToast(`Герой: ${hero.name} (${hero.perkTitle})`, hero.icon, true);
    checkAchievements();
    saveGame();
    renderCounters();
    if (activeTab) renderDrawerContent();
    closeModal();
  }

  function openHeroPicker() {
    const cards = HEROES.map(h => `
      <button type="button" class="hero-option ${h.id === state.heroId ? 'active' : ''}" data-pick-hero="${h.id}">
        <div class="hero-option-svg">${HERO_SVGS[h.id]}</div>
        <div class="hero-option-name">${escapeHtml(h.name)}</div>
        <div class="hero-option-perk">${escapeHtml(h.perkTitle)}</div>
      </button>
    `).join('');

    showModal(
      'Выбор героя',
      `<div style="font-size:12px;opacity:.85;">Весь прогресс, здания, апгрейды и ачивки сохраняются общими!</div>
       <div class="hero-grid">${cards}</div>`,
      [{ label: 'Закрыть', className: 'secondary-btn', onClick: closeModal }]
    );

    el.modalContent.querySelectorAll('[data-pick-hero]').forEach(btn => {
      btn.addEventListener('click', () => selectHero(btn.dataset.pickHero));
    });
  }

  // ===================== SUBTLE TECHNICAL DOT-GRID CANVAS =====================
  function initStars() {
    const canvas = el.starsCanvas;
    const ctx = canvas.getContext('2d');
    const prefersReduced = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    let marks = [];

    function resize() {
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = Math.floor(window.innerWidth * dpr);
      canvas.height = Math.floor(window.innerHeight * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      marks = [];
      const step = 32;
      for (let y = step; y < window.innerHeight; y += step) {
        for (let x = step; x < window.innerWidth; x += step) {
          if (((x + y) / step) % 3 === 0) {
            marks.push({ x, y, cross: (x / step + y / step) % 6 === 0 });
          }
        }
      }
      paint(0);
    }

    function paint() {
      ctx.clearRect(0, 0, window.innerWidth, window.innerHeight);
      const isLight = uiTheme === 'light';
      ctx.fillStyle = isLight ? 'rgba(18,18,16,0.11)' : 'rgba(242,242,238,0.07)';
      ctx.strokeStyle = isLight ? 'rgba(18,18,16,0.10)' : 'rgba(242,242,238,0.07)';
      ctx.lineWidth = 1;
      for (const m of marks) {
        if (m.cross) {
          ctx.beginPath();
          ctx.moveTo(m.x - 2.5, m.y);
          ctx.lineTo(m.x + 2.5, m.y);
          ctx.moveTo(m.x, m.y - 2.5);
          ctx.lineTo(m.x, m.y + 2.5);
          ctx.stroke();
        } else {
          ctx.fillRect(m.x - 0.75, m.y - 0.75, 1.5, 1.5);
        }
      }
    }

    resize();
    window.addEventListener('resize', resize);
    if (prefersReduced) {
      drawStarsFrame = () => paint(0);
      return;
    }

    let lastStarDraw = 0;
    const STAR_FRAME_MS = 40; // ~25 FPS cap saves battery on 90/120Hz phones

    function draw(t) {
      if (isPaused) { starsRafId = null; return; }
      if (t - lastStarDraw >= STAR_FRAME_MS) {
        lastStarDraw = t;
        paint(t);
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
    setTimeout(() => div.remove(), 540);
  }

  function spawnParticles(x, y, count) {
    for (let i = 0; i < count; i++) {
      if (particleCount > MAX_PARTICLES) break;
      particleCount++;
      const p = document.createElement('div');
      p.className = 'mini-particle' + (i % 2 === 1 ? ' alt' : '');
      const angle = Math.random() * Math.PI * 2;
      const dist = 42 + Math.random() * 68;
      p.style.left = x + 'px';
      p.style.top = y + 'px';
      p.style.setProperty('--dx', `${Math.cos(angle) * dist}px`);
      p.style.setProperty('--dy', `${Math.sin(angle) * dist - 18}px`);
      p.style.setProperty('--rot', `${Math.round(Math.random() * 180 - 90)}deg`);
      el.fxLayer.appendChild(p);
      setTimeout(() => {
        p.remove();
        particleCount = Math.max(0, particleCount - 1);
      }, 680);
    }
  }

  function updateCursorRing() {
    const count = Math.min(24, state.buildings.cursor || 0);
    if (el.cursorRing.childElementCount === count) return;
    el.cursorRing.innerHTML = '';
    const radius = Math.min(window.innerWidth * 0.34, 140);
    for (let i = 0; i < count; i++) {
      const span = document.createElement('span');
      span.className = 'orbit-cursor';
      const angle = (i / count) * 360;
      span.style.transform = `translate(-50%, -50%) rotate(${angle}deg) translateY(-${radius}px)`;
      el.cursorRing.appendChild(span);
    }
  }

  function resolveToastSvg(icon) {
    if (!icon || typeof icon !== 'string') return ic('spark');
    if (icon.startsWith('<svg')) return icon;
    if (UI_ICONS && UI_ICONS[icon]) return UI_ICONS[icon];
    if (icon.includes('💠')) return ic('diamond');
    if (icon.includes('⚡') || icon.includes('🔥')) return ic('bolt');
    if (icon.includes('🔄')) return ic('refresh');
    if (icon.includes('🌙')) return ic('moon');
    if (icon.includes('☀')) return ic('sun');
    if (icon.includes('💾') || icon.includes('📋')) return ic('save');
    if (icon.includes('✅')) return ic('check');
    if (icon.includes('❌')) return ic('close');
    if (icon.includes('🌌')) return ic('orbit');
    if (icon.includes('⏳')) return ic('clock');
    if (icon.includes('🏷')) return ic('tag');
    if (icon.includes('ℹ')) return ic('info');
    return ic('spark');
  }

  function showToast(text, icon = 'spark', gold = false) {
    const t = document.createElement('div');
    t.className = 'toast' + (gold ? ' gold' : '');
    const cleanText = String(text).replace(/[\u{1F300}-\u{1FAFF}\u{2600}-\u{27BF}]/gu, '').replace(/\s{2,}/g, ' ').trim();
    t.innerHTML = `<span class="toast-ic">${resolveToastSvg(icon)}</span><span>${escapeHtml(cleanText)}</span>`;
    el.toastStack.appendChild(t);
    setTimeout(() => {
      t.style.transition = 'opacity 0.28s ease, transform 0.28s ease';
      t.style.opacity = '0';
      t.style.transform = 'translateY(-8px)';
      setTimeout(() => t.remove(), 300);
    }, 2800);
  }

  // ===================== CLICK HANDLER =====================
  function handleHeroTap(e) {
    const hero = getHero();
    const rect = el.arena.getBoundingClientRect();
    const cx = e.clientX != null ? e.clientX - rect.left : rect.width / 2;
    const cy = e.clientY != null ? e.clientY - rect.top : rect.height / 2;

    const cap = getComboCap();
    combo = Math.min(cap, +(combo + 0.08).toFixed(2));
    comboTimer = getComboMaxTimer();
    if (combo > state.stats.maxCombo) state.stats.maxCombo = combo;

    // Slight mana charge on active tapping
    state.mana = Math.min(getMaxMana(), state.mana + 0.35);

    const isCrit = Math.random() < getCritChance();
    let gain = getClickPower() * (isCrit ? getCritPower() : 1);

    // Rain Tap positive event: every 5th tap gets ×4 wave!
    let isRain = false;
    if (Date.now() < rainTapEnd) {
      rainTapCounter++;
      if (rainTapCounter >= 5) {
        rainTapCounter = 0;
        gain *= 4;
        isRain = true;
      }
    }

    state.bananas += gain;
    state.stats.totalEarned += gain;
    state.stats.lifetimeEarned += gain;
    state.stats.totalClicks += 1;
    if (isCrit) state.stats.totalCrits += 1;

    el.bananaBtn.classList.remove('pop');
    void el.bananaBtn.offsetWidth;
    el.bananaBtn.classList.add('pop');

    el.bananaCount.classList.add('bump');
    setTimeout(() => el.bananaCount.classList.remove('bump'), 80);

    spawnRipple(cx, cy);
    const label = isRain
      ? `ВОЛНА! +${fmt(gain)}`
      : isCrit
        ? `КРИТ! +${fmt(gain)}`
        : `+${fmt(gain)}`;
    spawnFloatText(cx + (Math.random() * 24 - 12), cy - 20, label, isCrit || isRain);
    spawnParticles(cx, cy, (isCrit || isRain) ? 6 : 2, (isCrit || isRain) ? hero.critParticle : hero.particle);

    sfxClick(isCrit || isRain);
    haptic((isCrit || isRain) ? 26 : 10);

    checkAchievements();
    renderCounters();
  }

  // ===================== POSITIVE RANDOM EVENTS =====================
  function scheduleNextGolden(fast = false) {
    if (fast) {
      nextGoldenTimer = 0.85;
      return;
    }
    const freqMult = getGoldFreqMult();
    nextGoldenTimer = (26 + Math.random() * 30) * freqMult;
  }

  function spawnGoldenOrb(opts = {}) {
    if (goldenActive) return;
    goldenActive = true;
    goldenIsChain = !!opts.chain;
    goldenIsRare = !goldenIsChain && Math.random() < (hasUpgrade('gold_4') ? 0.16 : 0.08);

    const rect = el.arena.getBoundingClientRect();
    const pad = 42;
    const x = pad + Math.random() * Math.max(40, rect.width - pad * 2 - 68);
    const y = Math.max(54, pad + Math.random() * Math.max(40, rect.height - pad * 2 - 92));
    el.goldenBanana.style.left = x + 'px';
    el.goldenBanana.style.top = y + 'px';
    el.goldenBanana.classList.toggle('chain', goldenIsChain);
    el.goldenBanana.classList.toggle('rare', goldenIsRare);

    const hero = getHero();
    el.goldenEmoji.innerHTML = goldenIsChain ? ic('bolt') : goldenIsRare ? ic('star') : ic('spark');
    el.goldenBadge.textContent = goldenIsChain ? String(chainStep + 1) : goldenIsRare ? '!' : '+';
    el.goldenBanana.classList.remove('hidden');

    clearTimeout(goldenTimeout);
    const stayMs = goldenIsChain ? 6500 : 12000;
    goldenTimeout = setTimeout(() => {
      el.goldenBanana.classList.add('hidden');
      goldenActive = false;
      if (goldenIsChain) {
        chainRemaining = 0;
        chainStep = 0;
      }
      scheduleNextGolden();
    }, stayMs);
  }

  function addBonusPoints(amount) {
    const safe = Math.max(0, Math.floor(amount));
    if (safe <= 0) return 0;
    state.bananas += safe;
    state.stats.totalEarned += safe;
    state.stats.lifetimeEarned += safe;
    return safe;
  }

  function claimGoldenOrb(e) {
    if (e) e.stopPropagation();
    if (!goldenActive) return;
    goldenActive = false;
    clearTimeout(goldenTimeout);
    el.goldenBanana.classList.add('hidden');
    state.stats.goldenClicks += 1;

    const rect = el.arena.getBoundingClientRect();
    const durMult = getGoldDurMult();
    const cps = getTotalCps();

    // Chain Storm orb reward (strictly escalating bonus, no loss on miss!)
    if (goldenIsChain) {
      chainStep++;
      const stepBonus = Math.max(150 * chainStep, Math.floor(cps * (25 + chainStep * 20) + 120));
      const added = addBonusPoints(stepBonus);
      showToast(`Комета #${chainStep}: +${fmt(added)}!`, '☄️', true);
      spawnParticles(rect.width / 2, rect.height / 2, 7, '☄️');
      sfxGolden();
      haptic(30);
      chainRemaining--;
      if (chainRemaining > 0) {
        setTimeout(() => { if (!isPaused) spawnGoldenOrb({ chain: true }); }, 480);
      } else {
        chainStep = 0;
        scheduleNextGolden();
      }
      checkAchievements();
      renderCounters();
      return;
    }

    // Rare orb events (strictly mega-positive!)
    if (goldenIsRare) {
      const rareRoll = Math.random();
      if (rareRoll < 0.35) {
        state.sugarLumps += 1;
        showToast('РЕДКОЕ СОБЫТИЕ! +1 звёздный кристалл 💠', '💠', true);
      } else if (rareRoll < 0.7) {
        clickBuffMult = 222;
        clickBuffEnd = Date.now() + 8000 * durMult;
        showToast(`МЕГА-ПОЛЁТ! Клик ×222 на ${Math.round(8 * durMult)} сек`, '🚀', true);
      } else {
        frenzyMult = 5;
        frenzyEnd = Date.now() + 16000 * durMult;
        clickBuffMult = 15;
        clickBuffEnd = Date.now() + 16000 * durMult;
        showToast(`ФЕСТИВАЛЬ! Доход ×5 + Клик ×15 на ${Math.round(16 * durMult)} сек`, '🎉', true);
      }
      spawnParticles(rect.width / 2, rect.height / 2, 14, '🌈');
      sfxGolden();
      haptic(48);
      scheduleNextGolden();
      checkAchievements();
      renderCounters();
      return;
    }

    // Standard golden orb: 7 distinct positive-only events!
    const roll = Math.random();
    if (roll < 0.24) {
      frenzyMult = 7;
      frenzyEnd = Date.now() + 30000 * durMult;
      showToast(`БЕЗУМИЕ! Весь доход ×7 на ${Math.round(30 * durMult)} сек`, '🔥', true);
    } else if (roll < 0.44) {
      clickBuffMult = 77;
      clickBuffEnd = Date.now() + 13000 * durMult;
      showToast(`БУМ КЛИКОВ! Клик ×77 на ${Math.round(13 * durMult)} сек`, '⚡', true);
    } else if (roll < 0.60) {
      const pct = 0.20 + Math.random() * 0.15;
      const bonus = addBonusPoints(Math.max(150, Math.max(state.bananas * pct, cps * 240)));
      showToast(`УДАЧА! +${fmt(bonus)}!`, '🍀', true);
    } else if (roll < 0.74) {
      const ownedBlds = BUILDINGS.filter(b => (state.buildings[b.id] || 0) >= 1);
      if (ownedBlds.length > 0) {
        const pick = ownedBlds[Math.floor(Math.random() * ownedBlds.length)];
        const count = state.buildings[pick.id] || 1;
        bldBuffName = pick.name;
        bldBuffBonus = Math.min(20, count * 0.12);
        bldBuffEnd = Date.now() + 25000 * durMult;
        showToast(`${pick.icon} ${pick.name}: +${Math.round(bldBuffBonus * 100)}% ко всему доходу!`, pick.icon, true);
      } else {
        const bonus = addBonusPoints(300 + cps * 180);
        showToast(`УДАЧА! +${fmt(bonus)}!`, '🍀', true);
      }
    } else if (roll < 0.84) {
      discountEnd = Date.now() + 20000 * durMult;
      showToast(`СКИДКА -20% на все здания (${Math.round(20 * durMult)} сек)!`, '🏷️', true);
    } else if (roll < 0.92) {
      rainTapEnd = Date.now() + 15000 * durMult;
      rainTapCounter = 0;
      showToast(`ДОЖДЬ ТАПОВ! Каждый 5-й клик ×4 (${Math.round(15 * durMult)} сек)`, '🌠', true);
    } else {
      chainRemaining = 5 + Math.floor(Math.random() * 3); // 5..7 orbs
      chainStep = 0;
      showToast(`ЦЕПОЧКА КОМЕТ! Лови ${chainRemaining} сфер подряд!`, '☄️', true);
      setTimeout(() => { if (!isPaused) spawnGoldenOrb({ chain: true }); }, 400);
    }

    spawnParticles(rect.width / 2, rect.height / 2, 10, '✨');
    sfxGolden();
    haptic(38);
    if (chainRemaining <= 0) scheduleNextGolden();
    checkAchievements();
    renderCounters();
  }

  // ===================== FLYING MINI-EVENT (Reindeer-style) =====================
  function scheduleNextFlying() {
    nextFlyingTimer = 45 + Math.random() * 45;
  }

  function spawnFlyingEvent() {
    if (flyingActive) return;
    flyingActive = true;
    const rect = el.arena.getBoundingClientRect();
    flyingX = -62;
    flyingY = 70 + Math.random() * Math.max(80, rect.height - 210);
    flyingPhase = Math.random() * Math.PI * 2;
    el.flyingEmoji.innerHTML = ic('target');
    el.flyingEvent.style.top = '0px';
    el.flyingEvent.style.left = '0px';
    el.flyingEvent.classList.remove('hidden');
  }

  function claimFlyingEvent(e) {
    if (e) e.stopPropagation();
    if (!flyingActive) return;
    flyingActive = false;
    el.flyingEvent.classList.add('hidden');
    state.stats.flyClicks = (state.stats.flyClicks || 0) + 1;

    const bonus = addBonusPoints(Math.max(120, getTotalCps() * 90 + getClickPower() * 25));
    const now = Date.now();
    let extra = '';
    if (now < frenzyEnd) { frenzyEnd += 5000; extra = ' · Безумие +5с'; }
    else if (now < clickBuffEnd) { clickBuffEnd += 5000; extra = ' · Клик-бум +5с'; }

    showToast(`${getSeason().flyIcon} Поймано! +${fmt(bonus)}${extra}`, getSeason().flyIcon, true);
    sfxGolden();
    haptic(32);
    scheduleNextFlying();
    checkAchievements();
    renderCounters();
  }

  // ===================== MINI GRIMOIRE (Magic — positive only!) =====================
  function openGrimoire() {
    const maxMana = getMaxMana();
    const mana = Math.floor(state.mana);
    const pct = Math.min(100, Math.round((mana / maxMana) * 100));

    const seasonBtns = SEASONS.map(s => `
      <button type="button" class="season-btn ${s.id === state.season ? 'active' : ''}" data-season="${s.id}">
        <span>${escapeHtml(s.name)}</span>
      </button>
    `).join('');

    const html = `
      <div style="display:flex;justify-content:space-between;font-size:12.5px;font-weight:800;margin-bottom:5px;">
        <span>Мана: ${mana} / ${maxMana}</span>
        <span class="mana-regen">+${getManaRegenPerSec().toFixed(1)}/с</span>
      </div>
      <div class="progress-track" style="margin-bottom:10px;"><div class="progress-fill" style="width:${pct}%"></div></div>

      <button type="button" class="spell-card" data-spell="fate" ${mana < 35 || goldenActive ? 'disabled' : ''}>
        <div>
          <div class="spell-name">Призыв удачи</div>
          <div class="spell-desc">Мгновенно создаёт бонусное событие на арене</div>
        </div>
        <span class="spell-cost">35 МАНЫ</span>
      </button>

      <button type="button" class="spell-card" data-spell="rain" ${mana < 20 ? 'disabled' : ''}>
        <div>
          <div class="spell-name">Ливень искр</div>
          <div class="spell-desc">Сразу даёт +35 сек дохода (работает с ×7!)</div>
        </div>
        <span class="spell-cost">20 МАНЫ</span>
      </button>

      <button type="button" class="spell-card" data-spell="chrono" ${mana < 55 ? 'disabled' : ''}>
        <div>
          <div class="spell-name">Всплеск времени</div>
          <div class="spell-desc">+20% к созреванию кристалла и скидка -20% на 15с</div>
        </div>
        <span class="spell-cost">55 МАНЫ</span>
      </button>

      <div class="section-label">Сезон (летающий бонус)</div>
      <div class="season-grid">${seasonBtns}</div>

      <div class="section-label">Все случайные события (только в плюс)</div>
      <div style="font-size:11.5px;line-height:1.5;color:var(--ink-muted);">
        ${EVENT_LIST.map(x => `<div>• ${escapeHtml(x)}</div>`).join('')}
      </div>
    `;

    showModal('Гримуар и события', html, [
      { label: 'Закрыть', className: 'primary-btn', onClick: closeModal },
    ]);

    el.modalContent.querySelectorAll('[data-spell]').forEach(btn => {
      btn.addEventListener('click', () => castSpell(btn.dataset.spell));
    });
    el.modalContent.querySelectorAll('[data-season]').forEach(btn => {
      btn.addEventListener('click', () => {
        const s = btn.dataset.season;
        if (!SEASON_IDS.has(s)) return;
        state.season = s;
        saveGame();
        showToast(`Сезон: ${getSeason().name} (${getSeason().flyIcon})`, getSeason().icon);
        openGrimoire();
      });
    });
  }

  function castSpell(spell) {
    if (spell === 'fate' && state.mana >= 35 && !goldenActive) {
      state.mana -= 35;
      state.stats.spellsCast = (state.stats.spellsCast || 0) + 1;
      closeModal();
      spawnGoldenOrb();
      sfxGolden();
      haptic(30);
      showToast('Призвано золотое событие!', '✨', true);
    } else if (spell === 'rain' && state.mana >= 20) {
      state.mana -= 20;
      state.stats.spellsCast = (state.stats.spellsCast || 0) + 1;
      const bonus = addBonusPoints(Math.max(120, getTotalCps() * 35 + getClickPower() * 20));
      sfxGolden();
      haptic(26);
      showToast(`Ливень искр: +${fmt(bonus)}!`, '💎', true);
      openGrimoire();
    } else if (spell === 'chrono' && state.mana >= 55) {
      state.mana -= 55;
      state.stats.spellsCast = (state.stats.spellsCast || 0) + 1;
      state.lumpProgress += LUMP_GROW_SEC * 0.20;
      discountEnd = Date.now() + 15000;
      checkLumpHarvest();
      sfxGolden();
      haptic(32);
      showToast('Время ускорено: +20% кристалла и скидка -20%!', '⏳', true);
      openGrimoire();
    }
    checkAchievements();
    saveGame();
    renderCounters();
  }

  function checkLumpHarvest() {
    while (state.lumpProgress >= LUMP_GROW_SEC) {
      state.lumpProgress -= LUMP_GROW_SEC;
      state.sugarLumps += 1;
      showToast('Созрел звёздный кристалл! +1 💠', '💠', true);
    }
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
    state.bananas = Math.max(0, state.bananas - plan.cost);
    state.buildings[b.id] = (state.buildings[b.id] || 0) + plan.qty;
    sfxBuy();
    haptic(18);
    updateCursorRing();
    checkAchievements();
    renderCounters();
    if (activeTab === 'buildings') renderDrawerContent();
  }

  function levelUpBuilding(id) {
    const b = BUILDINGS.find(x => x.id === id);
    if (!b) return;
    const currentLvl = state.buildingLevels[id] || 0;
    const cost = currentLvl + 1;
    if (state.sugarLumps < cost) {
      showToast(`Нужно ${cost} 💠`, '💠');
      return;
    }
    state.sugarLumps -= cost;
    state.buildingLevels[id] = currentLvl + 1;
    sfxGolden();
    haptic(28);
    showToast(`${b.name}: Уровень ${currentLvl + 1}! (+10% навсегда)`, '💠', true);
    checkAchievements();
    saveGame();
    renderCounters();
    if (activeTab === 'buildings') renderDrawerContent();
  }

  function buyUpgrade(id) {
    const u = UPGRADES.find(x => x.id === id);
    if (!u || hasUpgrade(id)) return;
    if (state.bananas < u.cost) return;
    state.bananas = Math.max(0, state.bananas - u.cost);
    state.upgrades.push(u.id);
    sfxBuy();
    haptic(22);
    const du = getUpgradeDisplay(u);
    showToast(`Куплено: ${du.name}`, du.icon);
    checkAchievements();
    renderCounters();
    if (activeTab === 'upgrades') renderDrawerContent();
  }

  function buyAllAvailableUpgrades() {
    const avail = UPGRADES
      .filter(u => !hasUpgrade(u.id) && u.req(state) && (upgFilter === 'all' || u.cat === upgFilter))
      .sort((a, b) => a.cost - b.cost);
    let bought = 0;
    for (const u of avail) {
      if (state.bananas >= u.cost) {
        state.bananas = Math.max(0, state.bananas - u.cost);
        state.upgrades.push(u.id);
        bought++;
      } else {
        break;
      }
    }
    if (bought > 0) {
      sfxGolden();
      haptic(30);
      showToast(`Куплено улучшений: ${bought}`, '⚡', true);
      checkAchievements();
      saveGame();
      renderCounters();
      renderDrawerContent();
    }
  }

  function buyHeavenlyUpgrade(id) {
    const hu = HEAVENLY_UPGRADES.find(x => x.id === id);
    if (!hu || hasHeavenly(id)) return;
    if (state.heavenlyChips < hu.cost) return;
    state.heavenlyChips -= hu.cost;
    state.spentHeavenlyChips += hu.cost;
    state.heavenlyUpgrades.push(hu.id);
    sfxGolden();
    haptic(32);
    showToast(`Вечный перк: ${hu.name}`, hu.icon, true);
    saveGame();
    renderCounters();
    if (activeTab === 'prestige') renderDrawerContent();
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
        showToast(`Ачивка: ${a.name}`, getAchievementIcon(a), true);
      }
    }
    if (unlockedAny) {
      sfxAchieve();
      updateMilkLevel();
    }
  }

  function updateMilkLevel() {
    const count = state.achievements.length;
    const pct = Math.max(4, Math.round((count / ACHIEVEMENTS.length) * 100));
    if (el.milkMeterFill) el.milkMeterFill.style.width = pct + '%';
    let tier = MILK_TIERS[0];
    for (const mt of MILK_TIERS) {
      if (count >= mt.min) tier = mt;
    }
    const root = document.documentElement.style;
    root.setProperty('--milk-1', tier.c1);
    root.setProperty('--milk-2', tier.c2);
  }

  // ===================== PRESTIGE =====================
  function performAscension() {
    const gain = getPendingHeavenlyChips();
    if (gain <= 0) return;

    const keep = {
      heroId: state.heroId,
      season: state.season,
      farmName: state.farmName,
      chips: state.heavenlyChips + gain,
      spentChips: state.spentHeavenlyChips,
      heavenlyUpgrades: [...state.heavenlyUpgrades],
      sugarLumps: state.sugarLumps,
      lumpProgress: state.lumpProgress,
      buildingLevels: { ...state.buildingLevels },
      achievements: [...state.achievements],
      settings: { ...state.settings },
      lifetimeEarned: state.stats.lifetimeEarned,
      ascensions: state.stats.ascensions + 1,
      startedAt: state.stats.startedAt,
      heroesUsed: [...state.stats.heroesUsed],
    };

    state = defaultState();
    state.heroId = keep.heroId;
    state.season = keep.season;
    state.farmName = keep.farmName;
    state.heavenlyChips = keep.chips;
    state.spentHeavenlyChips = keep.spentChips;
    state.heavenlyUpgrades = keep.heavenlyUpgrades;
    state.sugarLumps = keep.sugarLumps;
    state.lumpProgress = keep.lumpProgress;
    state.buildingLevels = keep.buildingLevels;
    state.achievements = keep.achievements;
    state.settings = keep.settings;
    state.stats.lifetimeEarned = keep.lifetimeEarned;
    state.stats.ascensions = keep.ascensions;
    state.stats.startedAt = keep.startedAt;
    state.stats.heroesUsed = keep.heroesUsed;

    if (hasHeavenly('hv_legacy')) {
      state.bananas = 1000;
      state.buildings.cursor = 5;
    }

    frenzyEnd = 0;
    clickBuffEnd = 0;
    bldBuffEnd = 0;
    discountEnd = 0;
    rainTapEnd = 0;
    combo = 1.0;

    saveGame();
    updateCursorRing();
    updateMilkLevel();
    sfxGolden();
    haptic(60);
    showToast(`Вознесение! +${fmt(gain)} космических фишек`, '🌌', true);
    renderCounters();
    renderDrawerContent();
  }

  // ===================== RENDERING =====================
  function renderCounters() {
    const hero = getHero();
    const cps = getTotalCps();
    const clickPwr = getClickPower();
    el.bananaCount.textContent = fmtInt(state.bananas);
    el.bpsText.textContent = `${fmt(cps)} / сек`;
    el.clickPowerText.textContent = `+${fmt(clickPwr)} / клик`;
    el.lumpCount.textContent = state.sugarLumps;

    const maxMana = getMaxMana();
    el.magicFabBar.textContent = `${Math.floor(state.mana)}`;
    el.magicBtn.classList.toggle('ready', state.mana >= 35);
    el.magicBtn.title = `Мана: ${Math.floor(state.mana)}/${maxMana}`;

    // Buff pills
    const now = Date.now();
    const pills = [];
    if (now < frenzyEnd) {
      pills.push(`<span class="buff-pill">×${frenzyMult} ДОХОД · ${Math.ceil((frenzyEnd - now) / 1000)}с</span>`);
      el.arena.classList.add('frenzy');
      if (el.padStateLabel) el.padStateLabel.textContent = `BOOST ×${frenzyMult}`;
    } else {
      el.arena.classList.remove('frenzy');
      if (el.padStateLabel) el.padStateLabel.textContent = combo > 1.05 ? `COMBO ×${combo.toFixed(1)}` : 'READY';
    }
    if (now < clickBuffEnd) {
      pills.push(`<span class="buff-pill">×${clickBuffMult} КЛИК · ${Math.ceil((clickBuffEnd - now) / 1000)}с</span>`);
    }
    if (now < bldBuffEnd) {
      pills.push(`<span class="buff-pill">+${Math.round(bldBuffBonus * 100)}% · ${Math.ceil((bldBuffEnd - now) / 1000)}с</span>`);
    }
    if (now < discountEnd) {
      pills.push(`<span class="buff-pill">-20% ЦЕНЫ · ${Math.ceil((discountEnd - now) / 1000)}с</span>`);
    }
    if (now < rainTapEnd) {
      pills.push(`<span class="buff-pill">ВОЛНА ×4 · ${Math.ceil((rainTapEnd - now) / 1000)}с</span>`);
    }
    el.buffContainer.innerHTML = pills.join('');

    // Combo pill
    if (combo > 1.05 && comboTimer > 0) {
      el.comboPill.classList.remove('hidden');
      el.comboText.textContent = `×${combo.toFixed(1)}`;
      el.comboBarFill.style.width = `${Math.min(100, (comboTimer / getComboMaxTimer()) * 100)}%`;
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
      el.quickStripText.textContent = `Доступно улучшений: ${affUpg}`;
      el.quickStripBtn.onclick = () => openTab('upgrades');
    } else if (!activeTab && affBld > 0) {
      const cheapest = BUILDINGS.find(b => state.bananas >= getSingleCost(b, state.buildings[b.id] || 0));
      el.nextUpgradeStrip.classList.remove('hidden');
      el.quickStripText.textContent = `Можно купить: ${cheapest.name}`;
      el.quickStripBtn.onclick = () => openTab('buildings');
    } else {
      el.nextUpgradeStrip.classList.add('hidden');
    }

    el.soundIconOn.classList.toggle('hidden', !state.settings.sound);
    el.soundIconOff.classList.toggle('hidden', state.settings.sound);
    el.soundBtn.classList.toggle('muted', !state.settings.sound);
    el.hapticBtn.classList.toggle('muted', !state.settings.haptics);

    if (otaReadyInfo) {
      el.otaBanner.classList.remove('hidden');
      el.otaBannerText.textContent = otaReadyInfo.kind === 'apk'
        ? `Доступна новая сборка APK v${otaReadyInfo.version} — нажми для установки`
        : `Готово обновление v${otaReadyInfo.version} — нажми для перезапуска`;
    }
    void hero;
  }

  let drawerCloseTimer = null;

  function resetDrawerMotion() {
    if (drawerCloseTimer) {
      clearTimeout(drawerCloseTimer);
      drawerCloseTimer = null;
    }
    el.drawer.classList.remove('dragging');
    el.drawer.style.transition = '';
    el.drawer.style.transform = '';
    el.drawerBackdrop.style.transition = '';
    el.drawerBackdrop.style.opacity = '';
  }

  function openTab(tab) {
    if (activeTab === tab) { closeDrawer(); return; }
    activeTab = tab;
    resetDrawerMotion();
    document.querySelectorAll('.tab-btn').forEach(btn => {
      btn.classList.toggle('active', btn.dataset.tab === tab);
    });
    el.drawerBackdrop.classList.remove('hidden');
    el.drawer.classList.remove('hidden');
    el.buyModeGroup.classList.toggle('hidden', tab !== 'buildings');
    el.buyAllUpgBtn.classList.toggle('hidden', tab !== 'upgrades');
    el.drawerSubBar.classList.toggle('hidden', tab !== 'upgrades');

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

  function closeDrawer(animateSlide = false) {
    activeTab = null;
    document.querySelectorAll('.tab-btn').forEach(btn => btn.classList.remove('active'));
    if (drawerCloseTimer) {
      clearTimeout(drawerCloseTimer);
      drawerCloseTimer = null;
    }
    if (animateSlide && !el.drawer.classList.contains('hidden')) {
      const prefersReduced = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
      el.drawer.classList.add('dragging');
      el.drawer.style.transition = prefersReduced ? 'none' : 'transform 0.18s cubic-bezier(0.4, 0, 1, 1)';
      el.drawer.style.transform = 'translateY(100%)';
      el.drawerBackdrop.style.transition = prefersReduced ? 'none' : 'opacity 0.18s ease';
      el.drawerBackdrop.style.opacity = '0';
      if (prefersReduced) {
        el.drawer.classList.add('hidden');
        el.drawerBackdrop.classList.add('hidden');
        resetDrawerMotion();
      } else {
        drawerCloseTimer = setTimeout(() => {
          el.drawer.classList.add('hidden');
          el.drawerBackdrop.classList.add('hidden');
          resetDrawerMotion();
        }, 185);
      }
    } else {
      el.drawer.classList.add('hidden');
      el.drawerBackdrop.classList.add('hidden');
      resetDrawerMotion();
    }
    renderCounters();
  }

  function bindDrawerSwipe() {
    const handleRow = el.drawer.querySelector('.drawer-handle-row');
    const header = el.drawer.querySelector('.drawer-header');
    let dragState = null;

    const onStart = (e) => {
      if (!activeTab) return;
      if (e.pointerType === 'mouse' && e.button !== 0) return;
      if (e.target.closest('button')) return;
      resetDrawerMotion();
      dragState = {
        pointerId: e.pointerId,
        startY: e.clientY,
        startTime: Date.now(),
        lastY: e.clientY,
      };
      el.drawer.classList.add('dragging');
      try { e.currentTarget.setPointerCapture(e.pointerId); } catch (_) { /* ignore */ }
    };

    const onMove = (e) => {
      if (!dragState || e.pointerId !== dragState.pointerId) return;
      dragState.lastY = e.clientY;
      const dy = Math.max(0, e.clientY - dragState.startY);
      el.drawer.style.transform = `translateY(${dy}px)`;
      const h = el.drawer.offsetHeight || 400;
      el.drawerBackdrop.style.opacity = String(Math.max(0, 1 - dy / h));
    };

    const onEnd = (e) => {
      if (!dragState || e.pointerId !== dragState.pointerId) return;
      const dy = Math.max(0, dragState.lastY - dragState.startY);
      const dt = Math.max(1, Date.now() - dragState.startTime);
      const velocity = dy / dt;
      const target = e.currentTarget;
      dragState = null;
      try { target.releasePointerCapture(e.pointerId); } catch (_) { /* ignore */ }

      if (dy >= 90 || (dy >= 35 && velocity >= 0.45)) {
        closeDrawer(true);
      } else {
        el.drawer.style.transition = 'transform 0.18s cubic-bezier(0.22, 1, 0.36, 1)';
        el.drawer.style.transform = 'translateY(0)';
        el.drawerBackdrop.style.transition = 'opacity 0.18s ease';
        el.drawerBackdrop.style.opacity = '1';
        drawerCloseTimer = setTimeout(resetDrawerMotion, 190);
      }
    };

    [handleRow, header].forEach(node => {
      if (!node) return;
      node.addEventListener('pointerdown', onStart);
      node.addEventListener('pointermove', onMove);
      node.addEventListener('pointerup', onEnd);
      node.addEventListener('pointercancel', onEnd);
    });
  }

  function renderDrawerContent() {
    if (!activeTab) return;

    if (activeTab === 'buildings') {
      const hero = getHero();
      const html = BUILDINGS.map((b, idx) => {
        const owned = state.buildings[b.id] || 0;
        const lv = state.buildingLevels[b.id] || 0;
        const lvCost = lv + 1;
        const canLv = state.sugarLumps >= lvCost;
        const plan = getBuyPlan(b);
        const can = !plan.cantAfford && state.bananas >= plan.cost;
        const unitCps = getBuildingUnitCps(b);
        const num = String(idx + 1).padStart(2, '0');
        return `
          <div class="shop-card-wrap">
            <button class="shop-card ${can ? 'affordable' : 'locked'}" data-buy-bld="${b.id}" type="button">
              <div class="card-icon"><span class="card-idx">${num}</span>${getBuildingSvg(b)}</div>
              <div class="card-info">
                <div class="card-title-row">
                  <span class="card-title">${b.name}${lv > 0 ? ` <small class="bld-lv">L${lv}</small>` : ''}</span>
                  <span class="card-count">${owned}</span>
                </div>
                <div class="card-desc">${b.desc}</div>
                <div class="card-meta">
                  <span class="card-cost ${can ? '' : 'cant'}">${fmt(plan.cost)} ${plan.qty > 1 ? `(×${plan.qty})` : ''}</span>
                  <span class="card-gain">+${fmt(unitCps)} / с</span>
                </div>
              </div>
            </button>
            <button class="lvl-btn ${canLv ? 'can' : ''}" data-lvl-bld="${b.id}" ${canLv ? '' : 'disabled'} type="button" title="Уровень +1 (+10% навсегда)">
              <span>+1 LV</span>
              <span class="lvl-btn-cost">${ic('diamond')}${lvCost}</span>
            </button>
          </div>
        `;
      }).join('');
      el.drawerBody.innerHTML = `<div class="list-col">${html}</div>`;
      el.drawerBody.querySelectorAll('[data-buy-bld]').forEach(btn => {
        btn.addEventListener('click', () => buyBuilding(btn.dataset.buyBld));
      });
      el.drawerBody.querySelectorAll('[data-lvl-bld]').forEach(btn => {
        btn.addEventListener('click', () => levelUpBuilding(btn.dataset.lvlBld));
      });
      return;
    }

    if (activeTab === 'upgrades') {
      const hero = getHero();
      const helperLabel = getHelperTabLabel(hero);
      el.drawerSubBar.innerHTML = UPGRADE_CATS.map(c => {
        const label = c.id === 'kitten' ? helperLabel : c.label;
        return `<button type="button" class="filter-chip ${upgFilter === c.id ? 'active' : ''}" data-ufilter="${c.id}">${label}</button>`;
      }).join('');
      el.drawerSubBar.querySelectorAll('[data-ufilter]').forEach(btn => {
        btn.addEventListener('click', () => {
          upgFilter = btn.dataset.ufilter;
          renderDrawerContent();
        });
      });

      const allAvail = UPGRADES
        .filter(u => !hasUpgrade(u.id) && u.req(state))
        .sort((a, b) => a.cost - b.cost);
      const list = upgFilter === 'all' ? allAvail : allAvail.filter(u => u.cat === upgFilter);
      const anyAff = list.some(u => state.bananas >= u.cost);
      el.buyAllUpgBtn.disabled = !anyAff;

      if (list.length === 0) {
        el.drawerBody.innerHTML = `<div class="empty-note">В этой вкладке пока нет новых улучшений.<br/>Кликай и покупай здания — откроются тиры, ${helperLabel.toLowerCase()} и синергии!</div>`;
        return;
      }

      const html = list.map(u => {
        const can = state.bananas >= u.cost;
        const du = getUpgradeDisplay(u, hero);
        const catClass = u.cat === 'kitten' ? 'cat-kitten' : u.cat === 'synergy' ? 'cat-synergy' : u.cat === 'event' ? 'cat-event' : '';
        return `
          <button class="shop-card ${can ? 'affordable' : 'locked'}" data-buy-upg="${u.id}" type="button">
            <div class="card-icon">${getUpgradeSvg(u)}</div>
            <div class="card-info">
              <div class="card-title-row">
                <span class="card-title">${escapeHtml(du.name)}</span>
                <span class="tier-tag ${catClass}">${escapeHtml(u.tier || 'Тир')}</span>
              </div>
              <div class="card-desc">${escapeHtml(u.desc)}</div>
              <div class="card-meta">
                <span class="card-cost ${can ? '' : 'cant'}">${fmt(u.cost)}</span>
                <span class="card-gain">${can ? 'КУПИТЬ' : 'КОПИМ'}</span>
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
      let milkTier = MILK_TIERS[0];
      for (const mt of MILK_TIERS) if (unlocked >= mt.min) milkTier = mt;

      const hero = getHero();
      const grid = ACHIEVEMENTS.map(a => {
        const ok = state.achievements.includes(a.id);
        return `
          <div class="ach-card ${ok ? 'unlocked' : ''}">
            <div class="ach-emoji">${ok ? getAchievementSvg(a) : ic('lock')}</div>
            <div class="ach-name">${ok ? escapeHtml(a.name) : 'Секрет'}</div>
            <div class="ach-desc">${escapeHtml(a.desc)}</div>
          </div>
        `;
      }).join('');
      el.drawerBody.innerHTML = `
        <div class="ach-summary">
          <div class="ach-summary-top">
            <span>Открыто: ${unlocked} / ${ACHIEVEMENTS.length}</span>
            <span>Молоко: ${milkTier.name} (+${Math.round(getMilkFactor() * 100)}%)</span>
          </div>
          <div class="progress-track"><div class="progress-fill" style="width:${pct}%"></div></div>
        </div>
        <div class="ach-grid">${grid}</div>
      `;
      return;
    }

    if (activeTab === 'prestige') {
      const pending = getPendingHeavenlyChips();
      const totalChips = getTotalPrestigeChips();
      const totalLife = Math.max(state.stats.lifetimeEarned, state.stats.totalEarned);
      const nextChipTarget = Math.pow(totalChips + pending + 1, 3) * 1000000;
      const need = Math.max(0, nextChipTarget - totalLife);

      const treeHtml = HEAVENLY_UPGRADES.map(hu => {
        const owned = hasHeavenly(hu.id);
        const can = !owned && state.heavenlyChips >= hu.cost;
        return `
          <button class="shop-card ${owned ? 'affordable' : can ? 'affordable' : 'locked'}" data-buy-hv="${hu.id}" ${owned || !can ? 'disabled' : ''} type="button">
            <div class="card-icon">${getHeavenlySvg(hu)}</div>
            <div class="card-info">
              <div class="card-title-row">
                <span class="card-title">${escapeHtml(hu.name)}</span>
                <span class="tier-tag">${owned ? 'ОТКРЫТО' : `${hu.cost} ФШ`}</span>
              </div>
              <div class="card-desc">${escapeHtml(hu.desc)}</div>
            </div>
          </button>
        `;
      }).join('');

      el.drawerBody.innerHTML = `
        <div class="hero-box">
          <div class="hero-sub">Свободных фишек престижа</div>
          <div class="hero-num">${fmt(state.heavenlyChips)}</div>
          <div class="hero-sub">Всего заработано: ${fmt(totalChips)} (+${fmt(totalChips * 10)}% навсегда)</div>
        </div>
        <div class="stat-grid">
          <div class="stat-tile">
            <div class="stat-label">При вознесении</div>
            <div class="stat-value">+${fmt(pending)}</div>
          </div>
          <div class="stat-tile">
            <div class="stat-label">Вознесений</div>
            <div class="stat-value">${state.stats.ascensions}</div>
          </div>
        </div>
        <div class="hero-sub" style="text-align:center;margin-bottom:6px;">
          До следующей фишки: <b>${fmt(need)}</b> за всё время
        </div>
        <button id="ascendBtn" class="primary-btn" ${pending > 0 ? '' : 'disabled'} type="button">
          Вознестись (+${fmt(pending)})
        </button>
        <div class="section-label">Дерево престижа (навсегда)</div>
        <div class="list-col">${treeHtml}</div>
      `;

      const ascendBtn = $('ascendBtn');
      if (ascendBtn) {
        ascendBtn.addEventListener('click', () => {
          showModal(
            'Вознесение',
            `Начать новый забег ради <b>+${fmt(pending)}</b> космических фишек?<br/>Ачивки, уровни зданий, кристаллы и дерево престижа сохраняются навсегда.`,
            [
              { label: 'Отмена', className: 'secondary-btn', onClick: closeModal },
              { label: 'Вознестись!', className: 'primary-btn', onClick: () => { closeModal(); performAscension(); } },
            ]
          );
        });
      }
      el.drawerBody.querySelectorAll('[data-buy-hv]').forEach(btn => {
        btn.addEventListener('click', () => buyHeavenlyUpgrade(btn.dataset.buyHv));
      });
      return;
    }

    if (activeTab === 'more') {
      const devInfo = (window.BananaNative && window.BananaNative.getDeviceInfo)
        ? window.BananaNative.getDeviceInfo()
        : `${navigator.userAgent.slice(0, 48)}…`;
      const otaStatus = (window.BananaNative && window.BananaNative.getOtaStatus)
        ? window.BananaNative.getOtaStatus()
        : 'Веб-режим (без нативного OTA)';
      const apkVer = (window.BananaNative && window.BananaNative.getAppVersion)
        ? window.BananaNative.getAppVersion()
        : 'web';
      const lumpLeft = Math.max(0, LUMP_GROW_SEC - state.lumpProgress);

      el.drawerBody.innerHTML = `
        <div class="stat-grid">
          <div class="stat-tile">
            <div class="stat-label">За забег</div>
            <div class="stat-value">${fmt(state.stats.totalEarned)}</div>
          </div>
          <div class="stat-tile">
            <div class="stat-label">За всё время</div>
            <div class="stat-value">${fmt(state.stats.lifetimeEarned)}</div>
          </div>
          <div class="stat-tile">
            <div class="stat-label">Кликов / Критов</div>
            <div class="stat-value">${fmt(state.stats.totalClicks)} / ${fmt(state.stats.totalCrits)}</div>
          </div>
          <div class="stat-tile">
            <div class="stat-label">Золотых / Поймано</div>
            <div class="stat-value">${state.stats.goldenClicks} / ${state.stats.flyClicks || 0}</div>
          </div>
          <div class="stat-tile">
            <div class="stat-label">Улучшений</div>
            <div class="stat-value">${state.upgrades.length} / ${UPGRADES.length}</div>
          </div>
          <div class="stat-tile">
            <div class="stat-label">До кристалла</div>
            <div class="stat-value">${fmtDuration(lumpLeft)}</div>
          </div>
        </div>
        <div class="section-label">Обновление по воздуху (clicker.aiurat.vip)</div>
        <div class="hero-sub" style="margin-bottom:8px;">
          Web: <b>v${escapeHtml(WEB_VERSION)}</b> · APK: <b>${escapeHtml(apkVer)}</b><br/>
          Статус: ${escapeHtml(otaStatus)}
        </div>
        <div class="btn-stack">
          ${otaReadyInfo && otaReadyInfo.kind === 'apk'
            ? `<button id="installOtaApkBtn" class="primary-btn" style="margin-top:0" type="button">Установить APK v${escapeHtml(otaReadyInfo.version)}</button>`
            : (otaReadyInfo && otaReadyInfo.kind === 'web'
              ? `<button id="applyOtaWebBtn" class="primary-btn" style="margin-top:0" type="button">Применить v${escapeHtml(otaReadyInfo.version)}</button>`
              : '')}
          <button id="checkOtaBtn" class="${otaReadyInfo ? 'secondary-btn' : 'primary-btn'}" style="margin-top:0" type="button">Проверить обновления</button>
          <button id="toggleThemeBtn" class="secondary-btn" type="button">${uiTheme === 'dark' ? 'Тема: Карбон (тёмная)' : 'Тема: Мел (светлая)'}</button>
          <button id="renameFarmBtn" class="secondary-btn" type="button">Название: ${escapeHtml(state.farmName)}</button>
          <button id="exportBtn" class="secondary-btn" type="button">Экспортировать сейв</button>
          <button id="importBtn" class="secondary-btn" type="button">Импортировать сейв</button>
          <button id="saveNowBtn" class="secondary-btn" type="button">Сохранить сейчас</button>
          <button id="resetBtn" class="danger-btn" type="button">Сбросить весь прогресс</button>
        </div>
        <div class="hero-sub" style="text-align:center;margin-top:12px;font-size:11px;opacity:0.68;">
          CaP-C v${escapeHtml(WEB_VERSION)}<br/>${escapeHtml(devInfo)}
        </div>
      `;

      if ($('installOtaApkBtn')) {
        $('installOtaApkBtn').addEventListener('click', () => {
          if (window.BananaNative && typeof window.BananaNative.installPendingApk === 'function') {
            window.BananaNative.installPendingApk();
          }
        });
      }
      if ($('applyOtaWebBtn')) {
        $('applyOtaWebBtn').addEventListener('click', () => {
          if (window.BananaNative && typeof window.BananaNative.applyPendingWebUpdate === 'function') {
            saveGame();
            window.BananaNative.applyPendingWebUpdate();
          }
        });
      }
      $('toggleThemeBtn').addEventListener('click', () => {
        applyUiTheme(uiTheme === 'dark' ? 'light' : 'dark');
        if (typeof drawStarsFrame === 'function') drawStarsFrame(0);
        showToast(uiTheme === 'dark' ? 'Тема: Карбон' : 'Тема: Мел', uiTheme === 'dark' ? 'moon' : 'sun');
        renderDrawerContent();
      });
      $('checkOtaBtn').addEventListener('click', () => {
        if (window.BananaNative && typeof window.BananaNative.checkForUpdates === 'function') {
          showToast('Проверяем обновления…', '🔄');
          window.BananaNative.checkForUpdates(true);
        } else {
          showToast('OTA доступно в Android-приложении', 'ℹ️');
        }
      });
      $('renameFarmBtn').addEventListener('click', () => {
        showModal(
          'Название фермы',
          `<input id="nameInput" maxlength="24" value="${escapeHtml(state.farmName)}" />`,
          [
            { label: 'Отмена', className: 'secondary-btn', onClick: closeModal },
            { label: 'Сохранить', className: 'primary-btn', onClick: () => {
              const val = $('nameInput').value.trim().slice(0, 24);
              if (val) { state.farmName = val; saveGame(); renderDrawerContent(); }
              closeModal();
            }},
          ]
        );
      });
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
                applyHeroTheme();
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
          'Точно удалить весь прогресс, ачивки, кристаллы и дерево престижа?',
          [
            { label: 'Отмена', className: 'secondary-btn', onClick: closeModal },
            { label: 'Удалить', className: 'danger-btn', onClick: () => {
              state = defaultState();
              frenzyEnd = 0;
              clickBuffEnd = 0;
              bldBuffEnd = 0;
              discountEnd = 0;
              rainTapEnd = 0;
              combo = 1.0;
              try { localStorage.removeItem(SAVE_KEY); } catch (_) {}
              if (window.BananaNative && window.BananaNative.clearData) window.BananaNative.clearData();
              applyHeroTheme();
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
    const lumpSpeed = hasHeavenly('hv_lump') ? 1.35 : 1;
    if (elapsedSec > 0) {
      state.lumpProgress += Math.min(elapsedSec, 24 * 3600) * lumpSpeed;
      checkLumpHarvest();
    }
    const cps = getTotalCps();
    if (capped >= 60 && cps > 0) {
      const earned = Math.floor(cps * capped * 0.5);
      if (earned > 0) {
        addBonusPoints(earned);
        const mins = Math.floor(capped / 60);
        showToast(`Оффлайн (${mins} мин): +${fmt(earned)}`, '🌙', true);
      }
    }
  }

  // ===================== MAIN LOOP =====================
  function tick(now) {
    if (isPaused) { mainRafId = null; return; }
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

    // Star crystal maturation
    state.lumpProgress += dt * (hasHeavenly('hv_lump') ? 1.35 : 1);
    if (state.lumpProgress >= LUMP_GROW_SEC) checkLumpHarvest();

    // Mana regeneration
    state.mana = Math.min(getMaxMana(), state.mana + getManaRegenPerSec() * dt);

    // Combo decay
    if (comboTimer > 0) {
      comboTimer -= dt;
      if (comboTimer <= 0) { combo = 1.0; comboTimer = 0; }
    }

    // Golden orb timer
    if (!goldenActive) {
      nextGoldenTimer -= dt;
      if (nextGoldenTimer <= 0) spawnGoldenOrb();
    }

    // Flying mini-event movement
    if (flyingActive) {
      flyingPhase += dt * 3.1;
      flyingX += dt * 92;
      const y = flyingY + Math.sin(flyingPhase) * 26;
      el.flyingEvent.style.transform = `translate3d(${flyingX}px, ${y}px, 0)`;
      if (flyingX > window.innerWidth + 70) {
        flyingActive = false;
        el.flyingEvent.classList.add('hidden');
        scheduleNextFlying();
      }
    } else {
      nextFlyingTimer -= dt;
      if (nextFlyingTimer <= 0) spawnFlyingEvent();
    }

    // Autosave every 5s
    saveAccum += dt;
    if (saveAccum >= 5) { saveAccum = 0; saveGame(); }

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

  // ===================== NATIVE & OTA HOOKS =====================
  window.__setSafeInsets = (top, bottom, left, right) => {
    const root = document.documentElement.style;
    root.setProperty('--inset-top', `${top}px`);
    root.setProperty('--inset-bottom', `${bottom}px`);
    root.setProperty('--inset-left', `${left}px`);
    root.setProperty('--inset-right', `${right}px`);
  };

  window.__otaNotify = (kind, version, message) => {
    const safeKind = kind === 'apk' ? 'apk' : 'web';
    const safeVer = String(version || '').slice(0, 24);
    const safeMsg = String(message || '').slice(0, 120);
    if (safeKind === 'web' || safeKind === 'apk') {
      otaReadyInfo = { kind: safeKind, version: safeVer };
    }
    if (safeMsg) showToast(safeMsg, '🚀', true);
    renderCounters();
    if (activeTab === 'more') renderDrawerContent();
  };

  window.__otaStatus = (message) => {
    const safeMsg = String(message || '').slice(0, 120);
    if (safeMsg) showToast(safeMsg, 'ℹ️');
    if (activeTab === 'more') renderDrawerContent();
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
    if (!el.modalBackdrop.classList.contains('hidden')) { closeModal(); return true; }
    if (activeTab) { closeDrawer(); return true; }
    return false;
  };

  // ===================== BIND EVENTS =====================
  function bindEvents() {
    el.heroSwitchBtn.addEventListener('click', openHeroPicker);
    el.lumpBtn.addEventListener('click', () => {
      const left = Math.max(0, LUMP_GROW_SEC - state.lumpProgress);
      showToast(`Кристаллов: ${state.sugarLumps} · новый через ${fmtDuration(left)}. Трать в «Зданиях» (+1 Ур)!`, '💠');
    });
    el.magicBtn.addEventListener('click', openGrimoire);
    el.otaBanner.addEventListener('click', () => {
      if (otaReadyInfo && otaReadyInfo.kind === 'web' && window.BananaNative && window.BananaNative.applyPendingWebUpdate) {
        saveGame();
        window.BananaNative.applyPendingWebUpdate();
      } else if (otaReadyInfo && otaReadyInfo.kind === 'apk' && window.BananaNative && window.BananaNative.installPendingApk) {
        window.BananaNative.installPendingApk();
      }
    });

    el.bananaBtn.addEventListener('pointerdown', (e) => {
      el.bananaBtn.classList.add('pressing');
      handleHeroTap(e);
    });
    ['pointerup', 'pointercancel', 'pointerleave'].forEach(ev => {
      el.bananaBtn.addEventListener(ev, () => el.bananaBtn.classList.remove('pressing'));
    });

    el.goldenBanana.addEventListener('pointerdown', claimGoldenOrb);
    el.flyingEvent.addEventListener('pointerdown', claimFlyingEvent);

    document.querySelectorAll('.tab-btn').forEach(btn => {
      btn.addEventListener('click', () => openTab(btn.dataset.tab));
    });
    el.drawerCloseBtn.addEventListener('click', () => closeDrawer());
    el.drawerBackdrop.addEventListener('click', () => closeDrawer());
    bindDrawerSwipe();
    el.buyAllUpgBtn.addEventListener('click', buyAllAvailableUpgrades);

    el.buyModeGroup.querySelectorAll('.mode-btn').forEach(btn => {
      btn.addEventListener('click', () => {
        buyMode = btn.dataset.mode;
        el.buyModeGroup.querySelectorAll('.mode-btn').forEach(b => b.classList.toggle('active', b === btn));
        renderDrawerContent();
      });
    });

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

    el.modalBackdrop.addEventListener('click', (e) => {
      if (e.target === el.modalBackdrop) closeModal();
    });

    newsIntervalId = setInterval(() => {
      if (isPaused) return;
      const list = getHero().news;
      el.newsTicker.style.opacity = '0';
      setTimeout(() => {
        if (isPaused) return;
        newsIndex = (newsIndex + 1) % list.length;
        el.newsTicker.textContent = list[newsIndex];
        el.newsTicker.style.opacity = '1';
      }, 320);
    }, 6500);
  }

  // Expose minimal pure test hooks only when running in Node/unit tests (never in prod)
  if (typeof module !== 'undefined' && module.exports) {
    module.exports = { sanitizeState, getSingleCost, getBulkCost };
  }

  // ===================== BOOT =====================
  loadGame();
  applyHeroTheme();
  initStars();
  bindEvents();
  updateCursorRing();
  updateMilkLevel();
  scheduleNextGolden();
  scheduleNextFlying();
  renderCounters();
  mainRafId = requestAnimationFrame(tick);

  // Confirm to native shell that OTA web bundle loaded and booted cleanly
  if (window.BananaNative && typeof window.BananaNative.markOtaHealthy === 'function') {
    try { window.BananaNative.markOtaHealthy(WEB_VERSION); } catch (_) {}
  }
  void newsIntervalId;
})();
