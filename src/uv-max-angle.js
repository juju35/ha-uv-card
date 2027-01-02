// --uv-max-angle on ha-card) so their moves are transitions, not redraws.
import { BOUNDS, CX, CY, GAUGE_MAX, R, UV_LEVELS, arcPoint } from "./core.js";

export const GAP = 0.006;
export const GAUGE_SVG = `<svg viewBox="0 0 200 112" aria-hidden="true">${UV_LEVELS.map((l, i) => {
  const t0 = BOUNDS[i] / GAUGE_MAX + (i ? GAP : 0);
  const t1 = BOUNDS[i + 1] / GAUGE_MAX - (i < UV_LEVELS.length - 1 ? GAP : 0);
  return `<path class="seg s${i}" style="stroke: var(--uv-${l.key.replace("_", "-")})" d="M ${arcPoint(t0)} A ${R} ${R} 0 0 1 ${arcPoint(t1)}"/>`;
}).join("")}<g class="tick"><line x1="${CX - R - 11}" y1="${CY}" x2="${CX - R + 11}" y2="${CY}"/></g><g class="marker"><circle class="halo" cx="${CX - R}" cy="${CY}" r="9"/><circle class="dot" cx="${CX - R}" cy="${CY}" r="9"/></g></svg>`;

// The illustrated header ("banner"): a beach at the right of a 200 x 80 picture (sea with a rolling wave, sand,
// a parasol and a towel), under a sky that is the banner's own background, and a 10 px sand strip edge to edge
// at the bottom. The card's own animated Meteocons icon (rays turning, the index in its badge) stands in the sky
// at the top right; a glow behind it and a heat haze over the sand grow with the risk level. Night: stars, dark
// sea and sand, no glow. `uid` keeps each card's gradient id apart.
export const UV_STARS = [[12, 8], [44, 18], [96, 6], [132, 24], [168, 10], [188, 30], [70, 30]];
export const UV_WAVE = `M0 58${" q5 -2 10 0"}${" t10 0".repeat(21)}`;
export const uvSceneSvg = (uid) => `<svg viewBox="0 0 200 80" preserveAspectRatio="xMaxYMax meet" aria-hidden="true" focusable="false">
  <defs><radialGradient id="uv-glow-${uid}"><stop offset="0" stop-color="#ffd54f" stop-opacity=".9"/><stop offset="1" stop-color="#ffd54f" stop-opacity="0"/></radialGradient></defs>
  <g class="uv-stars">${UV_STARS.map(([x, y], i) => `<circle class="uv-star${i % 3 ? "" : " tw"}" cx="${x}" cy="${y}" r=".6"/>`).join("")}</g>
  <circle class="uv-glow" cx="170" cy="26" r="30" fill="url(#uv-glow-${uid})"/>
  <rect class="uv-sea" y="56" width="200" height="14"/>
  <path class="uv-wave" d="${UV_WAVE}"/>
  <g class="uv-haze"><path d="M34 64q2-3 0-6t0-6"/><path d="M76 63q2-3 0-6t0-6"/><path d="M150 63q2-3 0-6t0-6"/><path d="M186 64q2-3 0-6t0-6"/></g>
  <path class="uv-sand" d="M0 70 Q100 62 200 68 V80 H0Z"/>
  <g transform="translate(110 70)"><path class="uv-pole" d="M0 0 V-28"/><path class="uv-parasol" d="M-16 -26 Q0 -38 16 -26Z"/></g>
  <rect class="uv-towel" x="122" y="66" width="22" height="3" rx="1"/>
</svg>`;

// Material Design Icons "sun-wireless": the banner badge icon (an `icon` option replaces it).
export const MDI_SUN =
  "M11 6C13.76 6 16 8.24 16 11S13.76 16 11 16 6 13.76 6 11 8.24 6 11 6M11 1L13.39 4.42C12.65 4.15 11.84 4 11 4S9.35 4.15 8.61 4.42L11 1M2.34 6L6.5 5.65C5.9 6.16 5.36 6.78 4.94 7.5C4.5 8.24 4.25 9 4.11 9.79L2.34 6M2.36 16L4.12 12.23C4.26 13 4.53 13.78 4.95 14.5C5.37 15.24 5.91 15.86 6.5 16.37L2.36 16M19.65 6L17.88 9.79C17.74 9 17.47 8.23 17.05 7.5C16.63 6.78 16.1 6.15 15.5 5.64L19.65 6M23 13H21C21 15.05 20.22 17.1 18.66 18.66C17.09 20.23 15.05 21 13 21V23C15.56 23 18.12 22 20.07 20.07S23 15.56 23 13M19 13H17C17 14 16.61 15.05 15.83 15.83C15.05 16.61 14 17 13 17V19C14.54 19 16.08 18.41 17.25 17.24C18.41 16.08 19 14.54 19 13";

// Night picture: forced by illustration_theme, else Home Assistant's dark theme alone (a light theme keeps the day
// picture after sunset).
export function isNight(hass, config) {
  if (config.illustration_theme === "night") return true;
  if (config.illustration_theme === "day") return false;
  return !!hass?.themes?.darkMode;
}

// Static stylesheet, injected once. The per-render values are driven by the
