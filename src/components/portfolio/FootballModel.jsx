import { useEffect, useId, useRef, useState } from 'react';
import { Rotate3D } from 'lucide-react';
import { useLang } from '../../lib/LanguageContext';

export default function FootballModel() {
  const { t } = useLang();
  const canvas = useRef(null);
  const scene = useRef(null);
  const drag = useRef(null);
  const requestModel = useRef(null);
  const [status, setStatus] = useState('idle');
  const instructions = useId();
  const ready = status === 'ready';
  const unavailable = status === 'unavailable';
  const loading = status === 'loading';

  useEffect(() => {
    const element = canvas.current;
    let mounted = true;
    let pending = false;
    let spinAfterLoad = false;

    async function loadModel(spin = false) {
      if (!mounted || scene.current) return;
      spinAfterLoad ||= spin;
      if (pending) return;

      pending = true;
      try {
        const context = element.getContext('webgl2', {
          alpha: true, antialias: true, powerPreference: 'low-power',
        });
        if (!context || context.isContextLost()) {
          setStatus('unavailable');
          return;
        }

        setStatus('loading');
        const { createFootballScene } = await import('./footballScene');
        if (!mounted || context.isContextLost()) return;

        scene.current = createFootballScene(element, context);
        if (spinAfterLoad) scene.current.rotate(26);
        setStatus('ready');
      } catch {
        if (mounted) setStatus('unavailable');
      } finally {
        pending = false;
        spinAfterLoad = false;
      }
    }

    function loseContext(event) {
      event.preventDefault();
      scene.current?.dispose();
      scene.current = null;
      drag.current = null;
      setStatus('unavailable');
    }

    const restoreContext = () => { void loadModel(); };
    requestModel.current = loadModel;
    element.addEventListener('webglcontextlost', loseContext);
    element.addEventListener('webglcontextrestored', restoreContext);

    // Touch users get the static render until they tap the ball.
    const canHover = window.matchMedia('(hover: hover) and (pointer: fine)').matches;
    const observer = canHover ? new IntersectionObserver(([entry]) => {
      if (entry.isIntersecting) {
        observer.disconnect();
        void loadModel();
      }
    }, { rootMargin: '40px' }) : null;

    observer?.observe(element);
    return () => {
      mounted = false;
      observer?.disconnect();
      element.removeEventListener('webglcontextlost', loseContext);
      element.removeEventListener('webglcontextrestored', restoreContext);
      scene.current?.dispose();
      scene.current = null;
      requestModel.current = null;
    };
  }, []);

  function startDrag(event) {
    if (!ready || event.button !== 0 || !event.isPrimary) return;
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
    if (!ready) {
      void requestModel.current?.(true);
      return;
    }

    if (event.detail === 0 || !drag.current?.moved) scene.current?.rotate(26);
    drag.current = null;
  }

  function rotateOnKey(event) {
    if (!ready || (event.key !== 'ArrowLeft' && event.key !== 'ArrowRight')) return;
    event.preventDefault();
    scene.current?.rotate(event.key === 'ArrowLeft' ? -18 : 18);
  }

  return (
    <div className="football-model" data-status={status}>
      <button
        type="button"
        className="football-control"
        aria-busy={loading || undefined}
        aria-describedby={ready ? instructions : undefined}
        disabled={unavailable}
        onPointerDown={startDrag}
        onPointerMove={moveDrag}
        onPointerCancel={() => { drag.current = null; }}
        onClick={rotateOnClick}
        onKeyDown={rotateOnKey}
      >
        <span className="football-visual" aria-hidden="true">
          <img src="/images/football-model.webp" width="480" height="480" alt="" decoding="async" />
          <canvas ref={canvas} />
        </span>
        <span className="football-hint">
          {!unavailable && <Rotate3D size={17} aria-hidden="true" />}
          {loading && t('Загружаем 3D', 'Loading 3D')}
          {unavailable && t('3D недоступно', '3D unavailable')}
          {!loading && !unavailable && t('Покрути мяч', 'Spin the ball')}
        </span>
      </button>
      {ready && (
        <span id={instructions} className="sr-only">
          {t('Перетащите мяч или используйте стрелки влево и вправо.', 'Drag the ball or use the left and right arrow keys.')}
        </span>
      )}
    </div>
  );
}
