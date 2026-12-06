const palettes = [
  { a: "#fa7a45", b: "#7c2d12", c: "#ffd0ad" },
  { a: "#ff9b6f", b: "#3b1d4e", c: "#ffd6c2" },
  { a: "#fa7a45", b: "#123c49", c: "#b9e6ef" },
  { a: "#ffb08d", b: "#2a2140", c: "#e9d5ff" },
  { a: "#fa7a45", b: "#1a2f1c", c: "#d8f3c6" },
  { a: "#ff8a5b", b: "#2b1a1a", c: "#ffe0d2" },
];

function escapeXml(value: string): string {
  return value.replace(/[<>&"']/g, (char) =>
    ({ "<": "&lt;", ">": "&gt;", "&": "&amp;", '"': "&quot;", "'": "&apos;" })[char] as string,
  );
}

export async function GET(_request: Request, { params }: { params: Promise<{ seed: string }> }) {
  const { seed: raw } = await params;
  const seed = escapeXml(raw.replace(/\.svg$/i, "").slice(0, 40));
  const hash = [...raw].reduce((acc, char) => (acc * 31 + char.charCodeAt(0)) >>> 0, 7);
  const palette = palettes[hash % palettes.length];
  const angle = hash % 180;
  const mark = seed.split("-").pop()?.slice(0, 2).toUpperCase() || "T2";

  const svg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1200 800" width="1200" height="800">
  <defs>
    <linearGradient id="bg" x1="0" y1="0" x2="1" y2="1" gradientTransform="rotate(${angle} 0.5 0.5)">
      <stop offset="0" stop-color="#08080a"/>
      <stop offset="1" stop-color="${palette.b}"/>
    </linearGradient>
    <radialGradient id="glow" cx="50%" cy="50%" r="50%">
      <stop offset="0" stop-color="${palette.a}" stop-opacity="0.9"/>
      <stop offset="1" stop-color="${palette.a}" stop-opacity="0"/>
    </radialGradient>
    <linearGradient id="line" x1="0" y1="0" x2="1" y2="1">
      <stop offset="0" stop-color="${palette.c}" stop-opacity="0.8"/>
      <stop offset="1" stop-color="${palette.a}" stop-opacity="0"/>
    </linearGradient>
    <pattern id="grid" width="60" height="60" patternUnits="userSpaceOnUse">
      <path d="M60 0H0V60" fill="none" stroke="#ffffff" stroke-opacity="0.07" stroke-width="1"/>
    </pattern>
  </defs>
  <rect width="1200" height="800" fill="url(#bg)"/>
  <rect width="1200" height="800" fill="url(#grid)"/>
  <circle cx="${380 + (hash % 250)}" cy="${260 + (hash % 180)}" r="330" fill="url(#glow)" opacity="0.55"/>
  <g fill="none" stroke="url(#line)" stroke-width="1.5" opacity="0.55" transform="translate(${760 + (hash % 100)} ${420 - (hash % 120)})">
    <circle r="110"/><circle r="166"/><circle r="222"/><circle r="278"/><circle r="334"/>
    <path d="M-400 0H400M0 -400V400" stroke-opacity="0.35"/>
  </g>
  <g fill="none" stroke="${palette.a}" stroke-opacity="0.35" stroke-width="2">
    <path d="M-40 ${600 - (hash % 120)} C 220 520, 330 720, 590 ${560 - (hash % 80)} S 980 ${640 - (hash % 90)}, 1240 500"/>
    <path d="M-40 ${660 - (hash % 110)} C 260 590, 350 770, 640 ${620 - (hash % 90)} S 1000 ${700 - (hash % 100)}, 1240 570"/>
  </g>
  <g font-family="monospace" fill="${palette.c}" opacity="0.55">
    <text x="64" y="82" font-size="20" letter-spacing="6">T2G / ${seed}</text>
    <text x="64" y="740" font-size="16" letter-spacing="4">BUILD · SHIP · GROW</text>
    <text x="1020" y="740" font-size="16" letter-spacing="3">2026</text>
  </g>
  <text x="70" y="450" font-family="sans-serif" font-weight="800" font-size="300" fill="#ffffff" fill-opacity="0.07" letter-spacing="-20">${mark}</text>
  <rect x="1" y="1" width="1198" height="798" fill="none" stroke="#ffffff" stroke-opacity="0.12" stroke-width="2"/>
</svg>`;

  return new Response(svg, {
    headers: {
      "Content-Type": "image/svg+xml; charset=utf-8",
      "Cache-Control": "public, max-age=31536000, immutable",
    },
  });
}
