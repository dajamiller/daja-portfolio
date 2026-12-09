export type ProductShape =
  | 'mascara'
  | 'eyeshadow'
  | 'lipstick'
  | 'cleanser'
  | 'moisturizer'
  | 'bodywash'
  | 'lotion'
  | 'serum';

export function getProductArt(
  shape: ProductShape,
  primaryHex: string,
  accentHex: string,
  label: string
): string {
  const safeLabel = label.slice(0, 14).toUpperCase();

  const shapes: Record<ProductShape, string> = {
    mascara: `
      <rect x="74" y="65" width="32" height="95" rx="8" fill="${primaryHex}" />
      <rect x="78" y="32" width="24" height="33" rx="4" fill="${accentHex}" />
      <rect x="74" y="62" width="32" height="6" fill="#ffd700" />
      <text x="90" y="118" font-size="8" font-weight="bold" fill="#fff" text-anchor="middle" font-family="sans-serif">${safeLabel}</text>
    `,
    eyeshadow: `
      <rect x="42" y="55" width="96" height="80" rx="14" fill="${primaryHex}" />
      <rect x="50" y="63" width="80" height="64" rx="8" fill="#fff5f8" />
      <circle cx="67" cy="82" r="11" fill="${accentHex}" />
      <circle cx="90" cy="82" r="11" fill="#e6a8d7" />
      <circle cx="113" cy="82" r="11" fill="#d48c70" />
      <circle cx="67" cy="108" r="11" fill="#f7cad0" />
      <circle cx="90" cy="108" r="11" fill="#b56576" />
      <circle cx="113" cy="108" r="11" fill="#6d597a" />
    `,
    lipstick: `
      <rect x="72" y="95" width="36" height="65" rx="6" fill="${primaryHex}" />
      <rect x="76" y="72" width="28" height="23" fill="#e5e5e5" />
      <path d="M78 72 L78 46 Q90 34 102 54 L102 72 Z" fill="${accentHex}" />
      <text x="90" y="132" font-size="7.5" font-weight="bold" fill="#fff" text-anchor="middle" font-family="sans-serif">${safeLabel}</text>
    `,
    cleanser: `
      <rect x="64" y="58" width="52" height="102" rx="16" fill="${primaryHex}" />
      <rect x="82" y="42" width="16" height="16" rx="3" fill="${accentHex}" />
      <path d="M76 36 H104 V42 H76 Z" fill="${accentHex}" />
      <rect x="70" y="84" width="40" height="46" rx="8" fill="rgba(255,255,255,0.88)" />
      <text x="90" y="110" font-size="7.5" font-weight="bold" fill="#3b1c32" text-anchor="middle" font-family="sans-serif">${safeLabel}</text>
    `,
    moisturizer: `
      <rect x="52" y="78" width="76" height="72" rx="18" fill="${primaryHex}" />
      <rect x="56" y="62" width="68" height="18" rx="8" fill="${accentHex}" />
      <rect x="62" y="94" width="56" height="38" rx="8" fill="rgba(255,255,255,0.9)" />
      <text x="90" y="116" font-size="7.5" font-weight="bold" fill="#3b1c32" text-anchor="middle" font-family="sans-serif">${safeLabel}</text>
    `,
    bodywash: `
      <rect x="60" y="52" width="60" height="110" rx="22" fill="${primaryHex}" />
      <rect x="78" y="36" width="24" height="18" rx="5" fill="${accentHex}" />
      <circle cx="90" cy="108" r="22" fill="rgba(255,255,255,0.88)" />
      <text x="90" y="111" font-size="7" font-weight="bold" fill="#3b1c32" text-anchor="middle" font-family="sans-serif">${safeLabel}</text>
    `,
    lotion: `
      <rect x="62" y="64" width="56" height="98" rx="14" fill="${primaryHex}" />
      <rect x="84" y="46" width="12" height="18" fill="${accentHex}" />
      <path d="M74 42 L104 42 L100 48 L74 48 Z" fill="${accentHex}" />
      <rect x="70" y="88" width="40" height="48" rx="6" fill="rgba(255,255,255,0.9)" />
      <text x="90" y="115" font-size="7.5" font-weight="bold" fill="#3b1c32" text-anchor="middle" font-family="sans-serif">${safeLabel}</text>
    `,
    serum: `
      <rect x="68" y="72" width="44" height="88" rx="12" fill="${primaryHex}" />
      <rect x="78" y="54" width="24" height="18" rx="3" fill="#f8f9fa" />
      <path d="M82 54 V38 Q90 28 98 38 V54 Z" fill="${accentHex}" />
      <rect x="73" y="92" width="34" height="46" rx="6" fill="rgba(255,255,255,0.92)" />
      <text x="90" y="118" font-size="7" font-weight="bold" fill="#3b1c32" text-anchor="middle" font-family="sans-serif">${safeLabel}</text>
    `,
  };

  const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="180" height="180" viewBox="0 0 180 180">
    <defs>
      <radialGradient id="glow" cx="50%" cy="50%" r="50%">
        <stop offset="0%" stop-color="#ffffff" stop-opacity="0.95"/>
        <stop offset="100%" stop-color="${primaryHex}" stop-opacity="0.18"/>
      </radialGradient>
    </defs>
    <circle cx="90" cy="95" r="72" fill="url(#glow)" />
    ${shapes[shape]}
  </svg>`;

  return `data:image/svg+xml;utf8,${encodeURIComponent(svg)}`;
}