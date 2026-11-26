import { useEffect, useId, useRef, useState } from 'react';
import { Rotate3D } from 'lucide-react';
import { useLang } from '../../lib/LanguageContext';

export default function FootballModel() {
  const { t } = useLang();
  const canvas = useRef(null);
  const scene = useRef(null);
  const drag = useRef(null);
  const [ready, setReady] = useState(false);
  const instructions = useId();

  useEffect(() => {
    const element = canvas.current;
    let mounted = true;
    let library;

    function setup() {
      if (!mounted || !library || scene.current) return;
      try {
        scene.current = library.createFootballScene(element);
        setReady(Boolean(scene.current));
      } catch {
        setReady(false);
      }
    }

    function load() {
      import('./footballScene')
        .then((module) => {
          library = module;
          setup();
        })
        .catch(() => {});
    }

    function loseContext(event) {
      event.preventDefault();
      scene.current?.dispose();
      scene.current = null;
      drag.current = null;
      setReady(false);
    }

    const observer = new IntersectionObserver(([entry]) => {
      if (entry.isIntersecting) {
        observer.disconnect();
        load();
      }
    }, { rootMargin: '40px' });

    observer.observe(element);
    element.addEventListener('webglcontextlost', loseContext);
    element.addEventListener('webglcontextrestored', setup);
    return () => {
      mounted = false;
      observer.disconnect();
      element.removeEventListener('webglcontextlost', loseContext);
      element.removeEventListener('webglcontextrestored', setup);
      scene.current?.dispose();
      scene.current = null;
    };
  }, []);

  function startDrag(event) {
    if (event.button !== 0 || !event.isPrimary) return;
    drag.current = { id: event.pointerId, x: event.clientX, y: event.clientY, moved: false };
    event.currentTarget.setPointerCapture(event.pointerId);
  }

  function moveDrag(event) {
    const state = drag.current;
    if (!state || state.id !== event.pointerId) return;

    const dx = event.clientX - state.x;
    const dy = event.clientY - state.y;
    if (Math.hypot(dx, dy) < 2) return;

    scene.current?.rotate(dx, dy);
    state.x = event.clientX;
    state.y = event.clientY;
    state.moved = true;
  }

  function rotateOnClick(event) {
    if (event.detail === 0 || !drag.current?.moved) scene.current?.rotate(26);
    drag.current = null;
  }

  function rotateOnKey(event) {
    if (event.key !== 'ArrowLeft' && event.key !== 'ArrowRight') return;
    event.preventDefault();
    scene.current?.rotate(event.key === 'ArrowLeft' ? -18 : 18);
  }

  return (
    <div className="football-model" data-ready={ready}>
      <button
        type="button"
        className="football-control"
        aria-label={t('Вращать футбольный мяч', 'Rotate the football')}
        aria-describedby={ready ? instructions : undefined}
        aria-hidden={!ready}
        disabled={!ready}
        onPointerDown={startDrag}
        onPointerMove={moveDrag}
        onPointerCancel={() => { drag.current = null; }}
        onClick={rotateOnClick}
        onKeyDown={rotateOnKey}
      >
        <img src="/images/football-model.webp" width="480" height="480" alt="" decoding="async" />
        <canvas ref={canvas} aria-hidden="true" />
      </button>
      <span className="football-hint" aria-hidden="true">
        <Rotate3D size={17} /> {t('Покрути мяч', 'Spin the ball')}
      </span>
      {ready && <span id={instructions} className="sr-only">
        {t('Перетащите мяч или используйте стрелки влево и вправо.', 'Drag the ball or use the left and right arrow keys.')}
      </span>}
    </div>
  );
}
