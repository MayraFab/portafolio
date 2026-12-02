import { useCallback, useEffect, useLayoutEffect, useRef, useState } from 'react';
import Logo from '../Logo/Logo';
import './Intro.css';

/*
  Pantalla de bienvenida:
  1. Fondo café entero.
  2. Una cinta entra desde la izquierda y llega al centro, donde el logo se va dibujando como un lazo.
  3. El telón se levanta y el portafolio entra.
  Un clic, Enter, Espacio o Escape la saltan.
*/
const TIEMPOS = { salida: 3000, fin: 3800 };
const TIEMPOS_REDUCIDOS = { salida: 900, fin: 1300 };

const Intro = ({ alTerminar }) => {
  const [saliendo, setSaliendo] = useState(false);
  const temporizadores = useRef([]);

  const salir = useCallback(() => {
    const raiz = document.documentElement;
    setSaliendo(true);
    raiz.classList.remove('intro-activa');
    raiz.classList.add('intro-salida');
  }, []);

  // Bloquea el scroll y oculta el contenido del inicio antes del primer pintado
  useLayoutEffect(() => {
    const raiz = document.documentElement;
    raiz.classList.add('intro-activa');
    raiz.classList.remove('intro-salida');
    return () => raiz.classList.remove('intro-activa');
  }, []);

  useEffect(() => {
    const reducido = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const t = reducido ? TIEMPOS_REDUCIDOS : TIEMPOS;
    temporizadores.current = [setTimeout(salir, t.salida)];
    return () => temporizadores.current.forEach(clearTimeout);
  }, [salir]);

  // Al empezar la salida, programa el final (se respeta también si se saltó)
  useEffect(() => {
    if (!saliendo) return;
    temporizadores.current.forEach(clearTimeout);
    const fin = setTimeout(alTerminar, TIEMPOS.fin - TIEMPOS.salida);
    return () => clearTimeout(fin);
  }, [saliendo, alTerminar]);

  useEffect(() => {
    const alPresionar = (e) => {
      if (['Enter', 'Escape', ' '].includes(e.key)) salir();
    };
    window.addEventListener('keydown', alPresionar);
    return () => window.removeEventListener('keydown', alPresionar);
  }, [salir]);

  return (
    <div
      className={`intro ${saliendo ? 'intro-saliendo' : ''}`}
      onClick={salir}
      role="presentation"
    >
      {/* Cintas que vuelan desde la izquierda hasta el centro */}
      {/* Lienzo 1600×900 recortado para cubrir la pantalla: su centro siempre es el centro de la vista */}
      <svg className="intro-cintas" viewBox="0 0 1600 900" preserveAspectRatio="xMidYMid slice" aria-hidden="true">
        <path
          className="intro-cinta"
          d="M-120 720 C 150 380, 360 880, 570 560 S 740 380, 800 450"
          pathLength="1"
        />
        <path
          className="intro-cinta intro-cinta-rosa"
          d="M-120 640 C 170 300, 390 830, 600 520 S 760 400, 800 450"
          pathLength="1"
        />
      </svg>

      <div className="intro-centro">
        <div className="intro-logo">
          <Logo titulo="Logo de May" />
        </div>
      </div>

      <span className="intro-saltar" aria-hidden="true">clic para saltar</span>
    </div>
  );
};

export default Intro;
