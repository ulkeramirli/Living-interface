"use client";

import { useEffect, useState } from "react";
import { motion } from "framer-motion";

export default function CursorGlow() {
  const [pos, setPos] = useState({ x: 0, y: 0 });

  useEffect(() => {
    const move = (e: MouseEvent) => {
      setPos({
        x: e.clientX,
        y: e.clientY + window.scrollY, 
      });
    };
    window.addEventListener("mousemove", move);
    return () => window.removeEventListener("mousemove", move);
  }, []);

  return (
    <motion.div
      animate={{ x: pos.x - 80, y: pos.y - 80 }}
      transition={{ type: "spring", stiffness: 500, damping: 50 }}
      className="pointer-events-none fixed w-40 h-40 rounded-full bg-purple-600/20 blur-[50px] z-0"
    />
  );
}
