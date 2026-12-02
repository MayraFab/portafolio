import './Logo.css';

// Logo "May": dos lunas enfrentadas unidas por una cinta cruzada (el lazo)
// y, debajo, las dos puntas que forman la barbilla con un pequeño nudo.
// - El color principal es currentColor; la cinta rosa usa --logo-acento.
// - Cada trazo lleva pathLength="1" para poder dibujarlo con stroke-dashoffset (ver Intro.css).
const lunaIzquierda =
  'M10 6 C58 10 84 46 84 80 C84 118 56 150 8 153 C38 138 58 112 58 80 C58 46 40 18 10 6 Z';

const Logo = ({ className = '', titulo = 'May' }) => (
  <svg
    className={`logo-may ${className}`}
    viewBox="-6 -4 302 264"
    {...(titulo ? { role: 'img', 'aria-label': titulo } : { 'aria-hidden': true })}
    fill="none"
    strokeLinecap="round"
    strokeLinejoin="round"
  >
    {/* Lunas (relleno + contorno que se dibuja) */}
    <path className="logo-luna" d={lunaIzquierda} pathLength="1" />
    <path className="logo-luna" d={lunaIzquierda} pathLength="1" transform="translate(290 0) scale(-1 1)" />

    {/* La cinta: primero el brazo rosa (queda detrás) y luego el claro */}
    <path className="logo-cinta logo-cinta-acento" d="M224 12 C182 34 144 74 110 106 C88 126 70 142 52 152" pathLength="1" />
    <path className="logo-cinta" d="M66 12 C108 34 146 74 180 106 C202 126 220 142 238 152" pathLength="1" />

    {/* Barbilla */}
    <path className="logo-cinta logo-barbilla" d="M2 170 C46 160 96 176 120 224" pathLength="1" />
    <path className="logo-cinta logo-barbilla" d="M288 170 C244 160 194 176 170 224" pathLength="1" />

    {/* Nudo */}
    <path className="logo-nudo" d="M129 222 Q145 216 161 222 L147.5 248 Q145 252 142.5 248 Z" />
  </svg>
);

export default Logo;
