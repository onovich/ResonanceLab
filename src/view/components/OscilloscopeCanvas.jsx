import { useEffect, useRef } from 'react';
import { buildCurvePoints, drawCurve } from '../../logic/engine/lissajous';
import { THEME } from '../../data/theme';

export default function OscilloscopeCanvas({ current, target, flashTick }) {
  const canvasRef = useRef(null);
  const frameRef = useRef(null);
  const resizeRef = useRef(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) {
      return undefined;
    }

    const container = canvas.parentElement;
    const resize = () => {
      const size = container.clientWidth;
      canvas.width = size;
      canvas.height = size;
    };

    resize();
    resizeRef.current = resize;
    window.addEventListener('resize', resize);

    return () => {
      window.removeEventListener('resize', resize);
      if (frameRef.current) {
        window.cancelAnimationFrame(frameRef.current);
      }
    };
  }, []);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) {
      return;
    }

    const ctx = canvas.getContext('2d');
    ctx.clearRect(0, 0, canvas.width, canvas.height);

    const targetPoints = buildCurvePoints(canvas.width, canvas.height, target.a, target.b, target.d);
    const currentPoints = buildCurvePoints(canvas.width, canvas.height, current.a, current.b, current.d);

    drawCurve(ctx, targetPoints, {
      dashed: true,
      lineWidth: 2,
      color: THEME.faintForeground,
    });

    drawCurve(ctx, currentPoints, {
      lineWidth: 3,
      color: THEME.foreground,
    });
  }, [current, target, flashTick]);

  return <canvas ref={canvasRef} className="scope-canvas" />;
}