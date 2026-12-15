"use client";

import { useEffect } from "react";
import { usePathname } from "next/navigation";

/**
 * Home hero: the whole system picture ("Text Tech core" + the five panels) is a real 3D object.
 *  - pointer (anywhere on the screen): the scene leans and follows the cursor in perspective,
 *    the panels fan apart in depth as it turns
 *  - page scroll: it scales up, tilts forward and drifts down while the headline blurs out
 *  - press + drag (mouse or pen): it rotates further, lifts towards you and swings over the
 *    empty side of the headline; release springs back
 *  - when the pointer rests, a slow ambient float (CSS) keeps it alive
 *
 * The hero art is one flat inline SVG, and browsers do not give SVG children real 3D. So at runtime
 * every panel group (.tt-p) is moved into its own <svg> layer with the same viewBox, stacked on top
 * of the base svg (core + wires) inside a preserve-3d stage, and each layer gets its own translateZ.
 * Styling for all of it lives at the bottom of tt-motion.css (.tt-orbit, .tt-layer, .tt-3d, .tt-grab).
 */

const SVG_NS = "http://www.w3.org/2000/svg";
// px of depth for panels 1..5 (core stays at 0). The left panels sit far in front, the
// right ones close to the picture plane, so a turn fans the scene towards the viewer
// instead of pushing the right-hand panels off the edge of the screen.
const LAYER_Z = [70, 16, 54, 22, 30];
const MAX_RX = 24; // deg, drag limits
const MAX_RY = 30;
const POINTER_RX = 10; // deg, pointer lean (up/down)
const POINTER_RY = 15; // deg, pointer turn (left/right)
const SCROLL_RX = 9; // deg added as the hero scrolls away
const SCROLL_RY = -7;
const SCROLL_SCALE = 0.22; // extra scale at full scroll
const SCROLL_LIFT = 34; // px, stage drifts down as it scales (the CSS adds ~26px on the host)
const PARALLAX_X = 12; // px, stage follows the pointer a little
const PARALLAX_Y = 9;
const DRAG_GAIN_X = 0.42; // deg per px
const DRAG_GAIN_Y = 0.34;
const DRAG_ZOOM = 0.07; // the picture comes towards you while you turn it
const STIFFNESS = 80; // spring towards the pointer / scroll pose
const DAMPING = 13;
const SCROLL_RANGE = 420; // px of scroll for the full scroll pose (matches PageChrome's --tt-sp)

function buildStage(vis: HTMLElement): HTMLElement | null {
  const existing = vis.querySelector<HTMLElement>(":scope > .tt-orbit");
  if (existing) return existing;
  const base = vis.querySelector<SVGSVGElement>(":scope > svg.tt-sys");
  if (!base) return null;

  const stage = document.createElement("div");
  stage.className = "tt-orbit";
  vis.insertBefore(stage, base);

  // inner layer carries the slow ambient float, so it never fights the pointer transform on the stage
  const inner = document.createElement("div");
  inner.className = "tt-orbit-in";
  stage.appendChild(inner);
  inner.appendChild(base);

  const panels = Array.from(base.querySelectorAll<SVGGElement>(":scope > g.tt-p"));
  panels.forEach((g, i) => {
    const layer = document.createElementNS(SVG_NS, "svg");
    layer.setAttribute("class", "tt-anim tt-sys tt-layer");
    layer.setAttribute("viewBox", base.getAttribute("viewBox") || "0 0 560 500");
    layer.setAttribute("role", "presentation");
    layer.setAttribute("aria-hidden", "true");
    (layer as unknown as HTMLElement).style.setProperty("--z", `${LAYER_Z[i] ?? 40}px`);
    layer.appendChild(g); // moved, so each panel keeps its own float animation
    inner.appendChild(layer);
  });
  return stage;
}

export function HeroOrbit() {
  const pathname = usePathname();

  useEffect(() => {
    const root = document.documentElement;
    if (root.classList.contains("tt-rm")) return;
    // phones keep the original flat art + its CSS drift; the 3D stage is for the two-column desktop hero
    if (!window.matchMedia("(min-width: 1025px)").matches) return;
    const hero = document.querySelector<HTMLElement>("#tt-page .tt-hero");
    const vis = hero?.querySelector<HTMLElement>(".tt-hero-vis");
    if (!hero || !vis) return;
    const stage = buildStage(vis);
    if (!stage) return;
    vis.classList.add("tt-3d");
    hero.classList.add("tt-hero--live");

    const finePointer = window.matchMedia("(hover: hover) and (pointer: fine)").matches;

    // state (degrees)
    let rx = 0, ry = 0, vx = 0, vy = 0; // current angle + angular velocity
    let tx = 0, ty = 0; // spring target (pointer + scroll pose)
    let nx = 0, ny = 0; // pointer, normalised to -1..1 (viewport centre = 0)
    let px = 0, py = 0; // smoothed pointer, used for the parallax drift
    let sp = 0, csp = 0; // scroll progress target + smoothed
    let dz = 0; // smoothed "picked up" zoom while dragging
    let dragging = false;
    let pid = -1;
    let lastX = 0, lastY = 0, lastT = 0;
    let raf = 0;
    let prev = 0;

    const clamp = (v: number, m: number) => Math.max(-m, Math.min(m, v));
    const scrollProgress = () => {
      const max = Math.max(1, hero.offsetHeight - 120, SCROLL_RANGE);
      return Math.min(1, Math.max(0, window.scrollY / Math.min(SCROLL_RANGE, max)));
    };

    const apply = () => {
      stage.style.setProperty("--rx", `${rx.toFixed(2)}deg`);
      stage.style.setProperty("--ry", `${ry.toFixed(2)}deg`);
      stage.style.setProperty("--osx", `${(px * PARALLAX_X).toFixed(2)}px`);
      stage.style.setProperty("--osy", `${(py * PARALLAX_Y + csp * SCROLL_LIFT).toFixed(2)}px`);
      // panels drift apart in depth the more the picture is turned (flat at rest, near a
      // "picked up" scene at full tilt); a little extra zoom while dragging sells the depth
      const amp = Math.min(1, Math.hypot(rx / 24, ry / 30));
      stage.style.setProperty("--zk", (0.2 + amp * 3.8).toFixed(3));
      stage.style.setProperty(
        "--osz",
        (1 + csp * SCROLL_SCALE + amp * 0.06 + dz * DRAG_ZOOM * amp).toFixed(4)
      );
      // the ambient glow on the hero follows the pointer too
      hero.style.setProperty("--tt-mx", px.toFixed(3));
      hero.style.setProperty("--tt-my", py.toFixed(3));
    };

    const loop = (now: number) => {
      raf = 0;
      const dt = Math.min(0.034, Math.max(0.001, (now - prev) / 1000));
      prev = now;

      sp = scrollProgress();
      if (!dragging) {
        // pointer right/left turns the scene around Y; pointer up/down tips it around X
        tx = -ny * POINTER_RX + sp * SCROLL_RX;
        ty = nx * POINTER_RY + sp * SCROLL_RY;
        vx += (-(rx - tx) * STIFFNESS - vx * DAMPING) * dt;
        vy += (-(ry - ty) * STIFFNESS - vy * DAMPING) * dt;
        rx += vx * dt;
        ry += vy * dt;
      }
      // pointer + scroll values ease separately, so the drift and scale stay silky
      const ease = 1 - Math.exp(-9 * dt);
      px += (nx - px) * ease;
      py += (ny - py) * ease;
      csp += (sp - csp) * ease;
      const dzt = dragging ? 1 : 0;
      dz += (dzt - dz) * (1 - Math.exp(-11 * dt));

      apply();

      const settled =
        !dragging &&
        Math.abs(rx - tx) < 0.05 &&
        Math.abs(ry - ty) < 0.05 &&
        Math.abs(vx) < 0.06 &&
        Math.abs(vy) < 0.06 &&
        Math.abs(px - nx) < 0.004 &&
        Math.abs(py - ny) < 0.004 &&
        Math.abs(csp - sp) < 0.002 &&
        Math.abs(dz - dzt) < 0.004;

      if (settled) {
        rx = tx;
        ry = ty;
        px = nx;
        py = ny;
        csp = sp;
        dz = dzt;
        vx = vy = 0;
        apply();
        hero.classList.remove("tt-orbiting");
        return;
      }
      raf = requestAnimationFrame(loop);
    };
    const kick = () => {
      if (raf) return;
      prev = performance.now();
      raf = requestAnimationFrame(loop);
    };

    const onDown = (e: PointerEvent) => {
      if (e.pointerType === "touch") return; // let touch scroll the page; phones keep the ambient + scroll motion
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
      if (!finePointer || e.pointerType !== "mouse") return;
      if (window.scrollY > hero.offsetHeight) return; // hero is gone: nothing to lean
      // pointer anywhere on the screen leans the scene (not only when hovering the art itself)
      nx = clamp((e.clientX / window.innerWidth) * 2 - 1, 1);
      ny = clamp((e.clientY / window.innerHeight) * 2 - 1, 1);
      if (sp < 0.9) hero.classList.add("tt-orbiting");
      kick();
    };
    const onUp = (e: PointerEvent) => {
      if (!dragging || e.pointerId !== pid) return;
      const flick = performance.now() - lastT <= 90;
      dragging = false;
      vis.classList.remove("tt-grab");
      try {
        vis.releasePointerCapture(pid);
      } catch {
        /* ignore */
      }
      // a slow release should not throw the picture around
      if (!flick) vx = vy = 0;
      vx = clamp(vx, 700);
      vy = clamp(vy, 700);
      kick();
    };
    const stopDrag = () => {
      // the pointer can be lost (window blur, capture stolen): never leave the scene stuck mid-drag
      if (!dragging) return;
      dragging = false;
      vis.classList.remove("tt-grab");
      vx = vy = 0;
      kick();
    };
    const onLostCapture = () => stopDrag();
    const onLeaveWindow = () => {
      // pointer left the document: return to the resting pose
      stopDrag();
      nx = ny = 0;
      kick();
    };
    const onDragStart = (e: Event) => e.preventDefault();
    const onResize = () => kick();
    const onPointerOut = (e: PointerEvent) => {
      if (!e.relatedTarget) onLeaveWindow();
    };

    // window-wide, so a drag keeps tracking even when the pointer leaves the art
    window.addEventListener("pointermove", onMove, { passive: true });
    window.addEventListener("pointerout", onPointerOut);
    window.addEventListener("scroll", kick, { passive: true });
    window.addEventListener("resize", onResize, { passive: true });
    vis.addEventListener("pointerdown", onDown);
    vis.addEventListener("pointerup", onUp);
    vis.addEventListener("pointercancel", onUp);
    vis.addEventListener("lostpointercapture", onLostCapture);
    vis.addEventListener("dragstart", onDragStart);
    window.addEventListener("blur", onLostCapture);

    sp = csp = scrollProgress();
    apply();
    // small settle-in pose, so the scene arrives with a gentle 3D lean (only at the top of the page)
    if (window.scrollY < 40) {
      rx = -3.2;
      ry = 4.6;
      vx = vy = 0;
    }
    kick();

    return () => {
      window.removeEventListener("pointermove", onMove);
      window.removeEventListener("pointerout", onPointerOut);
      window.removeEventListener("scroll", kick);
      window.removeEventListener("resize", onResize);
      vis.removeEventListener("pointerdown", onDown);
      vis.removeEventListener("pointerup", onUp);
      vis.removeEventListener("pointercancel", onUp);
      vis.removeEventListener("lostpointercapture", onLostCapture);
      vis.removeEventListener("dragstart", onDragStart);
      window.removeEventListener("blur", onLostCapture);
      if (raf) cancelAnimationFrame(raf);
      hero.classList.remove("tt-orbiting");
      hero.classList.remove("tt-hero--live");
      hero.style.removeProperty("--tt-mx");
      hero.style.removeProperty("--tt-my");
      vis.classList.remove("tt-grab");
    };
  }, [pathname]);

  return null;
}
