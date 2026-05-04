/* global React */
// Jennie — original pixel pup, drawn via CSS box-shadow grid.
// Inspired by reference (cream + tan body, black ear-mask, dot eyes) but stylized.
//
// To swap in a real raster Jennie asset later, set window.JENNIE_ASSETS before this
// script loads, e.g.:
//   window.JENNIE_ASSETS = {
//     idle:    '/assets/jennie-idle.png',
//     magical: '/assets/jennie-magical.png',
//     baby:    '/assets/jennie-baby.png',
//   };
// Any missing variant falls back to the pixel art.

const JENNIE_PALETTE = {
  '.': 'transparent',
  W: '#FFF5E1',  // cream fur
  T: '#C68B5C',  // tan
  K: '#2B1F18',  // dark ear/mask/eye
  P: '#F2A6B6',  // blush / tongue
  R: '#C8362A',  // red collar
  G: '#E9B949',  // gold (S-rank)
  C: '#A8E0F0',  // cyan glow (magical)
  S: '#FFFFFF',  // white sparkle
};

// 16x16 Jennie — matches the canonical reference:
//   full black mask, big dot eyes with sparkle, pink tongue, gold bell on red collar
// Variants: idle, magical (S-rank: gold crown + cyan glow), baby (smaller, no collar)
const JENNIE_IDLE = [
  '..KK......KK....',
  '.KKKK....KKKK...',
  'KKKKKKKKKKKKKKKK',
  'KKKKKKKKKKKKKKKK',
  'KKKKKKKKKKKKKKKK',
  'KKKWSKKKKKKWSKKK',
  'KKKWWKKKKKKWWKKK',
  'KKKKKKKKKKKKKKKK',
  'KWWWWWWWWWWWWWWK',
  'KWPWWWWKKWWWWPWK',
  'KWWWPPPPPPPPWWWK',
  'KKWWWWWWWWWWWWKK',
  'TKWWWWWWWWWWWWKT',
  'TTRRRRRGGGRRRRTT',
  'TTTWWWWWWWWWWTTT',
  'TTTTTTTTTTTTTTTT',
];

const JENNIE_MAGICAL = [
  '..GG..GGGG..GG..',
  '.GSGGGSSSSGGGSG.',
  'KKKKKKKKKKKKKKKK',
  'KKKKKKKKKKKKKKKK',
  'KKKKKKKKKKKKKKKK',
  'KKKWSKKKKKKWSKKK',
  'KKKWWKKKKKKWWKKK',
  'KKKKKKKKKKKKKKKK',
  'KWWWWWWWWWWWWWWK',
  'KWPWWWWKKWWWWPWK',
  'KWWWPPPPPPPPWWWK',
  'CKWWWWWWWWWWWWKC',
  'CCKWWWWWWWWWWWKC',
  'CCRRRRRRGGGRRRCC',
  'CCCWWWWWWWWWWCCC',
  '.CCCCCCCCCCCCCC.',
];

const JENNIE_BABY = [
  '................',
  '..KK......KK....',
  '.KKKK....KKKK...',
  'KKKKKKKKKKKKKKKK',
  'KKKKKKKKKKKKKKKK',
  'KKKWSKKKKKKWSKKK',
  'KKKWWKKKKKKWWKKK',
  'KKKKKKKKKKKKKKKK',
  'KWWWWWWWWWWWWWWK',
  'KWPWWWWKKWWWWPWK',
  'KWWWWPPPPPPWWWWK',
  'KKWWWWWWWWWWWWKK',
  '.KWWWWWWWWWWWWK.',
  '.TWWWWWWWWWWWWT.',
  '..TTTTTTTTTTTTT.',
  '................',
];

function pixelArtToShadows(grid, scale) {
  const shadows = [];
  for (let y = 0; y < grid.length; y++) {
    const row = grid[y];
    for (let x = 0; x < row.length; x++) {
      const ch = row[x];
      if (ch !== '.' && JENNIE_PALETTE[ch]) {
        shadows.push(`${x * scale}px ${y * scale}px 0 ${JENNIE_PALETTE[ch]}`);
      }
    }
  }
  return shadows.join(',');
}

function Jennie({ size = 64, variant = 'idle', float = false }) {
  const grids = { idle: JENNIE_IDLE, magical: JENNIE_MAGICAL, baby: JENNIE_BABY };
  const grid = grids[variant] || JENNIE_IDLE;
  const scale = Math.floor(size / 16);
  const actualSize = scale * 16;
  const shadows = React.useMemo(() => pixelArtToShadows(grid, scale), [variant, scale]);

  const realAsset = (typeof window !== 'undefined' && window.JENNIE_ASSETS && window.JENNIE_ASSETS[variant]) || null;
  const [assetFailed, setAssetFailed] = React.useState(false);

  // raster mode: swap to <img> if the asset URL is set AND it loads
  if (realAsset && !assetFailed) {
    return (
      <img
        className={`jennie ${float ? 'jennie-float' : ''}`}
        src={realAsset}
        width={actualSize}
        height={actualSize}
        alt={`Jennie · ${variant}`}
        onError={() => setAssetFailed(true)}
        style={{ imageRendering: 'pixelated', display: 'block', objectFit: 'contain' }}
      />
    );
  }

  return (
    <div
      className={`jennie ${float ? 'jennie-float' : ''}`}
      role="img"
      aria-label={`Jennie · ${variant}`}
      style={{
        position: 'relative',
        width: actualSize,
        height: actualSize,
        imageRendering: 'pixelated',
      }}
    >
      <div
        style={{
          position: 'absolute',
          left: 0,
          top: 0,
          width: scale,
          height: scale,
          boxShadow: shadows,
        }}
      />
    </div>
  );
}

// Floating animation (respects prefers-reduced-motion)
const _jennieStyle = document.createElement('style');
_jennieStyle.textContent = `
  @keyframes jennie-float-anim {
    0%, 100% { transform: translateY(0); }
    50% { transform: translateY(-3px); }
  }
  .jennie-float { animation: jennie-float-anim 2.4s ease-in-out infinite; }
  @media (prefers-reduced-motion: reduce) {
    .jennie-float { animation: none; }
  }
`;
document.head.appendChild(_jennieStyle);

window.Jennie = Jennie;
