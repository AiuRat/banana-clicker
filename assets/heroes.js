(function () {
  'use strict';

  // ===================== HEROES (Banana, Rooster, Cat, Peach) =====================
  const HERO_SVGS = {
    banana: `
      <svg class="hero-svg hero-svg-banana" viewBox="0 0 260 260" fill="none" xmlns="http://www.w3.org/2000/svg">
        <defs>
          <linearGradient id="bnBody" x1="48" y1="204" x2="188" y2="42" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stop-color="#D97706" />
            <stop offset="16%" stop-color="#F59E0B" />
            <stop offset="40%" stop-color="#FACC15" />
            <stop offset="72%" stop-color="#FDE047" />
            <stop offset="90%" stop-color="#FEF08A" />
            <stop offset="100%" stop-color="#A3B92A" />
          </linearGradient>
          <linearGradient id="bnShade" x1="72" y1="208" x2="206" y2="86" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stop-color="#92400E" stop-opacity="0.62" />
            <stop offset="45%" stop-color="#B45309" stop-opacity="0.34" />
            <stop offset="100%" stop-color="#713F12" stop-opacity="0.32" />
          </linearGradient>
          <linearGradient id="bnShine" x1="70" y1="184" x2="176" y2="56" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stop-color="#FFFBEB" stop-opacity="0.14" />
            <stop offset="46%" stop-color="#FEF9C3" stop-opacity="0.78" />
            <stop offset="80%" stop-color="#FFFFFF" stop-opacity="0.94" />
            <stop offset="100%" stop-color="#FFFFFF" stop-opacity="0.2" />
          </linearGradient>
          <linearGradient id="bnStem" x1="172" y1="54" x2="198" y2="22" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stop-color="#84CC16" />
            <stop offset="30%" stop-color="#78350F" />
            <stop offset="100%" stop-color="#3B1D08" />
          </linearGradient>
          <radialGradient id="bnTip" cx="50%" cy="50%" r="55%">
            <stop offset="0%" stop-color="#5C2D0C" />
            <stop offset="100%" stop-color="#271204" />
          </radialGradient>
        </defs>
        <path d="M167 48 C170 39 175 28 182 21 C186 18 192 18 196 22 C199 25 198 30 195 33 C189 39 186 45 183 52 Z"
              fill="url(#bnStem)" stroke="#3B1D08" stroke-width="2" stroke-linejoin="round" />
        <ellipse cx="190" cy="24" rx="6.5" ry="4" transform="rotate(36 190 24)" fill="#9A5B25" stroke="#3B1D08" stroke-width="1.2" />
        <path d="M180 48 C196 62 206 90 198 126 C188 172 146 208 78 214 C54 216 32 210 29 199 C26 188 38 178 54 175 C106 165 144 134 158 88 C164 68 164 52 170 46 C173 43 177 45 180 48 Z"
              fill="url(#bnBody)" stroke="#78350F" stroke-width="2.4" stroke-linejoin="round" />
        <path d="M188 64 C200 81 204 104 196 132 C185 174 144 206 79 213 C58 215 41 212 34 206 C48 207 69 204 92 197 C146 181 182 144 189 96 C191 84 190 73 188 64 Z"
              fill="url(#bnShade)" />
        <path d="M174 52 C181 80 174 126 142 162 C114 193 74 203 38 201"
              stroke="#B45309" stroke-opacity="0.42" stroke-width="3.2" stroke-linecap="round" />
        <path d="M170 59 C174 84 166 120 137 154 C113 181 82 193 58 195 C85 187 112 172 134 145 C156 118 167 86 170 59 Z"
              fill="url(#bnShine)" />
        <ellipse cx="145" cy="148" rx="2.4" ry="1.4" transform="rotate(-38 145 148)" fill="#92400E" opacity="0.38" />
        <ellipse cx="132" cy="164" rx="1.8" ry="1.1" transform="rotate(-25 132 164)" fill="#78350F" opacity="0.34" />
        <ellipse cx="96" cy="186" rx="2.1" ry="1.2" transform="rotate(-14 96 186)" fill="#92400E" opacity="0.32" />
        <path d="M31 196 C25 196 20 199 21 204 C22 208 28 210 34 207 C37 205 36 197 31 196 Z"
              fill="url(#bnTip)" stroke="#1C0C02" stroke-width="1.2" stroke-linejoin="round" />
        <path class="sparkle s1" d="M68 72 L72 82 L82 86 L72 90 L68 100 L64 90 L54 86 L64 82 Z" fill="#FEF08A" />
        <path class="sparkle s2" d="M212 152 L215 159 L222 162 L215 165 L212 172 L209 165 L202 162 L209 159 Z" fill="#BAE6FD" />
        <circle class="sparkle s3" cx="102" cy="52" r="3.4" fill="#E9D5FF" />
        <circle class="sparkle s4" cx="216" cy="96" r="3" fill="#FDE047" />
        <circle class="sparkle s5" cx="144" cy="216" r="3.2" fill="#7DD3FC" />
      </svg>`,

    rooster: `
      <svg class="hero-svg hero-svg-rooster" viewBox="0 0 260 260" fill="none" xmlns="http://www.w3.org/2000/svg">
        <defs>
          <linearGradient id="rtComb" x1="115" y1="24" x2="145" y2="86" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stop-color="#FB7185" />
            <stop offset="48%" stop-color="#EF4444" />
            <stop offset="100%" stop-color="#991B1B" />
          </linearGradient>
          <linearGradient id="rtBody" x1="66" y1="88" x2="188" y2="210" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stop-color="#FEF9C3" />
            <stop offset="45%" stop-color="#FDE68A" />
            <stop offset="100%" stop-color="#D97706" />
          </linearGradient>
          <linearGradient id="rtTail" x1="34" y1="78" x2="94" y2="178" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stop-color="#22D3EE" />
            <stop offset="45%" stop-color="#0284C7" />
            <stop offset="100%" stop-color="#1E1B4B" />
          </linearGradient>
          <linearGradient id="rtWing" x1="94" y1="126" x2="164" y2="190" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stop-color="#F97316" />
            <stop offset="55%" stop-color="#EA580C" />
            <stop offset="100%" stop-color="#9A3412" />
          </linearGradient>
          <linearGradient id="rtBeak" x1="176" y1="90" x2="216" y2="112" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stop-color="#FDE047" />
            <stop offset="100%" stop-color="#D97706" />
          </linearGradient>
        </defs>
        <!-- Legs -->
        <path d="M126 198 L120 226 M120 226 L108 232 M120 226 L124 235 M120 226 L133 231"
              stroke="#F59E0B" stroke-width="6.5" stroke-linecap="round" stroke-linejoin="round" />
        <path d="M150 198 L156 226 M156 226 L144 232 M156 226 L160 235 M156 226 L170 231"
              stroke="#F59E0B" stroke-width="6.5" stroke-linecap="round" stroke-linejoin="round" />
        <!-- Tail feathers -->
        <path d="M90 156 C62 146 38 116 42 84 C54 96 72 108 86 126 Z" fill="#14B8A6" stroke="#0F172A" stroke-width="2" />
        <path d="M88 158 C48 148 26 126 24 98 C44 106 66 118 82 140 Z" fill="url(#rtTail)" stroke="#0F172A" stroke-width="2" />
        <path d="M86 168 C52 172 30 156 22 132 C42 134 62 140 84 156 Z" fill="#38BDF8" stroke="#0F172A" stroke-width="2" />
        <!-- Comb -->
        <path d="M114 78 C108 58 116 42 128 48 C132 30 148 26 154 44 C166 34 178 46 172 64 C168 74 156 80 146 82 Z"
              fill="url(#rtComb)" stroke="#7F1D1D" stroke-width="2.2" stroke-linejoin="round" />
        <!-- Body -->
        <path d="M84 142 C82 112 102 82 138 78 C166 75 186 92 188 122 C192 162 174 202 136 206 C100 210 74 184 84 142 Z"
              fill="url(#rtBody)" stroke="#78350F" stroke-width="2.4" stroke-linejoin="round" />
        <!-- Chest shine -->
        <ellipse cx="146" cy="146" rx="28" ry="42" transform="rotate(-12 146 146)" fill="#FFFBEB" opacity="0.52" />
        <!-- Neck ruff -->
        <path d="M118 118 L128 134 L140 120 L150 136 L162 120 L172 134 L182 118"
              stroke="#EA580C" stroke-width="3.2" stroke-linecap="round" stroke-linejoin="round" opacity="0.55" />
        <!-- Wing -->
        <path d="M98 134 C118 122 148 130 156 156 C162 174 144 190 122 186 C98 182 86 156 98 134 Z"
              fill="url(#rtWing)" stroke="#7C2D12" stroke-width="2.2" stroke-linejoin="round" />
        <path d="M106 148 C122 152 136 158 148 168 M104 162 C118 166 130 172 140 180"
              stroke="#FED7AA" stroke-width="2.6" stroke-linecap="round" opacity="0.7" />
        <!-- Beak -->
        <path d="M182 96 L218 106 L184 120 Z" fill="url(#rtBeak)" stroke="#78350F" stroke-width="2.2" stroke-linejoin="round" />
        <!-- Wattle -->
        <path d="M178 118 C176 132 186 140 192 132 C196 126 192 116 184 116 Z" fill="url(#rtComb)" stroke="#7F1D1D" stroke-width="1.8" />
        <!-- Eye -->
        <circle cx="164" cy="96" r="10.5" fill="#FFFFFF" stroke="#451A03" stroke-width="2" />
        <circle cx="167" cy="96" r="5" fill="#1E1B4B" />
        <circle cx="169" cy="93.5" r="1.9" fill="#FFFFFF" />
        <!-- Eyebrow flair -->
        <path d="M154 83 L172 86" stroke="#78350F" stroke-width="3" stroke-linecap="round" />
        <!-- Sparkles -->
        <path class="sparkle s1" d="M210 68 L214 76 L222 80 L214 84 L210 92 L206 84 L198 80 L206 76 Z" fill="#FDE047" />
        <path class="sparkle s2" d="M62 56 L65 62 L71 65 L65 68 L62 74 L59 68 L53 65 L59 62 Z" fill="#FDA4AF" />
        <circle class="sparkle s3" cx="206" cy="176" r="3.4" fill="#FB923C" />
        <circle class="sparkle s4" cx="84" cy="202" r="3" fill="#67E8F9" />
      </svg>`,

    cat: `
      <svg class="hero-svg hero-svg-cat" viewBox="0 0 260 260" fill="none" xmlns="http://www.w3.org/2000/svg">
        <defs>
          <linearGradient id="ctFur" x1="60" y1="48" x2="200" y2="218" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stop-color="#F5F3FF" />
            <stop offset="48%" stop-color="#DDD6FE" />
            <stop offset="100%" stop-color="#8B5CF6" />
          </linearGradient>
          <linearGradient id="ctEar" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stop-color="#F9A8D4" />
            <stop offset="100%" stop-color="#EC4899" />
          </linearGradient>
          <linearGradient id="ctCollar" x1="80" y1="194" x2="180" y2="194" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stop-color="#38BDF8" />
            <stop offset="100%" stop-color="#E879F9" />
          </linearGradient>
          <radialGradient id="ctBlush" cx="50%" cy="50%" r="50%">
            <stop offset="0%" stop-color="#F472B6" stop-opacity="0.72" />
            <stop offset="100%" stop-color="#F472B6" stop-opacity="0" />
          </radialGradient>
        </defs>
        <!-- Left & right ears -->
        <path d="M72 114 L58 44 C57 38 64 35 69 39 L116 74 Z" fill="url(#ctFur)" stroke="#4C1D95" stroke-width="2.6" stroke-linejoin="round" />
        <path d="M78 100 L68 54 L106 80 Z" fill="url(#ctEar)" />
        <path d="M188 114 L202 44 C203 38 196 35 191 39 L144 74 Z" fill="url(#ctFur)" stroke="#4C1D95" stroke-width="2.6" stroke-linejoin="round" />
        <path d="M182 100 L192 54 L154 80 Z" fill="url(#ctEar)" />
        <!-- Fluffy head -->
        <path d="M130 68 C178 68 212 102 212 142 C212 184 176 208 130 208 C84 208 48 184 48 142 C48 102 82 68 130 68 Z"
              fill="url(#ctFur)" stroke="#4C1D95" stroke-width="2.6" />
        <!-- Forehead stripes -->
        <path d="M116 76 L112 96 M130 72 L130 98 M144 76 L148 96" stroke="#7C3AED" stroke-width="5.5" stroke-linecap="round" opacity="0.45" />
        <!-- Glossy highlight -->
        <ellipse cx="104" cy="96" rx="22" ry="10" transform="rotate(-18 104 96)" fill="#FFFFFF" opacity="0.45" />
        <!-- Collar & bell -->
        <path d="M84 198 C108 216 152 216 176 198 C172 214 152 222 130 222 C108 222 88 214 84 198 Z"
              fill="url(#ctCollar)" stroke="#312E81" stroke-width="2" />
        <circle cx="130" cy="218" r="10" fill="#FDE047" stroke="#92400E" stroke-width="2" />
        <circle cx="130" cy="219" r="2.6" fill="#78350F" />
        <!-- Cheeks -->
        <ellipse cx="82" cy="154" rx="18" ry="11" fill="url(#ctBlush)" />
        <ellipse cx="178" cy="154" rx="18" ry="11" fill="url(#ctBlush)" />
        <!-- Eyes -->
        <ellipse cx="96" cy="134" rx="14" ry="16" fill="#1E1B4B" />
        <ellipse cx="164" cy="134" rx="14" ry="16" fill="#1E1B4B" />
        <circle cx="91" cy="127" r="5" fill="#FFFFFF" />
        <circle cx="101" cy="141" r="2.4" fill="#67E8F9" />
        <circle cx="159" cy="127" r="5" fill="#FFFFFF" />
        <circle cx="169" cy="141" r="2.4" fill="#67E8F9" />
        <!-- Nose & mouth -->
        <path d="M123 151 C123 147 137 147 137 151 C137 156 130 160 130 160 C130 160 123 156 123 151 Z" fill="#F472B6" stroke="#9D174D" stroke-width="1.2" />
        <path d="M114 166 Q122 174 130 164 Q138 174 146 166" stroke="#4C1D95" stroke-width="3" stroke-linecap="round" fill="none" />
        <!-- Whiskers -->
        <path d="M36 144 L70 148 M34 160 L68 156 M224 144 L190 148 M226 160 L192 156"
              stroke="#C4B5FD" stroke-width="2.6" stroke-linecap="round" />
        <!-- Sparkles -->
        <path class="sparkle s1" d="M50 84 L53 91 L60 94 L53 97 L50 104 L47 97 L40 94 L47 91 Z" fill="#F9A8D4" />
        <path class="sparkle s2" d="M214 96 L217 103 L224 106 L217 109 L214 116 L211 109 L204 106 L211 103 Z" fill="#7DD3FC" />
        <circle class="sparkle s3" cx="204" cy="186" r="3.4" fill="#FDE047" />
        <circle class="sparkle s4" cx="58" cy="192" r="3.2" fill="#E879F9" />
      </svg>`,

    peach: `
      <svg class="hero-svg hero-svg-peach" viewBox="0 0 260 260" fill="none" xmlns="http://www.w3.org/2000/svg">
        <defs>
          <radialGradient id="pcBody" cx="38%" cy="32%" r="68%">
            <stop offset="0%" stop-color="#FEF08A" />
            <stop offset="30%" stop-color="#FDBA74" />
            <stop offset="68%" stop-color="#FB7185" />
            <stop offset="100%" stop-color="#BE123C" />
          </radialGradient>
          <radialGradient id="pcRight" cx="52%" cy="38%" r="66%">
            <stop offset="0%" stop-color="#FED7AA" />
            <stop offset="40%" stop-color="#FB923C" />
            <stop offset="82%" stop-color="#F43F5E" />
            <stop offset="100%" stop-color="#9F1239" />
          </radialGradient>
          <linearGradient id="pcLeaf" x1="128" y1="36" x2="196" y2="74" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stop-color="#86EFAC" />
            <stop offset="55%" stop-color="#22C55E" />
            <stop offset="100%" stop-color="#15803D" />
          </linearGradient>
          <linearGradient id="pcShine" x1="66" y1="90" x2="120" y2="152" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stop-color="#FFFFFF" stop-opacity="0.88" />
            <stop offset="100%" stop-color="#FFFFFF" stop-opacity="0" />
          </linearGradient>
        </defs>
        <!-- Stem -->
        <path d="M128 74 C126 52 132 34 142 24" stroke="#78350F" stroke-width="7.5" stroke-linecap="round" />
        <!-- Leaves -->
        <path d="M132 58 C156 26 196 32 204 58 C180 76 148 76 132 58 Z"
              fill="url(#pcLeaf)" stroke="#14532D" stroke-width="2.2" stroke-linejoin="round" />
        <path d="M140 56 C160 48 178 48 194 54" stroke="#DCFCE7" stroke-width="2" stroke-linecap="round" opacity="0.7" />
        <path d="M126 60 C104 38 74 42 66 64 C84 78 108 78 126 60 Z"
              fill="url(#pcLeaf)" stroke="#14532D" stroke-width="2" stroke-linejoin="round" />
        <!-- Main plump double-lobe peach -->
        <path d="M130 82 C104 58 46 72 44 132 C42 184 94 218 130 226 C166 218 218 184 216 132 C214 72 156 58 130 82 Z"
              fill="url(#pcBody)" stroke="#881337" stroke-width="2.4" stroke-linejoin="round" />
        <!-- Right lobe depth -->
        <path d="M130 82 C156 58 214 72 216 132 C218 184 166 218 130 226 C140 184 142 128 130 82 Z"
              fill="url(#pcRight)" opacity="0.62" />
        <!-- Soft cleft crease -->
        <path d="M130 82 C118 112 120 156 130 222" stroke="#9F1239" stroke-opacity="0.46" stroke-width="3.6" stroke-linecap="round" />
        <!-- Glossy dew highlight -->
        <ellipse cx="86" cy="118" rx="18" ry="30" transform="rotate(24 86 118)" fill="url(#pcShine)" />
        <circle cx="104" cy="94" r="5" fill="#FFFFFF" opacity="0.75" />
        <!-- Soft velvet blush dots -->
        <circle cx="164" cy="144" r="2.2" fill="#FFF1F2" opacity="0.45" />
        <circle cx="176" cy="160" r="1.8" fill="#FFF1F2" opacity="0.38" />
        <circle cx="80" cy="168" r="2" fill="#FEF08A" opacity="0.38" />
        <!-- Dew drop -->
        <path d="M188 124 C194 134 196 142 189 146 C182 146 180 136 188 124 Z" fill="#BAE6FD" opacity="0.88" />
        <circle cx="187" cy="136" r="1.6" fill="#FFFFFF" />
        <!-- Sparkles -->
        <path class="sparkle s1" d="M56 102 L59 109 L66 112 L59 115 L56 122 L53 115 L46 112 L53 109 Z" fill="#FEF08A" />
        <path class="sparkle s2" d="M210 88 L213 95 L220 98 L213 101 L210 108 L207 101 L200 98 L207 95 Z" fill="#FECDD3" />
        <circle class="sparkle s3" cx="62" cy="196" r="3.4" fill="#FDBA74" />
        <circle class="sparkle s4" cx="198" cy="198" r="3" fill="#7DD3FC" />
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
        bg1: '#fff7d6', bg2: '#ffe794', bg3: '#d8f3ff',
        accentA: '#7c3aed', accentB: '#0284c7', accentC: '#f59e0b',
        halo: 'rgba(250,204,21,0.52)', halo2: 'rgba(56,189,248,0.28)',
        countGrad: 'linear-gradient(180deg, #2e1065 0%, #6d28d9 62%, #0369a1 100%)',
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
        bg1: '#fff0e6', bg2: '#ffd4bc', bg3: '#ffebb0',
        accentA: '#e11d48', accentB: '#ea580c', accentC: '#f59e0b',
        halo: 'rgba(251,113,133,0.44)', halo2: 'rgba(251,146,60,0.34)',
        countGrad: 'linear-gradient(180deg, #4c0519 0%, #be123c 60%, #c2410c 100%)',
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
        bg1: '#f4eeff', bg2: '#e2d2ff', bg3: '#d8f6ff',
        accentA: '#9333ea', accentB: '#db2777', accentC: '#0891b2',
        halo: 'rgba(192,132,252,0.46)', halo2: 'rgba(244,114,182,0.28)',
        countGrad: 'linear-gradient(180deg, #3b0764 0%, #7e22ce 55%, #be185d 100%)',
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
        bg1: '#fff1f3', bg2: '#ffd5dd', bg3: '#ffedc2',
        accentA: '#db2777', accentB: '#ea580c', accentC: '#16a34a',
        halo: 'rgba(251,113,133,0.42)', halo2: 'rgba(253,186,116,0.34)',
        countGrad: 'linear-gradient(180deg, #500724 0%, #be185d 56%, #c2410c 100%)',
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
    { min: 0,  c1: 'rgba(255,253,245,0.84)', c2: 'rgba(254,240,138,0.52)', name: 'Сливочное' },
    { min: 8,  c1: 'rgba(186,230,253,0.72)', c2: 'rgba(196,181,253,0.52)', name: 'Небесное' },
    { min: 16, c1: 'rgba(251,207,232,0.72)', c2: 'rgba(244,114,182,0.40)', name: 'Ягодное' },
    { min: 26, c1: 'rgba(254,215,170,0.76)', c2: 'rgba(251,191,36,0.44)',  name: 'Карамельное' },
    { min: 38, c1: 'rgba(167,243,208,0.72)', c2: 'rgba(125,211,252,0.50)', name: 'Праздничное' },
  ];

  window.CLICKER_DATA = {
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
