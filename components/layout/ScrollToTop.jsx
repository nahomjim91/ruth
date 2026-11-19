"use client";
import { useEffect, useLayoutEffect } from "react";
import { usePathname } from "next/navigation";

/**
 * Scroll manager for route changes.
 *
 * - New link clicks: reset to the very top. Next.js scrolls the new page
 *   *segment* into view, but our fixed header lives outside that segment, so
 *   pages used to open 72/106px down with the title under the header.
 * - Browser Back / Forward: restore the position that history entry had.
 * - Links to an anchor (/page#section): left alone so the browser scrolls to
 *   the target (scroll-padding-top keeps it clear of the header).
 *
 * Each history entry gets a key in history.state; the latest scroll position
 * of each entry is kept in memory, keyed by it.
 */

const KEY = "__ruthScrollKey";
const positions = new Map(); // history-entry key → scrollY
let pendingRestore = null; // set by popstate, consumed by the next route change
let restoring = false; // don't record scroll events while restoring
let currentPath = null; // pathname of the page currently shown

const entryKey = () => window.history.state?.[KEY];

const ensureEntryKey = () => {
  if (entryKey()) return entryKey();
  const key = Math.random().toString(36).slice(2);
  // Keep Next.js's own history state; only add our key
  window.history.replaceState({ ...window.history.state, [KEY]: key }, "");
  return key;
};

const scrollToY = (y) => window.scrollTo({ top: y, left: 0, behavior: "instant" });

// Re-apply the target for a few frames: the router may scroll after us, and
// the page may still be laying out when we first try.
const settleAt = (y) => {
  restoring = true;
  let frames = 0;
  let id;
  const step = () => {
    scrollToY(y);
    frames += 1;
    if (frames < 12 && Math.abs(window.scrollY - y) > 1) id = requestAnimationFrame(step);
    else if (frames < 3) id = requestAnimationFrame(step);
    else restoring = false;
  };
  step();
  return () => {
    cancelAnimationFrame(id);
    restoring = false;
  };
};

const ScrollToTop = () => {
  const pathname = usePathname();

  // Global listeners: remember positions, and catch Back/Forward
  useEffect(() => {
    if ("scrollRestoration" in window.history) window.history.scrollRestoration = "manual";

    const onScroll = () => {
      const key = entryKey();
      if (key && !restoring) positions.set(key, window.scrollY);
    };
    // Runs before the router renders the target page; history.state is
    // already the entry we're returning to, so read its saved position now
    // (before any scroll event during rendering can overwrite it).
    const onPopState = () => {
      const key = entryKey();
      const y = key && positions.has(key) ? positions.get(key) : 0;
      if (window.location.pathname === currentPath) {
        // Same page (e.g. only the hash changed): no route change will
        // follow, so restore right away
        settleAt(y);
        return;
      }
      pendingRestore = y;
      restoring = true;
    };

    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("popstate", onPopState);
    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("popstate", onPopState);
    };
  }, []);

  // On every route change: restore (Back/Forward) or reset (link click)
  useLayoutEffect(() => {
    currentPath = pathname;
    ensureEntryKey();

    if (pendingRestore !== null) {
      const y = pendingRestore;
      pendingRestore = null;
      return settleAt(y);
    }

    if (window.location.hash) return;
    return settleAt(0);
  }, [pathname]);

  return null;
};

export default ScrollToTop;
