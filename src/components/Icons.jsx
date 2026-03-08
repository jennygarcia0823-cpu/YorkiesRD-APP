import React from "react";
import { PAW_CANVA_URL } from "../lib/constants";

// ─── SECTION ICONS (Lucide-style, ISC License) ────────────────────────────────
export const SectionIcon = {
  Montas: ({ color = "#C0151A", size = 30 }) => (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke={color} strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
      <circle cx="8" cy="12" r="5"/><circle cx="16" cy="12" r="5"/>
    </svg>
  ),
  Comercios: ({ color = "#3A9BC8", size = 30 }) => (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke={color} strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
      <path d="M6 2 3 6v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V6l-3-4z"/>
      <line x1="3" y1="6" x2="21" y2="6"/><path d="M16 10a4 4 0 0 1-8 0"/>
    </svg>
  ),
  Camadas: ({ color = "#C0151A", size = 30 }) => (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke={color} strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
      <circle cx="11" cy="4" r="2"/><circle cx="18" cy="8" r="2"/><circle cx="4" cy="8" r="2"/><circle cx="6.5" cy="15.5" r="2"/>
      <path d="M12 20.7c-2.2-1.5-5-2.3-5.5-4.7-.3-1.4.5-2.8 1.5-3.1 1.1-.3 2.2.2 2.8.9l.7.8.7-.8c.6-.7 1.7-1.2 2.8-.9 1.1.3 1.8 1.7 1.5 3.1-.5 2.4-3.3 3.2-4.5 4.7z"/>
    </svg>
  ),
  Rescate: ({ color = "#8B0E12", size = 30 }) => (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke={color} strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
      <path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z"/>
      <line x1="12" y1="9" x2="12" y2="15"/><line x1="9" y1="12" x2="15" y2="12"/>
    </svg>
  ),
};

// ─── BOTTOM NAV ICONS ─────────────────────────────────────────────────────────
export const IC = {
  Home: ({ active }) => (
    <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke={active ? "#C0151A" : "#A0AEC0"} strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
      <path d="M3 9l9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z"/><polyline points="9 22 9 12 15 12 15 22"/>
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
  Rescue: ({ active }) => (
    <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke={active ? "#C0151A" : "#A0AEC0"} strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
      <path d="M12 21.35l-1.45-1.32C5.4 15.36 2 12.28 2 8.5 2 5.42 4.42 3 7.5 3c1.74 0 3.41.81 4.5 2.09C13.09 3.81 14.76 3 16.5 3 19.58 3 22 5.42 22 8.5c0 3.78-3.4 6.86-8.55 11.54L12 21.35z"/>
    </svg>
  ),
  Club: ({ active }) => (
    <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke={active ? "#D4A017" : "#A0AEC0"} strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
      <path d="M6 2 3 6v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V6l-3-4z"/><line x1="3" y1="6" x2="21" y2="6"/><path d="M16 10a4 4 0 0 1-8 0"/>
    </svg>
  ),
  Admin: ({ active }) => (
    <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke={active ? "#3A9BC8" : "#A0AEC0"} strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
      <rect x="3" y="3" width="7" height="7"/><rect x="14" y="3" width="7" height="7"/><rect x="14" y="14" width="7" height="7"/><rect x="3" y="14" width="7" height="7"/>
    </svg>
  ),
  Bell: ({ count }) => (
    <div style={{ position:"relative", display:"inline-flex" }}>
      <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
        <path d="M18 8A6 6 0 0 0 6 8c0 7-3 9-3 9h18s-3-2-3-9"/><path d="M13.73 21a2 2 0 0 1-3.46 0"/>
      </svg>
      {count > 0 && (
        <span style={{ position:"absolute", top:-4, right:-4, background:"#D4A017", color:"white", borderRadius:"50%", width:16, height:16, fontSize:9, fontWeight:900, display:"flex", alignItems:"center", justifyContent:"center" }}>
          {count}
        </span>
      )}
    </div>
  ),
};

// ─── PAW ICON (from Canva) + fallback SVG ────────────────────────────────────
const PawFallback = ({ size }) => (
  <svg width={size} height={size} viewBox="0 0 100 100" fill="none" style={{ display:"block" }}>
    <path d="M50 46 C37 46 28 55 28 66 C28 78 37 86 50 86 C63 86 72 78 72 66 C72 55 63 46 50 46 Z" fill="#1a1a1a"/>
    <ellipse cx="28" cy="33" rx="9" ry="12" fill="#1a1a1a" transform="rotate(-22 28 33)"/>
    <ellipse cx="42" cy="25" rx="8.5" ry="11.5" fill="#1a1a1a" transform="rotate(-8 42 25)"/>
    <ellipse cx="58" cy="25" rx="8.5" ry="11.5" fill="#1a1a1a" transform="rotate(8 58 25)"/>
    <ellipse cx="72" cy="33" rx="9" ry="12" fill="#1a1a1a" transform="rotate(22 72 33)"/>
  </svg>
);

export const PawIcon = ({ size = 26 }) => {
  const [err, setErr] = React.useState(false);
  return err ? (
    <PawFallback size={size} />
  ) : (
    <img src={PAW_CANVA_URL} alt="🐾" width={size} height={size}
      onError={() => setErr(true)} style={{ display:"block", objectFit:"contain" }} />
  );
};

// ─── QR CODE (SVG pattern) ────────────────────────────────────────────────────
export const QRCode = ({ size = 68 }) => {
  const p = [
    "1110111011101","1000001010001","1011101110101","1011100000101","1011101100101",
    "1000001010001","1110111011101","0000000100000","1011011011011","0100110001110",
    "1110001110001","0001010010110","1110111011101","0000000101001","1110111011101",
  ];
  const c = size / 17;
  return (
    <svg width={size} height={size} viewBox={`0 0 ${size} ${size}`} fill="none">
      {p.map((row, y) =>
        row.split("").map((bit, x) =>
          bit === "1" ? (
            <rect key={`${x}-${y}`} x={x * c} y={y * c} width={c} height={c} fill="white" rx={c * 0.1} />
          ) : null
        )
      )}
    </svg>
  );
};
