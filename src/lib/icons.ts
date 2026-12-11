export const TT_ICONS: Record<string, string> = {
  globe:
    '<circle cx="12" cy="12" r="10"/><path d="M12 2a14.5 14.5 0 0 0 0 20 14.5 14.5 0 0 0 0-20"/><path d="M2 12h20"/>',
  monitor:
    '<rect width="20" height="14" x="2" y="3" rx="2"/><line x1="8" x2="16" y1="21" y2="21"/><line x1="12" x2="12" y1="17" y2="21"/>',
  messages:
    '<path d="M14 9a2 2 0 0 1-2 2H6l-4 4V4a2 2 0 0 1 2-2h8a2 2 0 0 1 2 2z"/><path d="M18 9h2a2 2 0 0 1 2 2v11l-4-4h-6a2 2 0 0 1-2-2v-1"/>',
  bot:
    '<path d="M12 8V4H8"/><rect width="16" height="12" x="4" y="8" rx="2"/><path d="M2 14h2"/><path d="M20 14h2"/><path d="M15 13v2"/><path d="M9 13v2"/>',
  workflow:
    '<rect width="8" height="8" x="3" y="3" rx="2"/><path d="M7 11v4a2 2 0 0 0 2 2h4"/><rect width="8" height="8" x="13" y="13" rx="2"/>',
  languages:
    '<path d="m5 8 6 6"/><path d="m4 14 6-6 2-3"/><path d="M2 5h12"/><path d="M7 2h1"/><path d="m22 22-5-10-5 10"/><path d="M14 18h6"/>',
  database:
    '<ellipse cx="12" cy="5" rx="9" ry="3"/><path d="M3 5v14a9 3 0 0 0 18 0V5"/><path d="M3 12a9 3 0 0 0 18 0"/>',
  code: '<polyline points="16 18 22 12 16 6"/><polyline points="8 6 2 12 8 18"/>',
  chart:
    '<path d="M3 3v18h18"/><path d="M18 17V9"/><path d="M13 17V5"/><path d="M8 17v-3"/>',
  check:
    '<path d="M22 11.08V12a10 10 0 1 1-5.93-9.14"/><polyline points="22 4 12 14.01 9 11.01"/>',
  mail:
    '<rect width="20" height="16" x="2" y="4" rx="2"/><path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7"/>',
  phone:
    '<path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z"/>',
  building:
    '<rect width="16" height="20" x="4" y="2" rx="2" ry="2"/><path d="M9 22v-4h6v4"/><path d="M8 6h.01"/><path d="M16 6h.01"/><path d="M12 6h.01"/><path d="M12 10h.01"/><path d="M12 14h.01"/><path d="M16 10h.01"/><path d="M16 14h.01"/><path d="M8 10h.01"/><path d="M8 14h.01"/>',
  bag:
    '<path d="M6 2 3 6v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V6l-3-4Z"/><path d="M3 6h18"/><path d="M16 10a4 4 0 0 1-8 0"/>',
  home:
    '<path d="m3 9 9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z"/><polyline points="9 22 9 12 15 12 15 22"/>',
  steth:
    '<path d="M4.8 2.3A.3.3 0 1 0 5 2H4a2 2 0 0 0-2 2v5a6 6 0 0 0 6 6v0a6 6 0 0 0 6-6V4a2 2 0 0 0-2-2h-1a.2.2 0 1 0 .3.3"/><path d="M8 15v1a6 6 0 0 0 6 6v0a6 6 0 0 0 6-6v-4"/><circle cx="20" cy="10" r="2"/>',
  rocket:
    '<path d="M4.5 16.5c-1.5 1.26-2 5-2 5s3.74-.5 5-2c.71-.84.7-2.13-.09-2.91a2.18 2.18 0 0 0-2.91-.09z"/><path d="m12 15-3-3a22 22 0 0 1 2-3.95A12.88 12.88 0 0 1 22 2c0 2.72-.78 7.5-6 11a22.35 22.35 0 0 1-4 2z"/><path d="M9 12H4s.55-3.03 2-4c1.62-1.08 5 0 5 0"/><path d="M12 15v5s3.03-.55 4-2c1.08-1.62 0-5 0-5"/>',
  mic:
    '<path d="M12 2a3 3 0 0 0-3 3v7a3 3 0 0 0 6 0V5a3 3 0 0 0-3-3Z"/><path d="M19 10v2a7 7 0 0 1-14 0v-2"/><line x1="12" x2="12" y1="19" y2="22"/>',
  layers:
    '<path d="m12.83 2.18a2 2 0 0 0-1.66 0L2.6 6.08a1 1 0 0 0 0 1.83l8.58 3.91a2 2 0 0 0 1.66 0l8.58-3.9a1 1 0 0 0 0-1.83Z"/><path d="m22 17.65-9.17 4.16a2 2 0 0 1-1.66 0L2 17.65"/><path d="m22 12.65-9.17 4.16a2 2 0 0 1-1.66 0L2 12.65"/>',
  search: '<circle cx="11" cy="11" r="8"/><path d="m21 21-4.3-4.3"/>',
  target:
    '<circle cx="12" cy="12" r="10"/><circle cx="12" cy="12" r="6"/><circle cx="12" cy="12" r="2"/>',
  sparkles:
    '<path d="M9.937 15.5A2 2 0 0 0 8.5 14.063l-6.135-1.582a.5.5 0 0 1 0-.962L8.5 9.936A2 2 0 0 0 9.937 8.5l1.582-6.135a.5.5 0 0 1 .963 0L14.063 8.5A2 2 0 0 0 15.5 9.937l6.135 1.581a.5.5 0 0 1 0 .964L15.5 14.063a2 2 0 0 0-1.437 1.437l-1.582 6.135a.5.5 0 0 1-.963 0z"/><path d="M20 3v4"/><path d="M22 5h-4"/>',
  sheet:
    '<path d="M15 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V7Z"/><path d="M14 2v4a2 2 0 0 0 2 2h4"/><path d="M8 13h2"/><path d="M14 13h2"/><path d="M8 17h2"/><path d="M14 17h2"/>',
  pin:
    '<path d="M20 10c0 4.993-5.539 10.193-7.399 11.799a1 1 0 0 1-1.202 0C9.539 20.193 4 14.993 4 10a8 8 0 0 1 16 0"/><circle cx="12" cy="10" r="3"/>',
  fuel:
    '<line x1="3" x2="15" y1="22" y2="22"/><line x1="4" x2="14" y1="9" y2="9"/><path d="M14 22V4a2 2 0 0 0-2-2H6a2 2 0 0 0-2 2v18"/><path d="M14 13h2a2 2 0 0 1 2 2v2a2 2 0 0 0 2 2a2 2 0 0 0 2-2V9.83a2 2 0 0 0-.59-1.42L18 5"/>',
  lock:
    '<rect width="18" height="11" x="3" y="11" rx="2" ry="2"/><path d="M7 11V7a5 5 0 0 1 10 0v4"/>',
  users:
    '<path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/><path d="M22 21v-2a4 4 0 0 0-3-3.87"/><path d="M16 3.13a4 4 0 0 1 0 7.75"/>',
  menu: '<line x1="4" x2="20" y1="12" y2="12"/><line x1="4" x2="20" y1="6" y2="6"/><line x1="4" x2="20" y1="18" y2="18"/>',
  x: '<path d="M18 6 6 18"/><path d="m6 6 12 12"/>',
  grad:
    '<path d="M21.42 10.922a1 1 0 0 0-.019-1.838L12.83 5.18a2 2 0 0 0-1.66 0L2.6 9.08a1 1 0 0 0 0 1.832l8.57 3.908a2 2 0 0 0 1.66 0z"/><path d="M22 10v6"/><path d="M6 12.5V16a6 3 0 0 0 12 0v-3.5"/>',
  food:
    '<path d="m16 2-2.3 2.3a3 3 0 0 0 0 4.2l1.8 1.8a3 3 0 0 0 4.2 0L22 8"/><path d="M15 15 3.3 3.3a4.2 4.2 0 0 0 0 6l7.3 7.3c.7.7 2 .7 2.8 0L15 15Zm0 0 7 7"/><path d="m2.1 21.8 6.4-6.3"/><path d="m19 5-7 7"/>',
  cart:
    '<circle cx="8" cy="21" r="1"/><circle cx="19" cy="21" r="1"/><path d="M2.05 2.05h2l2.66 12.42a2 2 0 0 0 2 1.58h9.78a2 2 0 0 0 1.95-1.57l1.65-7.43H5.12"/>',
  truck:
    '<path d="M14 18V6a2 2 0 0 0-2-2H4a2 2 0 0 0-2 2v11a1 1 0 0 0 1 1h2"/><path d="M15 18H9"/><path d="M19 18h2a1 1 0 0 0 1-1v-3.65a1 1 0 0 0-.22-.624l-3.48-4.35A1 1 0 0 0 17.52 8H14"/><circle cx="17" cy="18" r="2"/><circle cx="7" cy="18" r="2"/>',
  tooth:
    '<path d="M7 3c-2.5 0-4 2-4 4.5 0 3 1.5 4.5 2 7.5.5 3 1 6 2.5 6s1.5-4 3-4h-1c1.5 0 1.5 4 3 4s2-3 2.5-6c.5-3 2-4.5 2-7.5C19 5 17.5 3 15 3c-1.5 0-2 1-3 1s-1.5-1-3-1z"/>',
};

export function renderHeroArtSvg(key: string): string | null {
  const D =
    '<defs><linearGradient id="haG" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#2563EB"/><stop offset="1" stop-color="#22D3EE"/></linearGradient><radialGradient id="haR"><stop offset="0" stop-color="#22D3EE" stop-opacity=".35"/><stop offset="1" stop-color="#2563EB" stop-opacity="0"/></radialGradient><filter id="haGl" x="-50%" y="-50%" width="200%" height="200%"><feGaussianBlur stdDeviation="6" result="b"/><feMerge><feMergeNode in="b"/><feMergeNode in="SourceGraphic"/></feMerge></filter></defs>';
  const IC: Record<string, string> = {
    globe: '<circle cx="0" cy="0" r="9"/><path d="M-9 0h18M0-9c3 3 3 15 0 18M0-9c-3 3-3 15 0 18"/>',
    flow: '<rect x="-9" y="-9" width="7" height="7" rx="1.5"/><rect x="2" y="2" width="7" height="7" rx="1.5"/><path d="M-5.5-2v4a2 2 0 0 0 2 2H2"/>',
    lang: '<path d="M-9-6h10M-4-9v3M-7-6c1 4 4 7 7 8M1-6c-1 4-4 7-8 9"/><path d="M2 9l4-10 4 10M3.5 5.5h5"/>',
    code: '<path d="M-3-7-9 0l6 7M3-7l6 7-6 7"/>',
    case: '<rect x="-9" y="-5" width="18" height="13" rx="2"/><path d="M-4-5v-3h8v3"/>',
    cart: '<path d="M-10-8h3l3 11h11l2-8H-6"/><circle cx="-2" cy="7" r="1.5"/><circle cx="6" cy="7" r="1.5"/>',
    build: '<rect x="-7" y="-9" width="14" height="18" rx="1"/><path d="M-3-5h2M2-5h2M-3-1h2M2-1h2M-3 3h2M2 3h2"/>',
    clinic: '<rect x="-9" y="-9" width="18" height="18" rx="4"/><path d="M0-5v10M-5 0h10"/>',
    grad: '<path d="M-10-2 0-7l10 5L0 3z"/><path d="M-6 0v5c4 3 8 3 12 0V0"/>',
    fuel: '<rect x="-8" y="-9" width="11" height="18" rx="1.5"/><path d="M-5-5h5M3-3l4 3v6a1.5 1.5 0 0 1-3 0v-3"/>',
    food: '<path d="M-6-9v7a2.5 2.5 0 0 0 5 0v-7M-3.5-9V9M5-9c-2 2-2 7 0 9v9"/>',
    rocket: '<path d="M0-10c5 3 6 9 4 14H-4c-2-5-1-11 4-14z"/><path d="M-4 4l-3 4h4M4 4l3 4H3"/><circle cx="0" cy="-3" r="2"/>',
    wa: '<path d="M0-9a9 9 0 0 0-7.8 13.4L-9 9l4.8-1.2A9 9 0 1 0 0-9z"/>',
    mail: '<rect x="-9" y="-7" width="18" height="14" rx="2"/><path d="m-9-5 9 6 9-6"/>',
    phone: '<path d="M-8-9h4l2 5-2.5 1.5a11 11 0 0 0 5 5L2 0l5 2v4a3 3 0 0 1-3 3C-3 9-9 3-9-4a3 3 0 0 1 1-5z"/>',
  };
  const ic = (k: string, x: number, y: number, s = 1, c = "#7DD3FC") =>
    `<g transform="translate(${x} ${y}) scale(${s})" fill="none" stroke="${c}" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round">${IC[k] || ""}</g>`;
  const node = (k: string, x: number, y: number) =>
    `<g transform="translate(${x} ${y})"><g class="spinr" style="animation-duration:40s"><rect x="-26" y="-26" width="52" height="52" rx="14" fill="#0E1A33" stroke="url(#haG)" stroke-width="1.5"/>${ic(k, 0, 0, 1.15)}</g></g>`;
  const win = (x: number, y: number, w: number, h: number, title: string, body: string, cls: string) =>
    `<g class="${cls}"><g transform="translate(${x} ${y})"><rect width="${w}" height="${h}" rx="14" fill="#0E1A33" stroke="rgba(125,211,252,.35)"/><rect width="${w}" height="26" rx="14" fill="rgba(255,255,255,.05)"/><circle cx="16" cy="13" r="3.5" fill="#F87171"/><circle cx="28" cy="13" r="3.5" fill="#FBBF24"/><circle cx="40" cy="13" r="3.5" fill="#34D399"/><text x="${w - 14}" y="17" text-anchor="end" font-size="10.5" font-weight="700" font-family="Inter,sans-serif" fill="#7DD3FC">${title}</text>${body}</g></g>`;

  const hexes: [string, number, number][] = [
    ["case", 0, 0], ["cart", 1, 0], ["build", 2, 0],
    ["clinic", -0.5, 1], ["grad", 0.5, 1], ["fuel", 1.5, 1],
    ["food", 0, 2], ["rocket", 1, 2],
  ];

  const A: Record<string, string> = {
    services:
      '<circle cx="240" cy="210" r="190" fill="url(#haR)"/><g class="vb spinr"><circle cx="240" cy="210" r="160" fill="none" stroke="rgba(125,211,252,.18)" stroke-dasharray="2 8"/></g><circle cx="240" cy="210" r="118" fill="none" stroke="rgba(125,211,252,.22)"/><g class="vb spin">' +
      '<path class="flow" d="M240 210 240 92M240 210 358 210M240 210 240 328M240 210 122 210" stroke="#22D3EE" stroke-width="1.6" opacity=".7"/>' +
      node("globe", 240, 92) + node("flow", 358, 210) + node("lang", 240, 328) + node("code", 122, 210) +
      '</g><g class="pulse"><rect x="196" y="166" width="88" height="88" rx="24" fill="url(#haG)" filter="url(#haGl)"/></g><text x="240" y="224" text-anchor="middle" font-size="34" font-weight="800" font-family="Manrope,sans-serif" fill="#fff">TT</text><circle class="ping" cx="240" cy="210" r="60" fill="none" stroke="#22D3EE"/><circle class="ping d2" cx="240" cy="210" r="60" fill="none" stroke="#22D3EE"/>',
    products:
      win(40, 40, 230, 160, "PetroOS", '<g transform="translate(20 50)">' + [0, 1, 2, 3, 4, 5].map((i) => `<rect class="bar" style="animation-delay:-${i * 0.4}s" x="${i * 32}" y="0" width="20" height="90" rx="5" fill="url(#haG)" opacity="${0.55 + i * 0.07}"/>`).join("") + "</g>", "float") +
      win(210, 130, 230, 150, "AN1 CRM", '<g transform="translate(16 40)">' + [0, 1, 2].map((c) => `<rect x="${c * 68}" y="0" width="60" height="96" rx="8" fill="rgba(255,255,255,.04)"/>` + [0, 1].map((r) => `<rect class="float${r ? "3" : "2"}" x="${c * 68 + 6}" y="${8 + r * 40}" width="48" height="30" rx="6" fill="${c === 2 ? "rgba(52,211,153,.35)" : "rgba(37,99,235,.45)"}"/>`).join("")).join("") + "</g>", "float2") +
      win(70, 250, 220, 130, "Twinly", '<g transform="translate(18 46)"><rect width="184" height="10" rx="5" fill="rgba(255,255,255,.18)"/><rect class="type" y="22" width="150" height="10" rx="5" fill="rgba(125,211,252,.55)"/><rect y="44" width="110" height="10" rx="5" fill="rgba(255,255,255,.12)"/><rect class="blink" x="154" y="20" width="2" height="14" fill="#22D3EE"/><g transform="translate(160 56)"><circle r="12" fill="url(#haG)"/><text y="4.5" text-anchor="middle" font-size="12" font-weight="800" fill="#fff" font-family="Manrope,sans-serif">T</text></g></g>', "float3") +
      '<g class="float"><g transform="translate(400 70)"><path d="M0-26c-11 0-19 8-19 19 0 14 19 33 19 33s19-19 19-33C19-18 11-26 0-26z" fill="url(#haG)" filter="url(#haGl)"/><circle cy="-7" r="7" fill="#0B1220"/></g><text x="400" y="124" text-anchor="middle" font-size="10.5" font-weight="700" fill="#7DD3FC" font-family="Inter,sans-serif">Extracto</text></g>',
    industries:
      '<circle cx="240" cy="210" r="200" fill="url(#haR)"/><g transform="translate(130 70)">' +
      hexes.map((h, i) => `<g transform="translate(${h[1] * 110 + 30} ${h[2] * 96 + 30})"><path class="hx" style="animation-delay:${i}s" d="M0-52 45-26 45 26 0 52-45 26-45-26z" fill="rgba(37,99,235,.1)" stroke="rgba(125,211,252,.25)" stroke-width="1.5"/>${ic(h[0], 0, 0, 1.6)}</g>`).join("") +
      '</g><path class="flow" d="M160 100 270 100 380 100M215 196 325 196M160 292 270 292" stroke="#22D3EE" stroke-width="1.2" opacity=".35"/>',
    about:
      '<circle cx="240" cy="210" r="200" fill="url(#haR)"/><path id="haRing" d="M240 70a140 140 0 1 1-.1 0" fill="none"/><g class="vb spin"><text font-size="21" font-weight="700" fill="#7DD3FC" font-family="Inter,Noto Naskh Arabic,sans-serif" letter-spacing="2"><textPath href="#haRing">سنڌي ✦ اردو ✦ English ✦ پنجابی ✦ سرائیکی ✦ ڍاٽڪي ✦ Sindhi ✦ Urdu ✦</textPath></text></g><g class="vb spinr"><circle cx="240" cy="210" r="100" fill="none" stroke="rgba(125,211,252,.25)" stroke-dasharray="1 9" stroke-width="3" stroke-linecap="round"/><circle cx="340" cy="210" r="6" fill="#22D3EE" filter="url(#haGl)"/><circle cx="140" cy="210" r="4" fill="#60A5FA"/></g><g class="pulse"><rect x="190" y="160" width="100" height="100" rx="28" fill="url(#haG)" filter="url(#haGl)"/></g><text x="240" y="226" text-anchor="middle" font-size="40" font-weight="800" font-family="Manrope,sans-serif" fill="#fff">TT</text><g class="float2"><rect x="300" y="320" width="120" height="34" rx="17" fill="#0E1A33" stroke="rgba(125,211,252,.35)"/><circle cx="318" cy="337" r="5" fill="#34D399"/><text x="330" y="341" font-size="11.5" font-weight="600" fill="#E2E8F0" font-family="Inter,sans-serif">Mithi → Karachi</text></g>',
    contact:
      '<circle cx="240" cy="210" r="200" fill="url(#haR)"/><circle class="ping" cx="240" cy="210" r="80" fill="none" stroke="#22D3EE" stroke-width="1.5"/><circle class="ping d2" cx="240" cy="210" r="80" fill="none" stroke="#22D3EE" stroke-width="1.5"/><circle class="ping d3" cx="240" cy="210" r="80" fill="none" stroke="#22D3EE" stroke-width="1.5"/><g class="float"><path d="M168 150h144a22 22 0 0 1 22 22v62a22 22 0 0 1-22 22h-78l-34 28v-28h-32a22 22 0 0 1-22-22v-62a22 22 0 0 1 22-22z" fill="url(#haG)" filter="url(#haGl)"/><circle class="dot" cx="210" cy="203" r="8" fill="#fff"/><circle class="dot" style="animation-delay:.2s" cx="240" cy="203" r="8" fill="#fff"/><circle class="dot" style="animation-delay:.4s" cx="270" cy="203" r="8" fill="#fff"/></g><g class="vb spin18"><path class="flow" d="M240 210 240 50M240 210 400 300M240 210 80 300" stroke="#22D3EE" stroke-width="1.2" opacity=".4"/><g transform="translate(240 50)"><g class="spin18r"><circle r="26" fill="#16A34A"/>' + ic("wa", 0, 0, 1.2, "#fff") + '</g></g><g transform="translate(400 300)"><g class="spin18r"><circle r="26" fill="#0E1A33" stroke="url(#haG)" stroke-width="1.5"/>' + ic("mail", 0, 0, 1.1) + '</g></g><g transform="translate(80 300)"><g class="spin18r"><circle r="26" fill="#0E1A33" stroke="url(#haG)" stroke-width="1.5"/>' + ic("phone", 0, 0, 1.1) + "</g></g></g>",
    start:
      '<g opacity=".5">' + Array.from({ length: 13 }).map((_, i) => `<path d="M${i * 40} 0V420M0 ${i * 35}H480" stroke="rgba(125,211,252,.12)"/>`).join("") + '</g><g transform="translate(60 70)"><rect class="draw" style="--l:1000" width="300" height="230" rx="16" fill="none" stroke="#7DD3FC" stroke-width="2"/><path class="draw" style="--l:300" d="M0 34H300" stroke="#7DD3FC" stroke-width="1.5"/><rect class="draw" style="--l:420;animation-delay:.4s" x="22" y="56" width="150" height="58" rx="8" fill="none" stroke="#22D3EE" stroke-width="2"/><rect class="draw" style="--l:360;animation-delay:.8s" x="190" y="56" width="88" height="150" rx="8" fill="none" stroke="#60A5FA" stroke-width="2"/><path class="draw" style="--l:300;animation-delay:1.2s" d="M22 140H160M22 160H140M22 180H120" stroke="#7DD3FC" stroke-width="2" stroke-linecap="round"/></g><g class="float"><g transform="translate(400 120) rotate(35)"><path d="M0-40c16 10 20 30 13 48H-13C-20-10-16-30 0-40z" fill="url(#haG)" filter="url(#haGl)"/><circle cy="-14" r="7" fill="#0B1220"/><path d="M-13 8l-10 14h12M13 8l10 14H11" fill="#2563EB"/><path class="pulse" d="M-8 10Q0 40 8 10z" fill="#FBBF24"/></g></g><g transform="translate(330 300)"><rect width="120" height="80" rx="12" fill="#0E1A33" stroke="rgba(125,211,252,.35)"/>' + ["Scope", "Design", "Launch"].map((t, i) => `<g transform="translate(14 ${20 + i * 22})"><circle r="7" fill="rgba(52,211,153,.2)" stroke="#34D399"/><path class="draw" style="--l:20;animation-delay:${i * 0.6}s" d="M-3.5 0l2.5 2.5L4-3" fill="none" stroke="#34D399" stroke-width="2"/><text x="14" y="4" font-size="11" fill="#E2E8F0" font-family="Inter,sans-serif">${t}</text></g>`).join("") + "</g>",
    blog:
      '<circle cx="240" cy="210" r="200" fill="url(#haR)"/>' + [2, 1, 0].map((i) => `<g class="float${i ? i + 1 : ""}"><g transform="translate(${110 + i * 34} ${70 + i * 24}) rotate(${-8 + i * 7})"><rect width="210" height="260" rx="16" fill="#0E1A33" stroke="rgba(125,211,252,${0.2 + i * 0.15})"/><rect x="20" y="22" width="90" height="10" rx="5" fill="url(#haG)"/><rect x="20" y="48" width="170" height="70" rx="10" fill="rgba(37,99,235,.18)"/>${i === 0 ? '<rect class="type" x="20" y="140" width="160" height="9" rx="4.5" fill="rgba(226,232,240,.6)"/><rect class="type" style="animation-delay:.7s" x="20" y="160" width="130" height="9" rx="4.5" fill="rgba(226,232,240,.45)"/><rect class="type" style="animation-delay:1.4s" x="20" y="180" width="150" height="9" rx="4.5" fill="rgba(226,232,240,.35)"/>' : '<rect x="20" y="140" width="160" height="9" rx="4.5" fill="rgba(226,232,240,.15)"/><rect x="20" y="160" width="120" height="9" rx="4.5" fill="rgba(226,232,240,.1)"/>'}</g></g>`).join("") + '<g class="float2"><rect x="330" y="300" width="112" height="30" rx="15" fill="rgba(34,211,238,.15)" stroke="#22D3EE"/><text x="386" y="319" text-anchor="middle" font-size="11" font-weight="700" fill="#A5F3FC" font-family="Inter,sans-serif">Language AI</text></g><g class="float3"><rect x="40" y="320" width="104" height="30" rx="15" fill="rgba(37,99,235,.2)" stroke="#60A5FA"/><text x="92" y="339" text-anchor="middle" font-size="11" font-weight="700" fill="#BFDBFE" font-family="Inter,sans-serif">Automation</text></g>',
  };

  if (!A[key]) return null;
  return `<svg viewBox="0 0 480 420" xmlns="http://www.w3.org/2000/svg">${D}${A[key]}</svg>`;
}

export const WD_THEMES: Record<string, {
  n: string; bg: string; nb: string; fg: string; mu: string; ac: string; on: string; cd: string; ln: string; ln2: string; gr: string; ic: string; nav: string[]; cta: string; ey: string; h: string; s: string; b: string[]; f: string[]; c: string[];
}> = {
  "#0B1220": { n: "Text Tech", bg: "#0B1220", nb: "rgba(255,255,255,.03)", fg: "#fff", mu: "#94A3B8", ac: "#2563EB", on: "#fff", cd: "#111C33", ln: "rgba(255,255,255,.08)", ln2: "rgba(255,255,255,.3)", gr: "linear-gradient(135deg,#2563EB,#22D3EE)", ic: "code", nav: ["Services", "Products", "Blog"], cta: "Start a project", ey: "AI and automation", h: "Grow, scale and digitize.", s: "Websites, automation and software for growing businesses.", b: ["Discuss your project", "Our work"], f: ["WhatsApp automation", "Live chat"], c: ["Websites", "AI automation", "Language AI"] },
  "#0B1F44": { n: "AN1 CRM", bg: "#0B1F44", nb: "rgba(255,255,255,.04)", fg: "#fff", mu: "#A5B4CC", ac: "#22D3EE", on: "#0B1F44", cd: "#13295A", ln: "rgba(255,255,255,.1)", ln2: "rgba(255,255,255,.3)", gr: "linear-gradient(135deg,#1E3A8A,#06B6D4)", ic: "users", nav: ["Features", "FAQ"], cta: "Early access", ey: "In development", h: "Every lead, deal and follow-up.", s: "A simple workspace for sales teams.", b: ["Request early access", "Features"], f: ["New lead added", "Follow-up today"], c: ["Leads", "Deals", "Follow-ups"] },
  "#F8FAFC": { n: "TT Blog", bg: "#F8FAFC", nb: "#fff", fg: "#0F172A", mu: "#64748B", ac: "#2563EB", on: "#fff", cd: "#fff", ln: "#E2E8F0", ln2: "#CBD5E1", gr: "linear-gradient(135deg,#0B1220,#1E3A8A)", ic: "layers", nav: ["AI", "Software", "NLP"], cta: "Subscribe", ey: "Featured article", h: "Ideas on AI, automation and software.", s: "Researched, referenced articles.", b: ["Read article", "All posts"], f: ["8 min read", "With references"], c: ["AI Automation", "Case studies", "Language AI"] },
  "#F0FDFA": { n: "BrightSmile", bg: "#F0FDFA", nb: "#fff", fg: "#134E4A", mu: "#4B7A75", ac: "#0D9488", on: "#fff", cd: "#fff", ln: "#CCFBF1", ln2: "#99F6E4", gr: "linear-gradient(135deg,#5EEAD4,#0D9488)", ic: "tooth", nav: ["Treatments", "Doctors", "Timings"], cta: "Book visit", ey: "Dental clinic", h: "Gentle care for every smile.", s: "Check-ups, braces and implants by experienced dentists.", b: ["Book appointment", "WhatsApp us"], f: ["Appointment requested", "Tue, 5:30 pm"], c: ["Check-ups", "Braces", "Implants"] },
  "#0F172A": { n: "Skyline Homes", bg: "#0F172A", nb: "rgba(255,255,255,.03)", fg: "#F8FAFC", mu: "#94A3B8", ac: "#CA8A04", on: "#0F172A", cd: "#1E293B", ln: "rgba(255,255,255,.08)", ln2: "rgba(255,255,255,.3)", gr: "linear-gradient(135deg,#334155,#CA8A04)", ic: "home", nav: ["Buy", "Rent", "Projects"], cta: "List property", ey: "Real estate", h: "Find a home that fits your life.", s: "Verified listings with photos, maps and prices.", b: ["Search homes", "Talk to an agent"], f: ["3 bed apartment", "Enquiry sent"], c: ["Apartments", "Houses", "Commercial"] },
  "#FFF7ED": { n: "Noor Studio", bg: "#FFF7ED", nb: "#fff", fg: "#1F2937", mu: "#6B7280", ac: "#BE123C", on: "#fff", cd: "#fff", ln: "#FFE4E6", ln2: "#FDA4AF", gr: "linear-gradient(135deg,#FB7185,#BE123C)", ic: "bag", nav: ["New in", "Women", "Sale"], cta: "Cart (2)", ey: "New collection", h: "Everyday wear, made to last.", s: "Cash on delivery across Pakistan.", b: ["Shop now", "Size guide"], f: ["Added to cart", "Lawn suit, M"], c: ["Lawn", "Kurtas", "Accessories"] },
  "#1C1917": { n: "Tandoor House", bg: "#1C1917", nb: "rgba(255,255,255,.03)", fg: "#FAFAF9", mu: "#A8A29E", ac: "#D97706", on: "#1C1917", cd: "#292524", ln: "rgba(255,255,255,.08)", ln2: "rgba(255,255,255,.3)", gr: "linear-gradient(135deg,#F59E0B,#B45309)", ic: "food", nav: ["Menu", "Deals", "Reserve"], cta: "Order now", ey: "Fresh from the tandoor", h: "Hot, fresh and delivered fast.", s: "Order online for delivery or pickup.", b: ["View menu", "Book a table"], f: ["Order confirmed", "Ready in 25 min"], c: ["BBQ", "Karahi", "Deals"] },
  "#FEFCE8": { n: "Bright Future", bg: "#FEFCE8", nb: "#fff", fg: "#14532D", mu: "#4D7C5A", ac: "#15803D", on: "#fff", cd: "#fff", ln: "#DCFCE7", ln2: "#86EFAC", gr: "linear-gradient(135deg,#4ADE80,#15803D)", ic: "grad", nav: ["Programmes", "Admissions", "Events"], cta: "Apply", ey: "Admissions open", h: "Learning that builds bright futures.", s: "English and Urdu programmes for every stage.", b: ["Apply now", "Visit campus"], f: ["Enquiry received", "Grade 6"], c: ["Primary", "Secondary", "Events"] },
  "#EEF2FF": { n: "Flowly", bg: "#EEF2FF", nb: "#fff", fg: "#1E1B4B", mu: "#5B5B8A", ac: "#4F46E5", on: "#fff", cd: "#fff", ln: "#E0E7FF", ln2: "#A5B4FC", gr: "linear-gradient(135deg,#818CF8,#4F46E5)", ic: "rocket", nav: ["Product", "Pricing", "Docs"], cta: "Sign up", ey: "Software startup", h: "Automate the busywork.", s: "Connect your tools and save hours every week.", b: ["Start free trial", "Book a demo"], f: ["Workflow live", "12 tasks automated"], c: ["Integrations", "Reports", "Teams"] },
};
