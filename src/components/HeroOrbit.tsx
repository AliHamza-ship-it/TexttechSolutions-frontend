"use client";

import { useEffect } from "react";
import { usePathname } from "next/navigation";

/**
 * Home hero: the whole system picture ("Text Tech core" + the five panels) becomes a draggable 3D object.
 *  - hover (mouse): it leans gently towards the pointer
 *  - press + drag (mouse, touch or pen): it rotates freely in perspective, the panels fly apart in depth
 *  - release: it springs back to its resting position
 *
 * The hero art is one flat inline SVG, and browsers do not give SVG children real 3D. So at runtime every
 * panel group (.tt-p) is moved into its own <svg> layer with the same viewBox, stacked on top of the base
 * svg (core + wires) inside a preserve-3d stage, and each layer gets its own translateZ.
 * Styling for all of it lives at the bottom of tt-motion.css (.tt-orbit, .tt-layer, .tt-3d, .tt-grab).
 */

const SVG_NS = "http://www.w3.org/2000/svg";
const LAYER_Z = [34, 54, 44, 66, 26]; // px of depth for panels 1..5 (core stays at 0)
const MAX_RX = 48; // deg, drag limits
const MAX_RY = 72;
const HOVER_RX = 5; // deg, gentle lean while hovering
const HOVER_RY = 8;
const DRAG_GAIN_X = 0.42; // deg per px
const DRAG_GAIN_Y = 0.34;
const STIFFNESS = 90; // spring back to rest
const DAMPING = 11;

function buildStage(vis: HTMLElement): HTMLElement | null {
  const existing = vis.querySelector<HTMLElement>(":scope > .tt-orbit");
  if (existing) return existing;
  const base = vis.querySelector<SVGSVGElement>(":scope > svg.tt-sys");
  if (!base) return null;

  const stage = document.createElement("div");
  stage.className = "tt-orbit";
  vis.insertBefore(stage, base);
  stage.appendChild(base);

  const panels = Array.from(base.querySelectorAll<SVGGElement>(":scope > g.tt-p"));
  panels.forEach((g, i) => {
    const layer = document.createElementNS(SVG_NS, "svg");
    layer.setAttribute("class", "tt-anim tt-sys tt-layer");
    layer.setAttribute("viewBox", base.getAttribute("viewBox") || "0 0 560 500");
    layer.setAttribute("role", "presentation");
    layer.setAttribute("aria-hidden", "true");
    (layer as unknown as HTMLElement).style.setProperty("--z", `${LAYER_Z[i] ?? 40}px`);
    layer.appendChild(g); // moved, so each panel keeps its own float animation
    stage.appendChild(layer);
  });
  return stage;
}

export function HeroOrbit() {
  const pathname = usePathname();

  useEffect(() => {
    const root = document.documentElement;
    if (root.classList.contains("tt-rm")) return;
    const hero = document.querySelector<HTMLElement>("#tt-page .tt-hero");
    const vis = hero?.querySelector<HTMLElement>(".tt-hero-vis");
    if (!hero || !vis) return;
    const stage = buildStage(vis);
    if (!stage) return;
    vis.classList.add("tt-3d");

    // state (degrees)
    let rx = 0, ry = 0, vx = 0, vy = 0; // current angle + angular velocity
    let tx = 0, ty = 0; // spring target (hover lean)
    let dragging = false;
    let pid = -1;
    let lastX = 0, lastY = 0, lastT = 0;
    let raf = 0;
    let prev = 0;

    const apply = () => {
      stage.style.setProperty("--rx", `${rx.toFixed(2)}deg`);
      stage.style.setProperty("--ry", `${ry.toFixed(2)}deg`);
      // panels drift further apart in depth the more the picture is turned
      const amp = Math.min(1, Math.hypot(rx / MAX_RX, ry / MAX_RY));
      stage.style.setProperty("--zk", (1 + amp * 1.6).toFixed(3));
    };

    const loop = (now: number) => {
      raf = 0;
      const dt = Math.min(0.034, Math.max(0.001, (now - prev) / 1000));
      prev = now;
      if (!dragging) {
        vx += (-(rx - tx) * STIFFNESS - vx * DAMPING) * dt;
        vy += (-(ry - ty) * STIFFNESS - vy * DAMPING) * dt;
        rx += vx * dt;
        ry += vy * dt;
        if (Math.abs(rx - tx) < 0.03 && Math.abs(ry - ty) < 0.03 && Math.abs(vx) < 0.05 && Math.abs(vy) < 0.05) {
          rx = tx;
          ry = ty;
          vx = vy = 0;
          apply();
          if (tx === 0 && ty === 0) hero.classList.remove("tt-orbiting");
          return;
        }
      }
      apply();
      raf = requestAnimationFrame(loop);
    };
    const kick = () => {
      if (raf) return;
      prev = performance.now();
      raf = requestAnimationFrame(loop);
    };

    const clamp = (v: number, m: number) => Math.max(-m, Math.min(m, v));

    const onDown = (e: PointerEvent) => {
      if (e.pointerType === "mouse" && e.button !== 0) return;
      dragging = true;
      pid = e.pointerId;
      lastX = e.clientX;
      lastY = e.clientY;
      lastT = performance.now();
      try {
        vis.setPointerCapture(pid);
      } catch {
        /* ignore */
      }
      vis.classList.add("tt-grab");
      hero.classList.add("tt-orbiting");
      vx = vy = 0;
      kick();
    };
    const onMove = (e: PointerEvent) => {
      if (dragging && e.pointerId === pid) {
        const now = performance.now();
        const dx = e.clientX - lastX;
        const dy = e.clientY - lastY;
        const dts = Math.max(0.001, (now - lastT) / 1000);
        const nry = clamp(ry + dx * DRAG_GAIN_X, MAX_RY);
        const nrx = clamp(rx - dy * DRAG_GAIN_Y, MAX_RX);
        // smoothed angular velocity, so letting go with a flick carries on a little before springing back
        vy = vy * 0.6 + ((nry - ry) / dts) * 0.4;
        vx = vx * 0.6 + ((nrx - rx) / dts) * 0.4;
        ry = nry;
        rx = nrx;
        lastX = e.clientX;
        lastY = e.clientY;
        lastT = now;
        apply();
        return;
      }
      if (e.pointerType === "mouse" && !dragging) {
        const r = vis.getBoundingClientRect();
        const nx = ((e.clientX - r.left) / r.width) * 2 - 1;
        const ny = ((e.clientY - r.top) / r.height) * 2 - 1;
        ty = clamp(nx, 1) * HOVER_RY;
        tx = -clamp(ny, 1) * HOVER_RX;
        hero.classList.add("tt-orbiting");
        kick();
      }
    };
    const onUp = (e: PointerEvent) => {
      if (!dragging || e.pointerId !== pid) return;
      dragging = false;
      vis.classList.remove("tt-grab");
      try {
        vis.releasePointerCapture(pid);
      } catch {
        /* ignore */
      }
      // a slow release should not throw the picture around
      if (performance.now() - lastT > 90) vx = vy = 0;
      vx = clamp(vx, 700);
      vy = clamp(vy, 700);
      kick();
    };
    const onLeave = (e: PointerEvent) => {
      if (dragging || e.pointerType !== "mouse") return;
      tx = ty = 0;
      kick();
    };
    const onDragStart = (e: Event) => e.preventDefault();

    vis.addEventListener("pointerdown", onDown);
    vis.addEventListener("pointermove", onMove);
    vis.addEventListener("pointerup", onUp);
    vis.addEventListener("pointercancel", onUp);
    vis.addEventListener("pointerleave", onLeave);
    vis.addEventListener("dragstart", onDragStart);
    apply();

    return () => {
      vis.removeEventListener("pointerdown", onDown);
      vis.removeEventListener("pointermove", onMove);
      vis.removeEventListener("pointerup", onUp);
      vis.removeEventListener("pointercancel", onUp);
      vis.removeEventListener("pointerleave", onLeave);
      vis.removeEventListener("dragstart", onDragStart);
      if (raf) cancelAnimationFrame(raf);
      hero.classList.remove("tt-orbiting");
      vis.classList.remove("tt-grab");
    };
  }, [pathname]);

  return null;
}
