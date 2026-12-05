// Sanoat qurilmalarining harakatlanuvchi rasmlari (SVG, CSS animatsiya). Faqat shu sayt uchun chizilgan,
// hech qaysi ishlab chiqaruvchining logotipi yoki aniq modeli yo'q: umumiy modulli PLC, optik sensor, HMI, poka-yoke stendi.
// Rang va harakat style.css dagi .dv-* sinflarida; prefers-reduced-motion da harakat to'xtaydi.

const range = (n) => Array.from({ length: n }, (_, i) => i);

// Modulli PLC: DIN-rels, quvvat bloki, CPU (displey, RUN/ERR/MAINT, Ethernet), 4 ta kirish/chiqish moduli, simlar.
export function plcRack(label = 'PLC') {
  const io = range(4).map((m) => {
    const x = 150 + m * 50;
    const leds = range(16).map((i) => `<rect class="dv-io d${(i * 5 + m * 3) % 8}" x="${x + 9 + (i % 2) * 16}" y="${46 + Math.floor(i / 2) * 9}" width="10" height="5" rx="1"/>`).join('');
    const wires = range(4).map((i) => `<path class="dv-wire w${(i + m) % 4}" d="M${x + 10 + i * 9} 158 C ${x + 10 + i * 9} 178, ${x + 4 + i * 6} 184, ${x - 6 + i * 4} 198"/>`).join('');
    return `<g><rect class="dv-mod" x="${x}" y="24" width="46" height="136" rx="3"/><rect class="dv-door" x="${x + 4}" y="38" width="38" height="78" rx="2"/>${leds}<text class="dv-t s" x="${x + 6}" y="34">${m < 2 ? 'DI' : 'DQ'} 16</text><rect class="dv-term" x="${x + 4}" y="122" width="38" height="34" rx="2"/>${range(4).map((i) => `<circle class="dv-screw" cx="${x + 10 + i * 9}" cy="139" r="2.6"/>`).join('')}${wires}</g>`;
  }).join('');
  return `<svg class="dv dv-plc" viewBox="0 0 360 200" role="img" aria-label="${label}"><rect class="dv-panel" x="0" y="0" width="360" height="200" rx="8"/>
  <rect class="dv-rail" x="6" y="88" width="348" height="10" rx="1"/>
  <g><rect class="dv-mod dv-ps" x="14" y="24" width="40" height="136" rx="3"/><text class="dv-t s" x="20" y="36">PS</text><text class="dv-t s" x="20" y="48">24V</text><circle class="dv-led on" cx="34" cy="60" r="3.2"/><rect class="dv-term" x="18" y="122" width="32" height="34" rx="2"/><circle class="dv-screw" cx="26" cy="139" r="2.6"/><circle class="dv-screw" cx="42" cy="139" r="2.6"/><path class="dv-wire w0" d="M26 158 C 26 180, 20 186, 12 198"/><path class="dv-wire w3" d="M42 158 C 42 180, 40 186, 36 198"/></g>
  <g><rect class="dv-mod dv-cpu" x="58" y="24" width="86" height="136" rx="3"/><text class="dv-t" x="66" y="38">CPU</text>
    <rect class="dv-lcd" x="66" y="46" width="70" height="30" rx="2"/><text class="dv-lcd-t" x="72" y="60">RUN</text><text class="dv-lcd-t s dv-cyc" x="72" y="71">OB1 4 ms</text>
    <circle class="dv-led on dv-run" cx="72" cy="88" r="3.2"/><text class="dv-t s" x="79" y="91">RUN</text>
    <circle class="dv-led dv-err" cx="72" cy="100" r="3.2"/><text class="dv-t s" x="79" y="103">ERROR</text>
    <circle class="dv-led" cx="72" cy="112" r="3.2"/><text class="dv-t s" x="79" y="115">MAINT</text>
    <rect class="dv-port" x="116" y="122" width="20" height="16" rx="1.5"/><rect class="dv-port" x="116" y="140" width="20" height="16" rx="1.5"/><circle class="dv-led dv-link" cx="112" cy="126" r="2"/><circle class="dv-led dv-link l2" cx="112" cy="144" r="2"/>
    <path class="dv-cable" d="M126 156 C 126 180, 150 186, 170 198"/></g>
  ${io}
  </svg>`;
}

// Optik sensor va konveyer: quti nurni kesganda sensor chirog'i yonadi.
export function sensorScene(label = 'Sensor') {
  const rollers = range(9).map((i) => `<g class="dv-roll" transform="translate(${30 + i * 38} 150)"><circle r="9" class="dv-roller"/><path class="dv-spoke" d="M-7 0H7M0-7V7"/></g>`).join('');
  return `<svg class="dv dv-sen" viewBox="0 0 360 200" role="img" aria-label="${label}"><rect class="dv-panel" x="0" y="0" width="360" height="200" rx="8"/>
  <rect class="dv-belt" x="14" y="138" width="332" height="24" rx="12"/>${rollers}
  <g class="dv-box-run"><rect class="dv-box" x="-60" y="96" width="52" height="42" rx="2"/><path class="dv-tape" d="M-60 112h52"/></g>
  <g class="dv-box-run b2"><rect class="dv-box" x="-60" y="104" width="40" height="34" rx="2"/><path class="dv-tape" d="M-60 118h40"/></g>
  <rect class="dv-post" x="166" y="40" width="8" height="84"/><rect class="dv-sbody" x="150" y="24" width="40" height="24" rx="3"/><circle class="dv-lens" cx="170" cy="48" r="5"/>
  <circle class="dv-led dv-sled" cx="182" cy="31" r="3"/><circle class="dv-led on" cx="158" cy="31" r="3"/>
  <path class="dv-beam" d="M170 53 V136"/>
  <text class="dv-t" x="198" y="34">PNP · NO</text><text class="dv-t s dv-io-txt" x="198" y="48">I0.3</text>
  <path class="dv-cable" d="M150 36 C 120 36, 110 60, 96 70"/><rect class="dv-plug" x="80" y="66" width="18" height="10" rx="2"/>
  </svg>`;
}

// Operator paneli (HMI): jonli trend, ko'rsatkich, OEE va ogohlantirish qatori.
export function hmiScene(label = 'HMI') {
  return `<svg class="dv dv-hmi" viewBox="0 0 360 200" role="img" aria-label="${label}"><rect class="dv-panel" x="0" y="0" width="360" height="200" rx="8"/>
  <rect class="dv-bezel" x="14" y="12" width="332" height="176" rx="8"/><rect class="dv-screen" x="24" y="22" width="312" height="144" rx="3"/>
  <text class="dv-st" x="34" y="38">LINE 2 · OEE</text><text class="dv-st big" x="34" y="66">87.4%</text>
  <text class="dv-st s" x="34" y="84">A 94 · P 96 · Q 97</text>
  <g class="dv-grid"><path d="M150 40H326M150 70H326M150 100H326M150 130H326"/></g>
  <svg x="150" y="34" width="176" height="104" viewBox="0 0 176 104" preserveAspectRatio="none" overflow="hidden"><g class="dv-trend-run"><path class="dv-trend" d="M0 60 L12 52 L24 58 L36 44 L48 50 L60 38 L72 46 L84 30 L96 42 L108 36 L120 48 L132 40 L144 56 L156 44 L168 50 L176 46 L188 52 L200 44 L212 58 L224 50 L236 38 L248 46 L260 30 L272 42 L284 36 L296 48 L308 40 L320 56 L332 44 L344 50 L352 46"/><path class="dv-trend t2" d="M0 80 L16 76 L32 82 L48 74 L64 78 L80 70 L96 76 L112 72 L128 80 L144 74 L160 78 L176 76 L192 76 L208 82 L224 74 L240 78 L256 70 L272 76 L288 72 L304 80 L320 74 L336 78 L352 76"/></g></svg>
  <g transform="translate(70 128)"><path class="dv-gauge" d="M-30 0 A30 30 0 0 1 30 0"/><path class="dv-needle" d="M0 0 L0 -24"/><circle class="dv-hub" r="3"/></g>
  <rect class="dv-alarm" x="150" y="144" width="176" height="16" rx="2"/><text class="dv-st s dv-alarm-t" x="156" y="155">⚠ M12 VIB RMS +18%</text>
  </svg>`;
}

// Error proofing (poka-yoke) stendi: detal faqat to'g'ri holatda o'tadi, signal minorasi va tekshiruv ro'yxati.
export function pokaScene(label = 'Poka-yoke', checks = ['PIN A', 'PIN B', 'TORQUE']) {
  return `<svg class="dv dv-poka" viewBox="0 0 360 200" role="img" aria-label="${label}"><rect class="dv-panel" x="0" y="0" width="360" height="200" rx="8"/>
  <rect class="dv-base" x="20" y="140" width="200" height="16" rx="2"/>
  <rect class="dv-pin" x="54" y="112" width="10" height="28"/><rect class="dv-pin" x="170" y="104" width="10" height="36"/>
  <g class="dv-part-run"><path class="dv-part" d="M40 58 H190 V96 H160 V82 H80 V96 H40 Z"/><circle class="dv-hole" cx="59" cy="90" r="6"/><circle class="dv-hole" cx="175" cy="90" r="6"/></g>
  <rect class="dv-prox" x="100" y="146" width="40" height="8" rx="2"/><circle class="dv-led dv-pled" cx="120" cy="164" r="3"/>
  <g transform="translate(252 26)"><rect class="dv-tower" x="0" y="0" width="20" height="18" rx="2"/><rect class="dv-lamp red" x="2" y="2" width="16" height="14" rx="2"/>
    <rect class="dv-tower" x="0" y="20" width="20" height="18" rx="2"/><rect class="dv-lamp yel" x="2" y="22" width="16" height="14" rx="2"/>
    <rect class="dv-tower" x="0" y="40" width="20" height="18" rx="2"/><rect class="dv-lamp grn" x="2" y="42" width="16" height="14" rx="2"/>
    <rect class="dv-post" x="7" y="60" width="6" height="40"/></g>
  <g transform="translate(240 140)">${checks.map((c, i) => `<g transform="translate(0 ${i * 16})"><rect class="dv-cbox" x="0" y="-9" width="10" height="10" rx="2"/><path class="dv-tick k${i}" d="M2 -4 L4.5 -1.5 L8.5 -6.5"/><text class="dv-t s" x="16" y="0">${c}</text></g>`).join('')}</g>
  </svg>`;
}

// Kartochka va yo'nalish sahifalari uchun: kalit -> media (haqiqiy rasm yoki harakatlanuvchi qurilma)
export function dirMedia(key, name = '') {
  if (key === 'robots') return `<span class="dv-photo kb"><img src="/assets/img/kuka-robots.jpg" alt="${name}" loading="lazy" width="960" height="638"></span>`;
  if (key === 'training') return `<span class="dv-photo kb2"><img src="/assets/img/robot-line.jpg" alt="${name}" loading="lazy" width="1280" height="720"></span>`;
  if (key === 'plc') return plcRack(name);
  if (key === 'sensors') return sensorScene(name);
  if (key === 'monitoring') return hmiScene(name);
  if (key === 'ep') return pokaScene(name);
  return '';
}
