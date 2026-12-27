"use client";

import { useEffect, useRef } from "react";
import * as THREE from "three";

/**
 * Lightweight Three.js backdrop: drifting ink/orange particles at several
 * depths plus a few slow wireframe shapes. Capped DPR + particle count,
 * lerped mouse/scroll parallax, pauses when the tab is hidden, and renders
 * a single static frame for prefers-reduced-motion. Target: smooth 60fps.
 */
export default function ThreeBackground() {
  const mountRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const mount = mountRef.current;
    if (!mount) return;

    const reducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;
    const isSmall = window.innerWidth < 768;

    const renderer = new THREE.WebGLRenderer({
      antialias: true,
      alpha: true,
      powerPreference: "high-performance",
    });
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 1.5));
    renderer.setSize(window.innerWidth, window.innerHeight);
    mount.appendChild(renderer.domElement);

    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(
      55,
      window.innerWidth / window.innerHeight,
      0.1,
      100
    );
    camera.position.z = 14;

    const group = new THREE.Group();
    scene.add(group);

    // --- Particles (two depth layers, ink + burnt orange) ---
    const makePoints = (count: number, color: number, size: number, spread: number) => {
      const positions = new Float32Array(count * 3);
      for (let i = 0; i < count; i++) {
        positions[i * 3] = (Math.random() - 0.5) * spread;
        positions[i * 3 + 1] = (Math.random() - 0.5) * spread * 0.7;
        positions[i * 3 + 2] = (Math.random() - 0.5) * 10;
      }
      const geo = new THREE.BufferGeometry();
      geo.setAttribute("position", new THREE.BufferAttribute(positions, 3));
      const mat = new THREE.PointsMaterial({
        color,
        size,
        transparent: true,
        opacity: 0.55,
        sizeAttenuation: true,
        depthWrite: false,
      });
      return new THREE.Points(geo, mat);
    };

    const inkPoints = makePoints(isSmall ? 220 : 420, 0x292524, 0.045, 34);
    const orangePoints = makePoints(isSmall ? 70 : 130, 0xc2410c, 0.07, 30);
    group.add(inkPoints, orangePoints);

    // --- Wireframe shapes (slow, editorial line-work feel) ---
    const shapes: THREE.Mesh[] = [];
    const wire = (geo: THREE.BufferGeometry, color: number, opacity: number) =>
      new THREE.Mesh(
        geo,
        new THREE.MeshBasicMaterial({ color, wireframe: true, transparent: true, opacity })
      );

    const torus = wire(new THREE.TorusGeometry(3.4, 1.1, 10, 42), 0xc2410c, 0.16);
    torus.position.set(7.5, 2.4, -4);
    const ico = wire(new THREE.IcosahedronGeometry(2.1, 1), 0x292524, 0.13);
    ico.position.set(-8, -2.6, -3);
    const knot = wire(new THREE.TorusKnotGeometry(1.15, 0.34, 72, 10), 0x9a3412, 0.12);
    knot.position.set(-6.8, 3.4, -6);
    const ring = wire(new THREE.TorusGeometry(4.6, 0.02, 8, 90), 0x292524, 0.18);
    ring.position.set(6, -3.6, -5);
    ring.rotation.x = 1.1;
    shapes.push(torus, ico, knot, ring);
    shapes.forEach((s) => group.add(s));

    // --- Interaction state (lerped for smoothness) ---
    let targetX = 0;
    let targetY = 0;
    let scrollTarget = 0;
    const onPointer = (e: PointerEvent) => {
      targetX = (e.clientX / window.innerWidth - 0.5) * 2;
      targetY = (e.clientY / window.innerHeight - 0.5) * 2;
    };
    const onScroll = () => {
      const max = document.documentElement.scrollHeight - window.innerHeight;
      scrollTarget = max > 0 ? window.scrollY / max : 0;
    };
    const onResize = () => {
      camera.aspect = window.innerWidth / window.innerHeight;
      camera.updateProjectionMatrix();
      renderer.setSize(window.innerWidth, window.innerHeight);
      if (reducedMotion) renderer.render(scene, camera);
    };

    window.addEventListener("pointermove", onPointer, { passive: true });
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onResize);
    onScroll();

    if (reducedMotion) {
      renderer.render(scene, camera);
    } else {
      const clock = new THREE.Clock();
      let raf = 0;
      let running = true;
      const tick = () => {
        if (!running) return;
        raf = requestAnimationFrame(tick);
        const t = clock.getElapsedTime();
        // Gentle drift + depth parallax, all lerped
        group.rotation.y += (targetX * 0.16 - group.rotation.y) * 0.035;
        group.rotation.x += (targetY * 0.1 - group.rotation.x) * 0.035;
        group.position.y += (-scrollTarget * 3.2 - group.position.y) * 0.05;
        inkPoints.rotation.z = t * 0.008;
        orangePoints.rotation.z = -t * 0.011;
        inkPoints.position.y = Math.sin(t * 0.12) * 0.35;
        orangePoints.position.y = Math.cos(t * 0.1) * 0.3;
        torus.rotation.x = t * 0.07;
        torus.rotation.y = t * 0.1;
        ico.rotation.x = t * 0.05;
        ico.rotation.y = -t * 0.06;
        knot.rotation.x = t * 0.09;
        knot.rotation.y = t * 0.07;
        ring.rotation.z = t * 0.04;
        renderer.render(scene, camera);
      };
      tick();
      const onVisibility = () => {
        if (document.hidden) {
          running = false;
          cancelAnimationFrame(raf);
        } else if (!running) {
          running = true;
          clock.getDelta();
          tick();
        }
      };
      document.addEventListener("visibilitychange", onVisibility);
      return () => {
        running = false;
        cancelAnimationFrame(raf);
        document.removeEventListener("visibilitychange", onVisibility);
        window.removeEventListener("pointermove", onPointer);
        window.removeEventListener("scroll", onScroll);
        window.removeEventListener("resize", onResize);
        scene.traverse((obj) => {
          if (obj instanceof THREE.Mesh || obj instanceof THREE.Points) {
            obj.geometry.dispose();
            (obj.material as THREE.Material).dispose();
          }
        });
        renderer.dispose();
        mount.removeChild(renderer.domElement);
      };
    }

    return () => {
      window.removeEventListener("pointermove", onPointer);
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onResize);
      scene.traverse((obj) => {
        if (obj instanceof THREE.Mesh || obj instanceof THREE.Points) {
          obj.geometry.dispose();
          (obj.material as THREE.Material).dispose();
        }
      });
      renderer.dispose();
      if (renderer.domElement.parentElement === mount) {
        mount.removeChild(renderer.domElement);
      }
    };
  }, []);

  return (
    <div
      ref={mountRef}
      aria-hidden="true"
      className="three-background"
    />
  );
}
