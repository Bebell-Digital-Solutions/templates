(() => {
  const canvas = document.getElementById("dot-grid-bg");
  if (!canvas) return;
  const ctx = canvas.getContext("2d");

  // Tune the look and physics here
  const CONFIG = {
    spacing: 24,            // Distance between dots (px)
    dotRadius: 1.1,         // Resting dot radius (px)
    activeDotRadius: 2.0,   // Max dot radius near cursor (px)
    color: "255, 255, 255", // RGB values (use "0, 0, 0" for light mode)
    baseAlpha: 0.14,        // Resting opacity
    activeAlpha: 0.85,      // Peak opacity near cursor

    radius: 170,            // Interaction radius for displacement (px)
    glowRadius: 210,        // Spotlight radius for illumination (px)
    force: 1.8,             // Push/pull strength
    wake: 0.18,             // How much cursor speed drags the grid
    stiffness: 0.08,        // Spring return speed (higher = snappier)
    friction: 0.82,         // Damping (0.75 = crisp, 0.9 = bouncier)
    gravity: false          // false = repel outward, true = attract inward
  };

  const prefersReducedMotion = window.matchMedia(
    "(prefers-reduced-motion: reduce)"
  ).matches;

  let width = 0;
  let height = 0;
  let dots = [];

  const mouse = {
    x: -9999,
    y: -9999,
    vx: 0,
    vy: 0,
    active: false
  };

  function buildGrid() {
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    width = window.innerWidth;
    height = window.innerHeight;

    canvas.width = Math.floor(width * dpr);
    canvas.height = Math.floor(height * dpr);
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

    dots = [];
    const cols = Math.ceil(width / CONFIG.spacing) + 1;
    const rows = Math.ceil(height / CONFIG.spacing) + 1;

    // Center the grid evenly inside the viewport
    const offsetX = (width - (cols - 1) * CONFIG.spacing) / 2;
    const offsetY = (height - (rows - 1) * CONFIG.spacing) / 2;

    for (let r = 0; r < rows; r++) {
      for (let c = 0; c < cols; c++) {
        const ox = offsetX + c * CONFIG.spacing;
        const oy = offsetY + r * CONFIG.spacing;
        dots.push({ ox, oy, x: ox, y: oy, vx: 0, vy: 0 });
      }
    }

    if (prefersReducedMotion) drawStatic();
  }

  function drawStatic() {
    ctx.clearRect(0, 0, width, height);
    ctx.fillStyle = `rgba(${CONFIG.color}, ${CONFIG.baseAlpha})`;
    ctx.beginPath();
    for (let i = 0; i < dots.length; i++) {
      const d = dots[i];
      ctx.moveTo(d.ox + CONFIG.dotRadius, d.oy);
      ctx.arc(d.ox, d.oy, CONFIG.dotRadius, 0, Math.PI * 2);
    }
    ctx.fill();
  }

  function animate() {
    ctx.clearRect(0, 0, width, height);

    const dir = CONFIG.gravity ? -1 : 1;
    const activeDots = [];

    // Batch-render all resting dots in a single draw call
    ctx.fillStyle = `rgba(${CONFIG.color}, ${CONFIG.baseAlpha})`;
    ctx.beginPath();

    for (let i = 0; i < dots.length; i++) {
      const d = dots[i];

      let mDist = Infinity;
      if (mouse.active) {
        const mdx = d.x - mouse.x;
        const mdy = d.y - mouse.y;
        mDist = Math.hypot(mdx, mdy);

        if (mDist < CONFIG.radius) {
          const influence = 1 - mDist / CONFIG.radius;
          const smooth = influence * influence;
          const invDist = mDist > 0.001 ? 1 / mDist : 0;

          // Radial push/pull + subtle velocity wake
          d.vx += mdx * invDist * smooth * CONFIG.force * dir;
          d.vy += mdy * invDist * smooth * CONFIG.force * dir;
          d.vx += mouse.vx * smooth * CONFIG.wake;
          d.vy += mouse.vy * smooth * CONFIG.wake;
        }
      }

      // Spring force back to origin
      d.vx = (d.vx + (d.ox - d.x) * CONFIG.stiffness) * CONFIG.friction;
      d.vy = (d.vy + (d.oy - d.y) * CONFIG.stiffness) * CONFIG.friction;
      d.x += d.vx;
      d.y += d.vy;

      const disp = Math.hypot(d.x - d.ox, d.y - d.oy);
      const proximityGlow =
        mouse.active && mDist < CONFIG.glowRadius
          ? Math.pow(1 - mDist / CONFIG.glowRadius, 1.6)
          : 0;
      const motionGlow = Math.min(1, disp / 16) * 0.55;
      const intensity = Math.min(1, Math.max(proximityGlow, motionGlow));

      if (intensity > 0.015) {
        activeDots.push({ x: d.x, y: d.y, intensity });
      } else {
        ctx.moveTo(d.x + CONFIG.dotRadius, d.y);
        ctx.arc(d.x, d.y, CONFIG.dotRadius, 0, Math.PI * 2);
      }
    }

    ctx.fill();

    // Draw illuminated / displaced dots individually
    for (let i = 0; i < activeDots.length; i++) {
      const d = activeDots[i];
      const alpha =
        CONFIG.baseAlpha + (CONFIG.activeAlpha - CONFIG.baseAlpha) * d.intensity;
      const r =
        CONFIG.dotRadius +
        (CONFIG.activeDotRadius - CONFIG.dotRadius) * d.intensity;

      ctx.fillStyle = `rgba(${CONFIG.color}, ${alpha.toFixed(3)})`;
      ctx.beginPath();
      ctx.arc(d.x, d.y, r, 0, Math.PI * 2);
      ctx.fill();
    }

    // Decay cursor velocity smoothly between pointer events
    mouse.vx *= 0.85;
    mouse.vy *= 0.85;

    requestAnimationFrame(animate);
  }

  // Track pointer on window so it still reacts over foreground UI
  window.addEventListener("pointermove", (e) => {
    if (mouse.active) {
      mouse.vx = Math.max(-40, Math.min(40, e.clientX - mouse.x));
      mouse.vy = Math.max(-40, Math.min(40, e.clientY - mouse.y));
    }
    mouse.x = e.clientX;
    mouse.y = e.clientY;
    mouse.active = true;
  });

  window.addEventListener("pointerleave", () => {
    mouse.active = false;
  });

  window.addEventListener("resize", buildGrid);

  buildGrid();
  if (!prefersReducedMotion) {
    requestAnimationFrame(animate);
  }
})();
