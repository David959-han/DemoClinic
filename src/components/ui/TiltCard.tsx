"use client";
import { useRef } from "react";
import { motion, useMotionValue, useSpring, useTransform, useMotionTemplate } from "framer-motion";

interface Props {
  children: React.ReactNode;
  className?: string;
  glowColor?: string;
}

export function TiltCard({ children, className = "", glowColor = "rgba(124,58,237,0.25)" }: Props) {
  const ref = useRef<HTMLDivElement>(null);

  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);

  const rawRotateX = useTransform(mouseY, [-0.5, 0.5], [8, -8]);
  const rawRotateY = useTransform(mouseX, [-0.5, 0.5], [-8, 8]);
  const rotateX = useSpring(rawRotateX, { stiffness: 280, damping: 30 });
  const rotateY = useSpring(rawRotateY, { stiffness: 280, damping: 30 });

  const spotX = useTransform(mouseX, [-0.5, 0.5], ["0%", "100%"]);
  const spotY = useTransform(mouseY, [-0.5, 0.5], ["0%", "100%"]);
  const spotBg = useMotionTemplate`radial-gradient(circle at ${spotX} ${spotY}, ${glowColor} 0%, transparent 65%)`;

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (!ref.current) return;
    const rect = ref.current.getBoundingClientRect();
    mouseX.set((e.clientX - rect.left) / rect.width - 0.5);
    mouseY.set((e.clientY - rect.top) / rect.height - 0.5);
  };

  const handleMouseLeave = () => {
    mouseX.set(0);
    mouseY.set(0);
  };

  return (
    <motion.div
      ref={ref}
      className={`group relative ${className}`}
      style={{ rotateX, rotateY, transformStyle: "preserve-3d", perspective: 1000 }}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
    >
      <motion.div
        className="absolute inset-0 rounded-2xl pointer-events-none opacity-0 group-hover:opacity-100 transition-opacity duration-300 z-10"
        style={{ background: spotBg }}
      />
      {children}
    </motion.div>
  );
}
