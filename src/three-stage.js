import * as THREE from "three";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

/**
 * Elegant 3D Flowing Contour Ribbons (#hero-webgl)
 * - Renders 9 ultra-clean luminous cream silk contour curves undulating in 3D depth behind the cutout artwork
 * - Zero cluttered dots; reacts fluidly to pointer tilt & cursor ripple with 60fps performance
 * - Auto-pauses via IntersectionObserver when scrolled out of viewport
 */
export function initThreeStage(reducedMotion = false) {
  const canvas = document.getElementById("hero-webgl");
  if (!canvas) return null;

  let renderer;
  try {
    renderer = new THREE.WebGLRenderer({
      canvas,
      alpha: true,
      antialias: true,
      powerPreference: "high-performance",
    });
  } catch {
    return null;
  }

  const stage = canvas.parentElement;
  const scene = new THREE.Scene();
  const camera = new THREE.PerspectiveCamera(40, 1, 0.1, 100);
  camera.position.set(0, 0, 9.2);

  const root = new THREE.Group();
  root.rotation.z = -0.22; // Graceful editorial diagonal flow
  scene.add(root);

  const LINE_COUNT = 9;
  const SEGMENTS = 72;
  const WIDTH = 11.5;
  const lines = [];

  for (let i = 0; i < LINE_COUNT; i++) {
    const ratio = i / (LINE_COUNT - 1);
    const positions = new Float32Array((SEGMENTS + 1) * 3);
    const geo = new THREE.BufferGeometry();
    geo.setAttribute("position", new THREE.BufferAttribute(positions, 3));

    // Soft cream silk lines — brighter near center, gossamer toward edges
    const edgeFade = 1 - Math.abs(ratio - 0.5) * 1.45;
    const mat = new THREE.LineBasicMaterial({
      color: 0xf5f0e9,
      transparent: true,
      opacity: Math.max(0.14, edgeFade * 0.42),
    });

    const line = new THREE.Line(geo, mat);
    line.userData = {
      baseY: (ratio - 0.5) * 4.4,
      baseZ: (ratio - 0.5) * 1.6,
      phase: i * 0.52,
      amp: 0.45 + Math.sin(ratio * Math.PI) * 0.35,
    };
    root.add(line);
    lines.push(line);
  }

  const updateGeometry = (time, px, py, hover, pulse) => {
    const waveBoost = 1 + pulse * 1.15;
    for (let i = 0; i < lines.length; i++) {
      const line = lines[i];
      const pos = line.geometry.attributes.position;
      const { baseY, baseZ, phase, amp } = line.userData;

      for (let s = 0; s <= SEGMENTS; s++) {
        const u = s / SEGMENTS;
        const x = (u - 0.5) * WIDTH;

        // Smooth layered silk wave (+ kinetic pulse on slide switch)
        let y =
          baseY +
          Math.sin(x * 0.65 + time + phase) * (amp * waveBoost) +
          Math.cos(x * 0.32 - time * 0.65 + phase) * (amp * 0.42 * waveBoost);
        let z = baseZ + Math.cos(x * 0.55 + time * 0.8 + phase) * (0.45 + pulse * 0.75);

        // Gentle magnetic lift toward cursor on hover
        if (hover > 0.01) {
          const dx = x - px * 3.8;
          const dy = y - py * 2.8;
          const dist = Math.hypot(dx, dy);
          if (dist < 2.8) {
            const influence = (1 - dist / 2.8) * hover;
            y += Math.sin(influence * Math.PI * 0.5) * (py * 0.65);
            z += influence * 0.9;
          }
        }

        pos.setXYZ(s, x, y, z);
      }
      pos.needsUpdate = true;
    }
  };

  const resize = () => {
    const w = stage.clientWidth || 600;
    const h = stage.clientHeight || 600;
    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 1.5));
    renderer.setSize(w, h, false);
    camera.aspect = w / h;
    camera.updateProjectionMatrix();
  };
  resize();
  window.addEventListener("resize", resize);

  updateGeometry(0, 0, 0, 0, 0);
  if (reducedMotion) {
    renderer.render(scene, camera);
    return { renderer, scene, camera };
  }

  gsap.to(camera.position, {
    z: 7.9,
    y: -0.4,
    ease: "none",
    scrollTrigger: {
      trigger: stage,
      start: "top top",
      end: "bottom top",
      scrub: 1,
    },
  });

  let targetX = 0;
  let targetY = 0;
  let smoothX = 0;
  let smoothY = 0;
  let hover = 0;
  let targetHover = 0;
  let slidePulse = 0;

  window.addEventListener("hero-slide-change", () => {
    slidePulse = 1;
  });

  stage.addEventListener(
    "pointermove",
    (e) => {
      const rect = stage.getBoundingClientRect();
      targetX = ((e.clientX - rect.left) / rect.width) * 2 - 1;
      targetY = -(((e.clientY - rect.top) / rect.height) * 2 - 1);
      targetHover = 1;
    },
    { passive: true }
  );

  stage.addEventListener("pointerleave", () => {
    targetHover = 0;
  });

  let isVisible = true;
  if ("IntersectionObserver" in window) {
    new IntersectionObserver(
      (entries) => {
        isVisible = entries[0]?.isIntersecting ?? true;
      },
      { threshold: 0.01 }
    ).observe(stage);
  }

  let t = 0;
  const animate = () => {
    requestAnimationFrame(animate);
    if (!isVisible) return;
    t += 0.014;

    smoothX += (targetX - smoothX) * 0.08;
    smoothY += (targetY - smoothY) * 0.08;
    hover += (targetHover - hover) * 0.07;
    slidePulse *= 0.94;

    updateGeometry(t, smoothX, smoothY, hover, slidePulse);

    root.rotation.y += (-smoothX * 0.16 * hover - root.rotation.y) * 0.06;
    root.rotation.x += (smoothY * 0.12 * hover - root.rotation.x) * 0.06;

    renderer.render(scene, camera);
  };
  animate();

  return { renderer, scene, camera };
}
