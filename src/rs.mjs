// 24-bosqich: Otabek & Barotjon ko'rinishi. Logotip, sarlavha, pastki qism, bosh sahifa va 6 yo'nalish sahifasi.
// Dizayn g'oyasi: ishga tushirish protokoli va PLC ladder diagrammasi (relslar, kontaktlar, RUN/ERR chiroqlari).
import { esc, icon, url, secHead, aiFormFor, telHref, tgUser, phoneLock, realEmail, LANG_META, LANGS, layout } from './template.mjs';
import { memberCard, trustSection, callbackForm } from './template8.mjs';
import { heroVideo } from './template.mjs';
import { ledTool, homeDowntime } from './template4.mjs';
import { plcRack, sensorScene, hmiScene, dirMedia } from './devices.mjs';

// Logotip: ko'k kvadratda oq robot qo'li, sariq bo'g'imlar. Faqat shu loyiha uchun chizilgan.
export const rsMark = `<svg class="rs-mark" viewBox="0 0 32 32" aria-hidden="true" focusable="false"><rect class="rm-box" x="1" y="1" width="30" height="30" rx="7"/><rect class="rm-base" x="6" y="24" width="12" height="3.4" rx="1"/><g class="rm-arm"><path class="rm-link" d="M12 24 L14.5 13 L24 9.5"/><path class="rm-tool" d="M24 10 V15.5 M21.6 16.5 H26.4"/><circle class="rm-joint" cx="14.5" cy="13" r="2.4"/><circle class="rm-joint" cx="12" cy="23.4" r="2"/></g></svg>`;
// Diagnostika sahifasi admin tomonidan o'chirilsa, unga havola ham chiqmaydi
const rsTools = (t) => t.rs.tools.filter((x) => x.k !== 'diag' || t.diag);
export const rsWord = (brand, tagline = '') => {
  const b = String(brand || '');
  // "Otabek & Barotjon": ikki ism, "&" urg'uli rangda; ostida shior (Robot va PLC ustalari)
  const m = b.match(/^(.+?)\s*&\s*(.+)$/);
  const name = m ? `<span>${esc(m[1])}</span><i aria-hidden="true">&amp;</i><span>${esc(m[2])}</span>` : `<span>${esc(b)}</span>`;
  return `<span class="rs-word"><b>${name}</b>${tagline ? `<small>${esc(tagline)}</small>` : ''}</span>`;
};

const dirHref = (lang, d) => url(lang, d.href);
const toolHref = (lang, x, onHome) => (x.href.startsWith('#') ? (onHome ? x.href : url(lang, '') + x.href) : url(lang, x.href));

/* ---------- Sarlavha ---------- */
export function rsHeader(t, lang, sub, cfg) {
  const r = t.rs, home = url(lang, '');
  const dirs = r.dirs;
  const active = (d) => sub && sub.startsWith(d.href);
  const langLinks = LANGS.map((l) => {
    const m = LANG_META[l], cur = l === lang;
    return `<a class="lang-opt${cur ? ' is-current' : ''}" href="${url(l, sub)}" hreflang="${l}" lang="${l}"${cur ? ' aria-current="true"' : ''} title="${esc(m.name)}">${m.short}</a>`;
  }).join('');
  return `
<a class="skip" href="#main">${esc(t.a11y.skip)}</a>
<div class="rs-status" aria-hidden="true"><div class="wrap rs-status-in"><span class="rs-led on"></span><b>${esc(r.status.run)}</b><span>${esc(r.status.text)}</span><span class="rs-sep"></span><span>${esc(r.status.reply)}</span><span class="rs-sep rs-hide-s"></span><span class="rs-hide-s">${esc(r.status.area)}</span></div></div>
<header class="site-header rs-hdr" id="top"><span class="scroll-prog" aria-hidden="true"></span>
  <div class="wrap hdr">
    <a class="brand rs-brand" href="${home}" aria-label="${esc(cfg.brand)}">${rsMark}${rsWord(cfg.brand, r.tagline)}</a>
    <nav class="nav rs-nav" id="site-nav" aria-label="${esc(t.a11y.menu)}">
      <ul>${dirs.map((d) => `<li><a href="${dirHref(lang, d)}" data-code="${esc(d.code)}"${active(d) ? ' aria-current="page" class="is-active"' : ''}>${esc(r.nav[d.k])}</a></li>`).join('')}
        <li class="rs-nav-tools">${rsTools(t).map((x) => `<a href="${toolHref(lang, x, sub === '')}">${esc(x.name)}</a>`).join('')}</li></ul>
    </nav>
    <div class="hdr-tools">
      <details class="mega rs-tools" id="mega"><summary class="btn btn-sm btn-ghost">${icon('menu')}<span>${esc(r.nav.tools)}</span></summary>
        <div class="mega-panel"><div class="wrap"><ul class="rs-tools-grid">${rsTools(t).map((x) => `<li><a href="${toolHref(lang, x, sub === '')}" data-ev="tools_${x.k}">${icon(x.icon)}<span><b>${esc(x.name)}</b><small>${esc(x.text)}</small></span></a></li>`).join('')}</ul></div></div>
      </details>
      <div class="lang" role="group" aria-label="${esc(t.a11y.lang)}">${langLinks}</div>
      <button type="button" class="icon-btn theme-toggle" aria-label="${esc(t.a11y.theme)}" title="${esc(t.a11y.theme)}">${icon('sun', 'ic i-sun')}${icon('moon', 'ic i-moon')}</button>
      <a class="icon-btn hdr-acc" href="${url(lang, 'account/')}" data-in="${esc(t.acc.navLabel)}" data-out="${esc(t.acc.signIn)}" aria-label="${esc(t.acc.navLabel)}" title="${esc(t.acc.navLabel)}"${sub === 'account/' ? ' aria-current="page"' : ''}>${icon('user')}<span class="hdr-acc-t">${esc(t.acc.signIn)}</span></a><a class="icon-btn hdr-adm" href="/admin/" hidden aria-label="${esc(t.staff.admin)}" title="${esc(t.staff.admin)}">${icon('shield')}</a>
      <a class="btn btn-sm btn-primary hdr-cta" href="${home}#contact" data-ev="cta_header">${esc(t.nav.cta)}</a>
      <button type="button" class="icon-btn burger" aria-controls="site-nav" aria-expanded="false" aria-label="${esc(t.a11y.menu)}">${icon('menu')}</button>
    </div>
  </div>
</header>`;
}

/* ---------- Pastki qism ---------- */
export function rsFooter(t, lang, cfg, sub) {
  const r = t.rs, f = r.footer, home = url(lang, ''), year = new Date().getFullYear();
  const tg = tgUser(cfg);
  return `${sub === '' ? '' : `
<section class="rs-call" aria-labelledby="call-title"><div class="wrap rs-call-in">
  <div><p class="eyebrow">${esc(t.footer2.call)}</p><h2 id="call-title">${esc(r.home.contactTitle)}</h2>
    <p class="rs-call-ph">${phoneLock(cfg, t, 'call_footer', 'ph-sm', `${home}#contact`)}</p></div>
  <div class="rs-call-act">
    <a class="btn btn-primary btn-lg" href="${home}#contact" data-ev="call_band_form">${esc(r.home.cta)}${icon('arrow')}</a>
    ${tg ? `<a class="btn btn-ghost btn-lg" href="https://t.me/${esc(tg)}" target="_blank" rel="noopener noreferrer" data-ev="tg_footer">${icon('send')}${esc(t.footer2.telegram)}</a>` : ''}
  </div>
</div></section>`}
<footer class="site-footer rs-ftr">
  <div class="wrap rs-ftr-grid">
    <div class="rs-ftr-brand">
      <a class="rs-brand" href="${home}">${rsMark}${rsWord(cfg.brand, r.tagline)}</a>
      <p>${esc(f.tagline)}</p>
      <p class="ftr-contacts">${phoneLock(cfg, t, 'call_ftr', 'ph-sm', `${home}#contact`)}${realEmail(cfg) ? `<br><a href="mailto:${esc(cfg.email)}">${esc(cfg.email)}</a>` : ''}</p>
    </div>
    <nav aria-label="${esc(f.cols[0])}"><h2 class="rs-ftr-h">${esc(f.cols[0])}</h2><ul>${r.dirs.map((d) => `<li><a href="${dirHref(lang, d)}"><span class="mono">${esc(d.code)}</span>${esc(d.name)}</a></li>`).join('')}</ul></nav>
    <nav aria-label="${esc(f.cols[1])}"><h2 class="rs-ftr-h">${esc(f.cols[1])}</h2><ul>${rsTools(t).filter((x) => x.k !== 'team' && x.k !== 'warranty').map((x) => `<li><a href="${toolHref(lang, x, sub === '')}">${esc(x.name)}</a></li>`).join('')}${t.diag ? '' : ''}</ul></nav>
    <nav aria-label="${esc(f.cols[2])}"><h2 class="rs-ftr-h">${esc(f.cols[2])}</h2><ul>${f.company.map(([h, n]) => `<li><a href="${url(lang, h)}">${esc(n)}</a></li>`).join('')}</ul></nav>
  </div>
  <div class="wrap rs-ftr-legal">
    <details class="privacy"><summary>${esc(t.footer.privacyTitle)}</summary><p>${esc(t.footer.privacy)}</p></details>
    <p>© ${year} ${esc(cfg.brand)}. ${esc(f.own)}</p>
    <p class="ftr-note">${esc(f.tm)}</p>
    <p class="ftr-note">KUKA photo: Mixabest, Wikimedia Commons, CC BY-SA 3.0.</p>
    <p><a class="ftr-staff" href="/admin/" rel="nofollow">${icon('lock')}${esc(t.staff.login)}</a></p>
  </div>
</footer>`;
}

/* ---------- Bosh sahifa ---------- */
// Ladder diagrammasi: har qadam bir "zina pog'onasi" (rung), chapda va o'ngda relslar.
const ladder = (steps) => `<ol class="rs-ladder">${steps.map(([a, b], i) => `<li class="rs-rung reveal"><span class="rs-ct" aria-hidden="true"><i></i><i></i></span><span class="rs-rn mono">${String(i + 1).padStart(3, '0')}</span><div><h3>${esc(a)}</h3><p>${esc(b)}</p></div><span class="rs-coil" aria-hidden="true">( )</span></li>`).join('')}</ol>`;

export function rsHome(t, lang, cfg, data) {
  const r = t.rs, h = r.home;
  const hid = new Set(cfg.hiddenSections || []);
  const on = (k) => !hid.has(k);
  const team = (data.team || []).slice(0, 3);
  return `<main id="main" class="rs">
  <section class="rs-hero" aria-labelledby="hero-title"><div class="wrap rs-hero-in">
    <div class="rs-hero-copy">
      ${h.h1k ? '' : `<p class="eyebrow">${esc(h.eyebrow)}</p>`}
      <h1 id="hero-title">${h.h1k ? `<span class="rs-h1k">${esc(h.h1k)}</span>` : ''}<span class="rs-h1a">${esc(h.h1a)}</span> <span class="rs-h1b">${esc(h.h1b)}</span></h1>
      <p class="lead">${esc(h.lead)}</p>
      <div class="cta-row">
        <a class="btn btn-primary btn-lg" href="#contact" data-ev="cta_hero">${esc(h.cta)}${icon('arrow')}</a>
        ${cfg.phoneOpen ? `<a class="btn btn-ghost btn-lg" href="${telHref(cfg.phone)}" data-ev="cta_call">${icon('phone')}<span>${esc(cfg.phone)}</span></a>` : `<a class="btn btn-ghost btn-lg" href="${url(lang, 'errors/')}" data-ev="cta_errors">${icon('search')}${esc(h.cta2)}</a>`}
      </div>
      ${t.v3?.cb ? callbackForm(t.v3.cb, lang) : ''}
    </div>
    <div class="rs-stage">
      <figure class="rs-cam">${cfg.hero?.src ? heroVideo('prod', cfg) : `<video class="rs-cam-v" autoplay muted loop playsinline preload="metadata" poster="/assets/img/robot-line.jpg" width="1280" height="720"><source src="/assets/video/robot-line.webm" type="video/webm"><source src="/assets/video/robot-line.mp4" type="video/mp4"></video>`}
        <figcaption class="rs-hud" aria-hidden="true"><span class="rs-rec"><i></i>LIVE</span><span class="mono">CELL 04 · 6-AXIS</span><span class="rs-hud-j mono"><b>J1</b><i class="j1"></i><b>J2</b><i class="j2"></i><b>J3</b><i class="j3"></i></span></figcaption>
      </figure>
      <ul class="rs-devs">
        <li><a href="${url(lang, 'plc/')}">${plcRack(r.nav.plc)}<span>${esc(r.nav.plc)}</span></a></li>
        <li><a href="${url(lang, 'sensors/')}">${sensorScene(r.nav.sensors)}<span>${esc(r.nav.sensors)}</span></a></li>
        <li><a href="${url(lang, 'monitoring/')}">${hmiScene(r.nav.monitoring)}<span>${esc(r.nav.monitoring)}</span></a></li>
      </ul>
    </div>
  </div>
  <div class="wrap"><dl class="rs-stats">${h.stats.map(([a, b]) => `<div><dt>${esc(a)}</dt><dd>${esc(b)}</dd></div>`).join('')}</dl></div>
  </section>

  <section class="section rs-logsec" aria-labelledby="rs-log-t"><div class="wrap">
    <figure class="rs-log">
      <figcaption><span class="rs-led on"></span><b id="rs-log-t">${esc(h.logTitle)}</b><small>${esc(h.logNote)}</small></figcaption>
      <ol>${h.log.map(([tm, dev, f, fix]) => `<li><span class="mono rs-tm">${esc(tm)}</span><span class="rs-dev mono">${esc(dev)}</span><span class="rs-f"><i class="rs-led err" aria-hidden="true"></i>${esc(f)}</span><span class="rs-fix"><i class="rs-led on" aria-hidden="true"></i>${esc(fix)}</span></li>`).join('')}</ol>
    </figure>
  </div></section>

  ${on('directions') ? `<section class="section rs-dirs" id="services" aria-labelledby="dir-title"><div class="wrap">
    ${secHead(h.dirEyebrow, h.dirTitle, h.dirLead, 'dir-title')}
    <ul class="rs-dir-grid">${r.dirs.map((d) => `<li class="rs-dir reveal"><a href="${dirHref(lang, d)}" data-ev="dir_${d.k}">
      <span class="rs-dir-media">${dirMedia(d.k, d.name)}</span>
      <span class="rs-dir-top"><span class="mono rs-code">${esc(d.code)}</span>${icon(d.icon)}</span>
      <h3>${esc(d.name)}</h3><p>${esc(d.short)}</p>
      <ul>${d.bullets.map((b) => `<li>${esc(b)}</li>`).join('')}</ul>
      <span class="rs-more">${esc(h.more)}${icon('arrow')}</span></a></li>`).join('')}</ul>
  </div></section>` : ''}

  ${on('process') ? `<section class="section section-alt rs-proto" id="process" aria-labelledby="proto-title"><div class="wrap rs-proto-in">
    <div>${secHead(h.protoEyebrow, h.protoTitle, h.protoLead, 'proto-title')}
      <ul class="rs-triad">${h.triad.map(([k, a, b]) => `<li><span class="mono">${esc(k)}</span><b>${esc(a)}</b><p>${esc(b)}</p></li>`).join('')}</ul></div>
    ${ladder(h.proto)}
  </div></section>` : ''}

  ${on('tools') ? `<section class="section rs-toolsec" aria-labelledby="tools-title"><div class="wrap">
    ${secHead(h.toolsTitle, h.toolsTitle, h.toolsLead, 'tools-title')}
    <ul class="rs-tool-list">${rsTools(t).filter((x) => x.k !== 'team').map((x) => `<li><a href="${toolHref(lang, x, true)}" data-ev="tool_${x.k}">${icon(x.icon)}<b>${esc(x.name)}</b><span>${esc(x.text)}</span></a></li>`).join('')}</ul>
  </div></section>` : ''}

  ${on('trust') ? trustSection(t, lang, data) : ''}

  ${on('team') && team.length ? `<section class="section section-alt tmx" id="team" aria-labelledby="tm-title"><div class="wrap">
    <div class="sec-head-row">${secHead(t.v2.team.eyebrow, h.teamTitle, '', 'tm-title')}<a class="btn btn-ghost" href="${url(lang, 'team/')}">${esc(t.v2.team.more)}${icon('arrow')}</a></div>
    <ul class="tm-grid${team.length === 1 ? ' tm-one' : ''}">${team.map((m) => memberCard(t, lang, m)).join('')}</ul>
  </div></section>` : ''}

  <section class="section contact" id="contact" aria-labelledby="contact-title">
    <div class="wrap contact-in">
      <div class="contact-copy reveal">
        <p class="eyebrow">${esc(t.ai.eyebrow)}</p>
        <h2 id="contact-title">${esc(h.contactTitle)}</h2>
        <p class="sec-lead">${esc(t.ai.lead)}</p>
        <p class="hours"><span class="dot" aria-hidden="true"></span>${esc(t.contact.hours)}</p>
        ${cfg.botUsername ? `<a class="tg-card" href="https://t.me/${esc(cfg.botUsername)}" target="_blank" rel="noopener noreferrer" data-ev="tg_bot">${icon('send')}<span><b>Telegram</b><small>@${esc(cfg.botUsername)}</small></span></a>` : ''}
      </div>
      ${aiFormFor(t, cfg)}
    </div>
  </section>
</main>`;
}

/* ---------- Yo'nalish sahifasi ---------- */
export const RS_DIR_PATHS = { '/robots/': 'robots', '/plc/': 'plc', '/sensors/': 'sensors', '/monitoring/': 'monitoring', '/error-proofing/': 'ep', '/training/': 'training' };

export function renderDirection(lang, t, cfg, key, ver) {
  const r = t.rs, d = r.dirs.find((x) => x.k === key), p = r.dirPage;
  const sub = d.href, isCourse = key === 'training';
  const cols = isCourse ? p.courseCols : p.faultCols;
  const body = `<main id="main" class="rs rs-dp">
  <section class="rs-dp-hero"><div class="wrap">
    <nav class="crumbs" aria-label="breadcrumb"><a href="${url(lang, '')}">${esc(cfg.brand)}</a><span>/</span><span>${esc(p.crumbs)}</span><span>/</span><span aria-current="page">${esc(r.nav[key])}</span></nav>
    <div class="rs-dp-head">
      <span class="rs-dp-code mono" aria-hidden="true">${esc(d.code)}</span>
      <div><h1>${esc(d.h1)}</h1><p class="lead">${esc(d.lead)}</p>
        <div class="cta-row"><a class="btn btn-primary btn-lg" href="#contact" data-ev="dp_${key}_cta">${esc(d.cta)}${icon('arrow')}</a>${isCourse ? `<a class="btn btn-ghost btn-lg" href="${url(lang, 'academy/')}" data-ev="dp_academy">${icon('cap')}${esc(d.academy)}</a>` : `<a class="btn btn-ghost btn-lg" href="${url(lang, 'errors/')}">${icon('search')}${esc(r.home.cta2)}</a>`}</div>
      </div>
      <figure class="rs-dp-media">${key === 'robots' ? `<span class="dv-photo"><video autoplay muted loop playsinline preload="metadata" poster="/assets/img/robot-line.jpg" width="1280" height="720"><source src="/assets/video/robot-line.webm" type="video/webm"><source src="/assets/video/robot-line.mp4" type="video/mp4"></video></span>` : dirMedia(key, d.name)}</figure>
    </div>
  </div></section>

  <section class="section section-tight" aria-labelledby="dp-f"><div class="wrap">
    <h2 id="dp-f" class="rs-h2">${esc(d.faultsTitle)}</h2>
    <div class="rs-tbl-wrap"><table class="rs-tbl"><thead><tr>${cols.map((c) => `<th scope="col">${esc(c)}</th>`).join('')}</tr></thead>
      <tbody>${d.faults.map(([a, b, c]) => `<tr><th scope="row">${isCourse ? '' : '<i class="rs-led err" aria-hidden="true"></i>'}${esc(a)}</th><td>${esc(b)}</td><td>${isCourse ? `<span class="mono">${esc(c)}</span>` : `<i class="rs-led on" aria-hidden="true"></i>${esc(c)}`}</td></tr>`).join('')}</tbody></table></div>
  </div></section>

  ${key === 'plc' && t.plc?.led ? ledTool(t, lang, 'prod', '#contact') : ''}
  ${key === 'monitoring' && t.downtime ? homeDowntime(t, lang) : ''}

  <section class="section section-alt" aria-labelledby="dp-do"><div class="wrap rs-dp-cols">
    <div class="reveal"><h2 id="dp-do" class="rs-h2">${esc(d.doTitle)}</h2><ul class="rs-check">${d.do.map((x) => `<li>${icon('check')}<span>${esc(x)}</span></li>`).join('')}</ul></div>
    <div class="reveal rs-out"><h2 class="rs-h2">${esc(d.outTitle)}</h2><ol>${d.out.map((x, i) => `<li><span class="mono">${String(i + 1).padStart(2, '0')}</span>${esc(x)}</li>`).join('')}</ol></div>
  </div></section>

  <section class="section" aria-labelledby="dp-faq"><div class="wrap rs-dp-cols">
    <div><h2 id="dp-faq" class="rs-h2">${esc(p.faqTitle)}</h2><div class="rs-faq">${d.faq.map(([q, a]) => `<details><summary>${esc(q)}</summary><p>${esc(a)}</p></details>`).join('')}</div></div>
    <nav aria-labelledby="dp-other"><h2 id="dp-other" class="rs-h2">${esc(p.other)}</h2><ul class="rs-other">${r.dirs.filter((x) => x.k !== key).map((x) => `<li><a href="${url(lang, x.href)}"><span class="mono">${esc(x.code)}</span>${esc(x.name)}${icon('arrow')}</a></li>`).join('')}</ul></nav>
  </div></section>

  <section class="section contact" id="contact" aria-labelledby="contact-title"><div class="wrap contact-in">
    <div class="contact-copy reveal"><p class="eyebrow">${esc(d.code)} · ${esc(r.nav[key])}</p><h2 id="contact-title">${esc(d.cta)}</h2><p class="sec-lead">${esc(t.ai.lead)}</p>
      <p class="hours"><span class="dot" aria-hidden="true"></span>${esc(t.contact.hours)}</p></div>
    ${aiFormFor(t, cfg, { service: d.name })}
  </div></section>
</main>`;
  const pageUrl = cfg.domain + url(lang, sub);
  const jsonLd = { '@context': 'https://schema.org', '@graph': [
    { '@type': 'Service', name: d.h1, serviceType: d.name, description: d.metaDesc, url: pageUrl, inLanguage: lang, provider: { '@id': cfg.domain + '/#org' }, areaServed: { '@type': 'Country', name: 'Uzbekistan' } },
    { '@type': 'FAQPage', mainEntity: d.faq.map(([q, a]) => ({ '@type': 'Question', name: q, acceptedAnswer: { '@type': 'Answer', text: a } })) },
    { '@type': 'BreadcrumbList', itemListElement: [[cfg.brand, cfg.domain + url(lang, '')], [d.name, pageUrl]].map(([name, item], i) => ({ '@type': 'ListItem', position: i + 1, name, item })) }
  ] };
  return layout({ lang, t, cfg, sub, title: d.metaTitle, description: d.metaDesc, keywords: d.kw, body, jsonLd, assetVer: ver });
}
