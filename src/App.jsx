import { useState } from "react";

// ─── SECTION ICONS (Lucide-style, free open-source SVG paths) ────────────────
// Source: Lucide Icons (lucide.dev) — ISC License, free to use
const SectionIcon = {
  // 💑 Montas & Cruces → two interlinked rings / infinity-like loops
  Montas: ({ color = "#C0151A", size = 30 }) => (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke={color} strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
      <circle cx="8" cy="12" r="5"/>
      <circle cx="16" cy="12" r="5"/>
    </svg>
  ),
  // 🛍️ Comercios → clean shopping bag
  Comercios: ({ color = "#3A9BC8", size = 30 }) => (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke={color} strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
      <path d="M6 2 3 6v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V6l-3-4z"/>
      <line x1="3" y1="6" x2="21" y2="6"/>
      <path d="M16 10a4 4 0 0 1-8 0"/>
    </svg>
  ),
  // 👶 Camadas → paw print
  Camadas: ({ color = "#C0151A", size = 30 }) => (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke={color} strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
      <circle cx="11" cy="4" r="2"/>
      <circle cx="18" cy="8" r="2"/>
      <circle cx="4" cy="8" r="2"/>
      <circle cx="6.5" cy="15.5" r="2"/>
      <path d="M12 20.7c-2.2-1.5-5-2.3-5.5-4.7-.3-1.4.5-2.8 1.5-3.1 1.1-.3 2.2.2 2.8.9l.7.8.7-.8c.6-.7 1.7-1.2 2.8-.9 1.1.3 1.8 1.7 1.5 3.1-.5 2.4-3.3 3.2-4.5 4.7z"/>
    </svg>
  ),
  // ❤️ Rescate & Adopción → heart with a small plus inside
  Rescate: ({ color = "#8B0E12", size = 30 }) => (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke={color} strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
      <path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z"/>
      <line x1="12" y1="9" x2="12" y2="15"/>
      <line x1="9" y1="12" x2="15" y2="12"/>
    </svg>
  ),
};

// ─── YORKIE FACE — carita dibujada a mano, minimalista ───────────────────────
// ─── PAW ICON — huella de perro generada en Canva ────────────────────────────
// Diseño: Canva AI · "Minimalist Black Paw Print with Rounded Edges"
// ─── HUELLA DE PERRO — PNG exportado de Canva (opción 3 seleccionada por el usuario) ───
// Canva design ID: DAHDStLuqz0 — https://www.canva.com/d/0_fdxUnRQA5Ka0Z
// Exportado como PNG 500×500 con fondo transparente
// Si la URL temporal de Canva expira, se activa automáticamente el fallback SVG
const PAW_CANVA_URL = "https://export-download.canva.com/Luqz0/DAHDStLuqz0/-1/0/0001-2481979594361073557.png?X-Amz-Algorithm=AWS4-HMAC-SHA256&X-Amz-Credential=AKIAQYCGKMUH5AO7UJ26%2F20260307%2Fus-east-1%2Fs3%2Faws4_request&X-Amz-Date=20260307T083112Z&X-Amz-Expires=41407&X-Amz-Signature=032926634542d61212d6075f94d34e2984158cfd5d57120cb622f775b018969e&X-Amz-SignedHeaders=host%3Bx-amz-expected-bucket-owner&response-expires=Sat%2C%2007%20Mar%202026%2020%3A01%3A19%20GMT";

// SVG fallback — huella minimalista para cuando la URL de Canva expire
const PawFallback = ({ size }) => (
  <svg width={size} height={size} viewBox="0 0 100 100" fill="none" xmlns="http://www.w3.org/2000/svg" style={{display:"block"}}>
    {/* Almohadilla central */}
    <path d="M50 46 C37 46 28 55 28 66 C28 78 37 86 50 86 C63 86 72 78 72 66 C72 55 63 46 50 46 Z" fill="#1a1a1a"/>
    {/* 4 dedos — elipses rotadas */}
    <ellipse cx="28" cy="33" rx="9" ry="12" fill="#1a1a1a" transform="rotate(-22 28 33)"/>
    <ellipse cx="42" cy="25" rx="8.5" ry="11.5" fill="#1a1a1a" transform="rotate(-8 42 25)"/>
    <ellipse cx="58" cy="25" rx="8.5" ry="11.5" fill="#1a1a1a" transform="rotate(8 58 25)"/>
    <ellipse cx="72" cy="33" rx="9" ry="12" fill="#1a1a1a" transform="rotate(22 72 33)"/>
  </svg>
);

// Componente principal — usa la imagen de Canva con fallback automático
const YorkieFace = ({ size = 26 }) => {
  const [imgError, setImgError] = React.useState(false);
  return imgError ? (
    <PawFallback size={size} />
  ) : (
    <img
      src={PAW_CANVA_URL}
      alt="huella de perro"
      width={size}
      height={size}
      onError={() => setImgError(true)}
      style={{ display:"block", objectFit:"contain" }}
    />
  );
};

// ─── SVG ICON LIBRARY ─────────────────────────────────────────────────────────
const IC = {
  Home: ({ active }) => (
    <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke={active ? "#C0151A" : "#A0AEC0"} strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
      <path d="M3 9l9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z"/><polyline points="9 22 9 12 15 12 15 22"/>
    </svg>
  ),
  Pet: ({ active }) => (
    <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke={active ? "#C0151A" : "#A0AEC0"} strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
      <path d="M12 5c.5-1 1.5-2 3-2 2 0 3 2 3 4s-1 4-3 5c-1 0-2 .5-3 1.5-.5-1-1.5-1.5-3-1.5-2-1-3-3-3-5s1-4 3-4c1.5 0 2.5 1 3 2Z"/>
      <path d="M9 14c-1.5 1-2.5 2.5-2.5 4.5 0 2 2 3 5.5 3s5.5-1 5.5-3c0-2-1-3.5-2.5-4.5"/>
    </svg>
  ),
  Health: ({ active }) => (
    <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke={active ? "#3A9BC8" : "#A0AEC0"} strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
      <path d="M19 14c1.49-1.46 3-3.21 3-5.5A5.5 5.5 0 0 0 16.5 3c-1.76 0-3 .5-4.5 2-1.5-1.5-2.74-2-4.5-2A5.5 5.5 0 0 0 2 8.5c0 2.3 1.5 4.05 3 5.5l7 7Z"/>
      <path d="M12 9v4M10 11h4"/>
    </svg>
  ),
  Mate: ({ active }) => (
    <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke={active ? "#C0151A" : "#A0AEC0"} strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
      <path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z"/>
    </svg>
  ),
  Shop: ({ active }) => (
    <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke={active ? "#D4A017" : "#A0AEC0"} strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
      <path d="M6 2 3 6v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V6l-3-4z"/><line x1="3" y1="6" x2="21" y2="6"/><path d="M16 10a4 4 0 0 1-8 0"/>
    </svg>
  ),
  Rescue: ({ active }) => (
    <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke={active ? "#C0151A" : "#A0AEC0"} strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
      <path d="M12 21.35l-1.45-1.32C5.4 15.36 2 12.28 2 8.5 2 5.42 4.42 3 7.5 3c1.74 0 3.41.81 4.5 2.09C13.09 3.81 14.76 3 16.5 3 19.58 3 22 5.42 22 8.5c0 3.78-3.4 6.86-8.55 11.54L12 21.35z"/>
    </svg>
  ),
  Admin: ({ active }) => (
    <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke={active ? "#3A9BC8" : "#A0AEC0"} strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
      <rect x="3" y="3" width="7" height="7"/><rect x="14" y="3" width="7" height="7"/><rect x="14" y="14" width="7" height="7"/><rect x="3" y="14" width="7" height="7"/>
    </svg>
  ),
  Bell: ({ count }) => (
    <div style={{position:"relative",display:"inline-flex"}}>
      <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
        <path d="M18 8A6 6 0 0 0 6 8c0 7-3 9-3 9h18s-3-2-3-9"/><path d="M13.73 21a2 2 0 0 1-3.46 0"/>
      </svg>
      {count > 0 && <span style={{position:"absolute",top:-4,right:-4,background:"#D4A017",color:"white",borderRadius:"50%",width:16,height:16,fontSize:9,fontWeight:900,display:"flex",alignItems:"center",justifyContent:"center"}}>{count}</span>}
    </div>
  ),
  YorkieLogo: () => (
    <svg width="80" height="80" viewBox="0 0 24 24" fill="none" stroke="#C0151A" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
      <path d="M12 5c.5-1 1.5-2 3-2 2 0 3 2 3 4s-1 4-3 5c-1 0-2 .5-3 1.5-.5-1-1.5-1.5-3-1.5-2-1-3-3-3-5s1-4 3-4c1.5 0 2.5 1 3 2Z"/>
      <path d="M9 14c-1.5 1-2.5 2.5-2.5 4.5 0 2 2 3 5.5 3s5.5-1 5.5-3c0-2-1-3.5-2.5-4.5"/>
      <circle cx="12" cy="11" r="0.8" fill="#C0151A"/>
    </svg>
  ),
  Check: () => (
    <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="4"><polyline points="20 6 9 17 4 12"/></svg>
  ),
};

// ─── STYLES ───────────────────────────────────────────────────────────────────
const FONT = `@import url('https://fonts.googleapis.com/css2?family=Fredoka+One&family=Nunito:wght@400;600;700;800;900&display=swap');`;
const styles = `
  ${FONT}
  * { box-sizing: border-box; margin: 0; padding: 0; -webkit-tap-highlight-color: transparent; }
  :root {
    --red: #C0151A; --red-dark: #8B0E12; --red-light: #E8272C;
    --blue: #3A9BC8; --blue-dark: #2273A0; --blue-light: #5BB8E8; --blue-pale: #EBF6FC;
    --gold: #D4A017; --gold-light: #FFF3CD; --gold-border: #FFD700;
    --cream: #FFF8F8; --bg: #FBFCFE; --text: #1A1A2E; --text-muted: #6B7280;
    --border: rgba(58,155,200,0.22); --border-red: rgba(192,21,26,0.18);
    --sh-b: 0 2px 14px rgba(58,155,200,0.13); --sh-r: 0 2px 14px rgba(192,21,26,0.10);
    --success: #1E8E3E; --warn: #D97706;
  }
  body { font-family: 'Nunito', sans-serif; background: var(--bg); color: var(--text); }
  .app { min-height: 100vh; }

  /* ── SPLASH (crema – minimalista) ── */
  .splash { position:fixed; inset:0; background:var(--cream); display:flex; flex-direction:column; align-items:center; justify-content:center; padding:32px 24px; z-index:9999; text-align:center; animation:fi 0.5s ease; }
  @keyframes fi { from{opacity:0} to{opacity:1} }
  .sp-logo { width:130px; height:130px; margin:0 auto; display:flex; align-items:center; justify-content:center; }
  .sp-logo img { width:100%; height:100%; object-fit:contain; display:block; filter:drop-shadow(0 6px 18px rgba(0,0,0,0.18)); }
  .sp-yorkie { margin:16px 0 0; }
  .sp-title { font-family:'Fredoka One',cursive; color:var(--red); font-size:32px; line-height:1; }
  .sp-sub { color:var(--text-muted); font-size:11px; font-weight:700; letter-spacing:2px; text-transform:uppercase; margin-top:3px; }
  .sp-mission { font-size:14px; line-height:1.65; color:#64748B; margin:20px 0 36px; font-weight:600; max-width:320px; }
  .sp-btn { background:var(--red); color:white; padding:16px 44px; border-radius:50px; border:none; font-family:'Fredoka One',cursive; font-size:18px; cursor:pointer; box-shadow:0 8px 24px rgba(192,21,26,0.3); transition:all 0.2s; letter-spacing:0.5px; }
  .sp-btn:hover { transform:translateY(-2px); box-shadow:0 12px 32px rgba(192,21,26,0.4); }
  .sp-btn:active { transform:scale(0.96); }
  .sp-bone { position:absolute; font-size:28px; opacity:0.05; pointer-events:none; }

  /* ── NAV ── */
  .nav { background:var(--red-dark); height:62px; padding:0 16px; display:flex; align-items:center; justify-content:space-between; position:sticky; top:0; z-index:100; box-shadow:0 3px 14px rgba(0,0,0,0.28); }
  .nav-logo { display:flex; align-items:center; gap:10px; cursor:pointer; }
  .lc { border-radius:0; overflow:visible; flex-shrink:0; background:transparent; }
  .lc img { width:100%; height:100%; object-fit:contain; display:block; }
  .nav-title { font-family:'Fredoka One',cursive; color:white; font-size:20px; line-height:1; }
  .nav-sub { color:rgba(255,255,255,0.6); font-size:10px; letter-spacing:1.5px; text-transform:uppercase; }
  .nav-right { display:flex; align-items:center; gap:10px; }
  .nav-av { width:34px; height:34px; border-radius:50%; background:var(--blue); border:2px solid rgba(255,255,255,0.5); display:flex; align-items:center; justify-content:center; color:white; font-weight:800; font-size:13px; }
  .adm-tog { background:rgba(255,255,255,0.15); border:1.5px solid rgba(255,255,255,0.3); color:white; padding:4px 12px; border-radius:20px; font-size:11px; font-weight:800; cursor:pointer; font-family:'Nunito',sans-serif; transition:all 0.2s; }
  .adm-tog.on { background:var(--gold); border-color:var(--gold); color:#5A3E00; }

  /* ── BOTTOM NAV ── */
  .bnav { position:fixed; bottom:0; left:0; right:0; background:rgba(255,255,255,0.97); backdrop-filter:blur(12px); border-top:2px solid var(--border-red); display:flex; z-index:100; height:62px; box-shadow:0 -4px 20px rgba(192,21,26,0.09); }
  .bn { flex:1; display:flex; flex-direction:column; align-items:center; justify-content:center; gap:2px; cursor:pointer; color:#CBD5E1; transition:color 0.2s; font-size:9px; font-weight:800; border:none; background:none; font-family:'Nunito',sans-serif; text-transform:uppercase; letter-spacing:0.5px; padding:0; }
  .bn.ap { color:var(--red); }
  .bn.ab { color:var(--blue); }
  .bn.ag { color:var(--gold); }
  .bn.ar { color:var(--red-dark); }
  .bn-ic { padding:2px 6px; }

  /* ── HERO ── */
  .hero { background:linear-gradient(155deg,var(--red-dark) 0%,var(--red) 55%,#E8272C 100%); padding:28px 20px 36px; position:relative; overflow:hidden; }
  .hero::before { content:''; position:absolute; inset:0; background-image:radial-gradient(circle,rgba(255,255,255,0.05) 1px,transparent 1px); background-size:22px 22px; pointer-events:none; }
  .h-bone { position:absolute; opacity:0.07; pointer-events:none; }
  .hero-row { display:flex; align-items:center; gap:15px; position:relative; }
  .hero-hi { color:rgba(255,255,255,0.75); font-size:13px; font-weight:600; margin-bottom:1px; }
  .hero-nm { font-family:'Fredoka One',cursive; color:white; font-size:26px; line-height:1.1; margin-bottom:4px; }
  .hero-pill { display:inline-flex; align-items:center; gap:4px; background:var(--blue); color:white; padding:3px 12px; border-radius:20px; font-size:11px; font-weight:800; border:1.5px solid rgba(255,255,255,0.28); }
  .hero-stats { display:flex; margin-top:20px; background:rgba(0,0,0,0.2); border-radius:14px; overflow:hidden; border:1px solid rgba(255,255,255,0.1); }
  .hst { flex:1; text-align:center; padding:11px 6px; border-right:1px solid rgba(255,255,255,0.1); }
  .hst:last-child { border-right:none; }
  .hst-n { font-family:'Fredoka One',cursive; font-size:22px; color:white; line-height:1; }
  .hst-l { color:rgba(255,255,255,0.6); font-size:10px; font-weight:700; text-transform:uppercase; margin-top:1px; }

  /* ── PAGE HEADER ── */
  .phd { background:linear-gradient(135deg,var(--red-dark) 0%,var(--red) 100%); padding:18px 20px 16px; display:flex; align-items:center; gap:14px; position:relative; overflow:hidden; }
  .phd::before { content:''; position:absolute; inset:0; background-image:radial-gradient(circle,rgba(255,255,255,0.04) 1px,transparent 1px); background-size:20px 20px; pointer-events:none; }
  .phd-logo { width:56px; height:56px; flex-shrink:0; position:relative; z-index:1; }
  .phd-logo img { width:100%; height:100%; object-fit:contain; filter:drop-shadow(0 2px 8px rgba(0,0,0,0.3)); }
  .phd-text { position:relative; z-index:1; }
  .phd-t { font-family:'Fredoka One',cursive; color:white; font-size:22px; margin-bottom:1px; line-height:1.1; }
  .phd-s { color:rgba(255,255,255,0.68); font-size:13px; font-weight:600; }

  /* ── CONTENT ── */
  .content { padding:18px 16px 80px; max-width:600px; margin:0 auto; }

  /* ── SECTION TITLE ── */
  .st { font-family:'Fredoka One',cursive; font-size:18px; color:var(--red-dark); margin-bottom:13px; display:flex; align-items:center; gap:8px; }
  .st::after { content:''; flex:1; height:2px; background:linear-gradient(to right,var(--border-red),transparent); border-radius:1px; }

  /* ── CARD ── */
  .card { background:white; border:1.5px solid var(--border); border-radius:18px; padding:18px; margin-bottom:13px; box-shadow:var(--sh-b); }

  /* ── CARNET ── */
  .carnet { background:linear-gradient(135deg,var(--red-dark) 0%,var(--red) 60%,#D41A1F 100%); border-radius:20px; padding:20px; color:white; border:3px solid rgba(255,255,255,0.18); position:relative; overflow:hidden; box-shadow:0 6px 28px rgba(192,21,26,0.4); }
  .carnet::before { content:''; position:absolute; inset:0; background-image:radial-gradient(circle,rgba(255,255,255,0.04) 1px,transparent 1px); background-size:18px 18px; pointer-events:none; }
  .cn-bone { position:absolute; right:-18px; top:-8px; font-size:78px; opacity:0.06; transform:rotate(20deg); pointer-events:none; }
  .cn-top { display:flex; align-items:center; gap:12px; margin-bottom:15px; position:relative; }
  .cn-lc { width:52px; height:52px; border-radius:0; background:transparent; overflow:visible; flex-shrink:0; }
  .cn-lc img { width:100%; height:100%; object-fit:contain; filter:drop-shadow(0 2px 6px rgba(0,0,0,0.25)); }
  .cn-org { font-family:'Fredoka One',cursive; font-size:15px; line-height:1.1; }
  .cn-ctr { font-size:10px; color:rgba(255,255,255,0.58); letter-spacing:1.5px; text-transform:uppercase; margin-top:2px; }
  .cn-body { display:flex; justify-content:space-between; align-items:flex-end; gap:14px; position:relative; }
  .cn-info { flex:1; min-width:0; }
  .cn-name { font-family:'Fredoka One',cursive; font-size:22px; line-height:1.1; margin-bottom:2px; }
  .cn-id { color:rgba(255,255,255,0.65); font-size:11px; letter-spacing:2px; margin-bottom:9px; font-weight:700; }
  .cn-det { font-size:12px; color:rgba(255,255,255,0.8); line-height:1.9; font-weight:600; }
  .cn-qr { width:80px; height:80px; background:white; border-radius:10px; display:flex; align-items:center; justify-content:center; padding:6px; flex-shrink:0; box-shadow:0 2px 8px rgba(0,0,0,0.2); }
  .cn-ft { margin-top:15px; padding-top:13px; border-top:1px solid rgba(255,255,255,0.14); display:flex; justify-content:space-between; align-items:center; }
  .cn-disc { display:flex; align-items:center; gap:5px; background:var(--blue); color:white; padding:4px 12px; border-radius:20px; font-size:11px; font-weight:800; border:1.5px solid rgba(255,255,255,0.28); }
  .cn-valid { font-size:11px; color:rgba(255,255,255,0.48); font-weight:600; }

  /* ── QUICK GRID ── */
  .qgrid { display:grid; grid-template-columns:1fr 1fr; gap:10px; margin-bottom:22px; }
  .qbtn { background:white; border:2px solid var(--border); border-radius:18px; padding:20px 11px 16px; cursor:pointer; text-align:center; transition:all 0.22s; font-family:'Nunito',sans-serif; box-shadow:var(--sh-b); }
  .qbtn:hover { border-color:var(--blue); transform:translateY(-3px); box-shadow:0 8px 22px rgba(58,155,200,0.18); }
  .q-ico-wrap { width:54px; height:54px; border-radius:15px; display:flex; align-items:center; justify-content:center; margin:0 auto 10px; }
  .q-ico-wrap.red { background:#FFF0F0; border:1.5px solid rgba(192,21,26,0.15); }
  .q-ico-wrap.blue { background:var(--blue-pale); border:1.5px solid rgba(58,155,200,0.2); }
  .q-ico-wrap.dark { background:#FFF5F5; border:1.5px solid rgba(139,14,18,0.15); }
  .q-lbl { font-size:12px; font-weight:800; color:var(--text); line-height:1.3; }
  .q-sub { font-size:10px; color:var(--text-muted); margin-top:3px; font-weight:600; }

  /* ── PET CHIP ── */
  .pc { background:white; border:1.5px solid var(--border); border-radius:14px; padding:12px 14px; display:flex; align-items:center; gap:11px; margin-bottom:9px; cursor:pointer; transition:all 0.2s; box-shadow:var(--sh-b); }
  .pc:hover { border-color:var(--blue); }
  .pc-emo { width:42px; height:42px; background:var(--blue-pale); border-radius:11px; border:1px solid var(--border); display:flex; align-items:center; justify-content:center; font-size:22px; }
  .pc-nm { font-weight:800; font-size:14px; }
  .pc-mt { font-size:11px; color:var(--text-muted); font-weight:600; }
  .pc-bdg { margin-left:auto; font-size:10px; font-weight:800; padding:3px 9px; border-radius:20px; white-space:nowrap; }
  .bdg-p { background:#FFF3CD; color:#7A5200; border:1px solid var(--gold-border); }
  .bdg-n { background:#F1F5F9; color:var(--text-muted); border:1px solid #E2E8F0; }
  .bdg-r { background:var(--gold-light); color:#856404; border:1px solid var(--gold-border); }
  .bdg-h { background:#FFF0F0; color:var(--red); border:1px solid #FF9999; }

  /* ── ALERTS ── */
  .al { padding:12px 14px; border-radius:13px; margin-bottom:13px; font-size:13px; font-weight:700; display:flex; align-items:flex-start; gap:10px; }
  .al-b { background:var(--blue-pale); border:1.5px solid var(--border); color:var(--blue-dark); }
  .al-r { background:#FFF5F5; border:1.5px solid var(--border-red); color:var(--red-dark); }
  .al-g { background:var(--gold-light); border:2px solid var(--gold-border); color:#856404; }

  /* ── HEAT ── */
  .heat-al { background:#FFF0F0; border:2px solid #FF6B6B; border-radius:16px; padding:14px; margin-bottom:13px; display:flex; align-items:center; gap:12px; }
  .heat-al.urgent { border-color:var(--red); animation:pulse 1.5s infinite; }
  @keyframes pulse { 0%,100%{border-color:var(--red)} 50%{border-color:#FF9999} }
  .hprog { background:#F1F5F9; border-radius:10px; height:7px; margin:7px 0; overflow:hidden; }
  .hfill { height:100%; border-radius:10px; transition:width 0.5s; }
  .hf-u { background:linear-gradient(to right,var(--red-dark),var(--red)); }
  .hf-w { background:linear-gradient(to right,#F59E0B,#FBBF24); }
  .hf-b { background:linear-gradient(to right,var(--blue),var(--blue-light)); }

  /* ── RETIRE ── */
  .retire { background:linear-gradient(135deg,#FFF9E6 0%,#FFECB3 100%); border:2px solid var(--gold-border); border-radius:20px; padding:20px; margin-bottom:13px; text-align:center; }
  .ret-t { font-family:'Fredoka One',cursive; color:#856404; font-size:20px; margin:8px 0 4px; }
  .ret-s { font-size:12px; color:#856404; margin-bottom:10px; }
  .ret-b { background:white; padding:10px; border-radius:10px; font-size:11px; border:1px solid var(--gold-border); color:#5A3E00; font-weight:700; }

  /* ── DOG CARD ── */
  .dc { background:white; border:1.5px solid var(--border); border-radius:18px; overflow:hidden; margin-bottom:13px; box-shadow:var(--sh-b); cursor:pointer; transition:all 0.2s; }
  .dc:hover { transform:translateY(-2px); box-shadow:0 8px 26px rgba(58,155,200,0.2); border-color:var(--blue); }
  .dc-top { background:linear-gradient(135deg,var(--blue) 0%,var(--blue-dark) 100%); height:126px; display:flex; align-items:center; justify-content:center; font-size:70px; position:relative; }
  .pb { position:absolute; top:10px; right:10px; padding:3px 10px; border-radius:20px; font-size:11px; font-weight:800; border:1.5px solid rgba(255,255,255,0.5); }
  .pb-y { background:#FFD700; color:#5A3E00; }
  .pb-n { background:rgba(0,0,0,0.28); color:white; }
  .dc-body { padding:14px; }
  .dc-nm { font-family:'Fredoka One',cursive; font-size:18px; color:var(--text); margin-bottom:2px; }
  .dc-mt { font-size:12px; color:var(--text-muted); font-weight:600; margin-bottom:9px; }
  .tags { display:flex; gap:5px; flex-wrap:wrap; margin-bottom:9px; }
  .tag { background:var(--blue-pale); border:1px solid var(--border); color:var(--blue-dark); padding:3px 9px; border-radius:20px; font-size:11px; font-weight:700; }
  .dc-ow { display:flex; align-items:center; gap:6px; font-size:12px; color:var(--text-muted); font-weight:600; }
  .ow-dot { width:22px; height:22px; border-radius:50%; background:var(--red); color:white; display:flex; align-items:center; justify-content:center; font-size:10px; font-weight:800; }

  /* ── RESCUE CARD ── */
  .resc-card { background:white; border:1.5px solid var(--border-red); border-radius:18px; overflow:hidden; margin-bottom:13px; box-shadow:var(--sh-r); }
  .resc-top { background:linear-gradient(135deg,var(--red) 0%,var(--red-dark) 100%); padding:16px 18px; display:flex; align-items:center; gap:13px; }
  .resc-badge { background:rgba(255,255,255,0.2); border:1.5px solid rgba(255,255,255,0.4); color:white; padding:3px 9px; border-radius:20px; font-size:10px; font-weight:900; }
  .resc-title { font-family:'Fredoka One',cursive; color:white; font-size:18px; }
  .resc-sub { color:rgba(255,255,255,0.75); font-size:12px; font-weight:600; }
  .resc-body { padding:14px 16px; }
  .resc-story { font-size:13px; line-height:1.65; color:var(--text); font-weight:600; margin-bottom:10px; }
  .resc-needs { display:flex; gap:6px; flex-wrap:wrap; margin-bottom:13px; }
  .resc-need { background:#FFF5F5; border:1.5px solid var(--border-red); color:var(--red-dark); padding:3px 10px; border-radius:20px; font-size:11px; font-weight:700; }
  .alert-card { background:#FFF1F2; border:2px solid var(--border-red); border-radius:16px; padding:16px; margin-bottom:13px; }
  .alert-card-t { color:var(--red-dark); font-size:15px; font-weight:800; margin-bottom:5px; }
  .alert-card-b { font-size:12px; color:#9F1239; font-weight:600; line-height:1.5; }

  /* ── TABS ── */
  .tabs { display:flex; gap:5px; margin-bottom:17px; }
  .tab { flex:1; padding:10px 6px; border:2px solid var(--border); background:white; border-radius:12px; cursor:pointer; font-family:'Nunito',sans-serif; font-size:12px; font-weight:700; color:var(--text-muted); transition:all 0.2s; text-align:center; }
  .tab.active { background:var(--blue); color:white; border-color:var(--blue); box-shadow:0 4px 12px rgba(58,155,200,0.3); }

  /* ── COMMERCE ── */
  .cc { background:white; border:1.5px solid var(--border); border-radius:15px; padding:13px 15px; display:flex; align-items:center; gap:13px; margin-bottom:9px; transition:all 0.2s; cursor:pointer; box-shadow:var(--sh-b); }
  .cc:hover { border-color:var(--blue); transform:translateX(2px); }
  .cc-ico { font-size:28px; width:48px; height:48px; background:var(--blue-pale); border-radius:13px; display:flex; align-items:center; justify-content:center; flex-shrink:0; border:1px solid var(--border); }
  .cc-nm { font-weight:800; font-size:14px; margin-bottom:2px; }
  .cc-desc { font-size:12px; color:var(--text-muted); font-weight:600; margin-bottom:5px; }
  .dp { display:inline-block; background:var(--red); color:white; padding:2px 10px; border-radius:20px; font-size:11px; font-weight:800; }

  /* ── LITTER ── */
  .lc2 { background:white; border:1.5px solid var(--border); border-radius:18px; padding:17px; margin-bottom:13px; box-shadow:var(--sh-b); }
  .lh { display:flex; align-items:flex-start; gap:10px; margin-bottom:13px; }
  .lic { font-size:34px; background:rgba(58,155,200,0.1); border-radius:11px; width:50px; height:50px; display:flex; align-items:center; justify-content:center; flex-shrink:0; }
  .lt { font-family:'Fredoka One',cursive; font-size:16px; color:var(--text); line-height:1.2; }
  .ls2 { font-size:12px; color:var(--text-muted); font-weight:600; margin-top:2px; }
  .lp2 { font-family:'Fredoka One',cursive; font-size:20px; color:var(--red); margin-left:auto; flex-shrink:0; }
  .pups { display:flex; gap:5px; flex-wrap:wrap; margin-bottom:12px; }
  .pup { background:var(--blue-pale); border:1.5px solid var(--border); border-radius:10px; padding:6px 9px; font-size:11px; text-align:center; min-width:54px; }
  .pup-s { font-size:17px; line-height:1; }
  .pup-c { color:var(--text-muted); font-size:10px; font-weight:700; margin-top:2px; }

  /* ── ADOPT ── */
  .adc { background:white; border:1.5px solid var(--border); border-radius:18px; overflow:hidden; margin-bottom:13px; box-shadow:var(--sh-b); }
  .ad-top { background:linear-gradient(135deg,var(--red) 0%,var(--red-dark) 100%); height:145px; display:flex; align-items:center; justify-content:center; font-size:70px; position:relative; }
  .ad-gen { position:absolute; top:10px; left:10px; background:white; color:var(--red); padding:3px 10px; border-radius:20px; font-size:11px; font-weight:800; }
  .ad-ster { position:absolute; top:10px; right:10px; background:rgba(0,0,0,0.28); color:white; padding:3px 10px; border-radius:20px; font-size:11px; font-weight:800; }
  .ad-body { padding:15px; }
  .ad-nm { font-family:'Fredoka One',cursive; font-size:20px; margin-bottom:3px; }
  .ad-mt { font-size:12px; color:var(--text-muted); font-weight:600; margin-bottom:7px; }
  .ad-st { font-size:13px; line-height:1.6; color:var(--text); margin-bottom:7px; font-weight:600; }
  .ad-rs { font-size:12px; color:var(--text-muted); background:var(--blue-pale); border-radius:8px; padding:8px 10px; margin-bottom:13px; font-weight:600; }

  /* ── VAX ── */
  .vr { display:flex; align-items:center; padding:11px 0; border-bottom:1px solid #F0F0F0; gap:12px; }
  .vr:last-child { border-bottom:none; }
  .vck { width:22px; height:22px; border-radius:50%; border:2px solid #E2E8F0; display:flex; align-items:center; justify-content:center; flex-shrink:0; }
  .vck.ok { background:#10B981; border-color:#10B981; }
  .vck.wn { background:#F59E0B; border-color:#F59E0B; }
  .vck.ex { background:#EF4444; border-color:#EF4444; }
  .vnm { font-weight:700; font-size:14px; }
  .vdt { font-size:12px; color:var(--text-muted); }
  .vst { font-size:12px; font-weight:800; }
  .vs-ok { color:var(--success); }
  .vs-w { color:var(--warn); }
  .vs-e { color:#EF4444; }

  /* ── NOTIF ── */
  .nc { background:white; border:1.5px solid var(--gold-border); border-radius:16px; padding:16px; margin-bottom:11px; box-shadow:0 2px 12px rgba(212,160,23,0.15); animation:ni 0.35s ease; }
  @keyframes ni { from{transform:translateY(-10px);opacity:0} to{transform:translateY(0);opacity:1} }
  .nl { font-size:10px; font-weight:900; color:var(--gold); letter-spacing:1.5px; text-transform:uppercase; display:block; margin-bottom:4px; }
  .nt { font-family:'Fredoka One',cursive; font-size:17px; color:var(--text); margin-bottom:3px; }
  .nb { font-size:13px; color:var(--text-muted); font-weight:600; margin-bottom:10px; }
  .nc-code { margin-top:10px; padding-top:10px; border-top:1px solid #FEF9C3; font-size:10px; font-weight:900; color:var(--gold); letter-spacing:1px; }

  /* ── ADMIN ── */
  .adm-grid { display:grid; grid-template-columns:1fr 1fr; gap:10px; margin-bottom:16px; }
  .adm-stat { background:white; border:1.5px solid var(--border); border-radius:15px; padding:16px 12px; text-align:center; box-shadow:var(--sh-b); }
  .adm-n { font-family:'Fredoka One',cursive; font-size:28px; line-height:1; }
  .adm-l { font-size:11px; font-weight:700; color:var(--text-muted); margin-top:3px; }
  .adm-ab { background:white; border:1.5px solid var(--border); border-radius:13px; padding:13px 16px; cursor:pointer; font-family:'Nunito',sans-serif; font-weight:700; font-size:13px; color:var(--text); text-align:left; transition:all 0.2s; box-shadow:var(--sh-b); display:flex; align-items:center; gap:10px; margin-bottom:8px; }
  .adm-ab:hover { border-color:var(--blue); background:var(--blue-pale); }

  /* ── PROFILE ── */
  .prof-hero { background:linear-gradient(135deg,var(--red-dark) 0%,var(--red) 100%); border-radius:20px; padding:24px; color:white; text-align:center; margin-bottom:15px; position:relative; overflow:hidden; }
  .prof-av { width:74px; height:74px; border-radius:50%; background:var(--blue); display:flex; align-items:center; justify-content:center; font-size:29px; font-weight:800; color:white; margin:0 auto 11px; border:3px solid rgba(255,255,255,0.45); }
  .prof-nm { font-family:'Fredoka One',cursive; font-size:23px; }
  .prof-em { color:rgba(255,255,255,0.65); font-size:13px; font-weight:600; margin-top:2px; }
  .prof-pill { display:inline-block; margin-top:9px; background:var(--blue); color:white; padding:3px 14px; border-radius:20px; font-size:11px; font-weight:800; letter-spacing:1px; }

  /* ── FORM ── */
  .fg { margin-bottom:13px; }
  .fl { display:block; font-size:11px; font-weight:800; color:var(--text-muted); margin-bottom:5px; text-transform:uppercase; letter-spacing:0.8px; }
  .fi { width:100%; padding:11px 14px; border:2px solid var(--border); border-radius:12px; font-family:'Nunito',sans-serif; font-size:14px; font-weight:600; background:white; color:var(--text); transition:border-color 0.2s; outline:none; }
  .fi:focus { border-color:var(--blue); box-shadow:0 0 0 3px rgba(58,155,200,0.1); }
  .fi::placeholder { color:#CBD5E1; font-weight:600; }
  select.fi { cursor:pointer; }
  textarea.fi { resize:vertical; min-height:86px; }
  .g2 { display:grid; grid-template-columns:1fr 1fr; gap:11px; }

  /* ── BUTTONS ── */
  .btn { padding:12px 22px; border-radius:12px; border:none; cursor:pointer; font-family:'Nunito',sans-serif; font-size:14px; font-weight:800; transition:all 0.2s; display:inline-flex; align-items:center; gap:7px; }
  .br { background:var(--red); color:white; box-shadow:0 4px 12px rgba(192,21,26,0.28); }
  .br:hover { background:var(--red-light); transform:translateY(-1px); }
  .bb { background:var(--blue); color:white; box-shadow:0 4px 12px rgba(58,155,200,0.28); }
  .bb:hover { background:var(--blue-light); transform:translateY(-1px); }
  .bo { background:none; border:2px solid var(--border); color:var(--text-muted); font-weight:700; }
  .bo:hover { border-color:var(--blue); color:var(--blue); }
  .bdis { background:#E5E7EB; color:#9CA3AF; cursor:not-allowed; box-shadow:none; }
  .full { width:100%; justify-content:center; }
  .sm { padding:8px 14px; font-size:12px; }

  /* ── UPLOAD ── */
  .ubox { border:2px dashed var(--border); border-radius:12px; padding:18px; text-align:center; color:var(--text-muted); font-size:13px; cursor:pointer; background:var(--blue-pale); transition:border-color 0.2s; font-weight:700; }
  .ubox:hover { border-color:var(--blue); }

  /* ── MODAL ── */
  .ov { position:fixed; inset:0; background:rgba(0,0,0,0.54); z-index:200; display:flex; align-items:flex-end; }
  .modal { background:var(--cream); border-radius:24px 24px 0 0; padding:18px 18px 30px; width:100%; max-height:92vh; overflow-y:auto; }
  .mh { width:40px; height:4px; background:#E2E8F0; border-radius:2px; margin:0 auto 16px; }
  .mt { font-family:'Fredoka One',cursive; font-size:21px; color:var(--red-dark); margin-bottom:16px; }

  /* ── TOAST ── */
  .toast { position:fixed; top:70px; left:14px; right:14px; z-index:300; background:white; border:2px solid var(--blue); border-radius:14px; padding:12px 15px; font-size:14px; font-weight:700; color:var(--text); box-shadow:0 8px 28px rgba(58,155,200,0.24); display:flex; align-items:center; gap:8px; animation:tsd 0.3s ease; }
  @keyframes tsd { from{transform:translateY(-18px);opacity:0} to{transform:translateY(0);opacity:1} }

  /* ── LOGIN ── */
  .ls { min-height:100vh; background:linear-gradient(180deg,var(--red-dark) 0%,var(--red) 40%,#E8272C 70%,#C01016 100%); display:flex; flex-direction:column; align-items:center; justify-content:center; padding:30px 22px; position:relative; overflow:hidden; }
  .ls-bone { position:absolute; font-size:34px; opacity:0.07; }
  .ls-logo { width:150px; height:150px; margin:0 auto; display:flex; align-items:center; justify-content:center; }
  .ls-logo img { width:100%; height:100%; object-fit:contain; filter:drop-shadow(0 8px 24px rgba(0,0,0,0.3)); }
  .ls-ribbon { background:var(--red-dark); color:white; font-family:'Fredoka One',cursive; font-size:22px; padding:5px 30px; margin-top:-7px; letter-spacing:1px; clip-path:polygon(12px 0,calc(100% - 12px) 0,100% 50%,calc(100% - 12px) 100%,12px 100%,0 50%); }
  .ls-tag { color:rgba(255,255,255,0.72); font-size:13px; font-weight:700; margin:11px 0 26px; letter-spacing:1px; text-transform:uppercase; }
  .ls-card { background:white; border-radius:24px; padding:22px; width:100%; max-width:380px; box-shadow:0 12px 48px rgba(0,0,0,0.24); }
  .ls-ct { font-family:'Fredoka One',cursive; font-size:18px; color:var(--red-dark); margin-bottom:17px; text-align:center; }
  .gb { width:100%; padding:13px; background:white; border:2px solid #E2E8F0; border-radius:12px; display:flex; align-items:center; justify-content:center; gap:10px; font-family:'Nunito',sans-serif; font-size:14px; font-weight:800; cursor:pointer; color:var(--text); transition:all 0.2s; margin-bottom:13px; }
  .gb:hover { border-color:var(--blue); background:var(--blue-pale); transform:translateY(-1px); }
  .divl { display:flex; align-items:center; gap:10px; margin-bottom:13px; }
  .divv { flex:1; height:2px; background:#F1F5F9; border-radius:1px; }
  .divt { color:var(--text-muted); font-size:12px; font-weight:700; }
  .ls-ft { text-align:center; color:var(--text-muted); font-size:12px; font-weight:700; margin-top:13px; }
  .ls-ft a { color:var(--red); cursor:pointer; }
`;

// ─── QR ───────────────────────────────────────────────────────────────────────
const QRCode = ({ size = 68 }) => {
  const p = [
    [1,1,1,1,1,1,1,0,1,0,1,1,1,1,1,1,1],[1,0,0,0,0,0,1,0,0,1,1,0,0,0,0,0,1],
    [1,0,1,1,1,0,1,0,1,0,1,0,1,1,1,0,1],[1,0,1,1,1,0,1,0,0,1,0,0,1,1,1,0,1],
    [1,0,1,1,1,0,1,0,1,1,1,0,1,1,1,0,1],[1,0,0,0,0,0,1,0,0,0,1,0,0,0,0,0,1],
    [1,1,1,1,1,1,1,0,1,0,1,1,1,1,1,1,1],[0,0,0,0,0,0,0,0,1,0,0,0,0,0,0,0,0],
    [1,0,1,1,0,1,1,1,0,1,1,0,1,0,1,1,0],[0,1,0,0,1,0,0,0,1,1,0,1,1,0,0,1,1],
    [1,1,1,1,1,1,1,0,0,0,1,1,0,1,0,0,1],[1,0,0,0,0,0,1,0,1,0,1,0,1,1,0,1,0],
    [1,0,1,1,1,0,1,0,0,1,0,0,1,0,1,1,1],[1,0,1,1,1,0,1,0,1,0,1,0,0,1,0,0,1],
    [1,0,1,1,1,0,1,0,0,1,1,1,0,1,0,1,0],[1,0,0,0,0,0,1,0,1,0,0,0,1,0,1,0,1],
    [1,1,1,1,1,1,1,0,0,1,0,1,0,0,0,1,0],
  ];
  const c = size / 17;
  return (
    <svg width={size} height={size} viewBox={`0 0 ${size} ${size}`}>
      {p.map((row, r) => row.map((v, col) => v ? (
        <rect key={`${r}-${col}`} x={col*c} y={r*c} width={c-0.5} height={c-0.5} fill="#1A1A2E" rx="0.8"/>
      ) : null))}
    </svg>
  );
};

const LOGO = "/mnt/user-data/uploads/YORKIES.png";
const LC = ({ sz = 44, shadow = false }) => (
  <div className="lc" style={{ width: sz, height: sz, background:"transparent" }}>
    <img src={LOGO} alt="YorkiesRD" style={{width:"100%", height:"100%", objectFit:"contain", filter: shadow ? "drop-shadow(0 4px 14px rgba(0,0,0,0.35))" : "drop-shadow(0 2px 6px rgba(0,0,0,0.2))"}} />
  </div>
);

// ─── CONSTANTS ────────────────────────────────────────────────────────────────
const LIMITE_PARTOS = 5;
const playSound = (url) => { try { const a = new Audio(url); a.volume = 0.3; a.play().catch(()=>{}); } catch(e){} };
const SFX = { bark:"https://assets.mixkit.co/active_storage/sfx/951/951-preview.mp3", magic:"https://assets.mixkit.co/active_storage/sfx/2019/2019-preview.mp3", notify:"https://assets.mixkit.co/active_storage/sfx/2869/2869-preview.mp3" };

// ─── DATA ─────────────────────────────────────────────────────────────────────
const DOGS_MONTA = [
  { id:1, name:"Max Dorado", age:"3 años", weight:"3.2 kg", owner:"Carlos M.", pedigree:true, tags:["AKC","Campeón","Tri-color"], desc:"Excelente ejemplar con registro AKC. Padre de campeones nacionales.", emoji:"🐕" },
  { id:2, name:"Rey Chocolate", age:"2 años", weight:"2.8 kg", owner:"Roberto G.", pedigree:false, tags:["Sano","Vacunado","Activo"], desc:"Yorkie de 2 años, muy activo y saludable. Excelente temperamento.", emoji:"🐶" },
  { id:3, name:"Duke Platinum", age:"4 años", weight:"3.5 kg", owner:"Miguel S.", pedigree:true, tags:["AKC","Show Quality","Azul y Oro"], desc:"Campeón regional. Ideal para mejorar línea genética de alto nivel.", emoji:"🐕" },
];
const DOGS_CRUCE = [
  { id:4, name:"Luna Bella", age:"2 años", weight:"2.5 kg", owner:"Ana R.", pedigree:true, tags:["Saludable","Lista","Pedigree"], desc:"Hembra ideal para cruce. Muy sana y con excelente pedigree registrado.", emoji:"🐾" },
  { id:5, name:"Princesa", age:"3 años", weight:"2.7 kg", owner:"María C.", pedigree:false, tags:["Vacunada","Activa","Cariñosa"], desc:"Yorkie dulce y cariñosa, lista para su primer cruce esta temporada.", emoji:"🐩" },
];
const COMMERCES = [
  { name:"PetLand Santo Domingo", desc:"Todo para tu mascota", discount:"15% descuento", icon:"🏪", zone:"Piantini" },
  { name:"Clínica Veterinaria Imperial", desc:"Consultas y cirugías", discount:"20% en consultas", icon:"🏥", zone:"Naco" },
  { name:"Grooming Paradise", desc:"Spa y grooming profesional", discount:"25% en baños", icon:"✂️", zone:"Bella Vista" },
  { name:"PetFood Premium RD", desc:"Nutrición especializada", discount:"10% en alimentos", icon:"🍖", zone:"Ágora Mall" },
  { name:"FotoMascotas RD", desc:"Fotografía profesional", discount:"30% en sesiones", icon:"📸", zone:"Zona Colonial" },
];
const LITTERS = [
  { id:1, name:"Camada Max × Luna", date:"Ene 2025", pups:[{s:"♂",c:"Tri-color"},{s:"♀",c:"Azul y Oro"},{s:"♂",c:"Chocolate"},{s:"♀",c:"Tri-color"}], price:"RD$18,000", pedigree:true, owner:"Carlos & Ana" },
  { id:2, name:"Camada Duke × Princesa", date:"Feb 2025", pups:[{s:"♀",c:"Dorado"},{s:"♂",c:"Azul y Oro"},{s:"♀",c:"Negro y Fuego"}], price:"RD$25,000", pedigree:true, owner:"Miguel & María" },
];
const ADOPTIONS = [
  { id:1, name:"Coco", age:"1 año", reason:"Dueño se mudó al exterior", story:"Coco es un yorkshire terrier muy cariñoso que necesita un hogar lleno de amor. Excelente con niños y otros perros.", emoji:"🐕", gender:"Macho", sterilized:true },
  { id:2, name:"Canela", age:"8 meses", reason:"Camada sin colocar", story:"Canela es una cachorra juguetona y llena de energía. Vacunada y desparasitada, lista para su nuevo hogar.", emoji:"🐶", gender:"Hembra", sterilized:false },
];
const RESCUES = [
  { id:1, emoji:"🐕", name:"Rocky", age:"2 años", zone:"Santo Domingo Este", story:"Encontrado en la calle, desnutrido pero en recuperación. Necesita hogar temporal urgente mientras se rehabilita.", needs:["Hogar temporal","Alimentación","Cuidados vet."], urgent:true },
  { id:2, emoji:"🐶", name:"Tiny", age:"4 meses", zone:"Los Alcarrizos", story:"Cachorra rescatada de situación de abandono. Muy asustada pero cariñosa con paciencia y amor.", needs:["Familia permanente","Socialización"], urgent:false },
  { id:3, emoji:"🐾", name:"Bella", age:"5 años", zone:"Santiago", story:"Hembra adulta entregada voluntariamente por familia que no puede mantenerla. Sociable y entrenada.", needs:["Adopción","Hogar tranquilo"], urgent:false },
];
const ADMIN_OFFERS = [
  { label:"📢 Oferta Salud", partner:"Veterinaria RD", text:"Peluquería gratis por chequeo general. Válido esta semana." },
  { label:"🛍️ Oferta Tienda", partner:"Pet Shop VIP", text:"15% off en todos los accesorios de lujo para tu Yorkie." },
  { label:"✂️ Oferta Grooming", partner:"Grooming Paradise", text:"Baño y corte completo gratis en tu próxima visita." },
  { label:"💊 Oferta Farmacia", partner:"VetFarma RD", text:"20% descuento en desparasitantes y vitaminas importadas." },
];

// ─── HEAT LOGIC ───────────────────────────────────────────────────────────────
const calcHeat = (lastHeatStr) => {
  const last = new Date(lastHeatStr);
  const next = new Date(last); next.setMonth(last.getMonth() + 6);
  const today = new Date();
  const diffDays = Math.ceil((next - today) / (1000 * 60 * 60 * 24));
  const pct = Math.min(100, Math.round(((182 - Math.max(diffDays, 0)) / 182) * 100));
  return { date: next.toLocaleDateString("es-DO",{day:"2-digit",month:"long",year:"numeric"}), days:diffDays, urgent:diffDays<=15, warning:diffDays>15&&diffDays<=30, pct };
};

// ─── PAGE HEADER with logo ────────────────────────────────────────────────────
const PageHeader = ({ title, sub }) => (
  <div className="phd">
    <div className="phd-logo">
      <img src={LOGO} alt="YorkiesRD" />
    </div>
    <div className="phd-text">
      <div className="phd-t">{title}</div>
      <div className="phd-s">{sub}</div>
    </div>
  </div>
);

// ─── MAIN ─────────────────────────────────────────────────────────────────────
export default function YorkiesRD() {
  const [splashed, setSplashed] = useState(false);
  const [loggedIn, setLoggedIn] = useState(false);
  const [isAdmin, setIsAdmin] = useState(false);
  const [user] = useState({ name:"Ana García", email:"ana.garcia@gmail.com", initials:"AG", memberId:"YRK-2025-0042" });
  const [screen, setScreen] = useState("home");
  const [mTab, setMTab] = useState("monta");
  const [modal, setModal] = useState(null);
  const [toast, setToast] = useState("");
  const [notifications, setNotifications] = useState([]);
  const [selectedPet, setSelectedPet] = useState(null);

  const [pets, setPets] = useState([
    { id:1, name:"Lola", gender:"Hembra", age:"3 años", microchip:"981020012345678", pedigree:true, color:"Azul y Oro", isNeutered:false, lastHeat:"2025-10-10", totalLitters:5,
      vaccines:[{name:"Séxtuple",date:"15/01/2026",status:"Al día"},{name:"Rabia",date:"15/01/2026",status:"Al día"},{name:"Bordetella",date:"01/09/2025",status:"Vencida"}] },
    { id:2, name:"Toby", gender:"Macho", age:"2 años", microchip:"981020098765", pedigree:false, color:"Tri-color", isNeutered:false, lastHeat:null, totalLitters:0, vaccines:[] },
  ]);

  const [addPet, setAddPet] = useState({ name:"", gender:"Hembra", age:"", microchip:"", color:"", pedigree:"no", lastHeat:"", totalLitters:0 });
  const [adoptForm, setAdoptForm] = useState({ nombre:"", email:"", telefono:"", direccion:"", experiencia:"", motivo:"" });
  const [rescueForm, setRescueForm] = useState({ nombre:"", telefono:"", tipo:"", mensaje:"" });

  const showToast = (msg) => { setToast(msg); setTimeout(() => setToast(""), 3100); };
  const hasPed = (p) => p === true || p === "si";
  const activePet = pets.find(p => p.id === selectedPet) || pets[0];

  const triggerOffer = (offer) => {
    playSound(SFX.notify);
    setNotifications(prev => [{ id:Date.now(), ...offer }, ...prev]);
    setScreen("club");
    showToast(`¡Oferta de ${offer.partner} publicada! 🎁`);
  };

  const handleAddPet = () => {
    if (!addPet.name) return;
    setPets(prev => [...prev, { id:Date.now(), ...addPet, pedigree:addPet.pedigree==="si", totalLitters:Number(addPet.totalLitters)||0, vaccines:[] }]);
    setAddPet({ name:"", gender:"Hembra", age:"", microchip:"", color:"", pedigree:"no", lastHeat:"", totalLitters:0 });
    setModal(null); showToast("¡Mascota registrada! 🐾");
  };

  const handleLitter = (petId) => {
    setPets(prev => prev.map(p => p.id === petId ? { ...p, totalLitters: p.totalLitters+1 } : p));
    setModal(null); showToast("¡Parto registrado! 🍼");
  };

  const hembrasEnCelo = pets.filter(p => p.gender==="Hembra" && !p.isNeutered && p.lastHeat && calcHeat(p.lastHeat).days<=20).length;
  const jubiladas = pets.filter(p => p.totalLitters >= LIMITE_PARTOS).length;

  // ── SPLASH ────────────────────────────────────────────────────────────────
  if (!splashed) return (
    <>
      <style>{styles}</style>
      <div className="splash">
        {["8%,8%","84%,12%","4%,54%","88%,58%","18%,86%","72%,82%","44%,3%","56%,44%"].map((pos,i) => {
          const [l,t] = pos.split(",");
          return <span key={i} className="sp-bone" style={{left:l,top:t,transform:`rotate(${i*37}deg)`}}>🦴</span>;
        })}
        <div className="sp-logo"><img src={LOGO} alt="YorkiesRD" /></div>
        <div style={{marginTop:4, color:"var(--text-muted)", fontSize:11, fontWeight:700, letterSpacing:"2px", textTransform:"uppercase"}}>República Dominicana • Est. 2018</div>
        <p className="sp-mission">
          Preservando la raza, educando sobre la tenencia responsable y rescatando corazones vulnerables en República Dominicana. 🐾
        </p>
        <button className="sp-btn" onClick={() => { playSound(SFX.bark); setSplashed(true); }}>🐾 ENTRAR AL CLUB</button>
      </div>
    </>
  );

  // ── LOGIN ─────────────────────────────────────────────────────────────────
  if (!loggedIn) return (
    <>
      <style>{styles}</style>
      <div className="ls">
        {["10%,10%","80%,14%","5%,54%","85%,59%","20%,84%","70%,79%","44%,4%","55%,44%"].map((pos,i) => {
          const [l,t] = pos.split(",");
          return <span key={i} className="ls-bone" style={{left:l,top:t,transform:`rotate(${i*37}deg)`}}>🦴</span>;
        })}
        <div className="ls-logo"><img src={LOGO} alt="YorkiesRD" /></div>
        <div className="ls-tag" style={{marginTop:8}}>República Dominicana • Est. 2018</div>
        <div className="ls-card">
          <div className="ls-ct">¡Bienvenido al Club! 🐾</div>
          <button className="gb" onClick={() => { playSound(SFX.magic); setLoggedIn(true); }}>
            <svg width="20" height="20" viewBox="0 0 24 24"><path fill="#4285F4" d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z"/><path fill="#34A853" d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z"/><path fill="#FBBC05" d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z"/><path fill="#EA4335" d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z"/></svg>
            Continuar con Google
          </button>
          <div className="divl"><div className="divv"/><span className="divt">o con email</span><div className="divv"/></div>
          <div className="fg"><label className="fl">Correo electrónico</label><input className="fi" placeholder="tu@email.com" /></div>
          <div className="fg"><label className="fl">Contraseña</label><input className="fi" type="password" placeholder="••••••••" /></div>
          <button className="btn br full" onClick={() => { playSound(SFX.magic); setLoggedIn(true); }}>Iniciar Sesión</button>
          <div className="ls-ft">¿No tienes cuenta? <a onClick={() => { playSound(SFX.magic); setLoggedIn(true); }}>Regístrate gratis</a></div>
        </div>
      </div>
    </>
  );

  // ── MAIN APP ──────────────────────────────────────────────────────────────
  return (
    <>
      <style>{styles}</style>
      <div className="app">

        {/* NAV */}
        <nav className="nav">
          <div className="nav-logo" onClick={() => setScreen("home")}>
            <LC sz={44} />
            <div><div className="nav-title">YorkiesRD</div><div className="nav-sub">República Dominicana</div></div>
          </div>
          <div className="nav-right">
            <button className={`adm-tog ${isAdmin?"on":""}`} onClick={() => { setIsAdmin(!isAdmin); showToast(isAdmin?"Modo Socio activado 👤":"Modo Admin activado 🛡️"); }}>
              {isAdmin ? "🛡️ ADMIN" : "👤 SOCIO"}
            </button>
            <div onClick={() => setScreen("club")} style={{cursor:"pointer"}}><IC.Bell count={notifications.length} /></div>
            <div className="nav-av" onClick={() => setScreen("perfil")}>{user.initials}</div>
          </div>
        </nav>

        {toast && <div className="toast">✅ {toast}</div>}

        {/* ── HOME ── */}
        {screen === "home" && (
          <>
            <div className="hero">
              <span className="h-bone" style={{top:8,right:18,fontSize:38,transform:"rotate(28deg)"}}>🦴</span>
              <span className="h-bone" style={{bottom:18,left:8,fontSize:38,transform:"rotate(-18deg)"}}>🐾</span>
              <div className="hero-row">
                <LC sz={90} shadow />
                <div>
                  <div className="hero-hi">¡Hola de nuevo! 👋</div>
                  <div className="hero-nm">{user.name.split(" ")[0]}</div>
                  <span className="hero-pill">{isAdmin ? "🛡️ Administrador" : `⭐ Miembro #${user.memberId.split("-")[2]}`}</span>
                </div>
              </div>
              <div className="hero-stats">
                <div className="hst"><div className="hst-n">247</div><div className="hst-l">Miembros</div></div>
                <div className="hst"><div className="hst-n">38</div><div className="hst-l">Comercios</div></div>
                <div className="hst"><div className="hst-n">12</div><div className="hst-l">Camadas</div></div>
                <div className="hst"><div className="hst-n">{RESCUES.length}</div><div className="hst-l">Rescates</div></div>
              </div>
            </div>

            <div className="content">
              {isAdmin && (
                <>
                  <div className="st">🛡️ Admin: Publicar Oferta</div>
                  <div style={{display:"grid", gridTemplateColumns:"1fr 1fr", gap:9, marginBottom:18}}>
                    {ADMIN_OFFERS.map(o => (
                      <button key={o.label} className="adm-ab" onClick={() => triggerOffer(o)} style={{fontSize:12}}>
                        {o.label}
                      </button>
                    ))}
                  </div>
                </>
              )}

              <div className="st">🐾 Secciones</div>
              <div className="qgrid">
              {[
                  {Icon: SectionIcon.Montas,    wrap:"red",  label:"Montas & Cruces",   sub:"Encuentra pareja",       s:"montas"},
                  {Icon: SectionIcon.Comercios, wrap:"blue", label:"Comercios",          sub:"Descuentos con carnet",  s:"comercios"},
                  {Icon: SectionIcon.Camadas,   wrap:"red",  label:"Camadas en Venta",   sub:"Cachorros disponibles",  s:"camadas"},
                  {Icon: SectionIcon.Rescate,   wrap:"dark", label:"Rescate & Adopción", sub:"Dales una oportunidad",  s:"rescate"},
                ].map(a => (
                  <button key={a.s} className="qbtn" onClick={() => setScreen(a.s)}>
                    <div className={`q-ico-wrap ${a.wrap}`}>
                      <a.Icon
                        color={a.wrap==="blue" ? "#3A9BC8" : a.wrap==="dark" ? "#8B0E12" : "#C0151A"}
                        size={28}
                      />
                    </div>
                    <div className="q-lbl">{a.label}</div>
                    <div className="q-sub">{a.sub}</div>
                  </button>
                ))}
              </div>

              <div className="st">🪪 Mi Carnet Digital</div>
              <div className="carnet" onClick={() => setScreen("perfil")} style={{cursor:"pointer"}}>
                <span className="cn-bone">🦴</span>
                <div className="cn-top"><div className="cn-lc"><img src={LOGO} alt="YorkiesRD" /></div><div><div className="cn-org">Club Yorkshire Terrier</div><div className="cn-ctr">República Dominicana</div></div></div>
                <div className="cn-body">
                  <div className="cn-info"><div className="cn-name">{user.name}</div><div className="cn-id">#{user.memberId}</div><div className="cn-det">Miembro Activo ✓<br/>Mascotas: {pets.length} Yorkie(s)<br/>Válido: 2025 – 2026</div></div>
                  <div className="cn-qr"><QRCode size={68} /></div>
                </div>
                <div className="cn-ft"><div className="cn-disc">⭐ {COMMERCES.length} COMERCIOS AFILIADOS</div><div className="cn-valid">Toca para ver →</div></div>
              </div>

              <div className="st" style={{marginTop:22, alignItems:"center"}}>
                <span style={{display:"inline-flex", alignItems:"center", gap:6}}><YorkieFace size={20}/> Mis Mascotas</span>
              </div>
              {pets.map(p => {
                const esJ = p.gender==="Hembra" && p.totalLitters>=LIMITE_PARTOS;
                const heat = p.gender==="Hembra" && !p.isNeutered && p.lastHeat ? calcHeat(p.lastHeat) : null;
                return (
                  <div className="pc" key={p.id} onClick={() => { setSelectedPet(p.id); setScreen("salud"); }}>
                    <div className="pc-emo"><YorkieFace size={26} /></div>
                    <div><div className="pc-nm">{p.name}</div><div className="pc-mt">{p.gender} • {p.age}{p.microchip ? ` • ···${p.microchip.slice(-4)}` : ""}</div></div>
                    {esJ ? <span className="pc-bdg bdg-r">🏆 Veterana</span>
                      : heat && heat.urgent ? <span className="pc-bdg bdg-h">🎀 Celo ~{heat.days}d</span>
                      : <span className={`pc-bdg ${hasPed(p.pedigree)?"bdg-p":"bdg-n"}`}>{hasPed(p.pedigree) ? "🏅 Pedigree" : "Sin pedigree"}</span>}
                  </div>
                );
              })}
              <button className="btn bb full" onClick={() => setModal("addpet")}>+ Registrar Mascota</button>
            </div>
          </>
        )}

        {/* ── SALUD ── */}
        {screen === "salud" && (
          <>
            <PageHeader title="🏥 Salud & Perfil" sub="Ficha médica de tus Yorkies" />
            <div className="content" style={{paddingTop:18}}>
              {pets.length > 1 && (
                <div style={{display:"flex", gap:7, marginBottom:16, overflowX:"auto", paddingBottom:4}}>
                  {pets.map(p => (
                    <button key={p.id} onClick={() => setSelectedPet(p.id)} style={{padding:"7px 14px", borderRadius:20, border:"2px solid", fontFamily:"'Nunito',sans-serif", fontWeight:700, fontSize:12, cursor:"pointer", whiteSpace:"nowrap", transition:"all 0.2s", display:"flex", alignItems:"center", gap:6, background:activePet.id===p.id?"var(--red)":"white", borderColor:activePet.id===p.id?"var(--red)":"var(--border)", color:activePet.id===p.id?"white":"var(--text-muted)"}}>
                      <YorkieFace size={16} /> {p.name}
                    </button>
                  ))}
                </div>
              )}
              {(() => {
                const p = activePet;
                const esJ = p.gender==="Hembra" && p.totalLitters>=LIMITE_PARTOS;
                const heat = p.gender==="Hembra" && !p.isNeutered && p.lastHeat ? calcHeat(p.lastHeat) : null;
                return (
                  <>
                    <div className="carnet" style={{marginBottom:14}}>
                      <span className="cn-bone">🦴</span>
                      <div className="cn-top"><div className="cn-lc"><img src={LOGO} alt="YorkiesRD" /></div><div><div className="cn-org">Ficha de Salud</div><div className="cn-ctr">YorkiesRD • {user.memberId}</div></div></div>
                      <div className="cn-body">
                        <div className="cn-info"><div className="cn-name">{p.name}</div><div className="cn-id">{p.gender} • {p.age}</div><div className="cn-det">Color: {p.color||"—"}<br/>Microchip: {p.microchip||"—"}<br/>Partos: {p.totalLitters}/{LIMITE_PARTOS}</div></div>
                        <div className="cn-qr"><QRCode size={68} /></div>
                      </div>
                      <div className="cn-ft"><div className="cn-disc">{hasPed(p.pedigree)?"🏅 CON PEDIGREE":"SIN PEDIGREE"}</div><div className="cn-valid">{esJ?"🏆 VETERANA EMÉRITA":"Activa ✓"}</div></div>
                    </div>
                    {esJ && (
                      <div className="retire"><span style={{fontSize:32}}>🏆</span><div className="ret-t">Veterana Emérita</div><div className="ret-s">Ha completado sus {LIMITE_PARTOS} camadas reglamentarias del club.</div><div className="ret-b">Se recomienda plan de retiro y esterilización preventiva.</div></div>
                    )}
                    {heat && (heat.urgent || heat.warning) && (
                      <div className={`heat-al ${heat.urgent?"urgent":""}`}>
                        <span style={{fontSize:26}}>🎀</span>
                        <div style={{flex:1}}>
                          <div style={{fontWeight:800, fontSize:13, color:"var(--red-dark)"}}>CELO ESTIMADO: {heat.date}</div>
                          <div style={{fontSize:12, color:"#666", marginTop:2}}>{heat.urgent ? `⚠️ Faltan ~${heat.days} días. Evita parques comunes.` : `Faltan ~${heat.days} días para el próximo celo.`}</div>
                          <div className="hprog"><div className={`hfill ${heat.urgent?"hf-u":"hf-w"}`} style={{width:`${heat.pct}%`}}/></div>
                          <div style={{fontSize:11, color:"#999", fontWeight:700}}>{heat.pct}% del ciclo completado</div>
                        </div>
                      </div>
                    )}
                    <div className="st">💉 Historial de Vacunas</div>
                    <div className="card">
                      {p.vaccines.length===0
                        ? <div style={{textAlign:"center", color:"var(--text-muted)", fontSize:13, padding:"10px 0"}}>Sin vacunas registradas</div>
                        : p.vaccines.map((v,i) => (
                          <div className="vr" key={i}>
                            <div className={`vck ${v.status==="Al día"?"ok":v.status==="Próximo"?"wn":"ex"}`}>{(v.status==="Al día"||v.status==="Próximo") && <IC.Check />}</div>
                            <div style={{flex:1}}><div className="vnm">{v.name}</div><div className="vdt">{v.date}</div></div>
                            <span className={`vst ${v.status==="Al día"?"vs-ok":v.status==="Próximo"?"vs-w":"vs-e"}`}>● {v.status}</span>
                          </div>
                        ))
                      }
                      <button className="btn bb full" style={{marginTop:12}} onClick={() => showToast("Vacuna agregada ✓")}>+ Agregar Vacuna</button>
                    </div>
                    {p.gender==="Hembra" && (
                      <>
                        <div className="st">🍼 Registro de Partos</div>
                        <div className="card">
                          <div style={{display:"flex", justifyContent:"space-between", alignItems:"center", marginBottom:10}}>
                            <div style={{fontSize:14, fontWeight:700}}>Total de Partos</div>
                            <div style={{fontFamily:"'Fredoka One',cursive", fontSize:24, color:esJ?"var(--gold)":"var(--red)"}}>{p.totalLitters}<span style={{fontSize:14, color:"var(--text-muted)"}}> / {LIMITE_PARTOS}</span></div>
                          </div>
                          <div className="hprog"><div className="hfill hf-b" style={{width:`${Math.min(100,(p.totalLitters/LIMITE_PARTOS)*100)}%`}}/></div>
                          {esJ ? <div className="al al-g" style={{marginBottom:0, marginTop:10}}>🏆 ¡Veterana Emérita del club! Límite de partos alcanzado.</div> : p.totalLitters>0 && <div style={{fontSize:12, color:"var(--text-muted)", fontWeight:700, marginTop:8}}>Plan post-parto: desparasitación de cachorros a los 15 días.</div>}
                        </div>
                        <button className={`btn full ${esJ?"bdis":"br"}`} disabled={esJ} onClick={() => !esJ && handleLitter(p.id)} style={{marginBottom:10}}>
                          {esJ ? "Límite de Partos Alcanzado" : "🍼 Registrar Nuevo Parto"}
                        </button>
                      </>
                    )}
                    <div className="st" style={{marginTop:6}}>⚡ Acciones</div>
                    <button className="btn bb full" style={{marginBottom:9}} onClick={() => showToast("Generando Ficha Médica PDF… 📄")}>📄 Descargar Reporte Médico</button>
                    {p.gender==="Macho" && <button className="btn bo full" onClick={() => { setMTab("monta"); setScreen("montas"); }}>💑 Publicar para Monta</button>}
                    {p.gender==="Hembra" && !esJ && <button className="btn bo full" onClick={() => { setMTab("cruce"); setScreen("montas"); }}>💑 Publicar para Cruce</button>}
                  </>
                );
              })()}
            </div>
          </>
        )}

        {/* ── MONTAS ── */}
        {screen === "montas" && (
          <>
            <PageHeader title="💑 Montas & Cruces" sub="Encuentra el compañero ideal" />
            <div className="content" style={{paddingTop:18}}>
              <div className="tabs">
                <button className={`tab ${mTab==="monta"?"active":""}`} onClick={()=>setMTab("monta")} style={{display:"flex", alignItems:"center", justifyContent:"center", gap:5}}><YorkieFace size={16}/> Machos para Monta</button>
                <button className={`tab ${mTab==="cruce"?"active":""}`} onClick={()=>setMTab("cruce")}>🐩 Hembras para Cruce</button>
              </div>
              {(mTab==="monta" ? DOGS_MONTA : DOGS_CRUCE).map(dog => (
                <div className="dc" key={dog.id} onClick={() => setModal({type:"dog", dog})}>
                  <div className="dc-top"><span style={{fontSize:68}}>{dog.emoji}</span><span className={`pb ${dog.pedigree?"pb-y":"pb-n"}`}>{dog.pedigree?"🏅 Pedigree":"Sin Pedigree"}</span></div>
                  <div className="dc-body">
                    <div className="dc-nm">{dog.name}</div><div className="dc-mt">{dog.age} • {dog.weight}</div>
                    <div className="tags">{dog.tags.map(t=><span className="tag" key={t}>{t}</span>)}</div>
                    <div className="dc-ow"><div className="ow-dot">{dog.owner[0]}</div>Dueño: {dog.owner}</div>
                  </div>
                </div>
              ))}
            </div>
          </>
        )}

        {/* ── RESCATE & ADOPCIÓN ── */}
        {screen === "rescate" && (
          <>
            <PageHeader title="❤️ Rescate & Adopción" sub="Dales una segunda oportunidad" />
            <div className="content" style={{paddingTop:18}}>
              {/* Alerta activa */}
              <div className="alert-card">
                <div className="alert-card-t">⚠️ ¡Alerta de Rescate Activa!</div>
                <div className="alert-card-b">Tenemos {RESCUES.filter(r=>r.urgent).length} caso(s) urgente(s) que necesitan hogar temporal inmediato. ¿Puedes ayudar?</div>
              </div>

              <div className="tabs">
                <button className={`tab ${mTab==="rescate"||!["adopcion"].includes(mTab)?"active":""}`} onClick={()=>setMTab("rescate")}>🆘 Rescate</button>
                <button className={`tab ${mTab==="adopcion"?"active":""}`} onClick={()=>setMTab("adopcion")}>🏠 Adopción</button>
              </div>

              {mTab !== "adopcion" && RESCUES.map(r => (
                <div className="resc-card" key={r.id}>
                  <div className="resc-top">
                    <span style={{fontSize:42}}>{r.emoji}</span>
                    <div style={{flex:1}}>
                      <div style={{display:"flex", alignItems:"center", gap:8, marginBottom:4}}>
                        <div className="resc-title">{r.name}</div>
                        {r.urgent && <span className="resc-badge">🆘 URGENTE</span>}
                      </div>
                      <div className="resc-sub">{r.age} • 📍 {r.zone}</div>
                    </div>
                  </div>
                  <div className="resc-body">
                    <div className="resc-story">{r.story}</div>
                    <div className="resc-needs">{r.needs.map(n=><span className="resc-need" key={n}>{n}</span>)}</div>
                    <button className="btn br full" onClick={() => { setModal({type:"rescue", dog:r}); setRescueForm({nombre:"",telefono:"",tipo:"",mensaje:""}); }}>
                      {r.urgent ? "🆘 Quiero Ayudar Urgente" : "🤝 Ofrecer mi Ayuda"}
                    </button>
                  </div>
                </div>
              ))}

              {mTab === "adopcion" && ADOPTIONS.map(a => (
                <div className="adc" key={a.id}>
                  <div className="ad-top"><span style={{fontSize:70}}>{a.emoji}</span><span className="ad-gen">{a.gender}</span><span className="ad-ster">{a.sterilized?"✅ Esterilizado":"⭕ Sin esterilizar"}</span></div>
                  <div className="ad-body">
                    <div className="ad-nm">{a.name}</div><div className="ad-mt">{a.age} • Yorkshire Terrier</div>
                    <div className="ad-st">{a.story}</div>
                    <div className="ad-rs">📌 Motivo: {a.reason}</div>
                    <button className="btn br full" onClick={() => { setModal({type:"adopt", dog:a}); setAdoptForm({nombre:"",email:"",telefono:"",direccion:"",experiencia:"",motivo:""}); }}>❤️ Quiero Adoptarlo</button>
                  </div>
                </div>
              ))}
            </div>
          </>
        )}

        {/* ── CLUB (Ofertas/Notificaciones) ── */}
        {screen === "club" && (
          <>
            <PageHeader title="🎁 Beneficios del Club" sub="Ofertas exclusivas para socios" />
            <div className="content" style={{paddingTop:18}}>
              <div className="al al-b">🪪 Muestra tu QR en caja para canjear cualquier oferta</div>
              {notifications.length===0 ? (
                <div style={{textAlign:"center", padding:"50px 20px"}}>
                  <div style={{fontSize:52, marginBottom:14}}>🎁</div>
                  <div style={{fontFamily:"'Fredoka One',cursive", fontSize:18, color:"var(--text-muted)"}}>Sin ofertas activas hoy</div>
                  <div style={{fontSize:13, color:"var(--text-muted)", marginTop:6, fontWeight:600}}>Los administradores publicarán ofertas aquí</div>
                </div>
              ) : notifications.map(n => (
                <div className="nc" key={n.id}>
                  <span className="nl">🔥 Nueva Oferta Exclusiva</span>
                  <div className="nt">{n.partner}</div>
                  <div className="nb">{n.text}</div>
                  <div style={{display:"flex", justifyContent:"space-between", alignItems:"center"}}>
                    <div className="cn-qr" style={{width:52, height:52}}><QRCode size={40} /></div>
                    <button className="btn bb sm" onClick={() => showToast("Código mostrado en caja ✓")}>Mostrar QR</button>
                  </div>
                  <div className="nc-code">📍 MOSTRAR CÓDIGO EN CAJA</div>
                </div>
              ))}
            </div>
          </>
        )}

        {/* ── ADMIN ── */}
        {screen === "admin" && (
          <>
            <PageHeader title="📊 Panel de Admin" sub="Gestión y métricas del club" />
            <div className="content" style={{paddingTop:18}}>
              <div className="st">📈 Métricas</div>
              <div className="adm-grid">
                <div className="adm-stat"><div className="adm-n" style={{color:"var(--red)"}}>247</div><div className="adm-l">Miembros Activos</div></div>
                <div className="adm-stat"><div className="adm-n" style={{color:"var(--blue)"}}>12</div><div className="adm-l">Camadas este Mes</div></div>
                <div className="adm-stat"><div className="adm-n" style={{color:"var(--gold)"}}>{hembrasEnCelo||4}</div><div className="adm-l">Hembras en Celo</div></div>
                <div className="adm-stat"><div className="adm-n" style={{color:"var(--success)"}}>38</div><div className="adm-l">Comercios Afiliados</div></div>
                <div className="adm-stat"><div className="adm-n" style={{color:"var(--red)"}}>{RESCUES.length}</div><div className="adm-l">Casos de Rescate</div></div>
                <div className="adm-stat"><div className="adm-n" style={{color:"var(--gold)"}}>{jubiladas||2}</div><div className="adm-l">Veteranas Emérit.</div></div>
              </div>
              <div className="st">📢 Publicar Oferta</div>
              {ADMIN_OFFERS.map(o => (
                <button key={o.label} className="adm-ab" onClick={() => triggerOffer(o)}>
                  <span style={{fontSize:18}}>{o.label.split(" ")[0]}</span>
                  <div><div style={{fontSize:13, fontWeight:800}}>{o.label}</div><div style={{fontSize:11, color:"var(--text-muted)", fontWeight:600}}>{o.partner}</div></div>
                </button>
              ))}
              <div className="st" style={{marginTop:18}}>🛠️ Gestión</div>
              {[{icon:"➕",label:"Agregar Comercio Afiliado"},{icon:"📄",label:"Exportar Lista de Miembros"},{icon:"🎖️",label:"Gestionar Veteranas Emérit."},{icon:"📅",label:"Programar Festival Yorkie RD"}].map(b => (
                <button key={b.label} className="adm-ab" onClick={() => showToast("Función disponible en versión completa ✓")}>
                  <span style={{fontSize:20}}>{b.icon}</span><span style={{fontSize:13, fontWeight:800}}>{b.label}</span>
                </button>
              ))}
            </div>
          </>
        )}

        {/* ── COMERCIOS ── */}
        {screen === "comercios" && (
          <>
            <PageHeader title="🛍️ Comercios Afiliados" sub="Presenta tu QR y obtén descuentos" />
            <div className="content" style={{paddingTop:18}}>
              <div className="al al-b">🪪 Muestra el QR de tu carnet para acceder a los beneficios</div>
              {COMMERCES.map(c => (
                <div className="cc" key={c.name}>
                  <div className="cc-ico">{c.icon}</div>
                  <div style={{flex:1}}><div className="cc-nm">{c.name}</div><div className="cc-desc">{c.desc} • 📍 {c.zone}</div><span className="dp">{c.discount}</span></div>
                  <span style={{fontSize:17, color:"#CBD5E1"}}>›</span>
                </div>
              ))}
            </div>
          </>
        )}

        {/* ── CAMADAS ── */}
        {screen === "camadas" && (
          <>
            <PageHeader title="👶 Camadas en Venta" sub="Cachorros de criadores certificados" />
            <div className="content" style={{paddingTop:18}}>
              <button className="btn br full" style={{marginBottom:14}} onClick={() => setModal("litter")}>+ Publicar mi Camada</button>
              {LITTERS.map(l => (
                <div className="lc2" key={l.id}>
                  <div className="lh"><div className="lic">🐾</div><div style={{flex:1}}><div className="lt">{l.name}</div><div className="ls2">{l.date} • {l.owner}</div></div><div className="lp2">{l.price}</div></div>
                  <div className="pups">{l.pups.map((p,i)=><div className="pup" key={i}><div className="pup-s">{p.s}</div><div className="pup-c">{p.c}</div></div>)}</div>
                  <div style={{display:"flex", justifyContent:"space-between", alignItems:"center"}}>
                    <span className="tag">{l.pedigree?"🏅 Con Pedigree":"Sin Pedigree"}</span>
                    <button className="btn bb sm" onClick={() => showToast("Contacto enviado al criador ✓")}>Contactar</button>
                  </div>
                </div>
              ))}
            </div>
          </>
        )}

        {/* ── PERFIL ── */}
        {screen === "perfil" && (
          <div className="content" style={{paddingTop:18}}>
            <div className="prof-hero">
              <div style={{position:"absolute",right:-8,top:-8,fontSize:76,opacity:0.06}}>🦴</div>
              {/* Logo del club en perfil */}
              <div style={{width:72, height:72, margin:"0 auto 6px"}}>
                <img src={LOGO} alt="YorkiesRD" style={{width:"100%", height:"100%", objectFit:"contain", filter:"drop-shadow(0 3px 10px rgba(0,0,0,0.35))"}} />
              </div>
              <div className="prof-av">{user.initials}</div>
              <div className="prof-nm">{user.name}</div>
              <div className="prof-em">{user.email}</div>
              <span className="prof-pill">{isAdmin?"🛡️ ADMINISTRADOR":`MIEMBRO #${user.memberId}`}</span>
            </div>
            <div className="st">🪪 Carnet Digital</div>
            <div className="carnet" style={{marginBottom:18}}>
              <span className="cn-bone">🦴</span>
              <div className="cn-top"><div className="cn-lc"><img src={LOGO} alt="YorkiesRD" /></div><div><div className="cn-org">Club Yorkshire Terrier</div><div className="cn-ctr">República Dominicana</div></div></div>
              <div className="cn-body"><div className="cn-info"><div className="cn-name">{user.name}</div><div className="cn-id">#{user.memberId}</div><div className="cn-det">{user.email}<br/>Miembro desde: 2024<br/>Mascotas: {pets.length}<br/>Estado: Activo ✓</div></div><div className="cn-qr"><QRCode size={68} /></div></div>
              <div className="cn-ft"><div className="cn-disc">⭐ DESCUENTOS EN {COMMERCES.length} COMERCIOS</div><div className="cn-valid">Válido 2025–2026</div></div>
            </div>
            <div className="st">📋 Mis Datos</div>
            <div className="card">
              {[{l:"Nombre completo",v:user.name},{l:"Teléfono",p:"(809) 000-0000"},{l:"Dirección",p:"Santo Domingo, RD"}].map(f => (
                <div className="fg" key={f.l}><label className="fl">{f.l}</label><input className="fi" defaultValue={f.v||""} placeholder={f.p||""} /></div>
              ))}
              <button className="btn br full" onClick={() => showToast("Perfil actualizado ✓")}>Guardar Cambios</button>
            </div>
            <div className="st">🐾 Mis Mascotas</div>
            {pets.map(p => {
              const esJ = p.gender==="Hembra" && p.totalLitters>=LIMITE_PARTOS;
              return (
                <div className="pc" key={p.id} onClick={() => { setSelectedPet(p.id); setScreen("salud"); }}>
                  <div className="pc-emo"><YorkieFace size={26} /></div>
                  <div><div className="pc-nm">{p.name}</div><div className="pc-mt">{p.gender} • {p.age}</div></div>
                  <span className={`pc-bdg ${esJ?"bdg-r":hasPed(p.pedigree)?"bdg-p":"bdg-n"}`}>{esJ?"🏆 Veterana":hasPed(p.pedigree)?"🏅 Pedigree":"Sin pedigree"}</span>
                </div>
              );
            })}
            <button className="btn bb full" style={{marginBottom:10}} onClick={() => setModal("addpet")}>+ Registrar Mascota</button>
            <button className="btn bo full" onClick={() => { setSplashed(false); setLoggedIn(false); setScreen("home"); }}>Cerrar Sesión</button>
          </div>
        )}

        {/* BOTTOM NAV */}
        <nav className="bnav">
          {[
            {icon:<IC.Home active={screen==="home"}/>, label:"Inicio", s:"home", cls:"ap"},
            {icon:<IC.Health active={screen==="salud"}/>, label:"Salud", s:"salud", cls:"ab"},
            {icon:<IC.Mate active={screen==="montas"}/>, label:"Montas", s:"montas", cls:"ap"},
            {icon:<IC.Rescue active={screen==="rescate"}/>, label:"Rescate", s:"rescate", cls:"ar"},
            {icon:<IC.Shop active={screen==="club"||screen==="comercios"}/>, label:"Club", s:"club", cls:"ag"},
            {icon:<IC.Admin active={screen==="admin"}/>, label:"Admin", s:"admin", cls:"ab"},
          ].map(n => (
            <button key={n.s} className={`bn ${screen===n.s?n.cls:""}`} onClick={() => setScreen(n.s)}>
              <span className="bn-ic">{n.icon}</span>
              {n.label}
            </button>
          ))}
        </nav>

        {/* ── MODALS ── */}
        {modal === "addpet" && (
          <div className="ov" onClick={() => setModal(null)}>
            <div className="modal" onClick={e=>e.stopPropagation()}>
              <div className="mh"/><div className="mt">🐾 Registrar Mascota</div>
              <div className="fg"><label className="fl">Nombre del Yorkie</label><input className="fi" placeholder="Ej: Max Dorado" value={addPet.name} onChange={e=>setAddPet({...addPet,name:e.target.value})} /></div>
              <div className="g2">
                <div className="fg"><label className="fl">Sexo</label><select className="fi" value={addPet.gender} onChange={e=>setAddPet({...addPet,gender:e.target.value})}><option>Hembra</option><option>Macho</option></select></div>
                <div className="fg"><label className="fl">Edad</label><input className="fi" placeholder="2 años" value={addPet.age} onChange={e=>setAddPet({...addPet,age:e.target.value})} /></div>
              </div>
              <div className="fg"><label className="fl">Microchip</label><input className="fi" placeholder="981020012345678" value={addPet.microchip} onChange={e=>setAddPet({...addPet,microchip:e.target.value})} /></div>
              <div className="fg"><label className="fl">Color / Variedad</label><input className="fi" placeholder="Azul y Oro, Tri-color..." value={addPet.color} onChange={e=>setAddPet({...addPet,color:e.target.value})} /></div>
              <div className="g2">
                <div className="fg"><label className="fl">¿Pedigree?</label><select className="fi" value={addPet.pedigree} onChange={e=>setAddPet({...addPet,pedigree:e.target.value})}><option value="no">No</option><option value="si">Sí</option></select></div>
                {addPet.gender==="Hembra" && <div className="fg"><label className="fl">Partos previos</label><input className="fi" type="number" min="0" max="5" placeholder="0" value={addPet.totalLitters} onChange={e=>setAddPet({...addPet,totalLitters:e.target.value})} /></div>}
              </div>
              {addPet.gender==="Hembra" && <div className="fg"><label className="fl">Último Celo</label><input className="fi" type="date" value={addPet.lastHeat} onChange={e=>setAddPet({...addPet,lastHeat:e.target.value})} /></div>}
              {addPet.pedigree==="si" && <div className="fg"><label className="fl">Documento de Pedigree</label><div className="ubox">📎 Toca para subir el pedigree<br/><span style={{fontSize:11,fontWeight:600}}>PDF, JPG, PNG • Máx. 10MB</span></div></div>}
              <div style={{display:"flex", gap:9, marginTop:4}}>
                <button className="btn bo" style={{flex:1}} onClick={() => setModal(null)}>Cancelar</button>
                <button className="btn br" style={{flex:2}} onClick={handleAddPet}>Registrar 🐾</button>
              </div>
            </div>
          </div>
        )}

        {modal?.type === "dog" && (
          <div className="ov" onClick={() => setModal(null)}>
            <div className="modal" onClick={e=>e.stopPropagation()}>
              <div className="mh"/>
              <div style={{textAlign:"center", fontSize:70, marginBottom:7}}>{modal.dog.emoji}</div>
              <div className="mt" style={{textAlign:"center", marginBottom:4}}>{modal.dog.name}</div>
              <div style={{textAlign:"center", color:"var(--text-muted)", fontSize:13, fontWeight:700, marginBottom:13}}>{modal.dog.age} • {modal.dog.weight}</div>
              {modal.dog.pedigree && <div className="al al-b">🏅 Este Yorkie cuenta con pedigree registrado</div>}
              <div className="tags" style={{justifyContent:"center", marginBottom:13}}>{modal.dog.tags.map(t=><span className="tag" key={t}>{t}</span>)}</div>
              <p style={{fontSize:14, color:"var(--text)", lineHeight:1.7, marginBottom:14, fontWeight:600}}>{modal.dog.desc}</p>
              <div style={{background:"var(--blue-pale)", border:"1.5px solid var(--border)", borderRadius:12, padding:13, marginBottom:16, fontSize:13, fontWeight:700}}>
                👤 Dueño: {modal.dog.owner}<br/><span style={{color:"var(--text-muted)", fontWeight:600}}>Contacta a través del club</span>
              </div>
              <button className="btn br full" onClick={() => { setModal(null); showToast("Solicitud enviada al dueño ✓"); }}>📩 Solicitar Contacto</button>
            </div>
          </div>
        )}

        {modal?.type === "rescue" && (
          <div className="ov" onClick={() => setModal(null)}>
            <div className="modal" onClick={e=>e.stopPropagation()}>
              <div className="mh"/>
              <div style={{textAlign:"center", fontSize:60, marginBottom:6}}>{modal.dog.emoji}</div>
              <div className="mt" style={{textAlign:"center", marginBottom:4}}>🤝 Ayudar a {modal.dog.name}</div>
              <div className="al al-r">📍 {modal.dog.zone} • {modal.dog.age}</div>
              {[{l:"Tu nombre",k:"nombre",p:"Nombre completo"},{l:"WhatsApp",k:"telefono",p:"(809) 000-0000"}].map(f=>(
                <div className="fg" key={f.k}><label className="fl">{f.l}</label><input className="fi" placeholder={f.p} value={rescueForm[f.k]} onChange={e=>setRescueForm({...rescueForm,[f.k]:e.target.value})} /></div>
              ))}
              <div className="fg"><label className="fl">¿Cómo puedes ayudar?</label>
                <select className="fi" value={rescueForm.tipo} onChange={e=>setRescueForm({...rescueForm,tipo:e.target.value})}>
                  <option value="">Selecciona...</option><option>Hogar temporal</option><option>Donación de alimentos</option><option>Apoyo veterinario</option><option>Adopción permanente</option>
                </select>
              </div>
              <div className="fg"><label className="fl">Mensaje adicional</label><textarea className="fi" placeholder="Cuéntanos cómo puedes ayudar..." value={rescueForm.mensaje} onChange={e=>setRescueForm({...rescueForm,mensaje:e.target.value})} /></div>
              <div style={{display:"flex", gap:9}}>
                <button className="btn bo" style={{flex:1}} onClick={() => setModal(null)}>Cancelar</button>
                <button className="btn br" style={{flex:2}} onClick={() => { setModal(null); showToast(`¡Gracias por querer ayudar a ${modal.dog.name}! 🐾`); }}>Enviar 🤝</button>
              </div>
            </div>
          </div>
        )}

        {modal?.type === "adopt" && (
          <div className="ov" onClick={() => setModal(null)}>
            <div className="modal" onClick={e=>e.stopPropagation()}>
              <div className="mh"/><div className="mt">❤️ Formulario de Adopción</div>
              <div className="al al-r">🐾 Adoptando a: <strong>{modal.dog.name}</strong> — {modal.dog.gender}, {modal.dog.age}</div>
              {[{l:"Nombre completo",k:"nombre",p:"Tu nombre"},{l:"Correo",k:"email",p:"tu@email.com"},{l:"WhatsApp",k:"telefono",p:"(809) 000-0000"},{l:"Dirección",k:"direccion",p:"Ciudad, sector..."}].map(f=>(
                <div className="fg" key={f.k}><label className="fl">{f.l}</label><input className="fi" placeholder={f.p} value={adoptForm[f.k]} onChange={e=>setAdoptForm({...adoptForm,[f.k]:e.target.value})} /></div>
              ))}
              <div className="fg"><label className="fl">Experiencia</label>
                <select className="fi" value={adoptForm.experiencia} onChange={e=>setAdoptForm({...adoptForm,experiencia:e.target.value})}>
                  <option value="">Selecciona...</option><option>Primera mascota</option><option>Sí tengo experiencia</option><option>Tengo otros perros</option>
                </select>
              </div>
              <div className="fg"><label className="fl">¿Por qué quieres adoptarlo?</label><textarea className="fi" placeholder="Cuéntanos sobre ti..." value={adoptForm.motivo} onChange={e=>setAdoptForm({...adoptForm,motivo:e.target.value})} /></div>
              <div style={{display:"flex", gap:9}}>
                <button className="btn bo" style={{flex:1}} onClick={() => setModal(null)}>Cancelar</button>
                <button className="btn br" style={{flex:2}} onClick={() => { setModal(null); showToast("¡Solicitud enviada! Te contactaremos pronto 💛"); }}>Enviar ❤️</button>
              </div>
            </div>
          </div>
        )}

        {modal === "litter" && (
          <div className="ov" onClick={() => setModal(null)}>
            <div className="modal" onClick={e=>e.stopPropagation()}>
              <div className="mh"/><div className="mt">👶 Publicar Camada</div>
              <div className="fg"><label className="fl">Nombre de la camada</label><input className="fi" placeholder="Camada Max × Luna" /></div>
              <div className="g2">
                <div className="fg"><label className="fl">Padre</label><select className="fi"><option>Seleccionar</option>{DOGS_MONTA.map(d=><option key={d.id}>{d.name}</option>)}</select></div>
                <div className="fg"><label className="fl">Madre</label><select className="fi"><option>Seleccionar</option>{DOGS_CRUCE.map(d=><option key={d.id}>{d.name}</option>)}</select></div>
              </div>
              <div className="g2">
                <div className="fg"><label className="fl">Fecha nacimiento</label><input className="fi" type="date" /></div>
                <div className="fg"><label className="fl">Precio/cachorro</label><input className="fi" placeholder="RD$ 0.00" /></div>
              </div>
              <div className="g2">
                <div className="fg"><label className="fl">Cantidad</label><input className="fi" type="number" placeholder="4" min="1" max="10" /></div>
                <div className="fg"><label className="fl">¿Pedigree?</label><select className="fi"><option>No</option><option>Sí</option></select></div>
              </div>
              <div className="fg"><label className="fl">Fotos</label><div className="ubox">📷 Subir fotos (hasta 6)<br/><span style={{fontSize:11,fontWeight:600}}>JPG, PNG • Máx. 5MB c/u</span></div></div>
              <div style={{display:"flex", gap:9}}>
                <button className="btn bo" style={{flex:1}} onClick={() => setModal(null)}>Cancelar</button>
                <button className="btn br" style={{flex:2}} onClick={() => { setModal(null); showToast("¡Camada publicada! 🐾"); }}>Publicar</button>
              </div>
            </div>
          </div>
        )}
      </div>
    </>
  );
}
