// Les trajectoires utilisent le même repère que les illustrations, quelle que soit l’échelle.
function Pieton({ couleur }: { couleur: string }) {
  return <g>
    <ellipse cx="2" cy="0" rx="7" ry="1.6" fill="#422551" opacity=".32" stroke="none" />
    <g stroke="#392648" strokeWidth="2.6">
      <path className="pas" d="M0 -12V-1h2" />
      <path className="pas inverse" d="M0 -12V-1h2" />
    </g>
    <path d="M-5 -10L-3 -21Q0 -24 3 -21L5 -10Z" fill={couleur} />
    <path className="bras" d="M0 -19L2 -12L5 -11" fill="none" strokeWidth="2" />
    <circle cx="0" cy="-25" r="3.7" fill="#ffce96" />
    <path d="M-3 -23Q-6 -30 1 -29L4 -27L0 -26L-1 -23Z" fill="#523043" />
  </g>;
}

function Cycliste() {
  return <g>
    <ellipse cy="0" rx="18" ry="1.6" fill="#422551" opacity=".3" stroke="none" />
    {[-10,10].map(x => <g key={x} transform={'translate(' + x + ' -7)'}>
      <circle r="7" fill="none" strokeWidth="1.5" />
      <path className="roue" d="M-7 0H7M0 -7V7" opacity=".65" />
    </g>)}
    <path d="M-10 -7L-4 -14L0 -7Z M0 -7L7 -15L-4 -14 M10 -7L5 -19H9" stroke="#ad382c" fill="none" strokeWidth="1.5" />
    <path className="pedale" d="M-5 -16L2 -13L0 -6" fill="none" strokeWidth="3" />
    <path d="M-8 -16L-2 -25L3 -23L-2 -15Z" fill="#f3aa32" />
    <path d="M0 -23L4 -19H8" strokeWidth="2" fill="none" />
    <circle cx="3" cy="-27" r="3.7" fill="#f4b783" />
    <path d="M-1 -27Q-1 -34 5 -31L8 -28Z" fill="#993346" />
  </g>;
}

function Train() {
  return <g className="train-rives">
    <path d="M-1 -4H245" strokeWidth="6" />
    {[0,82,164].map(x => <g key={x} transform={'translate(' + x + ' 0)'}>
      <circle cx="11" cy="-4" r="4" /><circle cx="68" cy="-4" r="4" />
      <path d="M0 -6V-25Q0 -32 7 -32H68Q76 -32 79 -22V-6Z" fill="#ffedc7" />
      <path d="M0 -25Q0 -32 7 -32H68Q74 -32 77 -25Z" fill="#8969ae" />
      <path d="M0 -11H79V-6H0Z" fill="#c14541" />
      {[5,18,31,44,57,70].map(n => <rect key={n} x={n} y="-22" rx="1.5" width="8" height="8" fill="#52396b" />)}
      <rect x="29" y="-24" width="12" height="18" fill="#79599d" />
      <rect x="32" y="-22" width="6" height="8" fill="#ffdc8a" />
    </g>)}
  </g>;
}

export function VieDeRue({ pause }: { pause: boolean }) {
  return <svg className="vie-de-rue" data-pause={pause} aria-hidden="true" viewBox="0 0 1050 700"
    stroke="#402743" strokeLinejoin="round" strokeLinecap="round">
    <Train />
    <g className="velo-rives"><Cycliste /></g>
    <g className="velo-centre"><Cycliste /></g>
    <g className="marche-rives"><Pieton couleur="#c44640" /></g>
    <g className="marche-pont"><Pieton couleur="#548d80" /></g>
    <g className="marche-gare"><Pieton couleur="#b63f3f" /></g>
  </svg>;
}
