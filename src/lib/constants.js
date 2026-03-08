// ─── BRAND & CONFIG ───────────────────────────────────────────────────────────
export const LIMITE_PARTOS = 5;

export const SFX = {
  bark:   "https://assets.mixkit.co/active_storage/sfx/951/951-preview.mp3",
  magic:  "https://assets.mixkit.co/active_storage/sfx/2019/2019-preview.mp3",
  notify: "https://assets.mixkit.co/active_storage/sfx/2869/2869-preview.mp3",
};

export const playSound = (url) => {
  try { const a = new Audio(url); a.volume = 0.3; a.play().catch(() => {}); }
  catch (e) {}
};

// Logo: place YORKIES.png in /public/images/YORKIES.png
export const LOGO = "/images/YORKIES.png";

// Paw icon from Canva (re-export from Canva design DAHDStLuqz0 if URL expires)
export const PAW_CANVA_URL =
  "https://export-download.canva.com/Luqz0/DAHDStLuqz0/-1/0/0001-2481979594361073557.png";
