"use client";

import { useEffect, useRef } from "react";

export default function PortfolioBackground() {
  const host = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const element = host.current;
    if (!element) return;

    let cancelled = false;
    let dispose: (() => void) | undefined;

    const timer = window.setTimeout(() => {
      void import("./backgroundScene")
        .then(({ mountBackgroundScene }) => {
          if (!cancelled) dispose = mountBackgroundScene(element);
        })
        .catch(() => {
          // Keep the CSS backdrop if the optional graphics chunk cannot load.
        });
    }, 200);

    return () => {
      cancelled = true;
      window.clearTimeout(timer);
      dispose?.();
    };
  }, []);

  return <div ref={host} className="portfolio-background" aria-hidden="true" />;
}
