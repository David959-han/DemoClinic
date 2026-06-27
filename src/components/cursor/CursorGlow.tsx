"use client";

import { useEffect, useRef, useState } from "react";
import { motion, useMotionValue, useSpring } from "framer-motion";

export function CursorGlow() {
  const [isPointer, setIsPointer] = useState(false);
  const [isVisible, setIsVisible] = useState(false);
  const [isTouch, setIsTouch] = useState(false);
  const hasJumped = useRef(false);

  const cursorX = useMotionValue(-200);
  const cursorY = useMotionValue(-200);

  // dot: fast, near-instant follow
  const dotX = useSpring(cursorX, { damping: 28, stiffness: 350, mass: 0.8 });
  const dotY = useSpring(cursorY, { damping: 28, stiffness: 350, mass: 0.8 });
  // glow: smooth trail, ζ≈1.0 (critically damped)
  const glowX = useSpring(cursorX, { damping: 26, stiffness: 80, mass: 1.2 });
  const glowY = useSpring(cursorY, { damping: 26, stiffness: 80, mass: 1.2 });

  useEffect(() => {
    if (window.matchMedia("(pointer: coarse)").matches) {
      setIsTouch(true);
      return;
    }

    const move = (e: MouseEvent) => {
      // Birinchi harakatda spring ni sichqoncha joyiga "teleport" qilamiz — sakrash yo'q
      if (!hasJumped.current) {
        dotX.jump(e.clientX);
        dotY.jump(e.clientY);
        glowX.jump(e.clientX);
        glowY.jump(e.clientY);
        hasJumped.current = true;
      }

      cursorX.set(e.clientX);
      cursorY.set(e.clientY);
      setIsVisible(true);

      const target = e.target as HTMLElement;
      const style = window.getComputedStyle(target);
      setIsPointer(
        style.cursor === "pointer" ||
          target.tagName === "BUTTON" ||
          target.tagName === "A" ||
          target.closest("button") !== null ||
          target.closest("a") !== null
      );
    };

    const hide = () => setIsVisible(false);

    window.addEventListener("mousemove", move);
    window.addEventListener("mouseleave", hide);
    return () => {
      window.removeEventListener("mousemove", move);
      window.removeEventListener("mouseleave", hide);
    };
  }, [cursorX, cursorY, dotX, dotY, glowX, glowY]);

  if (isTouch) return null;

  return (
    <>
      {/* Dot cursor */}
      <motion.div
        className="fixed top-0 left-0 z-[9999] pointer-events-none mix-blend-difference"
        style={{ x: dotX, y: dotY, translateX: "-50%", translateY: "-50%" }}
        animate={{ opacity: isVisible ? 1 : 0 }}
        transition={{ opacity: { duration: 0.15 } }}
      >
        <motion.div
          className="rounded-full bg-white"
          animate={{ width: isPointer ? 32 : 8, height: isPointer ? 32 : 8 }}
          transition={{ duration: 0.12, ease: [0.25, 0.1, 0.25, 1] }}
        />
      </motion.div>

      {/* Glow halo */}
      <motion.div
        className="fixed top-0 left-0 z-[9998] pointer-events-none"
        style={{ x: glowX, y: glowY, translateX: "-50%", translateY: "-50%" }}
        animate={{ opacity: isVisible ? 1 : 0 }}
        transition={{ opacity: { duration: 0.2 } }}
      >
        <motion.div
          className="rounded-full"
          animate={{
            width: isPointer ? 100 : 48,
            height: isPointer ? 100 : 48,
            opacity: isPointer ? 0.5 : 0.25,
          }}
          transition={{ duration: 0.18, ease: [0.25, 0.1, 0.25, 1] }}
          style={{
            background:
              "radial-gradient(circle, rgba(124,58,237,0.65) 0%, rgba(56,189,248,0.2) 55%, transparent 100%)",
          }}
        />
      </motion.div>
    </>
  );
}
