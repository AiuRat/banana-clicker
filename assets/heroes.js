(function () {
  'use strict';

  // ===================== HEROES (Banana, Rooster, Cat, Peach) =====================
  const HERO_SVGS = {
    banana: `
      <svg class="hero-svg hero-svg-banana" viewBox="0 0 260 260" fill="none" xmlns="http://www.w3.org/2000/svg">
        <!-- Technical calibration ring -->
        <circle cx="130" cy="130" r="108" stroke="var(--hero-guide)" stroke-width="1" stroke-dasharray="3 6" />
        <line x1="130" y1="14" x2="130" y2="26" stroke="var(--hero-guide)" stroke-width="1.5" />
        <line x1="130" y1="234" x2="130" y2="246" stroke="var(--hero-guide)" stroke-width="1.5" />
        <line x1="14" y1="130" x2="26" y2="130" stroke="var(--hero-guide)" stroke-width="1.5" />
        <line x1="234" y1="130" x2="246" y2="130" stroke="var(--hero-guide)" stroke-width="1.5" />
        <!-- Offset technical shadow silhouette -->
        <path d="M180 54 C194 76 196 114 176 150 C156 186 116 208 66 204 C54 203 48 197 50 189 C52 181 60 177 72 175 C110 168 139 144 152 104 C157 86 158 68 164 56 C168 49 176 48 180 54 Z"
              fill="var(--hero-shadow)" transform="translate(8,8)" />
        <!-- Main flat geometric banana body -->
        <path d="M180 54 C194 76 196 114 176 150 C156 186 116 208 66 204 C54 203 48 197 50 189 C52 181 60 177 72 175 C110 168 139 144 152 104 C157 86 158 68 164 56 C168 49 176 48 180 54 Z"
              fill="var(--hero-accent)" stroke="var(--hero-stroke)" stroke-width="3.5" stroke-linejoin="round" />
        <!-- Crisp inner seam line -->
        <path d="M167 74 C166 108 152 140 124 164 C105 180 82 189 64 191"
              stroke="var(--hero-stroke)" stroke-width="2" stroke-linecap="round" stroke-dasharray="1 0" opacity="0.55" />
        <!-- Geometric flat facet highlight -->
        <path d="M164 68 C168 88 162 116 146 140 C134 158 118 172 98 181"
              stroke="var(--hero-highlight)" stroke-width="5" stroke-linecap="round" opacity="0.45" />
        <!-- Stem cap -->
        <path d="M165 55 L176 36 L190 42 L179 59 Z"
              fill="var(--hero-fill)" stroke="var(--hero-stroke)" stroke-width="3" stroke-linejoin="round" />
        <!-- Tip cap -->
        <rect x="44" y="185" width="12" height="12" rx="2" transform="rotate(-14 50 191)"
              fill="var(--hero-stroke)" />
        <!-- Technical dot accent -->
        <circle cx="88" cy="84" r="5" fill="var(--hero-stroke)" />
        <circle cx="104" cy="70" r="2.5" fill="var(--hero-accent)" />
        <circle cx="198" cy="186" r="3.5" fill="var(--hero-accent)" />
      </svg>`,

    rooster: `
      <svg class="hero-svg hero-svg-rooster" viewBox="0 0 260 260" fill="none" xmlns="http://www.w3.org/2000/svg">
        <!-- Technical calibration ring -->
        <circle cx="130" cy="130" r="108" stroke="var(--hero-guide)" stroke-width="1" stroke-dasharray="3 6" />
        <line x1="130" y1="14" x2="130" y2="26" stroke="var(--hero-guide)" stroke-width="1.5" />
        <line x1="130" y1="234" x2="130" y2="246" stroke="var(--hero-guide)" stroke-width="1.5" />
        <line x1="14" y1="130" x2="26" y2="130" stroke="var(--hero-guide)" stroke-width="1.5" />
        <line x1="234" y1="130" x2="246" y2="130" stroke="var(--hero-guide)" stroke-width="1.5" />
        <!-- Shadow silhouette -->
        <rect x="74" y="88" width="108" height="114" rx="50" fill="var(--hero-shadow)" transform="translate(8,8)" />
        <!-- Signal comb (3 bold industrial bars/arcs) -->
        <path d="M98 86 L98 54 C98 44 114 44 114 54 L114 70 C114 42 134 38 134 56 L134 68 C134 46 154 48 154 66 L154 88 Z"
              fill="var(--hero-accent)" stroke="var(--hero-stroke)" stroke-width="3.5" stroke-linejoin="round" />
        <!-- Tail geometric fin -->
        <path d="M168 138 L216 98 L212 132 L228 148 L178 170 Z"
              fill="var(--hero-accent)" stroke="var(--hero-stroke)" stroke-width="3.5" stroke-linejoin="round" />
        <!-- Main geometric body -->
        <path d="M84 134 C84 96 106 78 132 78 C158 78 178 96 178 134 L178 164 C178 190 158 206 132 206 C104 206 84 188 84 162 Z"
              fill="var(--hero-fill)" stroke="var(--hero-stroke)" stroke-width="3.5" stroke-linejoin="round" />
        <!-- Beak triangle -->
        <path d="M86 112 L52 126 L86 140 Z"
              fill="var(--hero-accent)" stroke="var(--hero-stroke)" stroke-width="3.5" stroke-linejoin="round" />
        <!-- Wattle pill -->
        <rect x="76" y="138" width="14" height="24" rx="7"
              fill="var(--hero-accent)" stroke="var(--hero-stroke)" stroke-width="3" />
        <!-- Wing quadrant detail -->
        <path d="M126 142 C146 142 162 154 162 174 L126 174 Z"
              fill="var(--hero-surface)" stroke="var(--hero-stroke)" stroke-width="3" stroke-linejoin="round" />
        <line x1="136" y1="154" x2="152" y2="154" stroke="var(--hero-accent)" stroke-width="3" stroke-linecap="round" />
        <line x1="136" y1="164" x2="156" y2="164" stroke="var(--hero-accent)" stroke-width="3" stroke-linecap="round" />
        <!-- Minimal eye -->
        <circle cx="110" cy="114" r="7" fill="var(--hero-stroke)" />
        <circle cx="108" cy="112" r="2.2" fill="var(--hero-fill)" />
        <!-- Feet ticks -->
        <path d="M114 206 L114 222 M104 222 L124 222 M146 206 L146 222 M136 222 L156 222"
              stroke="var(--hero-ext-stroke)" stroke-width="3.5" stroke-linecap="round" />
      </svg>`,

    cat: `
      <svg class="hero-svg hero-svg-cat" viewBox="0 0 260 260" fill="none" xmlns="http://www.w3.org/2000/svg">
        <!-- Technical calibration ring -->
        <circle cx="130" cy="130" r="108" stroke="var(--hero-guide)" stroke-width="1" stroke-dasharray="3 6" />
        <line x1="130" y1="14" x2="130" y2="26" stroke="var(--hero-guide)" stroke-width="1.5" />
        <line x1="130" y1="234" x2="130" y2="246" stroke="var(--hero-guide)" stroke-width="1.5" />
        <line x1="14" y1="130" x2="26" y2="130" stroke="var(--hero-guide)" stroke-width="1.5" />
        <line x1="234" y1="130" x2="246" y2="130" stroke="var(--hero-guide)" stroke-width="1.5" />
        <!-- Shadow silhouette -->
        <path d="M62 150 L62 62 L106 94 L154 94 L198 62 L198 150 C198 188 168 210 130 210 C92 210 62 188 62 150 Z"
              fill="var(--hero-shadow)" transform="translate(8,8)" />
        <!-- Main flat geometric head -->
        <path d="M62 150 L62 62 L106 94 L154 94 L198 62 L198 150 C198 188 168 210 130 210 C92 210 62 188 62 150 Z"
              fill="var(--hero-fill)" stroke="var(--hero-stroke)" stroke-width="3.5" stroke-linejoin="round" />
        <!-- Inner ears (signal accent) -->
        <polygon points="74,84 74,116 102,102" fill="var(--hero-accent)" stroke="var(--hero-stroke)" stroke-width="2.5" stroke-linejoin="round" />
        <polygon points="186,84 186,116 158,102" fill="var(--hero-accent)" stroke="var(--hero-stroke)" stroke-width="2.5" stroke-linejoin="round" />
        <!-- Forehead signal LED stripe -->
        <rect x="122" y="106" width="16" height="6" rx="3" fill="var(--hero-accent)" />
        <!-- Geometric eyes -->
        <rect x="88" y="128" width="22" height="14" rx="7" fill="var(--hero-stroke)" />
        <rect x="150" y="128" width="22" height="14" rx="7" fill="var(--hero-stroke)" />
        <circle cx="96" cy="133" r="3" fill="var(--hero-accent)" />
        <circle cx="158" cy="133" r="3" fill="var(--hero-accent)" />
        <!-- Nose triangle -->
        <polygon points="122,152 138,152 130,163" fill="var(--hero-accent)" stroke="var(--hero-stroke)" stroke-width="2.5" stroke-linejoin="round" />
        <!-- Mouth line -->
        <path d="M114 173 L130 173 L130 163 M130 173 L146 173" stroke="var(--hero-stroke)" stroke-width="3" stroke-linecap="round" stroke-linejoin="round" />
        <!-- Crisp hardware whiskers -->
        <line x1="36" y1="146" x2="72" y2="152" stroke="var(--hero-ext-stroke)" stroke-width="3" stroke-linecap="round" />
        <line x1="38" y1="166" x2="72" y2="164" stroke="var(--hero-ext-stroke)" stroke-width="3" stroke-linecap="round" />
        <line x1="224" y1="146" x2="188" y2="152" stroke="var(--hero-ext-stroke)" stroke-width="3" stroke-linecap="round" />
        <line x1="222" y1="166" x2="188" y2="164" stroke="var(--hero-ext-stroke)" stroke-width="3" stroke-linecap="round" />
      </svg>`,

    peach: `
      <svg class="hero-svg hero-svg-peach" viewBox="0 0 260 260" fill="none" xmlns="http://www.w3.org/2000/svg">
        <!-- Technical calibration ring -->
        <circle cx="130" cy="130" r="108" stroke="var(--hero-guide)" stroke-width="1" stroke-dasharray="3 6" />
        <line x1="130" y1="14" x2="130" y2="26" stroke="var(--hero-guide)" stroke-width="1.5" />
        <line x1="130" y1="234" x2="130" y2="246" stroke="var(--hero-guide)" stroke-width="1.5" />
        <line x1="14" y1="130" x2="26" y2="130" stroke="var(--hero-guide)" stroke-width="1.5" />
        <line x1="234" y1="130" x2="246" y2="130" stroke="var(--hero-guide)" stroke-width="1.5" />
        <!-- Shadow silhouette -->
        <path d="M130 92 C108 76 58 84 58 142 C58 188 94 214 130 218 C166 214 202 188 202 142 C202 84 152 76 130 92 Z"
              fill="var(--hero-shadow)" transform="translate(8,8)" />
        <!-- Stem -->
        <path d="M130 90 L130 56" stroke="var(--hero-ext-stroke)" stroke-width="4" stroke-linecap="round" />
        <!-- Crisp geometric leaf -->
        <path d="M132 68 C134 42 162 34 186 44 C178 68 156 78 132 68 Z"
              fill="var(--hero-fill)" stroke="var(--hero-stroke)" stroke-width="3.5" stroke-linejoin="round" />
        <line x1="140" y1="63" x2="168" y2="51" stroke="var(--hero-stroke)" stroke-width="2" stroke-linecap="round" />
        <!-- Flat peach body -->
        <path d="M130 92 C108 76 58 84 58 142 C58 188 94 214 130 218 C166 214 202 188 202 142 C202 84 152 76 130 92 Z"
              fill="var(--hero-accent)" stroke="var(--hero-stroke)" stroke-width="3.5" stroke-linejoin="round" />
        <!-- Center cleft line -->
        <path d="M130 92 C116 126 118 168 130 216"
              stroke="var(--hero-stroke)" stroke-width="3" stroke-linecap="round" />
        <!-- Flat matte highlight arc -->
        <path d="M84 118 C76 136 76 158 86 176"
              stroke="var(--hero-highlight)" stroke-width="5" stroke-linecap="round" opacity="0.5" />
        <!-- Minimal dot markers -->
        <circle cx="164" cy="128" r="3" fill="var(--hero-stroke)" />
        <circle cx="174" cy="142" r="2" fill="var(--hero-stroke)" />
        <circle cx="158" cy="146" r="2" fill="var(--hero-stroke)" />
      </svg>`,
  };

  const HEROES = [
    {
      id: 'banana',
      icon: '🍌',
      name: 'Банан',
      unit: 'бананов',
      shortRate: 'БПК',
      particle: '🍌',
      critParticle: '💫',
      helperBuildingIcon: '🐒',
      helperTabLabel: 'Мартышки',
      helpers: [
        { icon: '🐒', name: 'Мартышки-помощницы' },
        { icon: '🙉', name: 'Мартышки-работяги' },
        { icon: '🙈', name: 'Мартышки-инженеры' },
        { icon: '🐵', name: 'Мартышки-менеджеры' },
        { icon: '🦍', name: 'Гориллы-директора' },
        { icon: '👑', name: 'Цари джунглей' },
      ],
      perkTitle: '+10% ко всему доходу',
      perkType: 'globalBonus',
      perkValue: 0.10,
      theme: {
        accent: '#F5C400', accentLight: '#9A6B00',
        code: 'FIG.01',
      },
      sfx: { base: 290, type: 'triangle', slide: 1.45 },
      news: [
        'Учёные подтвердили: неоновые бананы на 400% вкуснее обычных.',
        'Обезьянка освоила тап-рекорд на Pixel 8a!',
        'Курс калия на галактической бирже пробил потолок.',
        'Астрономы открыли туманность в форме спелого банана.',
      ],
    },
    {
      id: 'rooster',
      icon: '🐓',
      name: 'Петух',
      unit: 'кукареку',
      shortRate: 'КПС',
      particle: '🪶',
      critParticle: '🔥',
      helperBuildingIcon: '🐥',
      helperTabLabel: 'Цыплята',
      helpers: [
        { icon: '🐣', name: 'Цыплята-помощники' },
        { icon: '🐥', name: 'Цыплята-работяги' },
        { icon: '🐤', name: 'Цыплята-инженеры' },
        { icon: '🐓', name: 'Петушки-менеджеры' },
        { icon: '🦚', name: 'Фениксы-директора' },
        { icon: '👑', name: 'Звёздные петухи' },
      ],
      perkTitle: '+5% шанс крита и +20% сила крита',
      perkType: 'critBonus',
      perkValue: 0.05,
      theme: {
        accent: '#FF4D29', accentLight: '#C72E10',
        code: 'FIG.02',
      },
      sfx: { base: 420, type: 'sawtooth', slide: 1.65 },
      news: [
        'Петух разбудил весь Млечный Путь раньше будильника!',
        'Срочно: утреннее «ку-ка-ре-ку» удвоило скорость ферм.',
        'CMF Phone 2 Pro официально одобрен курятником №1.',
        'Главный петух получил золотой гребень за верность тапам.',
      ],
    },
    {
      id: 'cat',
      icon: '🐱',
      name: 'Кошка',
      unit: 'мурлыков',
      shortRate: 'МПС',
      particle: '🐾',
      critParticle: '💖',
      helperBuildingIcon: '🐾',
      helperTabLabel: 'Котята',
      helpers: [
        { icon: '🐱', name: 'Котята-помощники' },
        { icon: '😺', name: 'Котята-работяги' },
        { icon: '😸', name: 'Котята-инженеры' },
        { icon: '😻', name: 'Котята-менеджеры' },
        { icon: '🦁', name: 'Котята-директора' },
        { icon: '🐯', name: 'Котята-боги' },
      ],
      perkTitle: '+15% сильнее бонус молока ачивок',
      perkType: 'milkBonus',
      perkValue: 0.15,
      theme: {
        accent: '#22C7B8', accentLight: '#0E7A70',
        code: 'FIG.03',
      },
      sfx: { base: 360, type: 'sine', slide: 1.28 },
      news: [
        'Кошка легла на клавиатуру и случайно заработала миллион.',
        'Уровень мурлыканья превысил все допустимые нормы уюта!',
        'Статистика: 9 из 10 котят рекомендуют гладить чаще.',
        'Лапки на CMF Phone 1 поставили новый рекорд комбо.',
      ],
    },
    {
      id: 'peach',
      icon: '🍑',
      name: 'Персик',
      unit: 'персиков',
      shortRate: 'ППС',
      particle: '🌸',
      critParticle: '💧',
      helperBuildingIcon: '🐝',
      helperTabLabel: 'Пчёлки',
      helpers: [
        { icon: '🐝', name: 'Пчёлки-помощницы' },
        { icon: '🌸', name: 'Пчёлки-работяги' },
        { icon: '🍯', name: 'Пчёлки-инженеры' },
        { icon: '🦋', name: 'Пчёлки-менеджеры' },
        { icon: '👑', name: 'Королевы улья' },
        { icon: '✨', name: 'Духи сада' },
      ],
      perkTitle: '+18% чаще золотые и редкие события',
      perkType: 'goldBonus',
      perkValue: 0.18,
      theme: {
        accent: '#FF6B8A', accentLight: '#B8284C',
        code: 'FIG.04',
      },
      sfx: { base: 310, type: 'sine', slide: 1.55 },
      news: [
        'Спелый персик источает аромат бонусов и золотых сфер!',
        'Ветер принёс лепестки удачи прямо на твой экран.',
        'Найдена персиковая роща с бесконечным запасом нектара.',
        'Двойной сок: поймай сферу удачи для супер-комбо!',
      ],
    },
  ];

  // ===================== 18 BUILDINGS (Cookie Clicker inspired progression) =====================
  const BUILDINGS = [
    { id: 'cursor',    icon: '🖱️', name: 'Автокурсор',        desc: 'Сам нажимает на героя',            baseCost: 15,                 baseCps: 0.2 },
    { id: 'monkey',    icon: '🐒', name: 'Помощник',          desc: 'Ловко собирает урожай',            baseCost: 100,                baseCps: 1.5 },
    { id: 'farm',      icon: '🌴', name: 'Неоновая ферма',    desc: 'Выращивает сияющий урожай',        baseCost: 1100,               baseCps: 12 },
    { id: 'mine',      icon: '⛏️', name: 'Кристалл-шахта',    desc: 'Добывает чистую энергию',          baseCost: 12000,              baseCps: 65 },
    { id: 'factory',   icon: '🏭', name: 'Завод вкуса',       desc: 'Производит бонусы 24/7',           baseCost: 130000,             baseCps: 360 },
    { id: 'bank',      icon: '🏦', name: 'Звёздный банк',     desc: 'Приумножает запасы под процент',   baseCost: 1400000,            baseCps: 1900 },
    { id: 'temple',    icon: '⛩️', name: 'Храм удачи',        desc: 'Притягивает редкие события',       baseCost: 20000000,           baseCps: 9800 },
    { id: 'wizard',    icon: '🔮', name: 'Башня мага',        desc: 'Усиливает заклинания и доход',     baseCost: 330000000,          baseCps: 52000 },
    { id: 'ship',      icon: '🚀', name: 'Космопорт',         desc: 'Возит поставки с орбиты',          baseCost: 5100000000,         baseCps: 290000 },
    { id: 'prism',     icon: '💎', name: 'Квантовый клон',    desc: 'Копирует добычу из света',         baseCost: 75000000000,        baseCps: 1650000 },
    { id: 'portal',    icon: '🌀', name: 'Портал миров',      desc: 'Тянет награды из других измерений',baseCost: 1000000000000,      baseCps: 9600000 },
    { id: 'timemach',  icon: '⏳', name: 'Машина времени',    desc: 'Ускоряет прошлое и будущее',       baseCost: 14000000000000,     baseCps: 58000000 },
    { id: 'condenser', icon: '⚡', name: 'Конденсатор неона', desc: 'Сжимает пустоту в очки',           baseCost: 170000000000000,    baseCps: 340000000 },
    { id: 'prismcore', icon: '🌈', name: 'Солнечная призма',  desc: 'Расщепляет луч на тысячи призов',  baseCost: 2100000000000000,   baseCps: 2000000000 },
    { id: 'chance',    icon: '🎲', name: 'Движок удачи',      desc: 'Генерирует чистую везучесть',      baseCost: 26000000000000000,  baseCps: 12000000000 },
    { id: 'fractal',   icon: '❄️', name: 'Фрактальное ядро',  desc: 'Рождает копии внутри копий',       baseCost: 310000000000000000, baseCps: 75000000000 },
    { id: 'idleverse', icon: '🌌', name: 'Мультивселенная',   desc: 'Качает доход из соседних игр',     baseCost: 5200000000000000000,baseCps: 480000000000 },
    { id: 'cortex',    icon: '🧠', name: 'Квантовый разум',   desc: 'Вычисляет бесконечную прибыль',    baseCost: 85000000000000000000,baseCps: 3200000000000 },
  ];

  // Cookie Clicker inspired tier badges
  const TIERS = [
    { need: 1,   costMult: 10,    tag: 'База',     label: 'I · База' },
    { need: 5,   costMult: 50,    tag: 'Ягода',    label: 'II · Ягодный' },
    { need: 15,  costMult: 250,   tag: 'Луна',     label: 'III · Лунный' },
    { need: 25,  costMult: 1800,  tag: 'Астра',    label: 'IV · Астрал' },
    { need: 50,  costMult: 18000, tag: 'Золото',   label: 'V · Золотой' },
    { need: 100, costMult: 220000,tag: 'Космос',   label: 'VI · Космос' },
  ];

  // ===================== UPGRADES =====================
  const UPGRADES = [
    // Classic Click upgrades (preserving old IDs click_1..4, click_cps_1..2!)
    { id: 'click_1', cat: 'click', tier: 'База',   icon: '👆', name: 'Неоновый палец',     desc: 'Клик ×2',                        cost: 100,            type: 'clickMult', mult: 2, req: s => s.stats.totalClicks >= 10 },
    { id: 'click_2', cat: 'click', tier: 'Ягода',  icon: '⚡', name: 'Турбо-тап',          desc: 'Клик ×2',                        cost: 500,            type: 'clickMult', mult: 2, req: s => s.stats.totalClicks >= 40 },
    { id: 'click_3', cat: 'click', tier: 'Луна',   icon: '💫', name: 'Плазменный коготь',  desc: 'Клик ×2',                        cost: 10000,          type: 'clickMult', mult: 2, req: s => s.stats.totalClicks >= 120 },
    { id: 'click_4', cat: 'click', tier: 'Астра',  icon: '🌟', name: 'Сверхновый клик',    desc: 'Клик ×3',                        cost: 150000,         type: 'clickMult', mult: 3, req: s => s.stats.totalClicks >= 320 },
    { id: 'click_5', cat: 'click', tier: 'Золото', icon: '👑', name: 'Золотое касание',    desc: 'Клик ×3',                        cost: 4500000,        type: 'clickMult', mult: 3, req: s => s.stats.totalClicks >= 700 },
    { id: 'click_6', cat: 'click', tier: 'Космос', icon: '☄️', name: 'Гипер-импульс',      desc: 'Клик ×4',                        cost: 180000000,      type: 'clickMult', mult: 4, req: s => s.stats.totalClicks >= 1500 },

    // Click % of CpS (Cookie Clicker plastic/iron/titanium mouse)
    { id: 'click_cps_1', cat: 'click', tier: 'База',   icon: '🧲', name: 'Синергия тапа I',   desc: '+2% от дохода/сек к клику',     cost: 50000,          type: 'clickCps', add: 0.02, req: s => s.stats.totalEarned >= 8000 },
    { id: 'click_cps_2', cat: 'click', tier: 'Луна',   icon: '⚛️', name: 'Квантовый тап II',  desc: '+3% от дохода/сек к клику',     cost: 2500000,        type: 'clickCps', add: 0.03, req: s => s.stats.totalEarned >= 350000 },
    { id: 'click_cps_3', cat: 'click', tier: 'Золото', icon: '🌀', name: 'Синхро-клик III',   desc: '+4% от дохода/сек к клику',     cost: 120000000,      type: 'clickCps', add: 0.04, req: s => s.stats.totalEarned >= 25000000 },
    { id: 'click_cps_4', cat: 'click', tier: 'Космос', icon: '🌌', name: 'Абсолютный тап IV', desc: '+5% от дохода/сек к клику',     cost: 9000000000,     type: 'clickCps', add: 0.05, req: s => s.stats.totalEarned >= 1500000000 },

    // Cookie Clicker "Thousand/Million/Billion Fingers" (flat per non-cursor building!)
    { id: 'fingers_1', cat: 'click', tier: 'База',   icon: '🖐️', name: 'Тысяча пальцев',    desc: '+0.4 к клику и курсору за каждое другое здание',  cost: 100000,         type: 'fingers', add: 0.4,   req: s => (s.buildings.cursor || 0) >= 15 },
    { id: 'fingers_2', cat: 'click', tier: 'Луна',   icon: '✋', name: 'Миллион пальцев',   desc: '+3 к клику и курсору за каждое другое здание',    cost: 10000000,       type: 'fingers', add: 3,     req: s => (s.buildings.cursor || 0) >= 35 },
    { id: 'fingers_3', cat: 'click', tier: 'Золото', icon: '🙌', name: 'Миллиард пальцев',  desc: '+35 к клику и курсору за каждое другое здание',   cost: 1000000000,     type: 'fingers', add: 35,    req: s => (s.buildings.cursor || 0) >= 60 },
    { id: 'fingers_4', cat: 'click', tier: 'Космос', icon: '🎆', name: 'Триллион пальцев',  desc: '+400 к клику и курсору за каждое другое здание',  cost: 120000000000,   type: 'fingers', add: 400,   req: s => (s.buildings.cursor || 0) >= 100 },

    // Crit & Combo upgrades
    { id: 'crit_1', cat: 'click', tier: 'База',   icon: '🎯', name: 'Меткий удар',       desc: 'Шанс крита +5%',                 cost: 7500,           type: 'critChance', add: 0.05, req: s => s.stats.totalClicks >= 60 },
    { id: 'crit_2', cat: 'click', tier: 'Луна',   icon: '💥', name: 'Лазерный прицел',   desc: 'Шанс крита +5%',                 cost: 450000,         type: 'critChance', add: 0.05, req: s => s.stats.totalCrits >= 8 },
    { id: 'crit_3', cat: 'click', tier: 'Золото', icon: '☄️', name: 'Снайперская оптика',desc: 'Множитель крита +×3',            cost: 8500000,        type: 'critPower',  add: 3,    req: s => s.stats.totalCrits >= 30 },
    { id: 'combo_1',cat: 'click', tier: 'Ягода',  icon: '🎸', name: 'Драйв ритма',       desc: 'Макс. комбо до ×3.2',            cost: 18000,          type: 'comboCap',   set: 3.2,  req: s => s.stats.maxCombo >= 1.7 },
    { id: 'combo_2',cat: 'click', tier: 'Астра',  icon: '🔥', name: 'Турбо-резонанс',    desc: 'Макс. комбо до ×4.0',            cost: 2800000,        type: 'comboCap',   set: 4.0,  req: s => s.stats.maxCombo >= 2.4 },

    // Golden / Events upgrades (preserving gold_1, gold_2!)
    { id: 'gold_1', cat: 'event', tier: 'База',   icon: '✨', name: 'Золотая удача',      desc: 'Золотые события чаще на 28%',    cost: 15000,          type: 'goldFreq', mult: 0.72, req: s => s.stats.goldenClicks >= 1 },
    { id: 'gold_2', cat: 'event', tier: 'Луна',   icon: '👑', name: 'Корона сияния',      desc: 'Длительность баффов ×1.5',       cost: 220000,         type: 'goldDur',  mult: 1.5,  req: s => s.stats.goldenClicks >= 3 },
    { id: 'gold_3', cat: 'event', tier: 'Золото', icon: '🍀', name: 'Чистый везунчик',    desc: 'Золотые события ещё чаще (+22%)',cost: 5000000,        type: 'goldFreq', mult: 0.78, req: s => s.stats.goldenClicks >= 8 },
    { id: 'gold_4', cat: 'event', tier: 'Космос', icon: '🌈', name: 'Двойная радуга',     desc: 'Шанс редкого мега-баффа ×2',     cost: 95000000,       type: 'goldRare', mult: 2,    req: s => s.stats.goldenClicks >= 15 },
    { id: 'mana_1', cat: 'event', tier: 'Луна',   icon: '🔮', name: 'Флакон маны',        desc: 'Регенерация маны +60%',          cost: 350000,         type: 'manaRegen',mult: 1.6,  req: s => s.stats.spellsCast >= 2 },
    { id: 'mana_2', cat: 'event', tier: 'Золото', icon: '🧪', name: 'Эликсир звёзд',      desc: 'Максимум маны +50',              cost: 18000000,       type: 'manaMax',  add: 50,    req: s => s.stats.spellsCast >= 8 },

    // Global treats (preserving global_1..3!)
    { id: 'global_1', cat: 'global', tier: 'Ягода',  icon: '🫐', name: 'Черничный сироп',   desc: 'Весь доход +15%',              cost: 25000,           type: 'globalMult', mult: 1.15, req: s => s.stats.totalEarned >= 6000 },
    { id: 'global_2', cat: 'global', tier: 'Луна',   icon: '🌌', name: 'Звёздная глазурь',  desc: 'Весь доход +25%',              cost: 1200000,         type: 'globalMult', mult: 1.25, req: s => s.stats.totalEarned >= 350000 },
    { id: 'global_3', cat: 'global', tier: 'Астра',  icon: '🪐', name: 'Галактический микс',desc: 'Весь доход +40%',              cost: 180000000,       type: 'globalMult', mult: 1.40, req: s => s.stats.totalEarned >= 45000000 },
    { id: 'global_4', cat: 'global', tier: 'Золото', icon: '🍯', name: 'Королевский мёд',   desc: 'Весь доход +35%',              cost: 9000000000,      type: 'globalMult', mult: 1.35, req: s => s.stats.totalEarned >= 1500000000 },
    { id: 'global_5', cat: 'global', tier: 'Золото', icon: '🍓', name: 'Неоновый джем',     desc: 'Весь доход +40%',              cost: 420000000000,    type: 'globalMult', mult: 1.40, req: s => s.stats.totalEarned >= 80000000000 },
    { id: 'global_6', cat: 'global', tier: 'Космос', icon: '🧁', name: 'Космический торт',  desc: 'Весь доход +55%',              cost: 28000000000000,  type: 'globalMult', mult: 1.55, req: s => s.stats.totalEarned >= 4000000000000 },

    // Cookie Clicker "Kittens" — multiplicative scaling off milk (achievements); display name/icon per hero!
    { id: 'kitten_1', cat: 'kitten', tier: 'База',   icon: '🤝', name: 'Помощники-новички',  desc: 'Множитель от молока (+8%)',                 cost: 9000,           type: 'kitten', factor: 0.08, req: s => s.achievements.length >= 4 },
    { id: 'kitten_2', cat: 'kitten', tier: 'Ягода',  icon: '🛠️', name: 'Помощники-работяги', desc: 'Мощный множитель от молока (+12%)',         cost: 900000,         type: 'kitten', factor: 0.12, req: s => s.achievements.length >= 10 },
    { id: 'kitten_3', cat: 'kitten', tier: 'Луна',   icon: '⚙️', name: 'Помощники-инженеры', desc: 'Ещё сильнее бонус молока (+16%)',           cost: 90000000,       type: 'kitten', factor: 0.16, req: s => s.achievements.length >= 16 },
    { id: 'kitten_4', cat: 'kitten', tier: 'Астра',  icon: '🌟', name: 'Помощники-менеджеры',desc: 'Турбо-множитель от молока (+20%)',          cost: 9000000000,     type: 'kitten', factor: 0.20, req: s => s.achievements.length >= 24 },
    { id: 'kitten_5', cat: 'kitten', tier: 'Золото', icon: '👑', name: 'Помощники-директора',desc: 'Эпик-множитель от молока (+22%)',           cost: 900000000000,   type: 'kitten', factor: 0.22, req: s => s.achievements.length >= 32 },
    { id: 'kitten_6', cat: 'kitten', tier: 'Космос', icon: '✨', name: 'Помощники-легенды',  desc: 'Легендарный множитель молока (+25%)',       cost: 90000000000000, type: 'kitten', factor: 0.25, req: s => s.achievements.length >= 40 },
  ];

  // Building Tier Upgrades (×2 on each tier, preserving old IDs bld_<id>_1..3!)
  BUILDINGS.forEach((b) => {
    TIERS.forEach((tier, idx) => {
      UPGRADES.push({
        id: `bld_${b.id}_${idx + 1}`,
        cat: 'building',
        tier: tier.tag,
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

  // Cookie Clicker inspired Synergies between pairs of buildings!
  const SYNERGY_PAIRS = [
    { a: 'cursor',   b: 'monkey',    cost: 45000,              name: 'Ловкие лапы',      icon: '🤝' },
    { a: 'farm',     b: 'factory',   cost: 1800000,            name: 'Прямая поставка',  icon: '🚚' },
    { a: 'mine',     b: 'bank',      cost: 22000000,           name: 'Золотой резерв',   icon: '💰' },
    { a: 'temple',   b: 'wizard',    cost: 650000000,          name: 'Древний союз',     icon: '✨' },
    { a: 'ship',     b: 'prism',     cost: 95000000000,        name: 'Световые трассы',  icon: '🛰️' },
    { a: 'portal',   b: 'timemach',  cost: 16000000000000,     name: 'Хроно-мост',       icon: '⌛' },
    { a: 'monkey',   b: 'temple',    cost: 48000000,           name: 'Подношение удаче', icon: '🙏' },
    { a: 'factory',  b: 'ship',      cost: 14000000000,        name: 'Орбитальный цех',  icon: '🏭' },
    { a: 'condenser',b: 'prismcore', cost: 2800000000000000,   name: 'Фотонный поток',   icon: '⚡' },
    { a: 'chance',   b: 'fractal',   cost: 450000000000000000, name: 'Каскад удачи',     icon: '🎲' },
  ];

  SYNERGY_PAIRS.forEach((p, i) => {
    const ba = BUILDINGS.find(x => x.id === p.a);
    const bb = BUILDINGS.find(x => x.id === p.b);
    UPGRADES.push({
      id: `syn_${i + 1}`,
      cat: 'synergy',
      tier: 'Синергия',
      icon: p.icon,
      name: p.name,
      desc: `${ba.name} +4% за каждый «${bb.name}», и наоборот +1%`,
      cost: p.cost,
      type: 'synergy',
      a: p.a,
      b: p.b,
      pctA: 0.04,
      pctB: 0.01,
      req: (s) => (s.buildings[p.a] || 0) >= 10 && (s.buildings[p.b] || 0) >= 5,
    });
  });

  // ===================== PRESTIGE TREE (Heavenly Upgrades) =====================
  const HEAVENLY_UPGRADES = [
    { id: 'hv_legacy',  icon: '🌌', name: 'Звёздный старт',     cost: 1,   desc: 'После вознесения сразу +1 000 очков и 5 курсоров' },
    { id: 'hv_luck',    icon: '🍀', name: 'Небесная удача',     cost: 3,   desc: 'Золотые события чаще на 20% навсегда' },
    { id: 'hv_combo',   icon: '⚡', name: 'Вечный импульс',     cost: 5,   desc: 'Комбо держится дольше на +60%' },
    { id: 'hv_discount',icon: '🏷️', name: 'Космический дисконт',cost: 10,  desc: 'Все здания дешевле на 8% навсегда' },
    { id: 'hv_milk',    icon: '🥛', name: 'Плотное молоко',     cost: 15,  desc: 'Бонус каждой ачивки +1% (итого +3%)' },
    { id: 'hv_lump',    icon: '💠', name: 'Ускорение кристалла',cost: 25,  desc: 'Звёздные кристаллы зреют на 35% быстрее' },
    { id: 'hv_click',   icon: '👆', name: 'Божественный клик',  cost: 40,  desc: 'Сила клика ×2 навсегда' },
    { id: 'hv_surge',   icon: '👑', name: 'Супер-созвездие',    cost: 100, desc: 'Весь доход ×2 навсегда' },
  ];

  // ===================== SEASONS (Visual + positive flair only) =====================
  const SEASONS = [
    { id: 'cosmic',  icon: '🌌', name: 'Космос',    flyIcon: '☄️', desc: 'Кометы удачи' },
    { id: 'sakura',  icon: '🌸', name: 'Сакура',    flyIcon: '🦋', desc: 'Светлячки весны' },
    { id: 'festive', icon: '🎄', name: 'Праздник',  flyIcon: '🦌', desc: 'Подарочный рейс' },
    { id: 'harvest', icon: '🍂', name: 'Закат',     flyIcon: '🎁', desc: 'Золотые сундуки' },
  ];

  // ===================== 52 ACHIEVEMENTS (preserving all 24 original IDs!) =====================
  const ACHIEVEMENTS = [
    // Clicks
    { id: 'a_click_1',    icon: '👆', name: 'Первый укус',       desc: 'Кликни 1 раз',                   check: s => s.stats.totalClicks >= 1 },
    { id: 'a_click_100',  icon: '👆', name: 'Разогрев пальцев',  desc: '100 кликов',                     check: s => s.stats.totalClicks >= 100 },
    { id: 'a_click_500',  icon: '⚡', name: 'Молниеносный',      desc: '500 кликов',                     check: s => s.stats.totalClicks >= 500 },
    { id: 'a_click_2k',   icon: '🔥', name: 'Тап-машина',        desc: '2 000 кликов',                   check: s => s.stats.totalClicks >= 2000 },
    { id: 'a_click_5k',   icon: '💫', name: 'Легенда экрана',    desc: '5 000 кликов',                   check: s => s.stats.totalClicks >= 5000 },
    { id: 'a_click_10k',  icon: '👑', name: 'Железный палец',    desc: '10 000 кликов',                  check: s => s.stats.totalClicks >= 10000 },

    // Earned
    { id: 'a_earn_100',   icon: '💜', name: 'Первая сотня',      desc: 'Собери 100',                     check: s => s.stats.totalEarned >= 100 },
    { id: 'a_earn_10k',   icon: '💙', name: 'Полный мешок',      desc: 'Собери 10K',                     check: s => s.stats.totalEarned >= 10000 },
    { id: 'a_earn_1m',    icon: '💎', name: 'Миллионер',         desc: 'Собери 1M',                      check: s => s.stats.totalEarned >= 1e6 },
    { id: 'a_earn_1b',    icon: '🌌', name: 'Миллиардер',        desc: 'Собери 1B',                      check: s => s.stats.totalEarned >= 1e9 },
    { id: 'a_earn_1t',    icon: '👑', name: 'Триллионер',        desc: 'Собери 1T',                      check: s => s.stats.totalEarned >= 1e12 },
    { id: 'a_earn_1qa',   icon: '🌠', name: 'Квадриллионер',     desc: 'Собери 1Qa',                     check: s => s.stats.totalEarned >= 1e15 },
    { id: 'a_earn_1qi',   icon: '🪐', name: 'Властелин галактик',desc: 'Собери 1Qi',                     check: s => s.stats.totalEarned >= 1e18 },

    // CpS
    { id: 'a_cps_10',     icon: '⏱️', name: 'Поток пошёл',       desc: 'Достигни 10 / сек',              check: (s, ctx) => ctx.cps >= 10 },
    { id: 'a_cps_1k',     icon: '🚀', name: 'На всех парах',     desc: 'Достигни 1K / сек',              check: (s, ctx) => ctx.cps >= 1000 },
    { id: 'a_cps_100k',   icon: '🌠', name: 'Гиперскорость',     desc: 'Достигни 100K / сек',            check: (s, ctx) => ctx.cps >= 100000 },
    { id: 'a_cps_10m',    icon: '☄️', name: 'Световая скорость', desc: 'Достигни 10M / сек',             check: (s, ctx) => ctx.cps >= 1e7 },
    { id: 'a_cps_1b',     icon: '🌟', name: 'Реактор звёзд',     desc: 'Достигни 1B / сек',              check: (s, ctx) => ctx.cps >= 1e9 },
    { id: 'a_cps_1t',     icon: '🎆', name: 'Сверхновая',        desc: 'Достигни 1T / сек',              check: (s, ctx) => ctx.cps >= 1e12 },

    // Specific buildings
    { id: 'a_cursor_10',  icon: '🖱️', name: 'Армия курсоров',    desc: '10 автокурсоров',                check: s => (s.buildings.cursor || 0) >= 10 },
    { id: 'a_cursor_50',  icon: '🖱️', name: 'Волна курсоров',    desc: '50 автокурсоров',                check: s => (s.buildings.cursor || 0) >= 50 },
    { id: 'a_monkey_10',  icon: '🐒', name: 'Стая помощников',   desc: '10 помощников',                  check: s => (s.buildings.monkey || 0) >= 10 },
    { id: 'a_farm_10',    icon: '🌴', name: 'Тропический рай',   desc: '10 неоновых ферм',               check: s => (s.buildings.farm || 0) >= 10 },
    { id: 'a_mine_10',    icon: '⛏️', name: 'Глубокая жила',     desc: '10 кристалл-шахт',               check: s => (s.buildings.mine || 0) >= 10 },
    { id: 'a_factory_10', icon: '🏭', name: 'Индустрия',         desc: '10 заводов вкуса',               check: s => (s.buildings.factory || 0) >= 10 },
    { id: 'a_bank_10',    icon: '🏦', name: 'Олигарх',           desc: '10 звёздных банков',             check: s => (s.buildings.bank || 0) >= 10 },
    { id: 'a_temple_10',  icon: '⛩️', name: 'Пантеон удачи',     desc: '10 храмов удачи',                check: s => (s.buildings.temple || 0) >= 10 },
    { id: 'a_wizard_10',  icon: '🔮', name: 'Архимаг',           desc: '10 башен мага',                  check: s => (s.buildings.wizard || 0) >= 10 },
    { id: 'a_ship_1',     icon: '🚀', name: 'Первый запуск',     desc: 'Купи космопорт',                 check: s => (s.buildings.ship || 0) >= 1 },
    { id: 'a_portal_1',   icon: '🌀', name: 'Разлом миров',      desc: 'Открой портал миров',            check: s => (s.buildings.portal || 0) >= 1 },
    { id: 'a_timemach_1', icon: '⏳', name: 'Повелитель времени',desc: 'Построй машину времени',         check: s => (s.buildings.timemach || 0) >= 1 },
    { id: 'a_cortex_1',   icon: '🧠', name: 'Сверхразум',        desc: 'Купи квантовый разум',           check: s => (s.buildings.cortex || 0) >= 1 },

    // Total buildings
    { id: 'a_bld_50',     icon: '🏙️', name: 'Империя',           desc: '50 зданий всего',                check: (s, ctx) => ctx.totalBuildings >= 50 },
    { id: 'a_bld_150',    icon: '🌆', name: 'Мегаполис',         desc: '150 зданий всего',               check: (s, ctx) => ctx.totalBuildings >= 150 },
    { id: 'a_bld_300',    icon: '🌍', name: 'Планета-ферма',     desc: '300 зданий всего',               check: (s, ctx) => ctx.totalBuildings >= 300 },
    { id: 'a_bld_500',    icon: '🛸', name: 'Звёздный сектор',   desc: '500 зданий всего',               check: (s, ctx) => ctx.totalBuildings >= 500 },

    // Upgrades
    { id: 'a_upg_5',      icon: '🧪', name: 'Прокачка',          desc: 'Купи 5 улучшений',               check: s => s.upgrades.length >= 5 },
    { id: 'a_upg_15',     icon: '🧬', name: 'Кибер-апгрейд',     desc: 'Купи 15 улучшений',              check: s => s.upgrades.length >= 15 },
    { id: 'a_upg_35',     icon: '⚙️', name: 'Инженер',           desc: 'Купи 35 улучшений',              check: s => s.upgrades.length >= 35 },
    { id: 'a_upg_60',     icon: '🦾', name: 'Максимум тюнинга',  desc: 'Купи 60 улучшений',              check: s => s.upgrades.length >= 60 },

    // Events, Crit, Combo, Heroes, Magic, Lumps, Prestige
    { id: 'a_gold_1',     icon: '✨', name: 'Золотая жила',      desc: 'Поймай 1 золотое событие',       check: s => s.stats.goldenClicks >= 1 },
    { id: 'a_gold_10',    icon: '🌟', name: 'Ловец удачи',       desc: 'Поймай 10 золотых событий',      check: s => s.stats.goldenClicks >= 10 },
    { id: 'a_gold_30',    icon: '🍀', name: 'Магнит фортуны',    desc: 'Поймай 30 золотых событий',      check: s => s.stats.goldenClicks >= 30 },
    { id: 'a_crit_10',    icon: '💥', name: 'Снайпер',           desc: '10 критических кликов',          check: s => s.stats.totalCrits >= 10 },
    { id: 'a_crit_100',   icon: '🎯', name: 'Точность бога',     desc: '100 критических кликов',         check: s => s.stats.totalCrits >= 100 },
    { id: 'a_combo',      icon: '🎸', name: 'В ритме неона',     desc: 'Доберись до комбо ×2.0',         check: (s, ctx) => ctx.combo >= 2.0 },
    { id: 'a_combo_3',    icon: '⚡', name: 'Гипер-ритм',        desc: 'Доберись до комбо ×3.0',         check: (s, ctx) => ctx.combo >= 3.0 },
    { id: 'a_heroes_all', icon: '🎭', name: 'Вся команда',       desc: 'Сыграй за всех 4 героев',        check: s => (s.stats.heroesUsed || []).length >= 4 },
    { id: 'a_fly_5',      icon: '☄️', name: 'Охотник за небом',  desc: 'Поймай 5 пролетающих сфер',      check: s => (s.stats.flyClicks || 0) >= 5 },
    { id: 'a_spell_3',    icon: '🔮', name: 'Ученик мага',       desc: 'Сотвори 3 заклинания',           check: s => (s.stats.spellsCast || 0) >= 3 },
    { id: 'a_lump_1',     icon: '💠', name: 'Уровень вверх',     desc: 'Повысь уровень любого здания',   check: s => Object.values(s.buildingLevels || {}).some(v => v >= 1) },
    { id: 'a_prestige',   icon: '🪐', name: 'Перерождение',      desc: 'Соверши 1 вознесение',           check: s => s.stats.ascensions >= 1 },
  ];

  // Milk colors change visually as you unlock more achievements (like Cookie Clicker!)
  const MILK_TIERS = [
    { min: 0,  c1: '#8A8A82', c2: '#5A5A54', name: 'Базовый' },
    { min: 8,  c1: '#22C7B8', c2: '#0E7A70', name: 'Циан' },
    { min: 16, c1: '#F5C400', c2: '#A88200', name: 'Сигнал' },
    { min: 26, c1: '#FF6B8A', c2: '#B8284C', name: 'Коралл' },
    { min: 38, c1: '#FF4D29', c2: '#C72E10', name: 'Максимум' },
  ];


  // ===================== MONOCHROME 1.5PX GEOMETRIC SVG ICONS =====================
  const UI_ICONS = {
    diamond: '<svg viewBox="0 0 24 24"><polygon points="12 3 21 12 12 21 3 12"/></svg>',
    volumeOn: '<svg viewBox="0 0 24 24"><polygon points="11 5 6 9 2 9 2 15 6 15 11 19 11 5"/><path d="M15.5 8.5a5 5 0 0 1 0 7"/><path d="M19 5a10 10 0 0 1 0 14"/></svg>',
    volumeOff: '<svg viewBox="0 0 24 24"><polygon points="11 5 6 9 2 9 2 15 6 15 11 19 11 5"/><line x1="22" y1="9" x2="16" y2="15"/><line x1="16" y1="9" x2="22" y2="15"/></svg>',
    vibrate: '<svg viewBox="0 0 24 24"><rect x="7" y="4" width="10" height="16" rx="1.5"/><path d="M3 8v8M21 8v8"/></svg>',
    grid: '<svg viewBox="0 0 24 24"><rect x="3" y="3" width="7" height="7"/><rect x="14" y="3" width="7" height="7"/><rect x="3" y="14" width="7" height="7"/><rect x="14" y="14" width="7" height="7"/></svg>',
    bolt: '<svg viewBox="0 0 24 24"><polygon points="13 2 4 14 11 14 10 22 20 10 13 10 13 2"/></svg>',
    award: '<svg viewBox="0 0 24 24"><circle cx="12" cy="9" r="6"/><path d="M8.5 14 7 22l5-3 5 3-1.5-8"/></svg>',
    orbit: '<svg viewBox="0 0 24 24"><circle cx="12" cy="12" r="3"/><ellipse cx="12" cy="12" rx="10" ry="4.5" transform="rotate(-30 12 12)"/><ellipse cx="12" cy="12" rx="10" ry="4.5" transform="rotate(30 12 12)"/></svg>',
    sliders: '<svg viewBox="0 0 24 24"><line x1="4" y1="7" x2="20" y2="7"/><line x1="4" y1="12" x2="20" y2="12"/><line x1="4" y1="17" x2="20" y2="17"/><circle cx="9" cy="7" r="2"/><circle cx="15" cy="12" r="2"/><circle cx="11" cy="17" r="2"/></svg>',
    spark: '<svg viewBox="0 0 24 24"><path d="M12 3v18M3 12h18M6.5 6.5l11 11M17.5 6.5l-11 11"/></svg>',
    plus: '<svg viewBox="0 0 24 24"><line x1="12" y1="5" x2="12" y2="19"/><line x1="5" y1="12" x2="19" y2="12"/></svg>',
    lock: '<svg viewBox="0 0 24 24"><rect x="5" y="11" width="14" height="9" rx="1"/><path d="M8 11V8a4 4 0 0 1 8 0v3"/></svg>',
    check: '<svg viewBox="0 0 24 24"><polyline points="5 12.5 10 17.5 19 7"/></svg>',
    close: '<svg viewBox="0 0 24 24"><line x1="6" y1="6" x2="18" y2="18"/><line x1="18" y1="6" x2="6" y2="18"/></svg>',
    chevronDown: '<svg viewBox="0 0 24 24"><polyline points="6 9 12 15 18 9"/></svg>',
    refresh: '<svg viewBox="0 0 24 24"><path d="M20 11a8 8 0 1 0 1 4"/><polyline points="20 5 20 11 14 11"/></svg>',
    sun: '<svg viewBox="0 0 24 24"><circle cx="12" cy="12" r="4"/><path d="M12 2v3M12 19v3M2 12h3M19 12h3M4.9 4.9l2.1 2.1M17 17l2.1 2.1M19.1 4.9 17 7M7 17l-2.1 2.1"/></svg>',
    moon: '<svg viewBox="0 0 24 24"><path d="M20 14.5A8.5 8.5 0 0 1 9.5 4 7 7 0 1 0 20 14.5Z"/></svg>',
    edit: '<svg viewBox="0 0 24 24"><path d="M12 20h9"/><path d="M16.5 3.5a2.1 2.1 0 0 1 3 3L7 19l-4 1 1-4Z"/></svg>',
    upload: '<svg viewBox="0 0 24 24"><path d="M12 16V4M7 9l5-5 5 5"/><path d="M4 20h16"/></svg>',
    download: '<svg viewBox="0 0 24 24"><path d="M12 4v12M7 11l5 5 5-5"/><path d="M4 20h16"/></svg>',
    save: '<svg viewBox="0 0 24 24"><path d="M5 4h11l3 3v13H5Z"/><rect x="8" y="4" width="6" height="5"/><rect x="8" y="13" width="8" height="7"/></svg>',
    trash: '<svg viewBox="0 0 24 24"><polyline points="3 6 5 6 21 6"/><path d="M8 6V4h8v2M6 6l1 14h10l1-14"/></svg>',
    target: '<svg viewBox="0 0 24 24"><circle cx="12" cy="12" r="8"/><circle cx="12" cy="12" r="3"/><line x1="12" y1="2" x2="12" y2="5"/><line x1="12" y1="19" x2="12" y2="22"/><line x1="2" y1="12" x2="5" y2="12"/><line x1="19" y1="12" x2="22" y2="12"/></svg>',
    flame: '<svg viewBox="0 0 24 24"><path d="M12 3c2.5 3.5 5 6.3 5 10a5 5 0 0 1-10 0c0-2.1 1-4.1 2.5-5.6.2 1.8 1.2 2.9 2.5 2.9-0.5-2.2 0-4.9 0-7.3Z"/></svg>',
    tag: '<svg viewBox="0 0 24 24"><path d="M3 12V4h8l9 9-8 8-9-9Z"/><circle cx="7.5" cy="8.5" r="1"/></svg>',
    clock: '<svg viewBox="0 0 24 24"><circle cx="12" cy="12" r="9"/><polyline points="12 7 12 12 15.5 14"/></svg>',
    radio: '<svg viewBox="0 0 24 24"><circle cx="12" cy="12" r="2"/><path d="M16.2 7.8a6 6 0 0 1 0 8.4M7.8 16.2a6 6 0 0 1 0-8.4M19.1 4.9a10 10 0 0 1 0 14.2M4.9 19.1a10 10 0 0 1 0-14.2"/></svg>',
    info: '<svg viewBox="0 0 24 24"><circle cx="12" cy="12" r="9"/><line x1="12" y1="11" x2="12" y2="16"/><circle cx="12" cy="8" r="0.7" fill="currentColor"/></svg>',
    star: '<svg viewBox="0 0 24 24"><polygon points="12 3 14.8 8.8 21 9.6 16.5 14 17.6 20.2 12 17.2 6.4 20.2 7.5 14 3 9.6 9.2 8.8 12 3"/></svg>',
    layers: '<svg viewBox="0 0 24 24"><polygon points="12 3 21 8 12 13 3 8 12 3"/><polyline points="3 13 12 18 21 13"/><polyline points="3 17 12 22 21 17"/></svg>',
    // Building geometric icons (01..18)
    b_cursor: '<svg viewBox="0 0 24 24"><path d="M5 4l13 7-6 2-2 6L5 4Z"/></svg>',
    b_monkey: '<svg viewBox="0 0 24 24"><circle cx="12" cy="12" r="6"/><circle cx="5" cy="11" r="2"/><circle cx="19" cy="11" r="2"/><circle cx="10" cy="11" r="0.8" fill="currentColor"/><circle cx="14" cy="11" r="0.8" fill="currentColor"/></svg>',
    b_farm: '<svg viewBox="0 0 24 24"><path d="M4 19h16"/><path d="M7 19v-7M12 19V7M17 19v-5"/><path d="M12 7c-2.5 0-4-1.5-4-3 2.5 0 4 1.5 4 3ZM12 7c2.5 0 4-1.5 4-3-2.5 0-4 1.5-4 3Z"/></svg>',
    b_mine: '<svg viewBox="0 0 24 24"><polygon points="6 10 12 4 18 10 12 20 6 10"/><line x1="6" y1="10" x2="18" y2="10"/></svg>',
    b_factory: '<svg viewBox="0 0 24 24"><path d="M3 20V11l6 3V11l6 3V5h6v15H3Z"/><line x1="7" y1="17" x2="9" y2="17"/><line x1="12" y1="17" x2="14" y2="17"/></svg>',
    b_bank: '<svg viewBox="0 0 24 24"><polygon points="3 9 12 4 21 9 3 9"/><line x1="6" y1="12" x2="6" y2="17"/><line x1="12" y1="12" x2="12" y2="17"/><line x1="18" y1="12" x2="18" y2="17"/><line x1="3" y1="20" x2="21" y2="20"/></svg>',
    b_temple: '<svg viewBox="0 0 24 24"><path d="M4 7h16M6 11h12M8 11v9M16 11v9M12 4v3"/><path d="M4 20h16"/></svg>',
    b_wizard: '<svg viewBox="0 0 24 24"><polygon points="12 3 18 20 6 20 12 3"/><circle cx="12" cy="14" r="2"/></svg>',
    b_ship: '<svg viewBox="0 0 24 24"><path d="M12 3c3 3 5 7 5 11H7c0-4 2-8 5-11Z"/><path d="M7 14l-3 4h3M17 14l3 4h-3M10 18v3M14 18v3"/></svg>',
    b_prism: '<svg viewBox="0 0 24 24"><polygon points="12 3 21 19 3 19 12 3"/><line x1="12" y1="3" x2="12" y2="19"/></svg>',
    b_portal: '<svg viewBox="0 0 24 24"><circle cx="12" cy="12" r="9"/><circle cx="12" cy="12" r="5"/><circle cx="12" cy="12" r="1.5" fill="currentColor"/></svg>',
    b_timemach: '<svg viewBox="0 0 24 24"><path d="M6 4h12M6 20h12M7 4c0 5 5 5 5 8s-5 3-5 8M17 4c0 5-5 5-5 8s5 3 5 8"/></svg>',
    b_condenser: '<svg viewBox="0 0 24 24"><line x1="3" y1="12" x2="9" y2="12"/><line x1="15" y1="12" x2="21" y2="12"/><line x1="9" y1="5" x2="9" y2="19"/><line x1="15" y1="5" x2="15" y2="19"/></svg>',
    b_prismcore: '<svg viewBox="0 0 24 24"><polygon points="12 2 20 7 20 17 12 22 4 17 4 7 12 2"/><circle cx="12" cy="12" r="3"/></svg>',
    b_chance: '<svg viewBox="0 0 24 24"><rect x="4" y="4" width="16" height="16" rx="2"/><circle cx="8.5" cy="8.5" r="1.2" fill="currentColor"/><circle cx="15.5" cy="8.5" r="1.2" fill="currentColor"/><circle cx="12" cy="12" r="1.2" fill="currentColor"/><circle cx="8.5" cy="15.5" r="1.2" fill="currentColor"/><circle cx="15.5" cy="15.5" r="1.2" fill="currentColor"/></svg>',
    b_fractal: '<svg viewBox="0 0 24 24"><rect x="4" y="4" width="16" height="16"/><rect x="8" y="8" width="8" height="8" transform="rotate(45 12 12)"/></svg>',
    b_idleverse: '<svg viewBox="0 0 24 24"><circle cx="9" cy="12" r="6"/><circle cx="15" cy="12" r="6"/></svg>',
    b_cortex: '<svg viewBox="0 0 24 24"><circle cx="12" cy="12" r="3"/><circle cx="5" cy="6" r="1.8"/><circle cx="19" cy="6" r="1.8"/><circle cx="5" cy="18" r="1.8"/><circle cx="19" cy="18" r="1.8"/><path d="M6.5 7.2 10 10M17.5 7.2 14 10M6.5 16.8 10 14M17.5 16.8 14 14"/></svg>',
    // Small monochrome hero glyphs for switcher & badges
    h_banana: '<svg viewBox="0 0 24 24"><path d="M16.5 5c1.5 2.5 1.5 6.8-.5 10.2-2.2 3.6-6.2 5.4-10.5 4.8-.8-.1-1-.8-.4-1.3 3.2-1.2 5.8-3.4 7.4-6.8 1.2-2.4 1.6-4.8 2-6.7.2-.7 1.4-.9 2-.2Z"/></svg>',
    h_rooster: '<svg viewBox="0 0 24 24"><path d="M9 8V5.5a1.5 1.5 0 0 1 3 0V6a1.5 1.5 0 0 1 3 0v2"/><path d="M8 10h8v6a4 4 0 0 1-8 0v-6Z"/><path d="M8 11 4.5 12.5 8 14M16 14l4-3-1 5-3 1"/></svg>',
    h_cat: '<svg viewBox="0 0 24 24"><path d="M5 14V6l4 3h6l4-3v8a6 6 0 0 1-14 0Z"/><circle cx="9.5" cy="13.5" r="0.9" fill="currentColor"/><circle cx="14.5" cy="13.5" r="0.9" fill="currentColor"/></svg>',
    h_peach: '<svg viewBox="0 0 24 24"><path d="M12 8C9.8 6.5 5 7.2 5 13c0 4.6 3.6 7.4 7 8 3.4-.6 7-3.4 7-8 0-5.8-4.8-6.5-7-5Z"/><path d="M12 8V4.5M12.5 6c1.5-2 3.8-2.2 5.5-1.2-.8 2-3 2.7-5.5 1.2Z"/></svg>',
  };

  window.CLICKER_DATA = {
    UI_ICONS,

    HERO_SVGS,
    HEROES,
    BUILDINGS,
    TIERS,
    UPGRADES,
    HEAVENLY_UPGRADES,
    SEASONS,
    ACHIEVEMENTS,
    MILK_TIERS,
  };
})();
