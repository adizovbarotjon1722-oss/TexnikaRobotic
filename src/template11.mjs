// 22-bosqich: joyiga borib diagnostika narxi (masofaga qarab), kalkulyator va shaharlar jadvali
import { layout, esc, icon, url, secHead, aiFormFor } from './template.mjs';
import { DIAG_CITIES } from './content15.mjs';
import { fmt } from './i18n.mjs';

const crumbsLd = (items) => ({ '@type': 'BreadcrumbList', itemListElement: items.map(([name, item], i) => ({ '@type': 'ListItem', position: i + 1, name, item })) });
export const sumFmt = (n) => String(Math.round(n)).replace(/\B(?=(\d{3})+(?!\d))/g, ' ');
// Narx: bazaviy + (masofa − bepul km) × km narxi, 10 000 ga yaxlitlanadi. Uzoq joy uchun null (kelishiladi).
export function diagPrice(km, d, urgent = false) {
  if (km > d.maxKm) return null;
  let p = d.base + Math.max(0, km - d.freeKm) * d.perKm;
  if (urgent) p *= 1 + d.urgentPct / 100;
  const r = d.round || 10000;
  return Math.ceil(p / r) * r;
}
// Shaharlar: admin ro'yxati (har til uchun nom) yoki standart ro'yxat. [nom, km]
const LI = { uz: 0, ru: 1, en: 2 };
export const diagCities = (lang, g, d) => d.cities ? d.cities.map((c) => [c.names[LI[lang]] || c.names[0], c.km]) : DIAG_CITIES.map(([k, km]) => [g.cities[k], km]);

export function renderDiagnostics(lang, t, cfg, ver) {
  const g = t.diag, d = cfg.diag, sub = 'diagnostics/';
  const vars = { hrs: d.hours, hour: sumFmt(d.hourPrice), urg: d.urgentPct, max: d.maxKm, free: d.freeKm };
  const f = (s) => fmt(s, vars);
  const priceCell = (km) => { const p = diagPrice(km, d); return p === null ? esc(g.far) : `${sumFmt(p)} ${esc(g.sum)}`; };
  const list = diagCities(lang, g, d);
  const rules = g.rules.filter((x, i) => !(i === 1 && !d.urgentOn));
  const rows = list.map(([name, km]) => `<tr${km > d.maxKm ? ' class="dg-far"' : ''}><th scope="row">${esc(name)}</th><td class="mono">${km ? `~${km} ${esc(g.km)}` : esc(f(g.base))}</td><td class="mono">${priceCell(km)}</td></tr>`).join('');
  const opts = list.map(([name, km]) => `<option value="${km}" data-name="${esc(name)}">${esc(name)}${km ? ` · ~${km} ${esc(g.km)}` : ''}</option>`).join('');
  const body = `<main id="main" class="v2">
  <section class="page-hero dg-hero"><div class="hero-bg" aria-hidden="true"><div class="grid"></div></div>
    <div class="wrap page-hero-in"><p class="eyebrow">${esc(g.eyebrow)}</p><h1>${esc(g.title)}</h1><p class="lead">${esc(g.lead)}</p></div>
  </section>

  <section class="section section-tight"><div class="wrap dg-top">
    <form class="dg-calc card-ish reveal" id="dg-calc" novalidate
      data-base="${d.base}" data-free="${d.freeKm}" data-per="${d.perKm}" data-max="${d.maxKm}" data-urg="${d.urgentPct}" data-round="${d.round}"
      data-sum="${esc(g.sum)}" data-far="${esc(g.resultFar)}" data-msg="${esc(g.msg)}" data-svc="${esc(g.svc)}" data-km="${esc(g.km)}" data-urgl="${esc(g.urgentLabel)}">
      <h2 class="dg-h">${esc(g.calcTitle)}</h2>
      <label class="dg-f"><span>${esc(g.cityLabel)}</span><select id="dg-city">${opts}<option value="other">${esc(g.cityOther)}</option></select></label>
      <label class="dg-f" id="dg-km-wrap" hidden><span>${esc(g.kmLabel)}</span><input id="dg-km" type="number" inputmode="numeric" min="0" max="3000" step="1" value="50"></label>
      ${d.urgentOn ? `<label class="dg-urg"><input type="checkbox" id="dg-urgent"> <span>${esc(g.urgentLabel)}</span></label>` : ''}
      <div class="dg-out" aria-live="polite">
        <span class="dg-out-l">${esc(g.result)}</span>
        <b class="dg-out-v mono" id="dg-price">${priceCell(list[0] ? list[0][1] : 0)}</b>
        <p class="dg-out-n" id="dg-note">${esc(g.resultNote)}</p>
      </div>
      ${d.credit ? `<p class="dg-credit">${icon('check')}<span>${esc(g.credit)}</span></p>` : ''}
      <a class="btn btn-primary btn-lg dg-order" href="#contact" data-ev="diag_order">${esc(g.order)}${icon('arrow')}</a>
    </form>

    <div class="dg-side">
      <div class="dg-box reveal"><h2 class="dg-h">${esc(g.included)}</h2><ul class="dg-list">${g.inc.map((x) => `<li>${icon('check')}<span>${esc(f(x))}</span></li>`).join('')}</ul></div>
      <div class="dg-box reveal"><h2 class="dg-h">${esc(g.rulesTitle)}</h2><ul class="dg-list dg-rules">${rules.map((x) => `<li>${icon('clock')}<span>${esc(f(x))}</span></li>`).join('')}</ul></div>
    </div>
  </div></section>

  ${d.table || d.remote ? `<section class="section section-alt"${d.table ? ' aria-labelledby="dg-tbl"' : ''}><div class="wrap ${d.table && d.remote ? 'dg-mid' : 'dg-one'}">
    ${d.table ? `<div>${secHead(g.eyebrow, g.tableTitle, '', 'dg-tbl')}
      <div class="dg-tbl-wrap"><table class="dg-tbl"><thead><tr>${g.tableHead.map((x) => `<th scope="col">${esc(x)}</th>`).join('')}</tr></thead><tbody>${rows}</tbody></table></div>
    </div>` : ''}
    ${d.remote ? `<aside class="dg-remote reveal"><span class="dg-remote-ic">${icon('spark')}</span><h3>${esc(g.remoteTitle)}</h3><p>${esc(g.remote)}</p><a class="btn btn-ghost" href="#contact" data-ev="diag_remote">${esc(g.remoteCta)}${icon('arrow')}</a></aside>` : ''}
  </div></section>` : ''}

  <section class="section contact" id="contact" aria-labelledby="contact-title"><div class="wrap contact-in">
    <div class="contact-copy reveal"><p class="eyebrow">${esc(g.eyebrow)}</p><h2 id="contact-title">${esc(g.order)}</h2><p class="sec-lead">${esc(t.ai.lead)}</p>
      <p class="hours"><span class="dot" aria-hidden="true"></span>${esc(t.contact.hours)}</p></div>
    ${aiFormFor(t, cfg, { service: g.svc })}
  </div></section>
</main>`;
  const pageUrl = cfg.domain + url(lang, sub);
  const jsonLd = { '@context': 'https://schema.org', '@graph': [
    { '@type': 'Service', name: g.title, serviceType: g.svc, url: pageUrl, inLanguage: lang, provider: { '@id': cfg.domain + '/#org' }, areaServed: { '@type': 'Country', name: 'Uzbekistan' },
      offers: { '@type': 'Offer', priceCurrency: 'UZS', price: diagPrice(0, d), description: f(g.base) } },
    crumbsLd([[cfg.brand, cfg.domain + url(lang, '')], [g.eyebrow, pageUrl]])
  ] };
  return layout({ lang, t, cfg, sub, title: g.metaTitle, description: g.metaDesc, body, jsonLd, assetVer: ver });
}
