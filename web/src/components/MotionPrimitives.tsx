"use client";

import React, { useRef, useState } from "react";
import { motion, useScroll, useSpring, useTransform, MotionValue } from "framer-motion";

export function ScrollProgressBar() {
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, { stiffness: 140, damping: 24, restDelta: 0.001 });
  return (
    <motion.div
      style={{
        position: "fixed",
        top: 0,
        left: 0,
        right: 0,
        height: 3,
        background: "linear-gradient(90deg, #00529C, #0284C7, #38BDF8)",
        transformOrigin: "0%",
        scaleX,
        zIndex: 60,
      }}
    />
  );
}

export function BrandLogo({ size = 32 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 120 120" fill="none">
      <path
        d="M24 58V44C24 28 34 18 50 18H92C95.3 18 98 20.7 98 24V34C98 37.3 95.3 40 92 40H54C48 40 45 43 45 48V50L24 58Z"
        fill="#00529C"
      />
      <path
        d="M24 65L45 55C45 55 50 53 56 53H84C87.3 53 90 55.7 90 59V69C90 72.3 87.3 75 84 75H54C48 75 45 78 45 83V96C45 99.3 42.3 102 39 102H30C26.7 102 24 99.3 24 96V65Z"
        fill="#0284C7"
      />
    </svg>
  );
}

export function FadeIn({
  children,
  delay = 0,
  duration = 0.7,
  x = 0,
  y = 30,
  className = "",
}: {
  children: React.ReactNode;
  delay?: number;
  duration?: number;
  x?: number;
  y?: number;
  className?: string;
}) {
  return (
    <motion.div
      initial={{ opacity: 0, x, y }}
      whileInView={{ opacity: 1, x: 0, y: 0 }}
      viewport={{ once: true, margin: "50px", amount: 0 }}
      transition={{ duration, delay, ease: [0.25, 0.1, 0.25, 1] }}
      className={className}
    >
      {children}
    </motion.div>
  );
}

export function Magnet({
  children,
  padding = 140,
  strength = 3,
  className = "",
}: {
  children: React.ReactNode;
  padding?: number;
  strength?: number;
  className?: string;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const [pos, setPos] = useState({ x: 0, y: 0 });
  const [active, setActive] = useState(false);

  const handleMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (!ref.current) return;
    const rect = ref.current.getBoundingClientRect();
    const cx = rect.left + rect.width / 2;
    const cy = rect.top + rect.height / 2;
    const dx = e.clientX - cx;
    const dy = e.clientY - cy;
    if (Math.abs(dx) < rect.width / 2 + padding && Math.abs(dy) < rect.height / 2 + padding) {
      setActive(true);
      setPos({ x: dx / strength, y: dy / strength });
    } else {
      setActive(false);
      setPos({ x: 0, y: 0 });
    }
  };

  return (
    <div
      ref={ref}
      onMouseMove={handleMove}
      onMouseLeave={() => {
        setActive(false);
        setPos({ x: 0, y: 0 });
      }}
      className={className}
      style={{
        transform: `translate3d(${pos.x}px, ${pos.y}px, 0)`,
        transition: active ? "transform 0.3s ease-out" : "transform 0.6s ease-in-out",
        willChange: "transform",
      }}
    >
      {children}
    </div>
  );
}

function Char({
  char,
  progress,
  range,
}: {
  char: string;
  progress: MotionValue<number>;
  range: [number, number];
}) {
  const opacity = useTransform(progress, range, [0.2, 1]);
  return (
    <span style={{ position: "relative", display: "inline-block" }}>
      <span style={{ opacity: 0 }}>{char === " " ? "\u00A0" : char}</span>
      <motion.span style={{ position: "absolute", left: 0, top: 0, opacity }}>
        {char === " " ? "\u00A0" : char}
      </motion.span>
    </span>
  );
}

export function AnimatedText({ text, className = "" }: { text: string; className?: string }) {
  const ref = useRef<HTMLParagraphElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start 0.85", "end 0.35"] });
  const words = text.split(" ");

  return (
    <p ref={ref} className={className} style={{ display: "flex", flexWrap: "wrap", justifyContent: "center", gap: "0.28em" }}>
      {words.map((w, i) => (
        <Char key={i} char={w} progress={scrollYProgress} range={[i / words.length, (i + 1) / words.length]} />
      ))}
    </p>
  );
}

export function FoldableDuo3D({ progress }: { progress?: MotionValue<number> }) {
  const [unfolded, setUnfolded] = useState(true);
  const [tilt, setTilt] = useState({ x: 4, y: 0 });
  const [scrollOpen, setScrollOpen] = useState(true);

  const fallback = useScroll().scrollYProgress;
  const src = progress ?? fallback;

  React.useEffect(() => {
    return src.on("change", (v) => {
      if (v > 0.25) setScrollOpen(true);
    });
  }, [src]);

  const isOpen = unfolded && scrollOpen;

  return (
    <div
      style={{ width: "100%", textAlign: "center" }}
      onMouseMove={(e) => {
        const r = e.currentTarget.getBoundingClientRect();
        setTilt({
          x: 4 + ((e.clientY - r.top) / r.height - 0.5) * -10,
          y: ((e.clientX - r.left) / r.width - 0.5) * 14,
        });
      }}
      onMouseLeave={() => setTilt({ x: 4, y: 0 })}
    >
      <div style={{ display: "flex", justifyContent: "center", gap: 10, marginBottom: 18 }}>
        <button
          className="btn-ghost"
          style={{ background: isOpen ? "#00529C" : "transparent", borderColor: isOpen ? "#00529C" : "#D7E2EA" }}
          onClick={() => setUnfolded(true)}
        >
          Unfold 3D Duo (480px)
        </button>
        <button
          className="btn-ghost"
          style={{ background: !isOpen ? "#00529C" : "transparent", borderColor: !isOpen ? "#00529C" : "#D7E2EA" }}
          onClick={() => setUnfolded(false)}
        >
          Fold Phone (220px)
        </button>
      </div>

      <div className="duo-3d-scene">
        <div
          className="duo-3d-rig"
          style={{ transform: `rotateX(${tilt.x}deg) rotateY(${tilt.y}deg)` }}
        >
          <div
            className="fold-chassis"
            style={{
              width: isOpen ? 480 : 226,
              transform: isOpen ? "rotateY(0deg)" : "rotateY(-18deg)",
            }}
          >
            <div className="fold-screen">
              {/* Subtle center crease only when unfolded */}
              <div className="fold-crease" style={{ opacity: isOpen ? 1 : 0 }} />

              {/* Top status bar */}
              <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", fontSize: 10.5, fontWeight: 700, color: "#0F172A", padding: "0 4px" }}>
                <span>9:41</span>
                <span style={{ background: "#00529C", color: "#FFF", padding: "2px 8px", borderRadius: 99, fontSize: 9.5 }}>
                  {isOpen ? "DUO EXPANDED · 2-PANE" : "COMPACT · 1-PANE"}
                </span>
                <span>5G</span>
              </div>

              {/* Responsive App Body: NavigationRail + 2-Pane when open, Single Column when folded */}
              <div style={{ display: "flex", gap: 10, flex: 1, minHeight: 0 }}>
                {isOpen && (
                  <div
                    style={{
                      width: 64,
                      background: "#FFFFFF",
                      border: "1px solid #E2E8F0",
                      borderRadius: 14,
                      padding: "10px 6px",
                      display: "flex",
                      flexDirection: "column",
                      justifyContent: "space-between",
                      alignItems: "center",
                      fontSize: 10,
                      fontWeight: 600,
                      color: "#334155",
                      flexShrink: 0,
                    }}
                  >
                    <span style={{ color: "#00529C", background: "#EBF4FF", padding: "5px 8px", borderRadius: 8 }}>Home</span>
                    <span>Cards</span>
                    <span>Send</span>
                    <span>Shield</span>
                  </div>
                )}

                {/* Primary Pane */}
                <div style={{ flex: 1, display: "flex", flexDirection: "column", gap: 8, minWidth: 0 }}>
                  <div
                    style={{
                      background: "linear-gradient(135deg, #00529C, #0284C7)",
                      color: "#FFFFFF",
                      borderRadius: 14,
                      padding: "12px 14px",
                      textAlign: "left",
                    }}
                  >
                    <div style={{ fontSize: 10.5, opacity: 0.85 }}>FluxBank Enterprise</div>
                    <div style={{ fontSize: 18, fontWeight: 800, marginTop: 2 }}>$24,850.00</div>
                  </div>
                  <div
                    style={{
                      flex: 1,
                      background: "#FFFFFF",
                      border: "1px solid #E2E8F0",
                      borderRadius: 14,
                      padding: 10,
                      fontSize: 11,
                      color: "#334155",
                      textAlign: "left",
                    }}
                  >
                    <strong>Recent Transfers</strong>
                    <div style={{ marginTop: 6, display: "flex", justifyContent: "space-between" }}>
                      <span>Cloud Infra</span>
                      <strong style={{ color: "#0F172A" }}>-$420</strong>
                    </div>
                    <div style={{ marginTop: 4, display: "flex", justifyContent: "space-between" }}>
                      <span>Client Retainer</span>
                      <strong style={{ color: "#15803D" }}>+$3,200</strong>
                    </div>
                  </div>
                </div>

                {/* Secondary Detail Pane (appears smoothly when unfolded) */}
                {isOpen && (
                  <div style={{ flex: 1, display: "flex", flexDirection: "column", gap: 8, minWidth: 0 }}>
                    <div
                      style={{
                        background: "#FFFFFF",
                        border: "1px solid #E2E8F0",
                        borderRadius: 14,
                        padding: 12,
                        textAlign: "left",
                        fontSize: 11,
                        color: "#334155",
                      }}
                    >
                      <strong style={{ color: "#00529C" }}>BlocSelector Live</strong>
                      <div style={{ marginTop: 4 }}>Granular rebuilds · .arb l10n · DESIGN.md tokens</div>
                    </div>
                    <div
                      style={{
                        flex: 1,
                        background: "#F0FDF4",
                        border: "1px solid #BBF7D0",
                        borderRadius: 14,
                        padding: 12,
                        textAlign: "left",
                        fontSize: 11,
                        color: "#15803D",
                      }}
                    >
                      <strong>Anti-REA Shield</strong>
                      <div style={{ marginTop: 4 }}>SSL Pinning · Keychain · --obfuscate · FLAG_SECURE</div>
                    </div>
                  </div>
                )}
              </div>

              {/* Bottom Navigation Bar only when folded to compact phone */}
              {!isOpen && (
                <div
                  style={{
                    background: "#EBF4FF",
                    color: "#00529C",
                    borderRadius: 12,
                    padding: "7px 10px",
                    fontSize: 10.5,
                    fontWeight: 700,
                    display: "flex",
                    justifyContent: "space-around",
                  }}
                >
                  <span>Home</span>
                  <span>Cards</span>
                  <span>Shield</span>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
