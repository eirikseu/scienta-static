// Procedural animated "S" logo — port of src/SLogo.jsx

export function buildS(n0) {
  const angleY = n0 * -1.0 - 360;
  const angleX = n0 * -0.5;
  const isoAngle = 30;
  const armLen = 180;
  const armSep = 80;
  const height = 120;
  const arcSegs = 48;

  const halfArm = armLen / 2;
  const rCap = armSep / 2;
  const pts = [];

  pts.push({ x: +halfArm, z: +armSep });
  pts.push({ x: -halfArm, z: +armSep });

  for (let i = 1; i <= arcSegs; i++) {
    const a = Math.PI / 2 + Math.PI * (i / arcSegs);
    pts.push({ x: -halfArm + rCap * Math.cos(a), z: +rCap + rCap * Math.sin(a) });
  }

  pts.push({ x: +halfArm, z: 0 });

  for (let i = 1; i <= arcSegs; i++) {
    const a = Math.PI / 2 - Math.PI * (i / arcSegs);
    pts.push({ x: +halfArm + rCap * Math.cos(a), z: -rCap + rCap * Math.sin(a) });
  }

  pts.push({ x: -halfArm, z: -armSep });

  const thetaY = (angleY * Math.PI) / 180;
  const thetaX = (angleX * Math.PI) / 180;
  const isoRad = (isoAngle * Math.PI) / 180;

  const cy = Math.cos(thetaY), sy = Math.sin(thetaY);
  const cx = Math.cos(thetaX), sx = Math.sin(thetaX);
  const ca = Math.cos(isoRad), sa = Math.sin(isoRad);

  function transform(p, y) {
    const rx = p.x * cy - p.z * sy;
    const ry = y;
    const rz = -(p.x * sy + p.z * cy);

    const rx2 = rx;
    const ry2 = ry * cx - rz * sx;
    const rz2 = ry * sx + rz * cx;

    return {
      x: rx2 * ca + rz2 * ca,
      y: rx2 * sa - rz2 * sa - ry2,
    };
  }

  const yTop = -height / 2;
  const yBot = +height / 2;
  const top = pts.map((p) => transform(p, yTop));
  const bot = pts.map((p) => transform(p, yBot));

  const midIdx = 2 + arcSegs;
  const lastIdx = pts.length - 1;

  function panel(startIdx, endIdx) {
    let d = `M ${top[startIdx].x} ${top[startIdx].y}`;
    for (let i = startIdx + 1; i <= endIdx; i++) d += ` L ${top[i].x} ${top[i].y}`;
    for (let i = endIdx; i >= startIdx; i--) d += ` L ${bot[i].x} ${bot[i].y}`;
    return d + " Z";
  }

  return `${panel(0, midIdx)} ${panel(midIdx, lastIdx)}`;
}

const LOOP_N0 = 720;

export function initSLogo(container, options = {}) {
  const {
    durationMs = 8000,
    startHoldMs = 5000,
    endHoldMs = 5000,
    fill = "#e8ecf4",
  } = options;

  const cycleMs = startHoldMs + durationMs + endHoldMs;
  let raf = 0;
  let start = null;
  let offset = 0;

  const n0For = (t) => {
    if (t < startHoldMs) return 0;
    if (t < startHoldMs + durationMs) {
      return ((t - startHoldMs) / durationMs) * LOOP_N0;
    }
    return 0;
  };

  const svg = document.createElementNS("http://www.w3.org/2000/svg", "svg");
  svg.setAttribute("class", "lottie");
  svg.setAttribute("viewBox", "-210 -210 420 420");

  const path = document.createElementNS("http://www.w3.org/2000/svg", "path");
  path.setAttribute("d", buildS(0));
  path.setAttribute("fill", fill);
  path.setAttribute("transform", "scale(1 -1)");
  svg.appendChild(path);
  container.appendChild(svg);

  const tick = (now) => {
    if (start === null) start = now;
    const t = (offset + (now - start)) % cycleMs;
    path.setAttribute("d", buildS(n0For(t)));
    raf = requestAnimationFrame(tick);
  };

  raf = requestAnimationFrame(tick);

  return () => {
    cancelAnimationFrame(raf);
    if (start !== null) {
      offset = (offset + (performance.now() - start)) % cycleMs;
    }
    start = null;
  };
}
