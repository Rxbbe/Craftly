// Eenvoudige, eigen illustraties per hobbybox (SVG, geen externe afbeeldingen nodig)
export default function BoxArt({ id }) {
  const common = { viewBox: '0 0 200 160', className: 'box-art', 'aria-hidden': true }

  switch (id) {
    case 'kinusaiga':
      return (
        <svg {...common}>
          <rect x="40" y="20" width="120" height="120" rx="6" fill="#fff" stroke="var(--ink)" strokeWidth="3" />
          <path d="M40 80 L100 20 L160 80 L100 140 Z" fill="var(--terra)" stroke="var(--ink)" strokeWidth="3" />
          <path d="M70 50 L130 110 M130 50 L70 110" stroke="var(--ink)" strokeWidth="3" />
          <circle cx="100" cy="80" r="16" fill="var(--mustard)" stroke="var(--ink)" strokeWidth="3" />
          <path d="M40 20 L70 50 M160 20 L130 50 M40 140 L70 110 M160 140 L130 110" stroke="var(--ink)" strokeWidth="3" />
        </svg>
      )
    case 'houtsnijden':
      return (
        <svg {...common}>
          <ellipse cx="100" cy="138" rx="56" ry="8" fill="var(--ink)" opacity=".12" />
          <path d="M80 136 C70 100 76 70 92 52 C96 40 112 36 118 50 C126 66 128 100 120 136 Z" fill="#E9C9A0" stroke="var(--ink)" strokeWidth="3" />
          <circle cx="108" cy="58" r="3" fill="var(--ink)" />
          <path d="M90 90 C98 96 108 96 116 90" stroke="var(--ink)" strokeWidth="2.5" fill="none" />
          <path d="M150 30 L170 50 L120 112 L112 104 Z" fill="var(--paper)" stroke="var(--ink)" strokeWidth="3" />
          <rect x="146" y="20" width="14" height="30" rx="4" transform="rotate(45 153 35)" fill="var(--terra)" stroke="var(--ink)" strokeWidth="3" />
        </svg>
      )
    case 'bloemenkralen':
      return (
        <svg {...common}>
          <path d="M100 150 L100 80 M100 110 L70 70 M100 110 L132 66" stroke="var(--forest)" strokeWidth="4" fill="none" />
          {[[100, 60], [66, 58], [134, 54]].map(([cx, cy], i) => (
            <g key={i}>
              {Array.from({ length: 6 }).map((_, j) => {
                const a = (j / 6) * Math.PI * 2
                return (
                  <circle key={j} cx={cx + Math.cos(a) * 14} cy={cy + Math.sin(a) * 14} r="8"
                    fill={i === 0 ? 'var(--plum)' : i === 1 ? 'var(--blush)' : 'var(--mustard)'}
                    stroke="var(--ink)" strokeWidth="2.5" />
                )
              })}
              <circle cx={cx} cy={cy} r="7" fill="#fff" stroke="var(--ink)" strokeWidth="2.5" />
            </g>
          ))}
          <path d="M84 132 Q100 124 116 132 L112 150 L88 150 Z" fill="var(--sage)" stroke="var(--ink)" strokeWidth="3" />
        </svg>
      )
    case 'mozaiek': {
      const colors = ['var(--teal)', 'var(--mustard)', 'var(--terra)', '#fff', 'var(--sky)']
      const tiles = []
      for (let r = 0; r < 4; r++)
        for (let c = 0; c < 4; c++)
          tiles.push(
            <rect key={`${r}-${c}`} x={62 + c * 19} y={42 + r * 19} width="15" height="15" rx="2"
              fill={colors[(r * 3 + c * 2) % colors.length]} stroke="var(--ink)" strokeWidth="2" />
          )
      return (
        <svg {...common}>
          <ellipse cx="100" cy="146" rx="60" ry="7" fill="var(--ink)" opacity=".12" />
          <rect x="52" y="32" width="96" height="96" rx="14" fill="var(--paper)" stroke="var(--ink)" strokeWidth="3" />
          {tiles}
        </svg>
      )
    }
    case 'naaldvilten':
      return (
        <svg {...common}>
          <ellipse cx="96" cy="146" rx="50" ry="7" fill="var(--ink)" opacity=".12" />
          <ellipse cx="96" cy="108" rx="44" ry="34" fill="#F4EADB" stroke="var(--ink)" strokeWidth="3" />
          <circle cx="96" cy="64" r="28" fill="#F4EADB" stroke="var(--ink)" strokeWidth="3" />
          <ellipse cx="76" cy="40" rx="8" ry="12" fill="var(--blush)" stroke="var(--ink)" strokeWidth="3" />
          <ellipse cx="116" cy="40" rx="8" ry="12" fill="var(--blush)" stroke="var(--ink)" strokeWidth="3" />
          <circle cx="86" cy="62" r="3" fill="var(--ink)" />
          <circle cx="106" cy="62" r="3" fill="var(--ink)" />
          <path d="M92 72 Q96 76 100 72" stroke="var(--ink)" strokeWidth="2.5" fill="none" />
          <path d="M150 20 L132 96" stroke="var(--ink)" strokeWidth="3" />
          <circle cx="151" cy="18" r="5" fill="var(--terra)" stroke="var(--ink)" strokeWidth="2.5" />
        </svg>
      )
    default:
      return null
  }
}
