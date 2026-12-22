/**
 * Generates the salon's original brand artwork into /public/images:
 * hero portrait, bridal portrait, gallery "Style Inspiration" pieces,
 * the standalone logo file and the social sharing cover.
 *
 * Run with: npm run assets
 * Safe to re-run — files are overwritten deterministically.
 */
import { mkdirSync, writeFileSync } from "node:fs";
import { dirname, resolve } from "node:path";
import { fileURLToPath } from "node:url";

const root = resolve(dirname(fileURLToPath(import.meta.url)), "..");

const out = (relative) => {
  const target = resolve(root, "public", "images", relative);
  mkdirSync(dirname(target), { recursive: true });
  return target;
};

const svgWrap = (w, h, body) =>
  `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${w} ${h}" width="${w}" height="${h}" role="img">\n${body}\n</svg>\n`;

const defsGradients = `
<defs>
  <linearGradient id="gold" x1="0" y1="0" x2="1" y2="1">
    <stop offset="0" stop-color="#E8C985"/><stop offset="1" stop-color="#C49A46"/>
  </linearGradient>
  <linearGradient id="hair" x1="0" y1="0" x2="0.4" y2="1">
    <stop offset="0" stop-color="#4A2F38"/><stop offset="1" stop-color="#2B1A21"/>
  </linearGradient>
  <linearGradient id="hair2" x1="0" y1="0" x2="0" y2="1">
    <stop offset="0" stop-color="#3A242B"/><stop offset="1" stop-color="#1F1218"/>
  </linearGradient>
  <linearGradient id="caramel" x1="0" y1="0" x2="0" y2="1">
    <stop offset="0" stop-color="#C08A57"/><stop offset="1" stop-color="#8F5F38"/>
  </linearGradient>
  <linearGradient id="skin" x1="0" y1="0" x2="0" y2="1">
    <stop offset="0" stop-color="#F9EBE0"/><stop offset="1" stop-color="#EFD9C9"/>
  </linearGradient>
  <radialGradient id="blushbg" cx="50%" cy="35%" r="80%">
    <stop offset="0" stop-color="#FFFCF9"/><stop offset="55%" stop-color="#FFF5F7"/><stop offset="100%" stop-color="#FCE4EC"/>
  </radialGradient>
  <radialGradient id="peonyp" cx="50%" cy="42%" r="60%">
    <stop offset="0" stop-color="#FCE4EC"/><stop offset="55%" stop-color="#F48FB1"/><stop offset="100%" stop-color="#D41467"/>
  </radialGradient>
  <radialGradient id="peonyd" cx="50%" cy="42%" r="60%">
    <stop offset="0" stop-color="#FCE4EC"/><stop offset="55%" stop-color="#E8467F"/><stop offset="100%" stop-color="#B50950"/>
  </radialGradient>
</defs>`;

const peony = (x, y, s, fill = "peonyp", opacity = 0.95) => `
<g transform="translate(${x} ${y}) scale(${s})" opacity="${opacity}">
  <g fill="url(#${fill})" stroke="#870B3D" stroke-width="1">
    ${[0, 60, 120, 180, 240, 300]
      .map((a) => `<ellipse cx="0" cy="-26" rx="17" ry="27" transform="rotate(${a})" opacity="0.88"/>`)
      .join("")}
  </g>
  <g fill="none" stroke="#870B3D" stroke-width="1" opacity="0.55">
    ${[15, 75, 135, 195, 255, 315]
      .map((a) => `<ellipse cx="0" cy="-18" rx="9" ry="17" transform="rotate(${a})"/>`)
      .join("")}
  </g>
  <circle r="7" fill="#FFFCF9" stroke="#870B3D" stroke-width="1"/>
</g>`;

const sprig = (x, y, s, rot = 0, opacity = 0.9) => `
<g transform="translate(${x} ${y}) rotate(${rot}) scale(${s})" opacity="${opacity}">
  <path d="M0 0C36 -30 70 -64 118 -96" fill="none" stroke="url(#gold)" stroke-width="2.5" stroke-linecap="round"/>
  ${[
    { d: "M22 -18", r: -32 },
    { d: "M46 -38", r: -32 },
    { d: "M70 -58", r: -32 },
    { d: "M94 -78", r: -32 },
  ]
    .map(
      (l, i) =>
        `<ellipse cx="${22 + i * 24}" cy="${-18 + -i * 20}" rx="7" ry="14" fill="url(#gold)" opacity="0.85" transform="rotate(-32 ${22 + i * 24} ${-18 - i * 20})"/>`,
    )
    .join("")}
</g>`;

const arc = (d, stroke = "#C49A46", width = 2, opacity = 0.7) =>
  `<path d="${d}" fill="none" stroke="${stroke}" stroke-width="${width}" stroke-linecap="round" opacity="${opacity}"/>`;

const crown = (x, y, s) => `
<g transform="translate(${x} ${y}) scale(${s})">
  ${arc("M-26 6 L-16 -12 L0 -2 L16 -12 L26 6", "url(#gold)", 4)}
  <circle cx="-26" cy="7" r="3" fill="#C49A46"/>
  <circle cx="0" cy="-3" r="2.6" fill="#C49A46"/>
  <circle cx="26" cy="7" r="3" fill="#C49A46"/>
</g>`;

/** Elegant profile portrait with flowing hair, crown and florals. */
function portrait({ hairTilt = 0, jewelry = false, saree = false, title = "" }) {
  const body = `
${defsGradients}
<rect width="800" height="1000" fill="url(#blushbg)"/>
${arc("M40 220 C 220 150 360 120 560 60", "#E8C985", 2, 0.6)}
${arc("M60 260 C 240 190 380 160 590 100", "#C49A46", 1.4, 0.5)}
${arc("M700 900 C 620 820 540 780 440 760", "#C49A46", 1.6, 0.5)}

<!-- flowing hair, back mass -->
<g transform="rotate(${hairTilt} 400 500)">
  <path d="M318 292 C 250 330 208 420 200 520 C 192 640 214 760 190 900 C 176 990 140 1010 96 1004 C 150 948 158 880 150 800 C 142 712 150 620 168 540 C 190 440 240 350 318 292 Z" fill="url(#hair2)"/>
  <path d="M352 268 C 300 320 268 400 258 490 C 246 600 266 720 252 840 C 246 902 226 950 196 986 C 250 952 276 902 284 838 C 296 730 278 640 292 540 C 304 452 324 350 352 268 Z" fill="url(#hair)"/>
  <path d="M396 250 C 356 330 336 440 336 560 C 336 690 352 820 336 964 C 402 912 430 850 436 780 C 448 640 434 480 452 360 C 458 312 448 272 430 246 Z" fill="url(#hair)"/>
  <path d="M470 262 C 450 350 452 470 470 590 C 490 716 486 836 470 950 C 520 890 540 812 542 736 C 546 610 534 480 540 372 C 542 330 528 292 508 266 Z" fill="url(#hair2)"/>
  <!-- caramel highlights -->
  <path d="M330 300 C 282 372 260 470 256 580 C 252 700 268 820 250 930" fill="none" stroke="url(#caramel)" stroke-width="7" stroke-linecap="round" opacity="0.7"/>
  <path d="M402 292 C 372 380 360 490 362 610 C 364 740 376 860 366 970" fill="none" stroke="url(#caramel)" stroke-width="5" stroke-linecap="round" opacity="0.55"/>
  <path d="M480 300 C 466 392 470 512 484 632 C 498 750 496 858 484 946" fill="none" stroke="url(#caramel)" stroke-width="4" stroke-linecap="round" opacity="0.5"/>
</g>

<!-- face -->
<path d="M348 300 C 384 274 424 268 448 288 C 470 306 476 348 470 386 C 478 402 486 416 492 428 C 498 440 486 448 476 446 C 470 460 476 470 486 476 C 490 486 482 492 474 490 C 478 502 486 510 482 520 C 478 532 466 532 462 540 C 466 556 478 568 470 586 C 462 606 440 618 420 616 C 398 614 380 600 368 580 C 352 556 346 520 344 480 C 342 428 340 356 348 300 Z" fill="url(#skin)"/>
<!-- brow and closed eye -->
${arc("M398 372 C 412 362 428 362 440 370", "#4A2F38", 5, 0.9)}
${arc("M402 402 C 414 410 428 410 438 402", "#3A242B", 4, 0.95)}
<circle cx="424" cy="398" r="2.4" fill="#3A242B"/>
<!-- lips -->
<path d="M466 478 C 474 474 482 476 486 482 C 480 492 470 492 462 488 C 464 482 464 480 466 478 Z" fill="#D41467" opacity="0.9"/>
<!-- earrings -->
<circle cx="368" cy="512" r="8" fill="none" stroke="url(#gold)" stroke-width="3"/>
<circle cx="368" cy="534" r="4" fill="url(#gold)"/>
${crown(416, 246, 1.5)}

${
  jewelry
    ? `
<!-- bridal jewelry -->
${arc("M348 640 C 388 690 448 690 490 640", "url(#gold)", 3, 0.95)}
${arc("M340 672 C 392 736 452 736 502 672", "url(#gold)", 2, 0.85)}
<circle cx="418" cy="704" r="5" fill="url(#gold)"/>
<circle cx="422" cy="736" r="6" fill="#D41467"/>
${arc("M414 250 C 414 300 410 330 408 360", "url(#gold)", 2.4, 0.95)}
<circle cx="410" cy="244" r="6" fill="#D41467"/>
${arc("M398 348 C 410 356 424 356 436 348", "#C49A46", 2, 0.9)}
`
    : ""
}

${
  saree
    ? `
<!-- saree drape -->
<path d="M300 780 C 360 850 470 880 560 860 C 640 842 690 786 706 726 C 730 816 700 890 620 930 C 540 968 420 956 344 896 C 316 872 302 836 300 780 Z" fill="#870B3D"/>
<path d="M316 800 C 376 866 470 892 556 874 C 620 860 664 822 686 776" fill="none" stroke="url(#gold)" stroke-width="6" opacity="0.9"/>
${[0, 1, 2, 3, 4]
  .map(
    (i) =>
      `<path d="M${344 + i * 16} ${820 + i * 10} C ${400 + i * 30} ${880 + i * 8} ${480 + i * 20} ${896} ${560 + i * 12} ${872 - i * 4}" fill="none" stroke="#E8C985" stroke-width="2" opacity="0.6"/>`,
  )
  .join("")}
`
    : ""
}

<!-- florals -->
${peony(120, 860, 1.5, "peonyp", 0.95)}
${peony(206, 922, 1.0, "peonyd", 0.9)}
${peony(96, 760, 0.8, "peonyp", 0.85)}
${peony(700, 180, 1.3, "peonyp", 0.9)}
${peony(628, 236, 0.85, "peonyd", 0.85)}
${peony(748, 320, 0.7, "peonyp", 0.8)}
${sprig(80, 700, 1.1, -18)}
${sprig(660, 120, 1.0, 12)}
${sprig(140, 980, 0.9, 196)}
${arc("M240 1000 C 300 940 380 920 470 940", "#C49A46", 1.6, 0.5)}
${
  title
    ? `<text x="400" y="972" text-anchor="middle" font-family="Georgia, 'Times New Roman', serif" font-size="34" fill="#870B3D" opacity="0.85">${title}</text>`
    : ""
}
`;
  return svgWrap(800, 1000, body);
}

/** Motif overlays used across gallery inspiration artwork. */
const motifs = {
  waves: (c) => `
${[0, 1, 2, 3]
  .map(
    (i) =>
      `<path d="M150 ${560 + i * 44} C 260 ${500 + i * 44} 380 ${620 + i * 44} 520 ${548 + i * 44} C 610 ${504 + i * 44} 680 ${540 + i * 44} 726 ${516 + i * 44}" fill="none" stroke="${c}" stroke-width="10" stroke-linecap="round" opacity="0.5"/>`,
  )
  .join("")}`,
  swatch: () => `
${[
  { y: 560, c: "#3A242B" },
  { y: 610, c: "#6B4230" },
  { y: 660, c: "#C08A57" },
  { y: 710, c: "#E8C985" },
]
  .map(
    (row) =>
      `<rect x="150" y="${row.y}" width="500" height="34" rx="17" fill="${row.c}" opacity="0.75"/>`,
  )
  .join("")}`,
  braid: (c) => `
${[0, 1, 2, 3, 4, 5, 6, 7]
  .map(
    (i) =>
      `<ellipse cx="${320 + (i % 2) * 60}" cy="${470 + i * 52}" rx="46" ry="30" fill="none" stroke="${c}" stroke-width="7" opacity="0.6"/>`,
  )
  .join("")}
<circle cx="400" cy="902" r="10" fill="url(#gold)"/>`,
  crownJewels: () => `
${crown(400, 430, 2.4)}
${arc("M280 560 C 340 620 460 620 520 560", "url(#gold)", 4, 0.9)}
${arc("M262 610 C 340 690 460 690 538 610", "url(#gold)", 3, 0.8)}
<circle cx="400" cy="640" r="7" fill="#D41467"/>
<circle cx="400" cy="690" r="9" fill="url(#gold)"/>`,
  browArch: () => `
${arc("M250 600 C 340 500 480 500 570 600", "#3A242B", 18, 0.85)}
${arc("M270 640 C 350 570 470 570 550 640", "#D41467", 6, 0.8)}
${arc("M300 690 C 360 650 460 650 520 690", "#C49A46", 3, 0.7)}`,
  petals: () => `
${[0, 45, 90, 135, 180, 225, 270, 315]
  .map(
    (a) =>
      `<ellipse cx="0" cy="-96" rx="30" ry="52" fill="url(#peonyp)" stroke="#870B3D" stroke-width="1.4" opacity="0.9" transform="rotate(${a})"/>`,
  )
  .join("")}
<circle r="18" fill="#FFFCF9" stroke="#C49A46" stroke-width="2"/>
<g transform="translate(0 -170)"><circle r="8" fill="url(#gold)"/></g>`,
};

const galleryDefs = `${defsGradients}`;

function galleryPiece({ motif, petalFill = "peonyp", petalAt = [150, 840] }) {
  const body = `
${galleryDefs}
<rect width="800" height="1000" fill="url(#blushbg)"/>
${arc("M60 180 C 220 120 360 100 520 60", "#E8C985", 2, 0.55)}
${arc("M720 880 C 640 820 560 790 470 776", "#C49A46", 1.6, 0.5)}
${peony(petalAt[0], petalAt[1], 1.35, petalFill, 0.92)}
${peony(petalAt[0] + 96, petalAt[1] + 58, 0.9, petalFill === "peonyp" ? "peonyd" : "peonyp", 0.85)}
${peony(688, 208, 1.05, petalFill === "peonyp" ? "peonyd" : "peonyp", 0.85)}
${sprig(120, 700, 1.0, -20)}
${sprig(620, 140, 0.9, 14)}
<g transform="translate(400 620)">${motif}</g>`;
  return svgWrap(800, 1000, body);
}

const gallerySpecs = [
  ["inspo-long-layers.svg", motifs.waves("#4A2F38")],
  ["inspo-u-cut.svg", motifs.waves("#B50950")],
  ["inspo-global-color.svg", motifs.swatch()],
  ["inspo-balayage.svg", motifs.waves("#C08A57")],
  ["inspo-money-pieces.svg", motifs.braid("#C49A46")],
  ["inspo-braid-updo.svg", motifs.braid("#3A242B")],
  ["inspo-soft-waves.svg", motifs.waves("#D41467")],
  ["inspo-bridal-look.svg", motifs.crownJewels()],
  ["inspo-bridal-hair.svg", motifs.braid("#870B3D")],
  ["inspo-saree-draping.svg", motifs.waves("#E8C985")],
  ["inspo-threading.svg", motifs.browArch()],
  ["inspo-facial.svg", motifs.petals()],
];

const logoFile = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 120 120" width="240" height="240" role="img" aria-label="Shree Beauty Salon logo">
${defsGradients}
<circle cx="60" cy="62" r="54" fill="#FFFCF9"/>
<circle cx="60" cy="62" r="54" fill="none" stroke="url(#gold)" stroke-width="2.5"/>
<circle cx="60" cy="62" r="49" fill="none" stroke="#C49A46" stroke-width="0.8" stroke-dasharray="2 4"/>
<path d="M47 15l4.4 8.4L60 17l8.6 6.4L73 15" fill="none" stroke="url(#gold)" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"/>
<circle cx="47" cy="15" r="2.4" fill="#C49A46"/><circle cx="60" cy="16.4" r="2" fill="#C49A46"/><circle cx="73" cy="15" r="2.4" fill="#C49A46"/>
<path d="M44 62c8-14 8-24 16-29 2-1.2 3.4 1 2.2 3.2-3 5-2.6 9.6 0.8 13 3-2.2 4.2-6.4 5.4-11.4 0.6-2.6 3.4-2.2 4 0.4 2.2 8.8-1.2 16.8-6.8 24-4.2 5.4-7.6 12.6-5.6 20.2 0.6 2.3-2.5 3.8-3.8 1.7-5.5-8.8-7.2-18.6-13-26.2z" fill="url(#peonyp)"/>
<path d="M52 62c6 5 8.4 13.4 7 22-0.4 2.9-3.3 13-1.7 21.4" fill="none" stroke="#B50950" stroke-width="2.4" stroke-linecap="round"/>
<path d="M70 63c3.8 7.2 4.3 16 1.3 23.6" fill="none" stroke="#870B3D" stroke-width="1.8" stroke-linecap="round" opacity="0.75"/>
<path d="M46 82c6.7-3.4 14.7-2.6 20.2 2.5" fill="none" stroke="#291B22" stroke-width="2.6" stroke-linecap="round"/>
<path d="M70.6 92.6c3.4 2.6 5 6.3 4.6 10.5" fill="none" stroke="#291B22" stroke-width="2.2" stroke-linecap="round"/>
<path d="M47 105c-6.2-3.7-14.6-3.4-20 1.3" fill="none" stroke="#291B22" stroke-width="2.2" stroke-linecap="round"/>
</svg>
`;

const ogCover = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1200 630" width="1200" height="630" role="img" aria-label="Shree Beauty Salon — Where the Beauty Begins">
${defsGradients}
<rect width="1200" height="630" fill="url(#blushbg)"/>
${arc("M60 120 C 320 60 620 40 900 20", "#E8C985", 3, 0.6)}
${arc("M1140 560 C 1000 500 860 470 720 460", "#C49A46", 2, 0.5)}
${peony(140, 500, 2.4)}
${peony(300, 560, 1.6, "peonyd")}
${peony(1050, 480, 2.0, "peonyd")}
${peony(920, 140, 1.8)}
${sprig(80, 380, 1.6, -16)}
${sprig(980, 80, 1.4, 10)}
${crown(600, 150, 3.2)}
<text x="600" y="290" text-anchor="middle" font-family="Georgia, 'Times New Roman', serif" font-size="96" fill="#870B3D">Shree Beauty Salon</text>
<text x="600" y="368" text-anchor="middle" font-family="Georgia, 'Times New Roman', serif" font-size="44" font-style="italic" fill="#D41467">Where the Beauty Begins</text>
<text x="600" y="452" text-anchor="middle" font-family="Helvetica, Arial, sans-serif" font-size="30" fill="#68515D">Charlotte, NC • By Appointment Only • 704-819-4212</text>
</svg>
`;

writeFileSync(out("hero/hero-portrait.svg"), portrait({ hairTilt: -3 }));
writeFileSync(
  out("bridal/bridal-portrait.svg"),
  portrait({ hairTilt: 4, jewelry: true, saree: true }),
);
for (const [filename, motif] of gallerySpecs) {
  writeFileSync(
    out(`gallery/${filename}`),
    galleryPiece({
      motif,
      petalFill: filename.endsWith("-look.svg") ? "peonyd" : "peonyp",
      petalAt: filename.includes("threading") ? [640, 840] : [150, 840],
    }),
  );
}
writeFileSync(out("logo/shree-logo.svg"), logoFile);
writeFileSync(out("logo/og-cover.svg"), ogCover);

console.log("Brand artwork generated into public/images.");
