import { GAME_LIMITS } from '../../data/gameConfig';
import { THEME } from '../../data/theme';

export function generateTarget(current) {
  const nextTarget = {
    a: Math.floor(Math.random() * GAME_LIMITS.maxTargetFrequency) + 1,
    b: Math.floor(Math.random() * GAME_LIMITS.maxTargetFrequency) + 1,
    d: Number((Math.random() * Math.PI).toFixed(2)),
  };

  if (nextTarget.a === current.a && nextTarget.b === current.b) {
    nextTarget.a = Math.min(nextTarget.a + 1, GAME_LIMITS.maxFrequency);
  }

  return nextTarget;
}

export function computeScore(current, target) {
  const diffA = Math.abs(current.a - target.a);
  const diffB = Math.abs(current.b - target.b);
  const diffD = Math.min(
    Math.abs(current.d - target.d),
    Math.abs(current.d - (target.d + Math.PI * 2)),
    Math.abs(current.d - (target.d - Math.PI * 2))
  );

  if (current.a === target.a && current.b === target.b) {
    return Math.floor(70 + (1 - Math.min(diffD, 1)) * 30);
  }

  return Math.floor((1 / (diffA + diffB + 1)) * 50);
}

export function buildCurvePoints(width, height, a, b, d) {
  const centerX = width / 2;
  const centerY = height / 2;
  const radius = width * GAME_LIMITS.radiusRatio;
  const points = [];

  for (let t = 0; t <= Math.PI * 2 + 0.1; t += GAME_LIMITS.lineStep) {
    points.push({
      x: centerX + radius * Math.sin(a * t + d),
      y: centerY + radius * Math.sin(b * t),
    });
  }

  return points;
}

export function drawCurve(ctx, points, { dashed = false, lineWidth = 2, color = THEME.foreground } = {}) {
  if (!points.length) {
    return;
  }

  ctx.beginPath();
  ctx.strokeStyle = color;
  ctx.lineWidth = lineWidth;
  ctx.setLineDash(dashed ? [5, 10] : []);

  points.forEach((point, index) => {
    if (index === 0) {
      ctx.moveTo(point.x, point.y);
      return;
    }

    ctx.lineTo(point.x, point.y);
  });

  ctx.stroke();
}