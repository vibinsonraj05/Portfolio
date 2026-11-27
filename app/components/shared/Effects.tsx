"use client";

import { motion, useMotionValue, useReducedMotion, useSpring } from "framer-motion";
import type { PointerEvent, ReactNode } from "react";

export function Reveal({ children, className }: { children: ReactNode; className?: string }) {
  const reduced = useReducedMotion();
  return (
    <motion.div className={className} initial={false} whileInView={reduced ? undefined : { y: [12, 0] }} viewport={{ once: true, amount: 0.15 }} transition={{ duration: 0.5 }}>
      {children}
    </motion.div>
  );
}

export function TiltCard({ children, className, as = "article", maxTilt = 5 }: {
  children: ReactNode;
  className: string;
  as?: "article" | "li";
  maxTilt?: number;
}) {
  const reduced = useReducedMotion();
  const x = useMotionValue(0);
  const y = useMotionValue(0);
  const rotateX = useSpring(x, { stiffness: 210, damping: 24 });
  const rotateY = useSpring(y, { stiffness: 210, damping: 24 });

  function tilt(event: PointerEvent<HTMLElement>) {
    if (reduced || event.pointerType !== "mouse") return;
    const rect = event.currentTarget.getBoundingClientRect();
    x.set((0.5 - (event.clientY - rect.top) / rect.height) * maxTilt * 2);
    y.set(((event.clientX - rect.left) / rect.width - 0.5) * maxTilt * 2);
  }

  const Card = motion[as];
  return (
    <Card className={className} style={{ rotateX: reduced ? 0 : rotateX, rotateY: reduced ? 0 : rotateY, transformPerspective: 850 }} onPointerMove={tilt} onPointerLeave={() => { x.set(0); y.set(0); }}>
      {children}
    </Card>
  );
}
