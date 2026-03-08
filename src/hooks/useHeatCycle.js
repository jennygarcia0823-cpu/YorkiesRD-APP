// ─── useHeatCycle hook ────────────────────────────────────────────────────────
export function calcHeat(lastHeatStr) {
  const last = new Date(lastHeatStr);
  const next = new Date(last);
  next.setMonth(last.getMonth() + 6);
  const today   = new Date();
  const diffDays = Math.ceil((next - today) / (1000 * 60 * 60 * 24));
  const pct      = Math.min(100, Math.round(((182 - Math.max(diffDays, 0)) / 182) * 100));
  return {
    date:    next.toLocaleDateString("es-DO", { day:"2-digit", month:"long", year:"numeric" }),
    days:    diffDays,
    urgent:  diffDays <= 15,
    warning: diffDays > 15 && diffDays <= 30,
    pct,
  };
}
