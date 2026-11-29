const palettes = {
  'cyberpunk-2077': ['#d946ef', '#00e5ff'],
  'elden-ring': ['#f4b942', '#fff0a8'],
  'call-of-duty': ['#91a183', '#d7debf'],
  'god-of-war': ['#70d7f2', '#eafaff'],
  valorant: ['#ff3d71', '#ffc0d2'],
  fortnite: ['#7c6cff', '#55d7ff'],
  'forza-horizon-5': ['#ff733d', '#ffe08b'],
  'resident-evil-4': ['#d84949', '#a6c8ae'],
}

export function ArtworkFallback({ slug, kind = 'rpg', className = '' }) {
  const [primary, accent] = palettes[slug] || (kind === 'action'
    ? ['#b875ff', '#ffc34a']
    : kind === 'adventure'
      ? ['#42d9ed', '#ffc34a']
      : kind === 'racing'
        ? ['#ffc34a', '#42d9ed']
        : ['#b875ff', '#42d9ed'])
  const id = (slug || kind).replace(/[^a-z0-9]/gi, '')

  return <svg className={`artwork-fallback ${className}`} viewBox="0 0 640 420" role="presentation" focusable="false">
    <defs>
      <linearGradient id={`${id}-glow`} x1="0" y1="0" x2="1" y2="1"><stop stopColor={primary} /><stop offset="1" stopColor={accent} /></linearGradient>
      <radialGradient id={`${id}-halo`}><stop stopColor={primary} stopOpacity=".48" /><stop offset="1" stopColor={primary} stopOpacity="0" /></radialGradient>
    </defs>
    <ellipse cx="320" cy="225" rx="230" ry="175" fill={`url(#${id}-halo)`} />
    <g fill="none" stroke={`url(#${id}-glow)`} strokeLinecap="round" strokeLinejoin="round">
      <circle cx="320" cy="210" r="128" strokeWidth="3" opacity=".36" />
      <circle cx="320" cy="210" r="155" strokeWidth="1.5" strokeDasharray="4 12" opacity=".6" />
      <path d="M95 210h72m306 0h72M320 40v55m0 230v55" strokeWidth="2" opacity=".65" />
    </g>
    <g transform="translate(320 210)" strokeLinecap="round" strokeLinejoin="round">
      {slug === 'elden-ring' || kind === 'adventure' ? <g transform="rotate(-28)">
        <circle r="82" fill="none" stroke={primary} strokeWidth="12" opacity=".88" />
        <circle r="55" fill="none" stroke={accent} strokeWidth="5" opacity=".85" />
        <path d="M55-125 66-112 8 93-5 102 0 85Z" fill="#e5edf6" stroke="#fff" strokeWidth="3" />
        <path d="m-22 52 47 14M-16 69l38 12" stroke={accent} strokeWidth="11" />
      </g> : slug === 'cyberpunk-2077' || slug === 'forza-horizon-5' || kind === 'racing' ? <g>
        <path d="m-150 35 22-48 48-14 38-52h92l57 49 46 18 22 44-13 39h-34a35 35 0 0 0-69 0h-91a35 35 0 0 0-69 0h-40Z" fill="#172230" stroke={primary} strokeWidth="8" />
        <path d="m-30-64 28-43h60l43 43Z" fill={accent} opacity=".7" stroke="none" />
        <path d="M-128 21h76m179 0h37" stroke={accent} strokeWidth="9" />
        <circle cx="-79" cy="72" r="24" fill="#10141c" stroke="#c2d0dd" strokeWidth="8" />
        <circle cx="101" cy="72" r="24" fill="#10141c" stroke="#c2d0dd" strokeWidth="8" />
      </g> : slug === 'god-of-war' || kind === 'action' ? <g transform="rotate(28)">
        <path d="M0-130v218" stroke="#8a6042" strokeWidth="18" />
        <path d="M-5-124q-82-35-92 17 6 57 83 55l20-35 20 35q77 2 83-55-10-52-92-17Z" fill={accent} stroke="#e9f8ff" strokeWidth="7" />
        <path d="M-34 94h68" stroke={primary} strokeWidth="24" />
      </g> : slug === 'call-of-duty' || kind === 'fps' ? <g>
        <path d="M-100-24q5-96 100-96t100 96v82q-13 74-100 90Q-87 132-100 58Z" fill="#263329" stroke={primary} strokeWidth="9" />
        <path d="M-82-20q82-31 164 0v34q-82-20-164 0Z" fill={accent} opacity=".85" />
        <path d="M-35 46h70l-11 35h-48Z" fill="#10151a" stroke={primary} strokeWidth="6" />
      </g> : slug === 'resident-evil-4' || kind === 'horror' ? <g>
        <path d="M-104-76q0-48 56-48h96q56 0 56 48v115q-12 85-104 112Q-92 124-104 39Z" fill="#c7d0d0" opacity=".9" stroke={primary} strokeWidth="9" />
        <path d="M-62-14h32v24h-32zm92 0h32v24H30zM-22 57h44" fill="#18202a" stroke="#18202a" strokeWidth="12" />
        <path d="M-104-72h208" stroke={accent} strokeWidth="9" />
      </g> : <g>
        <path d="m0-105 94 55v110L0 115-94 60V-50Z" fill={primary} opacity=".32" stroke={primary} strokeWidth="8" />
        <path d="m0-62 58 33v67L0 72-58 38v-67Z" fill={accent} opacity=".72" stroke="#fff" strokeWidth="5" />
        <circle r="22" fill="#fff" />
      </g>}
    </g>
  </svg>
}

export function RobotFallback() {
  return <svg className="robot-fallback" viewBox="0 0 460 600" role="img" aria-label="Armored Nexora robot">
    <defs>
      <linearGradient id="robot-metal" x1="0" y1="0" x2="1" y2="1"><stop stopColor="#aeb9c5"/><stop offset=".48" stopColor="#46515e"/><stop offset="1" stopColor="#151a21"/></linearGradient>
      <filter id="robot-glow"><feGaussianBlur stdDeviation="7" result="blur"/><feMerge><feMergeNode in="blur"/><feMergeNode in="SourceGraphic"/></feMerge></filter>
    </defs>
    <ellipse cx="230" cy="535" rx="145" ry="24" fill="#ff9d1a" opacity=".2" />
    <g stroke="#11151a" strokeWidth="12" strokeLinejoin="round">
      <path d="m157 360-25 126 70 18 33-119 33 119 69-18-26-126Z" fill="#242b34" />
      <path d="m137 475-27 36 10 24 92-5 4-32-18-21Zm184 0 27 36-10 24-92-5-4-32 18-21Z" fill="#414b57" />
      <path d="m145 210-65 44 29 125 71 21 10-161Zm170 0 65 44-29 125-71 21-10-161Z" fill="url(#robot-metal)" />
      <path d="m142 230-31 28 18 63 24-8Zm176 0 31 28-18 63-24-8Z" fill="#667381" />
      <path d="m145 186 25-48 60-21 60 21 25 48-22 45H167Z" fill="url(#robot-metal)" />
      <path d="M173 178h114v43H173Z" fill="#111820" />
      <path d="M184 190h92v13h-92Z" fill="#ffae24" stroke="none" filter="url(#robot-glow)" />
      <path d="m147 262 83-28 83 28 17 125-100 44-100-44Z" fill="url(#robot-metal)" />
      <path d="m194 274 36-13 36 13-9 40h-54Z" fill="#10161c" />
      <path d="M219 287h22v60h-22Z" fill="#ffae24" stroke="none" filter="url(#robot-glow)" />
      <circle cx="185" cy="334" r="11" fill="#ffae24" stroke="none" filter="url(#robot-glow)" />
      <circle cx="275" cy="334" r="11" fill="#ffae24" stroke="none" filter="url(#robot-glow)" />
      <path d="m102 364-19 67 27 15 44-57Zm256 0 19 67-27 15-44-57Z" fill="#303943" />
    </g>
    <g fill="none" stroke="#ffae24" opacity=".8"><ellipse cx="230" cy="526" rx="158" ry="27" strokeWidth="3"/><ellipse cx="230" cy="526" rx="120" ry="18" strokeWidth="1.5"/></g>
  </svg>
}
