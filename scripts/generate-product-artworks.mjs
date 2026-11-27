import fs from 'node:fs'
import path from 'node:path'

const outDir = path.resolve('public/images')
fs.mkdirSync(outDir, { recursive: true })

function baseScene({
  id,
  bgTop,
  bgMid,
  bgBottom,
  pedestalTone = '#E5D3C3',
  accent = '#C68C62',
  floral = true,
  body,
}) {
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 800 960" width="800" height="960">
  <defs>
    <linearGradient id="bg-${id}" x1="0" y1="0" x2="0.9" y2="1">
      <stop offset="0%" stop-color="${bgTop}" />
      <stop offset="52%" stop-color="${bgMid}" />
      <stop offset="100%" stop-color="${bgBottom}" />
    </linearGradient>
    <linearGradient id="gold-${id}" x1="0" y1="0" x2="1" y2="0">
      <stop offset="0%" stop-color="#8A5230" />
      <stop offset="22%" stop-color="#D59467" />
      <stop offset="46%" stop-color="#FCE8D5" />
      <stop offset="72%" stop-color="#C87E4F" />
      <stop offset="100%" stop-color="#6F3E21" />
    </linearGradient>
    <linearGradient id="glassEdge-${id}" x1="0" y1="0" x2="1" y2="0">
      <stop offset="0%" stop-color="#FFFFFF" stop-opacity="0.82" />
      <stop offset="14%" stop-color="#FFFFFF" stop-opacity="0.22" />
      <stop offset="48%" stop-color="#FFFFFF" stop-opacity="0.04" />
      <stop offset="86%" stop-color="#FFFFFF" stop-opacity="0.18" />
      <stop offset="100%" stop-color="#FFFFFF" stop-opacity="0.72" />
    </linearGradient>
    <linearGradient id="pedestal-${id}" x1="0" y1="0" x2="1" y2="1">
      <stop offset="0%" stop-color="#FAF4EE" />
      <stop offset="60%" stop-color="${pedestalTone}" />
      <stop offset="100%" stop-color="#D4BCA8" />
    </linearGradient>
    <radialGradient id="halo-${id}" cx="50%" cy="44%" r="48%">
      <stop offset="0%" stop-color="#FFFDF9" stop-opacity="0.82" />
      <stop offset="58%" stop-color="${accent}" stop-opacity="0.14" />
      <stop offset="100%" stop-color="${accent}" stop-opacity="0" />
    </radialGradient>
    <linearGradient id="sunSlant-${id}" x1="0" y1="0" x2="1" y2="1">
      <stop offset="0%" stop-color="#FFFFFF" stop-opacity="0.34" />
      <stop offset="100%" stop-color="#FFFFFF" stop-opacity="0" />
    </linearGradient>
    <filter id="softShadow-${id}" x="-25%" y="-25%" width="150%" height="150%">
      <feGaussianBlur stdDeviation="16" />
    </filter>
    <filter id="botanicalBlur-${id}" x="-25%" y="-25%" width="150%" height="150%">
      <feGaussianBlur stdDeviation="10" />
    </filter>
  </defs>

  <!-- Rich Warm Editorial Backdrop -->
  <rect width="800" height="960" fill="url(#bg-${id})" />
  <circle cx="400" cy="420" r="370" fill="url(#halo-${id})" />

  <!-- Diagonal Sunlit Window Beams -->
  <polygon points="-80,0 240,0 640,960 280,960" fill="url(#sunSlant-${id})" />
  <polygon points="340,0 500,0 820,760 660,760" fill="url(#sunSlant-${id})" opacity="0.65" />

  <!-- Architectural Botanical Shadow Silhouette -->
  <g opacity="0.16" filter="url(#botanicalBlur-${id})" fill="#4B2E1C">
    <path d="M-40 100 Q190 210 290 500 Q160 390 -40 290 Z" />
    <path d="M120 -30 Q260 170 350 390 Q220 260 30 70 Z" />
    <ellipse cx="670" cy="180" rx="170" ry="44" transform="rotate(-28 670 180)" />
    <ellipse cx="700" cy="295" rx="140" ry="32" transform="rotate(-18 700 295)" />
  </g>

  ${
    floral
      ? `
  <!-- Delicate Botanical Cream Roses & Baby's Breath Sprig -->
  <g opacity="0.88">
    <path d="M120 742 C135 660, 165 600, 218 535" stroke="#8C674E" stroke-width="1.6" fill="none" opacity="0.55" />
    <circle cx="156" cy="602" r="7" fill="#FFF9F3" stroke="#C8A98E" stroke-width="1" />
    <circle cx="188" cy="564" r="6" fill="#FFF9F3" stroke="#C8A98E" stroke-width="1" />
    <circle cx="222" cy="534" r="8" fill="#FFF9F3" stroke="#C8A98E" stroke-width="1" />
    <circle cx="132" cy="645" r="5.5" fill="#FFF9F3" stroke="#C8A98E" stroke-width="1" />
    <g transform="translate(610, 682)">
      <circle cx="0" cy="0" r="68" fill="#ECD3C4" />
      <circle cx="-12" cy="-10" r="50" fill="#F6E5DA" />
      <circle cx="10" cy="-4" r="34" fill="#DFBCAE" />
      <path d="M-28 -6 Q0 -40 26 -8 Q10 26 -22 16 Z" fill="#FAF0E8" />
      <path d="M-12 -2 Q4 -20 18 -2 Q4 14 -12 -2 Z" fill="#D09F8D" />
    </g>
  </g>`
      : ''
  }

  <!-- Veined Travertine Plinth -->
  <path d="M68 742 L732 742 L772 792 L28 792 Z" fill="url(#pedestal-${id})" />
  <path d="M140 766 Q320 756 540 772 T720 764" stroke="#BFA58E" stroke-width="1.2" opacity="0.45" fill="none" />
  <rect x="28" y="792" width="744" height="168" fill="#D5BFA9" opacity="0.58" />
  <line x1="68" y1="742" x2="732" y2="742" stroke="#FFFFFF" stroke-opacity="0.8" stroke-width="2" />

  ${body}
</svg>`
}

function sparkle(cx, cy, r = 10, color = '#3A2417') {
  return `<path d="M${cx} ${cy - r} Q${cx + r * 0.14} ${cy - r * 0.14} ${cx + r} ${cy} Q${cx + r * 0.14} ${cy + r * 0.14} ${cx} ${cy + r} Q${cx - r * 0.14} ${cy + r * 0.14} ${cx - r} ${cy} Q${cx - r * 0.14} ${cy - r * 0.14} ${cx} ${cy - r} Z" fill="${color}" />`
}

function lisheLabel(cx, cy, subtitle = 'EAU DE PARFUM', dark = '#3A2417', w = 162, h = 118) {
  return `
    <rect x="${cx - w / 2}" y="${cy - h / 2}" width="${w}" height="${h}" rx="4" fill="#FCF7F2" fill-opacity="0.92" stroke="#CFA786" stroke-width="1.3" />
    <rect x="${cx - w / 2 + 5}" y="${cy - h / 2 + 5}" width="${w - 10}" height="${h - 10}" rx="2" fill="none" stroke="#E5CEB9" stroke-width="0.7" />
    ${sparkle(cx, cy - 31, 8, '#B5683C')}
    <text x="${cx}" y="${cy + 4}" text-anchor="middle" font-family="Georgia, 'Times New Roman', serif" font-size="31" letter-spacing="4" fill="${dark}">LISHÉ</text>
    <text x="${cx}" y="${cy + 23}" text-anchor="middle" font-family="'Helvetica Neue', Arial, sans-serif" font-size="8.5" letter-spacing="3.4" fill="${dark}" opacity="0.85">BEAUTY CO.</text>
    <line x1="${cx - 34}" y1="${cy + 32}" x2="${cx + 34}" y2="${cy + 32}" stroke="#B5683C" stroke-width="0.9" />
    <text x="${cx}" y="${cy + 45}" text-anchor="middle" font-family="'Helvetica Neue', Arial, sans-serif" font-size="7.5" letter-spacing="2.2" fill="#63422F">${subtitle}</text>
  `
}

const files = {
  'velvet-rose-edp.svg': baseScene({
    id: 'vrose',
    bgTop: '#F8EFE7',
    bgMid: '#EEDDCF',
    bgBottom: '#DEC5B0',
    accent: '#D59583',
    body: `
      <ellipse cx="400" cy="758" rx="176" ry="22" fill="#3A2417" opacity="0.24" filter="url(#softShadow-vrose)" />
      <!-- Thick crystal bottom & sides -->
      <rect x="256" y="344" width="288" height="408" rx="20" fill="#FFF8F1" fill-opacity="0.48" stroke="#FFFFFF" stroke-opacity="0.88" stroke-width="2.5" />
      <!-- Champagne-rose fragrance liquid -->
      <rect x="274" y="374" width="252" height="340" rx="12" fill="#D99B84" fill-opacity="0.58" />
      <ellipse cx="400" cy="376" rx="124" ry="8" fill="#FBE5D8" fill-opacity="0.65" />
      <rect x="256" y="344" width="288" height="408" rx="20" fill="url(#glassEdge-vrose)" />
      <rect x="288" y="362" width="16" height="364" rx="7" fill="#FFFFFF" opacity="0.38" />
      <line x1="400" y1="344" x2="408" y2="712" stroke="#FFFFFF" stroke-opacity="0.5" stroke-width="3" />
      <!-- Copper-gold brushed cap -->
      <rect x="356" y="308" width="88" height="36" rx="4" fill="url(#gold-vrose)" />
      <rect x="334" y="200" width="132" height="108" rx="8" fill="url(#gold-vrose)" />
      <rect x="334" y="200" width="132" height="10" rx="4" fill="#FFF3E6" opacity="0.55" />
      ${lisheLabel(400, 548, 'VELVET ROSE EDP')}
    `,
  }),

  'amber-silk-extrait.svg': baseScene({
    id: 'amber',
    bgTop: '#F6E8DA',
    bgMid: '#EAD2BC',
    bgBottom: '#D6B497',
    accent: '#C9874C',
    body: `
      <ellipse cx="400" cy="758" rx="170" ry="22" fill="#3A2417" opacity="0.25" filter="url(#softShadow-amber)" />
      <path d="M68 740 Q260 660 440 722 T732 692 L732 742 L68 742 Z" fill="#F4E6D9" opacity="0.72" />
      <polygon points="280,375 314,340 486,340 520,375 520,726 486,752 314,752 280,726" fill="#FAF0E6" fill-opacity="0.48" stroke="#FFFFFF" stroke-opacity="0.85" stroke-width="2" />
      <polygon points="296,390 322,364 478,364 504,390 504,708 478,728 322,728 296,708" fill="#C97E44" fill-opacity="0.64" />
      <polygon points="280,375 314,340 486,340 520,375 520,726 486,752 314,752 280,726" fill="url(#glassEdge-amber)" />
      <rect x="308" y="368" width="16" height="340" rx="6" fill="#FFFFFF" opacity="0.34" />
      <rect x="364" y="306" width="72" height="34" fill="url(#gold-amber)" />
      <polygon points="340,198 460,198 448,306 352,306" fill="url(#gold-amber)" />
      ${lisheLabel(400, 545, 'AMBER SILK EXTRAIT')}
    `,
  }),

  'ivory-oud-reserve.svg': baseScene({
    id: 'ivory',
    bgTop: '#F3EAE1',
    bgMid: '#E4D3C3',
    bgBottom: '#CEB8A3',
    accent: '#9E7351',
    body: `
      <ellipse cx="400" cy="758" rx="154" ry="20" fill="#3A2417" opacity="0.24" filter="url(#softShadow-ivory)" />
      <rect x="290" y="320" width="220" height="432" rx="28" fill="#FAF4EE" stroke="#FFFFFF" stroke-width="2.5" />
      <rect x="306" y="346" width="188" height="378" rx="20" fill="#D8C2AE" fill-opacity="0.54" />
      <rect x="290" y="320" width="220" height="432" rx="28" fill="url(#glassEdge-ivory)" />
      <rect x="362" y="284" width="76" height="36" fill="url(#gold-ivory)" />
      <rect x="334" y="186" width="132" height="98" rx="14" fill="#3F281A" />
      <rect x="334" y="266" width="132" height="18" fill="url(#gold-ivory)" />
      ${lisheLabel(400, 520, 'IVORY OUD RESERVE', '#3A2417', 166, 120)}
    `,
  }),

  'fleur-blanche-mist.svg': baseScene({
    id: 'fleur',
    bgTop: '#FAF3EC',
    bgMid: '#EFE0D3',
    bgBottom: '#DFC7B4',
    accent: '#E0ADA0',
    body: `
      <ellipse cx="400" cy="758" rx="158" ry="20" fill="#3A2417" opacity="0.2" filter="url(#softShadow-fleur)" />
      <path d="M274 470 Q274 338 400 338 Q526 338 526 470 L526 725 Q526 752 498 752 L302 752 Q274 752 274 725 Z" fill="#FFF9F5" fill-opacity="0.58" stroke="#FFFFFF" stroke-width="2.5" />
      <path d="M292 480 Q292 372 400 372 Q508 372 508 480 L508 712 Q508 730 488 730 L312 730 Q292 730 292 712 Z" fill="#E6B9AD" fill-opacity="0.58" />
      <rect x="368" y="302" width="64" height="36" fill="url(#gold-fleur)" />
      <circle cx="400" cy="244" r="56" fill="url(#gold-fleur)" />
      <ellipse cx="384" cy="226" rx="18" ry="11" fill="#FFF8F0" opacity="0.55" />
      ${lisheLabel(400, 560, 'FLEUR BLANCHE EDP')}
    `,
  }),

  'discovery-coffret.svg': baseScene({
    id: 'coffret',
    bgTop: '#F7EDE3',
    bgMid: '#EAD7C5',
    bgBottom: '#D8BEA8',
    accent: '#C68C62',
    body: `
      <ellipse cx="400" cy="758" rx="240" ry="22" fill="#3A2417" opacity="0.24" filter="url(#softShadow-coffret)" />
      <rect x="160" y="470" width="480" height="282" rx="14" fill="#EFE0D2" stroke="#D1B299" stroke-width="2" />
      <rect x="178" y="488" width="444" height="246" rx="8" fill="#FAF4EE" />
      ${[238, 345, 455, 562]
        .map((x, i) => {
          const tints = ['#D99B84', '#C97E44', '#D8C2AE', '#E6B9AD']
          return `
          <rect x="${x - 32}" y="308" width="64" height="192" rx="8" fill="#FFF9F4" fill-opacity="0.76" stroke="#FFFFFF" stroke-width="1.5" />
          <rect x="${x - 24}" y="332" width="48" height="152" rx="4" fill="${tints[i]}" fill-opacity="0.7" />
          <rect x="${x - 16}" y="252" width="32" height="56" rx="4" fill="url(#gold-coffret)" />
          <text x="${x}" y="422" text-anchor="middle" font-family="Georgia, serif" font-size="11" letter-spacing="1.5" fill="#3A2417">LISHÉ</text>
        `
        })
        .join('')}
      ${sparkle(400, 565, 10, '#B5683C')}
      <text x="400" y="616" text-anchor="middle" font-family="Georgia, serif" font-size="38" letter-spacing="6" fill="#3A2417">LISHÉ</text>
      <text x="400" y="642" text-anchor="middle" font-family="'Helvetica Neue', Arial, sans-serif" font-size="11" letter-spacing="4" fill="#63422F">DISCOVERY COFFRET • 4 × 15 ML</text>
      <rect x="330" y="668" width="140" height="3" fill="url(#gold-coffret)" />
    `,
  }),

  'rosewater-cream.svg': baseScene({
    id: 'cream',
    bgTop: '#F9F0E8',
    bgMid: '#ECDBCC',
    bgBottom: '#DCC3AE',
    accent: '#DBAE9F',
    body: `
      <ellipse cx="400" cy="758" rx="198" ry="22" fill="#3A2417" opacity="0.22" filter="url(#softShadow-cream)" />
      <rect x="224" y="458" width="352" height="292" rx="32" fill="#FCF5EE" stroke="#FFFFFF" stroke-width="2.5" />
      <rect x="242" y="476" width="316" height="248" rx="22" fill="#EBD4C2" fill-opacity="0.68" />
      <rect x="224" y="458" width="352" height="292" rx="32" fill="url(#glassEdge-cream)" />
      <rect x="234" y="366" width="332" height="92" rx="14" fill="url(#gold-cream)" />
      <rect x="234" y="366" width="332" height="12" rx="6" fill="#FFF7EE" opacity="0.55" />
      ${lisheLabel(400, 608, 'ROSEWATER CRÈME', '#3A2417', 194, 118)}
    `,
  }),

  'radiance-serum.svg': baseScene({
    id: 'serum',
    bgTop: '#F7EDE3',
    bgMid: '#E9D6C3',
    bgBottom: '#D6BBA3',
    accent: '#D28E56',
    body: `
      <ellipse cx="400" cy="758" rx="148" ry="20" fill="#3A2417" opacity="0.24" filter="url(#softShadow-serum)" />
      <rect x="292" y="388" width="216" height="364" rx="38" fill="#FAF2EA" fill-opacity="0.6" stroke="#FFFFFF" stroke-width="2.5" />
      <rect x="308" y="418" width="184" height="314" rx="28" fill="#D59258" fill-opacity="0.64" />
      <rect x="292" y="388" width="216" height="364" rx="38" fill="url(#glassEdge-serum)" />
      <rect x="352" y="328" width="96" height="60" rx="8" fill="url(#gold-serum)" />
      <path d="M372 215 Q372 182 400 182 Q428 182 428 215 L436 328 L364 328 Z" fill="#F4E6D9" stroke="#CFA786" stroke-width="1.5" />
      ${lisheLabel(400, 578, 'RADIANCE SERUM', '#3A2417', 158, 112)}
    `,
  }),

  'silk-hair-mist.svg': baseScene({
    id: 'hair',
    bgTop: '#F8F0E8',
    bgMid: '#EBDBC9',
    bgBottom: '#DAC1AC',
    accent: '#C89B72',
    body: `
      <ellipse cx="400" cy="758" rx="166" ry="20" fill="#3A2417" opacity="0.22" filter="url(#softShadow-hair)" />
      <rect x="302" y="290" width="196" height="462" rx="32" fill="#FAF3EB" fill-opacity="0.56" stroke="#FFFFFF" stroke-width="2.5" />
      <rect x="316" y="320" width="168" height="412" rx="24" fill="#DFB89D" fill-opacity="0.56" />
      <rect x="302" y="290" width="196" height="462" rx="32" fill="url(#glassEdge-hair)" />
      <rect x="362" y="248" width="76" height="42" fill="url(#gold-hair)" />
      <rect x="348" y="156" width="104" height="92" rx="10" fill="url(#gold-hair)" />
      ${lisheLabel(400, 535, 'SILK HAIR MIST', '#3A2417', 156, 116)}
    `,
  }),

  'nectar-body-lotion.svg': baseScene({
    id: 'body',
    bgTop: '#F7EDE3',
    bgMid: '#EAD7C5',
    bgBottom: '#D8BEA8',
    accent: '#CE9B72',
    body: `
      <ellipse cx="400" cy="758" rx="174" ry="22" fill="#3A2417" opacity="0.24" filter="url(#softShadow-body)" />
      <rect x="276" y="330" width="248" height="422" rx="36" fill="#FAF3ED" fill-opacity="0.68" stroke="#FFFFFF" stroke-width="2.5" />
      <rect x="292" y="360" width="216" height="372" rx="26" fill="#ECD7C4" fill-opacity="0.9" />
      <rect x="276" y="330" width="248" height="422" rx="36" fill="url(#glassEdge-body)" />
      <rect x="366" y="282" width="68" height="48" rx="4" fill="url(#gold-body)" />
      <rect x="382" y="232" width="36" height="50" fill="url(#gold-body)" />
      <path d="M370 202 L442 202 Q458 202 458 220 L458 232 L370 232 Z" fill="url(#gold-body)" />
      <path d="M442 215 L506 230 L500 246 L442 232 Z" fill="url(#gold-body)" />
      ${lisheLabel(400, 548, 'NECTAR BODY LOTION', '#3A2417', 178, 118)}
    `,
  }),

  'satin-lip-veil.svg': baseScene({
    id: 'makeup',
    bgTop: '#F8EDE4',
    bgMid: '#EAD7C7',
    bgBottom: '#D9C0AC',
    accent: '#C98377',
    body: `
      <ellipse cx="400" cy="758" rx="194" ry="20" fill="#3A2417" opacity="0.24" filter="url(#softShadow-makeup)" />
      <circle cx="490" cy="562" r="158" fill="url(#gold-makeup)" />
      <circle cx="490" cy="562" r="142" fill="#F6E6DC" />
      ${sparkle(490, 520, 9, '#B5683C')}
      <text x="490" y="566" text-anchor="middle" font-family="Georgia, serif" font-size="28" letter-spacing="4" fill="#3A2417">LISHÉ</text>
      <text x="490" y="590" text-anchor="middle" font-family="'Helvetica Neue', Arial, sans-serif" font-size="9" letter-spacing="3" fill="#63422F">LUMIÈRE BLUSH</text>
      <rect x="230" y="486" width="124" height="266" rx="12" fill="url(#gold-makeup)" />
      <rect x="242" y="410" width="100" height="76" rx="4" fill="#E8D2BF" />
      <path d="M254 410 L254 316 Q292 262 330 316 L330 410 Z" fill="#C2726A" />
      <ellipse cx="292" cy="316" rx="34" ry="24" transform="rotate(-18 292 316)" fill="#DB8F86" />
      <text x="292" y="630" text-anchor="middle" font-family="Georgia, serif" font-size="22" letter-spacing="3" fill="#3A2417">LISHÉ</text>
      <text x="292" y="652" text-anchor="middle" font-family="'Helvetica Neue', Arial, sans-serif" font-size="8" letter-spacing="2.5" fill="#4A2F1F">SATIN LIP VEIL</text>
    `,
  }),
}

for (const [name, svg] of Object.entries(files)) {
  fs.writeFileSync(path.join(outDir, name), svg, 'utf8')
}

console.log(`Updated ${Object.keys(files).length} LISHÉ illustrated studio artworks`)
