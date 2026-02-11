"use client";

import { motion } from "framer-motion";

export default function RevealText({ text }: { text: string }) {
  const letters = text.split("");

  return (
    <h1 className="flex flex-wrap text-6xl md:text-8xl font-bold">
      {letters.map((letter, i) => (
        <motion.span
          key={i}
          initial={{ y: 100, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ delay: i * 0.03 }}
        >
          {letter === " " ? "\u00A0" : letter}
        </motion.span>
      ))}
    </h1>
  );
}
