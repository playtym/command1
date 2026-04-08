const moodOrder = [
  'excited', 'joyful', 'grateful', 'energized',
  'sensitive', 'confused', 'bored', 'stressed',
  'angry', 'insecure', 'hurt', 'guilty',
  'smooth', 'spiky', 'soft', 'bumpy', 'crumbly', 'squishy',
  'tense', 'spicy', 'uneasy', 'confident', 'cozy', 'rainy',
]

const moodConfig = {
  excited:  { color: '#F9A8D4', shape: 'circle', face: 'sleepy' },
  joyful:   { color: '#F472B6', shape: 'flower', face: 'sleepy-smile' },
  grateful: { color: '#A78BFA', shape: 'rounded', face: 'sleepy' },
  energized:{ color: '#9F7ACA', shape: 'bunny', face: 'smile' },
  sensitive:{ color: '#38BDF8', shape: 'dome', face: 'sleepy-drop' },
  confused: { color: '#2563EB', shape: 'hex', face: 'spiral' },
  bored:    { color: '#16A34A', shape: 'circle', face: 'eyes-up' },
  stressed: { color: '#10B981', shape: 'triangle', face: 'stress' },
  angry:    { color: '#F97316', shape: 'square', face: 'angry' },
  insecure: { color: '#F59E0B', shape: 'circle', face: 'insecure' },
  hurt:     { color: '#F59E0B', shape: 'stack', face: 'flat' },
  guilty:   { color: '#FACC15', shape: 'wedge', face: 'peek' },
  smooth:   { color: '#F39BCB', shape: 'pill', face: 'sleepy-smile' },
  spiky:    { color: '#F97316', shape: 'burst', face: 'angry' },
  soft:     { color: '#FACC15', shape: 'circle', face: 'sleepy' },
  bumpy:    { color: '#22C55E', shape: 'clover', face: 'side-eyes' },
  crumbly:  { color: '#1DA1F2', shape: 'crumbly', face: 'wink' },
  squishy:  { color: '#F59E0B', shape: 'halfblob', face: 'smile' },
  tense:    { color: '#FF7A00', shape: 'pretzel', face: 'wink' },
  spicy:    { color: '#10B981', shape: 'chili', face: 'insecure' },
  uneasy:   { color: '#FACC15', shape: 'popsicle', face: 'flat' },
  confident:{ color: '#F39BCB', shape: 'cupcake', face: 'sleepy-smile' },
  cozy:     { color: '#FACC15', shape: 'dumpling', face: 'sleepy' },
  rainy:    { color: '#60A5FA', shape: 'drop', face: 'wide-eyes' },
}

function drawShape(shape, color) {
  switch (shape) {
    case 'flower':
      return (
        <>
          <circle cx="32" cy="36" r="18" fill={color} />
          <circle cx="68" cy="36" r="18" fill={color} />
          <circle cx="32" cy="68" r="18" fill={color} />
          <circle cx="68" cy="68" r="18" fill={color} />
        </>
      )
    case 'rounded':
      return <rect x="10" y="14" width="80" height="72" rx="24" fill={color} />
    case 'bunny':
      return (
        <>
          <rect x="14" y="24" width="72" height="62" rx="20" fill={color} />
          <rect x="24" y="10" width="20" height="24" rx="12" fill={color} />
          <rect x="56" y="10" width="20" height="24" rx="12" fill={color} />
        </>
      )
    case 'dome':
      return <path d="M16 88V52c0-20 14-34 34-34s34 14 34 34v36H16z" fill={color} />
    case 'hex':
      return <polygon points="28,14 72,14 90,50 72,86 28,86 10,50" fill={color} />
    case 'triangle':
      return <polygon points="50,10 90,86 10,86" fill={color} />
    case 'square':
      return <rect x="14" y="14" width="72" height="72" rx="12" fill={color} />
    case 'stack':
      return (
        <>
          <rect x="12" y="16" width="76" height="22" rx="11" fill={color} />
          <rect x="12" y="39" width="76" height="22" rx="11" fill={color} />
          <rect x="12" y="62" width="76" height="22" rx="11" fill={color} />
        </>
      )
    case 'pill':
      return <rect x="10" y="24" width="80" height="52" rx="26" fill={color} />
    case 'burst':
      return <polygon points="50,6 60,25 82,16 76,36 94,50 76,64 82,84 60,75 50,94 40,75 18,84 24,64 6,50 24,36 18,16 40,25" fill={color} />
    case 'clover':
      return (
        <>
          <circle cx="36" cy="36" r="18" fill={color} />
          <circle cx="64" cy="36" r="18" fill={color} />
          <circle cx="36" cy="64" r="18" fill={color} />
          <circle cx="64" cy="64" r="18" fill={color} />
        </>
      )
    case 'crumbly':
      return <path d="M10 50l12-18 16 8 12-14 18 10 20-4-2 22 4 18-18 8-22-10-16 12-20-10z" fill={color} />
    case 'halfblob':
      return <path d="M10 84c0-32 18-56 40-56s40 24 40 56H10z" fill={color} />
    case 'pretzel':
      return (
        <>
          <path d="M20 70c0-20 12-32 30-32s30 12 30 32" stroke={color} strokeWidth="15" fill="none" strokeLinecap="round" />
          <path d="M26 42c6-10 14-14 24-14s18 4 24 14" stroke={color} strokeWidth="12" fill="none" strokeLinecap="round" />
        </>
      )
    case 'chili':
      return <path d="M12 62c0-22 16-38 44-38 12 0 20 4 32 10-6 20-22 42-48 42-16 0-28-6-28-14z" fill={color} />
    case 'popsicle':
      return (
        <>
          <rect x="22" y="18" width="56" height="60" rx="18" fill={color} transform="rotate(-18 50 48)" />
          <rect x="44" y="76" width="12" height="18" rx="4" fill="#F59E0B" />
        </>
      )
    case 'cupcake':
      return (
        <>
          <rect x="30" y="64" width="40" height="24" rx="8" fill="#F97316" />
          <circle cx="50" cy="52" r="20" fill={color} />
          <circle cx="38" cy="56" r="14" fill={color} />
          <circle cx="62" cy="56" r="14" fill={color} />
          <circle cx="50" cy="30" r="8" fill={color} />
        </>
      )
    case 'dumpling':
      return <path d="M14 70c0-24 16-40 36-40s36 16 36 40c0 8-6 14-14 14H28c-8 0-14-6-14-14z" fill={color} />
    case 'drop':
      return <path d="M50 10c20 22 30 36 30 50 0 18-13 30-30 30s-30-12-30-30c0-14 10-28 30-50z" fill={color} />
    case 'wedge':
      return <path d="M12 86V14c38 0 76 8 76 72H12z" fill={color} />
    default:
      return <circle cx="50" cy="50" r="38" fill={color} />
  }
}

function drawFace(face) {
  switch (face) {
    case 'sleepy-smile':
      return (
        <>
          <path d="M35 46q5 6 10 0" stroke="#111827" strokeWidth="4" fill="none" strokeLinecap="round" />
          <path d="M55 46q5 6 10 0" stroke="#111827" strokeWidth="4" fill="none" strokeLinecap="round" />
          <path d="M34 58q16 12 32 0" stroke="#111827" strokeWidth="4" fill="none" strokeLinecap="round" />
        </>
      )
    case 'sleepy-drop':
      return (
        <>
          <path d="M35 48q5 7 10 0" stroke="#111827" strokeWidth="4" fill="none" strokeLinecap="round" />
          <path d="M55 48q5 7 10 0" stroke="#111827" strokeWidth="4" fill="none" strokeLinecap="round" />
          <path d="M49 62q2 3 4 0" stroke="#111827" strokeWidth="4" fill="none" strokeLinecap="round" />
          <circle cx="50" cy="69" r="4" fill="#FFFFFF" opacity="0.95" />
        </>
      )
    case 'spiral':
      return (
        <>
          <circle cx="38" cy="48" r="12" fill="#F8FAFC" />
          <circle cx="62" cy="48" r="12" fill="#F8FAFC" />
          <path d="M35 47c0-4 6-4 6 0 0 4-6 4-6 0 0-6 10-6 10 0" stroke="#111827" strokeWidth="2" fill="none" />
          <path d="M59 47c0-4 6-4 6 0 0 4-6 4-6 0 0-6 10-6 10 0" stroke="#F59E0B" strokeWidth="2" fill="none" />
        </>
      )
    case 'eyes-up':
      return (
        <>
          <circle cx="39" cy="46" r="11" fill="#FFFFFF" />
          <circle cx="61" cy="46" r="11" fill="#FFFFFF" />
          <circle cx="35" cy="42" r="5" fill="#111827" />
          <circle cx="57" cy="42" r="5" fill="#111827" />
        </>
      )
    case 'stress':
      return (
        <>
          <path d="M30 49l12 7M42 49l-12 7" stroke="#111827" strokeWidth="4" strokeLinecap="round" />
          <path d="M58 49l12 7M70 49l-12 7" stroke="#111827" strokeWidth="4" strokeLinecap="round" />
          <path d="M44 68h12" stroke="#111827" strokeWidth="4" strokeLinecap="round" />
        </>
      )
    case 'angry':
      return (
        <>
          <path d="M31 44h16" stroke="#111827" strokeWidth="4" strokeLinecap="round" />
          <path d="M53 44h16" stroke="#111827" strokeWidth="4" strokeLinecap="round" />
          <path d="M38 58h24" stroke="#111827" strokeWidth="4" strokeLinecap="round" />
        </>
      )
    case 'insecure':
      return (
        <>
          <circle cx="34" cy="48" r="10" fill="#FFFFFF" />
          <circle cx="56" cy="52" r="10" fill="#FFFFFF" />
          <circle cx="30" cy="46" r="5" fill="#111827" />
          <rect x="48" y="48" width="20" height="8" fill="#FFFFFF" />
          <rect x="62" y="47" width="16" height="10" fill="#111827" opacity="0.85" />
        </>
      )
    case 'flat':
      return (
        <>
          <path d="M35 48q5 6 10 0" stroke="#111827" strokeWidth="4" fill="none" strokeLinecap="round" />
          <path d="M55 48q5 6 10 0" stroke="#111827" strokeWidth="4" fill="none" strokeLinecap="round" />
          <path d="M41 63h18" stroke="#111827" strokeWidth="4" strokeLinecap="round" />
        </>
      )
    case 'peek':
      return (
        <>
          <circle cx="48" cy="54" r="11" fill="#FFFFFF" />
          <circle cx="66" cy="54" r="11" fill="#FFFFFF" />
          <circle cx="45" cy="52" r="5" fill="#111827" />
          <circle cx="63" cy="52" r="5" fill="#111827" />
        </>
      )
    case 'side-eyes':
      return (
        <>
          <ellipse cx="42" cy="48" rx="12" ry="10" fill="#FFFFFF" />
          <ellipse cx="60" cy="48" rx="12" ry="10" fill="#FFFFFF" />
          <circle cx="47" cy="49" r="5" fill="#111827" />
          <circle cx="57" cy="49" r="5" fill="#111827" />
        </>
      )
    case 'wink':
      return (
        <>
          <circle cx="40" cy="48" r="10" fill="#FFFFFF" />
          <circle cx="40" cy="48" r="5" fill="#111827" />
          <path d="M56 48l12 0" stroke="#111827" strokeWidth="4" strokeLinecap="round" />
          <path d="M40 65q10 7 20 0" stroke="#111827" strokeWidth="4" fill="none" strokeLinecap="round" />
        </>
      )
    case 'wide-eyes':
      return (
        <>
          <circle cx="40" cy="46" r="11" fill="#FFFFFF" />
          <circle cx="62" cy="46" r="11" fill="#FFFFFF" />
          <circle cx="40" cy="46" r="4" fill="#111827" />
          <circle cx="62" cy="46" r="4" fill="#111827" />
          <path d="M40 64q10 6 20 0" stroke="#111827" strokeWidth="4" fill="none" strokeLinecap="round" />
        </>
      )
    case 'smile':
      return (
        <>
          <path d="M36 48q5 7 10 0" stroke="#111827" strokeWidth="4" fill="none" strokeLinecap="round" />
          <path d="M54 48q5 7 10 0" stroke="#111827" strokeWidth="4" fill="none" strokeLinecap="round" />
          <path d="M42 62q8 8 16 0" stroke="#111827" strokeWidth="4" fill="none" strokeLinecap="round" />
        </>
      )
    default:
      return (
        <>
          <path d="M35 48q5 7 10 0" stroke="#111827" strokeWidth="4" fill="none" strokeLinecap="round" />
          <path d="M55 48q5 7 10 0" stroke="#111827" strokeWidth="4" fill="none" strokeLinecap="round" />
          <path d="M34 60q16 8 32 0" stroke="#111827" strokeWidth="4" fill="none" strokeLinecap="round" />
        </>
      )
  }
}

export function moodFromSeed(seed = '') {
  const s = String(seed)
  const idx = s.split('').reduce((acc, ch) => acc + ch.charCodeAt(0), 0) % moodOrder.length
  return moodOrder[idx]
}

export default function MoodGlyph({ mood = 'excited', size = 44 }) {
  const cfg = moodConfig[mood] || moodConfig.excited
  return (
    <svg width={size} height={size} viewBox="0 0 100 100" aria-hidden="true" style={{ display: 'block', flexShrink: 0 }}>
      {drawShape(cfg.shape, cfg.color)}
      {drawFace(cfg.face)}
    </svg>
  )
}
