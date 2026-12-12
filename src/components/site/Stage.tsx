"use client";

import { useEffect, useRef } from "react";
import * as THREE from "three";

/**
 * The stage: one metallic crimson sculpture, lit by an environment built
 * in code so no HDRI has to load. It renders only while the hero is on
 * screen, pauses when the tab is hidden, and hands over to a static
 * gradient orb when WebGL is unavailable or motion is reduced.
 */
export function Stage() {
  const host = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = host.current;
    if (!el) return;

    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)");
    const compact = window.matchMedia("(max-width: 900px)");

    let renderer: THREE.WebGLRenderer;
    try {
      renderer = new THREE.WebGLRenderer({
        alpha: true,
        antialias: !compact.matches,
        powerPreference: "high-performance",
      });
    } catch {
      el.dataset.webgl = "fallback";
      return;
    }
    if (!renderer.getContext()) {
      el.dataset.webgl = "fallback";
      renderer.dispose();
      return;
    }

    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(38, 1, 0.1, 60);
    camera.position.set(0, 0.2, 7.6);

    renderer.setClearColor(0x000000, 0);
    renderer.outputColorSpace = THREE.SRGBColorSpace;
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.08;
    const maxDpr = compact.matches ? 1.5 : 1.8;
    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, maxDpr));

    const canvas = renderer.domElement;
    canvas.style.opacity = "0";
    canvas.style.transition = "opacity 1.4s cubic-bezier(0.16,1,0.3,1)";
    canvas.setAttribute("aria-hidden", "true");
    el.appendChild(canvas);

    /* environment — a hand-painted equirectangular studio of soft boxes */
    const envCanvas = document.createElement("canvas");
    envCanvas.width = 1024;
    envCanvas.height = 512;
    const ctx = envCanvas.getContext("2d");
    if (ctx) {
      const base = ctx.createLinearGradient(0, 0, 0, 512);
      base.addColorStop(0, "#050506");
      base.addColorStop(0.42, "#1a0409");
      base.addColorStop(0.58, "#3a0710");
      base.addColorStop(1, "#050506");
      ctx.fillStyle = base;
      ctx.fillRect(0, 0, 1024, 512);

      const softbox = (
        x: number,
        y: number,
        rx: number,
        ry: number,
        color: string,
        strength: number,
      ) => {
        const gradient = ctx.createRadialGradient(x, y, 2, x, y, rx);
        gradient.addColorStop(0, color);
        gradient.addColorStop(1, "rgba(0,0,0,0)");
        ctx.globalAlpha = strength;
        ctx.fillStyle = gradient;
        ctx.save();
        ctx.translate(x, y);
        ctx.scale(1, ry / rx);
        ctx.translate(-x, -y);
        ctx.beginPath();
        ctx.arc(x, y, rx, 0, Math.PI * 2);
        ctx.fill();
        ctx.restore();
        ctx.globalAlpha = 1;
      };

      softbox(720, 120, 260, 90, "#ffffff", 0.95);
      softbox(240, 210, 200, 80, "#ffdfe1", 0.5);
      softbox(910, 300, 180, 120, "#e2374a", 0.9);
      softbox(120, 400, 240, 120, "#8e0e1d", 0.75);
      softbox(520, 440, 140, 90, "#ff6a78", 0.35);
    }

    const envTexture = new THREE.CanvasTexture(envCanvas);
    envTexture.mapping = THREE.EquirectangularReflectionMapping;
    envTexture.colorSpace = THREE.SRGBColorSpace;
    const pmrem = new THREE.PMREMGenerator(renderer);
    const envMap = pmrem.fromEquirectangular(envTexture).texture;
    scene.environment = envMap;
    envTexture.dispose();
    pmrem.dispose();

    /* the sculpture */
    const group = new THREE.Group();
    scene.add(group);

    const geometry = new THREE.TorusKnotGeometry(1.52, 0.36, 300, 44, 2, 3);
    const material = new THREE.MeshPhysicalMaterial({
      color: new THREE.Color("#c4122a"),
      metalness: 1,
      roughness: 0.16,
      clearcoat: 1,
      clearcoatRoughness: 0.14,
      envMapIntensity: 1.65,
      emissive: new THREE.Color("#2a0206"),
      emissiveIntensity: 0.55,
    });
    const knot = new THREE.Mesh(geometry, material);
    knot.rotation.set(0.42, -0.2, 0.18);
    group.add(knot);

    const white = new THREE.DirectionalLight(0xfff2ef, 2.1);
    white.position.set(4, 5, 6);
    scene.add(white);

    const red = new THREE.DirectionalLight(0xe2374a, 2.4);
    red.position.set(-5, -2, 3);
    scene.add(red);

    const rim = new THREE.DirectionalLight(0xff9daa, 1.2);
    rim.position.set(0, -4, -6);
    scene.add(rim);

    scene.add(new THREE.AmbientLight(0x140406, 0.8));

    /* dust */
    const particleCount = compact.matches ? 90 : 230;
    const positions = new Float32Array(particleCount * 3);
    for (let i = 0; i < particleCount; i += 1) {
      const radius = 2.6 + Math.random() * 4.2;
      const theta = Math.random() * Math.PI * 2;
      const phi = Math.acos(2 * Math.random() - 1);
      positions[i * 3] = Math.sin(phi) * Math.cos(theta) * radius;
      positions[i * 3 + 1] = Math.cos(phi) * radius * 0.7;
      positions[i * 3 + 2] = Math.sin(phi) * Math.sin(theta) * radius * 0.6;
    }
    const particleGeometry = new THREE.BufferGeometry();
    particleGeometry.setAttribute(
      "position",
      new THREE.BufferAttribute(positions, 3),
    );
    const particleMaterial = new THREE.PointsMaterial({
      size: compact.matches ? 0.028 : 0.02,
      color: new THREE.Color("#f4586a"),
      transparent: true,
      opacity: 0.55,
      depthWrite: false,
      blending: THREE.AdditiveBlending,
      sizeAttenuation: true,
    });
    const particles = new THREE.Points(particleGeometry, particleMaterial);
    scene.add(particles);

    /* layout */
    const layout = () => {
      const { clientWidth, clientHeight } = el;
      if (!clientWidth || !clientHeight) return;
      renderer.setSize(clientWidth, clientHeight, false);
      camera.aspect = clientWidth / clientHeight;
      camera.updateProjectionMatrix();

      if (clientWidth < 700) {
        group.position.set(0.05, 0.85, 0);
        group.scale.setScalar(0.66);
      } else if (clientWidth < 1000) {
        group.position.set(0.75, 0.3, 0);
        group.scale.setScalar(0.82);
      } else {
        group.position.set(1.75, 0.15, 0);
        group.scale.setScalar(1.08);
      }
    };
    layout();

    /* pointer + scroll response */
    const pointer = { x: 0, y: 0, tx: 0, ty: 0 };
    const onPointer = (event: PointerEvent) => {
      pointer.tx = (event.clientX / window.innerWidth) * 2 - 1;
      pointer.ty = (event.clientY / window.innerHeight) * 2 - 1;
    };
    window.addEventListener("pointermove", onPointer, { passive: true });

    let scrollProgress = 0;
    const onScroll = () => {
      scrollProgress = Math.min(
        1.2,
        Math.max(0, window.scrollY / Math.max(window.innerHeight, 1)),
      );
    };
    window.addEventListener("scroll", onScroll, { passive: true });

    const resize = new ResizeObserver(layout);
    resize.observe(el);

    /* loop, gated by visibility */
    let frame = 0;
    let visible = true;
    let running = false;
    let startedAt = 0;
    let accumulated = 0;
    const baseY = knot.rotation.y;
    const baseX = knot.rotation.x;

    const layoutBaseY = () => {
      if (window.innerWidth < 700) return 0.85;
      if (window.innerWidth < 1000) return 0.3;
      return 0.15;
    };

    const elapsedSeconds = () =>
      (accumulated + (running ? performance.now() - startedAt : 0)) / 1000;

    const render = (elapsed: number) => {
      pointer.x += (pointer.tx - pointer.x) * 0.045;
      pointer.y += (pointer.ty - pointer.y) * 0.045;

      knot.rotation.y = baseY + elapsed * 0.14 + pointer.x * 0.55;
      knot.rotation.x = baseX + Math.sin(elapsed * 0.42) * 0.07 + pointer.y * 0.3;
      knot.rotation.z = 0.18 + Math.sin(elapsed * 0.26) * 0.05;

      group.position.y +=
        (layoutBaseY() - scrollProgress * 1.3 - group.position.y) * 0.06;
      particles.rotation.y = -elapsed * 0.02 + pointer.x * 0.1;
      particles.rotation.x = pointer.y * 0.05;

      renderer.render(scene, camera);
    };

    const loop = () => {
      if (!running) return;
      frame = window.requestAnimationFrame(loop);
      render(elapsedSeconds());
    };

    const start = () => {
      if (running || reduced.matches || !visible) return;
      running = true;
      startedAt = performance.now();
      loop();
    };

    const stop = () => {
      if (running) accumulated += performance.now() - startedAt;
      running = false;
      window.cancelAnimationFrame(frame);
    };

    const observer = new IntersectionObserver(
      (entries) => {
        visible = entries[0]?.isIntersecting ?? false;
        if (visible) start();
        else stop();
      },
      { threshold: 0.02 },
    );
    observer.observe(el);

    const onVisibility = () => {
      if (document.hidden) stop();
      else if (visible) start();
    };
    document.addEventListener("visibilitychange", onVisibility);

    const onReducedChange = () => {
      if (reduced.matches) {
        stop();
        scrollProgress = 0;
        render(1.4);
      } else {
        start();
      }
    };
    reduced.addEventListener("change", onReducedChange);

    onScroll();
    if (reduced.matches) {
      render(1.4);
    } else {
      start();
    }
    window.requestAnimationFrame(() => {
      canvas.style.opacity = "1";
    });

    return () => {
      stop();
      observer.disconnect();
      resize.disconnect();
      window.removeEventListener("pointermove", onPointer);
      window.removeEventListener("scroll", onScroll);
      document.removeEventListener("visibilitychange", onVisibility);
      reduced.removeEventListener("change", onReducedChange);
      geometry.dispose();
      material.dispose();
      particleGeometry.dispose();
      particleMaterial.dispose();
      envMap.dispose();
      renderer.dispose();
      if (canvas.parentNode === el) el.removeChild(canvas);
    };
  }, []);

  return (
    <div className="hero__stage" ref={host} aria-hidden="true">
      <div className="stage-fallback">
        <div className="stage-fallback__orb" />
      </div>
    </div>
  );
}
