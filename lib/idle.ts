"use client";

import { PRELOADER_ATTRIBUTE } from "@/lib/preloader-boot";

/**
 * Small scheduling helpers that keep optional, heavy start-up work (WebGL glass, offscreen effects)
 * out of the first seconds of the page, when the main thread is busy hydrating and the intro plays.
 */

type IdleWindow = Window & {
  requestIdleCallback?: (callback: () => void, options?: { timeout: number }) => number;
};

/** Resolves on the next idle period (or after `timeout` ms at the latest). */
export function idle(timeout = 1200): Promise<void> {
  return new Promise((resolve) => {
    const idleWindow = window as IdleWindow;
    if (idleWindow.requestIdleCallback) idleWindow.requestIdleCallback(() => resolve(), { timeout });
    else window.setTimeout(resolve, 48);
  });
}

/** Resolves once the intro loader has finished (immediately when it never ran). */
export function whenIntroDone(): Promise<void> {
  const root = document.documentElement;
  if (!root.hasAttribute(PRELOADER_ATTRIBUTE)) return Promise.resolve();
  return new Promise((resolve) => {
    const observer = new MutationObserver(() => {
      if (root.hasAttribute(PRELOADER_ATTRIBUTE)) return;
      observer.disconnect();
      resolve();
    });
    observer.observe(root, { attributes: true, attributeFilter: [PRELOADER_ATTRIBUTE] });
  });
}

/** Resolves once `element` is within `margin` of the viewport. */
export function whenNearViewport(element: Element, margin = "50% 0px"): Promise<void> {
  if (typeof IntersectionObserver === "undefined") return Promise.resolve();
  return new Promise((resolve) => {
    const observer = new IntersectionObserver((entries) => {
      if (!entries.some((entry) => entry.isIntersecting)) return;
      observer.disconnect();
      resolve();
    }, { rootMargin: margin });
    observer.observe(element);
  });
}

const ENGAGE_EVENTS = ["pointerdown", "pointermove", "wheel", "touchstart", "keydown", "scroll"] as const;
let engaged: Promise<void> | null = null;

/**
 * Resolves on the visitor's first interaction (pointer, wheel, touch, key or scroll), or after
 * `fallbackMs` without one. Purely decorative work waits for this, so it never competes with
 * loading, and visitors who just look still get it a few seconds later.
 */
export function whenEngaged(fallbackMs = 4000): Promise<void> {
  engaged ??= new Promise((resolve) => {
    let timer = 0;
    const done = () => {
      window.clearTimeout(timer);
      ENGAGE_EVENTS.forEach((type) => window.removeEventListener(type, done, true));
      resolve();
    };
    ENGAGE_EVENTS.forEach((type) => window.addEventListener(type, done, { capture: true, passive: true, once: true }));
    timer = window.setTimeout(done, fallbackMs);
  });
  return engaged;
}

const SCROLL_EVENTS = ["scroll", "wheel", "touchmove"] as const;
let lastScrollAt = 0;
let trackingScroll = false;

/**
 * Resolves once the page has not scrolled for `quietMs`. Start-up work that costs a few frames
 * (compiling a glass shader) waits for a pause, so it never lands in the middle of a scroll, where
 * a dropped frame is most visible.
 */
export function whenScrollIdle(quietMs = 220): Promise<void> {
  if (!trackingScroll) {
    trackingScroll = true;
    const mark = () => { lastScrollAt = performance.now(); };
    SCROLL_EVENTS.forEach((type) => window.addEventListener(type, mark, { capture: true, passive: true }));
  }
  return new Promise((resolve) => {
    const check = () => {
      const wait = lastScrollAt + quietMs - performance.now();
      if (wait <= 0) resolve();
      else window.setTimeout(check, wait + 16);
    };
    check();
  });
}

let queue: Promise<unknown> = Promise.resolve();

/**
 * Runs tasks one at a time, each in its own idle period while the page is not scrolling, so several
 * expensive initialisations (each glass surface compiles shaders and paints its backdrop) never pile
 * into one long task or interrupt a scroll.
 */
export function queueIdleTask<T>(task: () => T | Promise<T>): Promise<T> {
  const run = queue.then(() => whenScrollIdle()).then(() => idle()).then(task);
  queue = run.catch(() => undefined);
  return run;
}
