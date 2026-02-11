"use client";

import { useEffect, useState, useRef } from "react";
import { motion, useScroll, useSpring } from "framer-motion";
import Tilt from "react-parallax-tilt";

import CursorGlow from "../components/CursorGlow";
import CustomCursor from "../components/CustomCursor";
import RevealText from "../components/RevealText";
import MagneticButton from "../components/MagneticButton";

/* =========================
   Particle Background Component (only client)
========================== */
function ParticleBackground() {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext("2d");
    let width = (canvas.width = window.innerWidth);
    let height = (canvas.height = window.innerHeight);

    const particles = Array.from({ length: 120 }).map(() => ({
      x: Math.random() * width,
      y: Math.random() * height,
      r: Math.random() * 2 + 1,
      vx: (Math.random() - 0.5) * 0.5,
      vy: (Math.random() - 0.5) * 0.5,
    }));

    function animate() {
      if (!ctx) return;
      ctx.clearRect(0, 0, width, height);
      particles.forEach(p => {
        p.x += p.vx;
        p.y += p.vy;
        if (p.x < 0 || p.x > width) p.vx *= -1;
        if (p.y < 0 || p.y > height) p.vy *= -1;

        ctx.beginPath();
        ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
        ctx.fillStyle = "rgba(255,255,255,0.1)";
        ctx.fill();
      });
      requestAnimationFrame(animate);
    }

    animate();

    const handleResize = () => {
      width = canvas.width = window.innerWidth;
      height = canvas.height = window.innerHeight;
    };
    window.addEventListener("resize", handleResize);
    return () => window.removeEventListener("resize", handleResize);
  }, []);

  return <canvas ref={canvasRef} className="fixed inset-0 w-full h-full pointer-events-none z-[-1]" />;
}

/* =========================
   Home Page Component
========================== */
export default function Home() {
  /* SCROLL PROGRESS */
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, { stiffness: 100, damping: 30 });

  /* MOUSE POSITION */
  const [mouse, setMouse] = useState({ x: 0, y: 0 });
  useEffect(() => {
    const handleMove = (e: MouseEvent) => {
      setMouse({
        x: (e.clientX / window.innerWidth - 0.5) * 40,
        y: (e.clientY / window.innerHeight - 0.5) * 40,
      });
    };
    window.addEventListener("mousemove", handleMove);
    return () => window.removeEventListener("mousemove", handleMove);
  }, []);

  return (
    <main className="relative min-h-screen overflow-x-hidden bg-black text-white perspective-[1000px]">
      {/* Scroll Progress */}
      <motion.div
        style={{ scaleX }}
        className="fixed top-0 left-0 right-0 h-1 bg-linear-to-r from-purple-500 to-pink-500 origin-left z-50"
      />

      {/* Cursors */}
      <CustomCursor />
      <CursorGlow />

      {/* Particle Background */}
      <ParticleBackground />

      {/* Subtle Noise */}
      <div
        className="absolute inset-0 opacity-10 pointer-events-none mix-blend-overlay"
        style={{
          backgroundImage: "radial-gradient(rgba(255,255,255,0.03) 1px, transparent 1px)",
          backgroundSize: "3px 3px",
        }}
      />

      {/* HERO */}
      <section className="min-h-screen flex items-center justify-center relative">
        {/* Reactive Blur Light */}
        <motion.div
          className="absolute w-40 h-40 bg-purple-600 rounded-full blur-2xl opacity-20 will-change-transform"
          animate={{ x: mouse.x, y: mouse.y }}
          transition={{ type: "spring", stiffness: 50, damping: 20 }}
        />

        <motion.div
          initial={{ opacity: 0, y: 60 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1 }}
          className="text-center space-y-10 px-6 z-10"
        >
          <RevealText text="The Interface Feels You" />
          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 1 }}
            className="text-gray-400 max-w-xl mx-auto text-lg"
          >
            Not just UI. Not just design.
            <br />
            This is behavioral interaction.
          </motion.p>

          <Tilt tiltMaxAngleX={6} tiltMaxAngleY={6} scale={1.02}>
            <MagneticButton>Enter Experience</MagneticButton>
          </Tilt>
        </motion.div>

        {/* Floating Gradient Lines */}
        <motion.div
          className="absolute w-1/3 h-1 bg-linear-to-r from-pink-500 via-purple-500 to-blue-500 opacity-40 blur-xl rounded-full"
          animate={{ y: [0, -50, 0, 50, 0] }}
          transition={{ duration: 30, repeat: Infinity, ease: "easeInOut" }}
        />
        <motion.div
          className="absolute w-1/4 h-1 bg-linear-to-r from-purple-500 via-pink-500 to-red-500 opacity-30 blur-lg rounded-full bottom-10"
          animate={{ y: [0, 50, 0, -50, 0] }}
          transition={{ duration: 40, repeat: Infinity, ease: "easeInOut" }}
        />
      </section>

      {/* INTERACTION */}
      <section className="min-h-screen flex items-center justify-center relative">
        <motion.div
          className="absolute w-40 h-40 bg-pink-600 rounded-full blur-2xl opacity-20 will-change-transform"
          animate={{ x: [0, 80, 0, -80, 0], y: [0, 80, 0, -80, 0] }}
          transition={{ duration: 30, repeat: Infinity, ease: "easeInOut" }}
        />

        <motion.div
          initial={{ opacity: 0, y: 80 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 1 }}
          className="text-center z-10 px-6 max-w-2xl"
        >
          <h2 className="text-5xl font-bold mb-6 bg-linear-to-r from-pink-400 to-purple-400 bg-clip-text text-transparent">
            Interaction Intelligence
          </h2>
          <p className="text-gray-400 text-lg leading-relaxed">
            The system reads your scroll speed.
            <br />
            Feels your presence.
            <br />
            Adapts the atmosphere.
          </p>
        </motion.div>
      </section>

      {/* GLASS CARDS */}
      <section className="min-h-screen flex items-center justify-center relative px-6">
        <div className="grid md:grid-cols-3 gap-8 z-10">
          {["Speed", "Emotion", "Intelligence"].map((item, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 80 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.2, duration: 0.8, type: "tween" }}
              whileHover={{ scale: 1.05, y: -10 }}
              className="backdrop-blur-xl bg-white/5 border border-white/10 rounded-2xl p-8 w-70 h-50 shadow-2xl cursor-pointer"
            >
              <h3 className="text-xl font-semibold mb-4">{item}</h3>
              <p className="text-gray-400 text-sm leading-relaxed">
                The interface adapts dynamically and evolves based on behavioral signals.
              </p>
            </motion.div>
          ))}
        </div>
      </section>
    </main>
  );
}
