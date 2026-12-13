"use client";

import React, { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion, useScroll, useTransform } from "framer-motion";
import { ArrowUpRight, Check, ShieldCheck, Layers, Cpu, Sparkles, GitBranch } from "lucide-react";
import { AnimatedText, BrandLogo, FadeIn, Magnet, ScrollProgressBar } from "@/components/MotionPrimitives";
import { SKILLS_DATA, SkillCategory } from "@/data/skills";

const PILLARS = [
  ["01", "Flutter 3.50.0 Gate", "Enforces standalone material_ui/cupertino_ui, Dart 3.14 patterns, .arb localization, and DESIGN.md tokens—zero hardcoded strings or raw hex."],
  ["02", "Discovery & YAGNI", "Asks scope before coding, recommends Cubit vs BLoC vs Riverpod, and enforces Ponytail & Karpathy surgical changes."],
  ["03", "7 Non-Overlapping Auditors", "Evidence-based audits for architecture, widget rebuilds, Dart isolates, state lifecycle, atomic design, testability, and CI/CD."],
  ["04", "Anti-REA Security", "Hardens fintech and banking apps with Keychain/Keystore storage, SSL pinning, --obfuscate, root/debugger checks, and FLAG_SECURE."],
  ["05", "Play & App Store Release", "Enforces signed .aab, PrivacyInfo.xcprivacy, in-app account deletion, Sign in with Apple, and flutter analyze/test verification."],
];

function StickyCard({
  index,
  total,
  num,
  category,
  title,
  children,
}: {
  index: number;
  total: number;
  num: string;
  category: string;
  title: string;
  children: (progress: ReturnType<typeof useScroll>["scrollYProgress"]) => React.ReactNode;
}) {
  const containerRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: containerRef, offset: ["start end", "start start"] });
  const targetScale = 1 - (total - 1 - index) * 0.03;
  const scale = useTransform(scrollYProgress, [0, 1], [1, targetScale]);

  return (
    <div ref={containerRef} className="stack-wrapper">
      <motion.div className="stack-card" style={{ scale, top: `${80 + index * 24}px` }}>
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", flexWrap: "wrap", gap: 16, marginBottom: 20 }}>
          <div style={{ display: "flex", alignItems: "baseline", gap: 18 }}>
            <span style={{ fontSize: "clamp(2.2rem, 5vw, 4.2rem)", fontWeight: 900, lineHeight: 1, color: "#0F172A" }}>
              {num}
            </span>
            <div>
              <div style={{ fontSize: 12, textTransform: "uppercase", letterSpacing: "0.14em", color: "#00529C", fontWeight: 700 }}>
                {category}
              </div>
              <h3 style={{ fontSize: "clamp(1.2rem, 2.4vw, 1.9rem)", fontWeight: 700, color: "#0F172A" }}>{title}</h3>
            </div>
          </div>
          <a href="https://github.com/candraprasetya/fluxterprise-skills" className="btn-ghost">
            Live Repo <ArrowUpRight size={15} />
          </a>
        </div>
        {children(scrollYProgress)}
      </motion.div>
    </div>
  );
}

export default function HomePage() {
  const marqueeRef = useRef<HTMLElement>(null);
  const [marqueeOffset, setMarqueeOffset] = useState(0);
  const [withSkills, setWithSkills] = useState(true);
  const [skillCat, setSkillCat] = useState<"all" | SkillCategory>("all");
  const [installTarget, setInstallTarget] = useState<"gemini" | "claude" | "codex">("gemini");
  const [copiedCmd, setCopiedCmd] = useState(false);

  useEffect(() => {
    const onScroll = () => {
      if (!marqueeRef.current) return;
      const sectionTop = marqueeRef.current.offsetTop;
      setMarqueeOffset((window.scrollY - sectionTop + window.innerHeight) * 0.3);
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    onScroll();
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const row1 = [...SKILLS_DATA.slice(0, 18), ...SKILLS_DATA.slice(0, 18), ...SKILLS_DATA.slice(0, 18)];
  const row2 = [...SKILLS_DATA.slice(18), ...SKILLS_DATA.slice(18), ...SKILLS_DATA.slice(18)];
  const filtered = skillCat === "all" ? SKILLS_DATA : SKILLS_DATA.filter((s) => s.category === skillCat);

  return (
    <div style={{ background: "#FFFFFF", color: "#0F172A", overflowX: "clip" }}>
      <ScrollProgressBar />
      <AnimatePresence>
        {copiedCmd && (
          <motion.div
            initial={{ opacity: 0, y: -24, scale: 0.72, width: 120 }}
            animate={{ opacity: 1, y: 0, scale: 1, width: 290 }}
            exit={{ opacity: 0, y: -20, scale: 0.8, width: 120 }}
            transition={{ type: "spring", stiffness: 420, damping: 28 }}
            style={{
              position: "fixed",
              top: 16,
              left: "50%",
              transform: "translateX(-50%)",
              x: "-50%",
              zIndex: 80,
              background: "#0F172A",
              color: "#FFFFFF",
              borderRadius: 9999,
              padding: "10px 18px",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              gap: 10,
              boxShadow: "0 14px 36px rgba(15, 23, 42, 0.28)",
              fontSize: 13,
              fontWeight: 600,
              whiteSpace: "nowrap",
              overflow: "hidden",
            }}
          >
            <span style={{ width: 20, height: 20, borderRadius: 99, background: "#00529C", display: "inline-flex", alignItems: "center", justifyContent: "center" }}>
              <Check size={13} color="#FFFFFF" />
            </span>
            <span>Copied for {installTarget === "gemini" ? "Antigravity" : installTarget === "claude" ? "Claude Code" : "Codex"}</span>
          </motion.div>
        )}
      </AnimatePresence>
      {/* 1. HERO SECTION */}
      <section
        style={{
          height: "100vh",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          position: "relative",
          overflowX: "clip",
          backgroundImage:
            "radial-gradient(circle at 50% 45%, rgba(0, 82, 156, 0.06) 0%, transparent 60%), linear-gradient(to right, rgba(226, 232, 240, 0.45) 1px, transparent 1px), linear-gradient(to bottom, rgba(226, 232, 240, 0.45) 1px, transparent 1px)",
          backgroundSize: "100% 100%, 48px 48px, 48px 48px",
        }}
      >
        <FadeIn delay={0} y={-20}>
          <nav className="nav-bar">
            <a href="#about" className="nav-link">About</a>
            <a href="#pillars" className="nav-link">Pillars</a>
            <a href="#projects" className="nav-link">Showcase</a>
            <a href="https://github.com/candraprasetya/fluxterprise-skills" className="nav-link">GitHub</a>
          </nav>
        </FadeIn>

        <div style={{ overflow: "hidden", padding: "0 20px" }}>
          <FadeIn delay={0.15} y={40}>
            <h1
              className="hero-heading-blue"
              style={{
                fontWeight: 900,
                textTransform: "uppercase",
                letterSpacing: "-0.03em",
                lineHeight: 0.92,
                whiteSpace: "nowrap",
                fontSize: "clamp(3.2rem, 13.5vw, 14rem)",
                textAlign: "center",
              }}
            >
              fluxterprise
            </h1>
          </FadeIn>
        </div>

        {/* Centered Magnetic Hero Mark */}
        <div style={{ position: "absolute", left: "50%", top: "53%", transform: "translate(-50%, -50%)", zIndex: 10 }}>
          <FadeIn delay={0.55} y={30}>
            <Magnet padding={150} strength={3}>
              <div
                style={{
                  width: 170,
                  height: 170,
                  borderRadius: 42,
                  background: "rgba(255,255,255,0.72)",
                  backdropFilter: "blur(18px)",
                  border: "1.5px solid rgba(0, 82, 156, 0.18)",
                  display: "flex",
                  flexDirection: "column",
                  alignItems: "center",
                  justifyContent: "center",
                  gap: 10,
                  boxShadow: "0 20px 50px rgba(15, 23, 42, 0.12)",
                }}
              >
                <BrandLogo size={76} />
                <span style={{ fontSize: 12, letterSpacing: "0.14em", textTransform: "uppercase", color: "#0F172A", fontWeight: 700 }}>
                  35 Skills
                </span>
              </div>
            </Magnet>
          </FadeIn>
        </div>

        {/* Bottom bar */}
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-end", padding: "0 40px 36px", position: "relative", zIndex: 20 }}>
          <FadeIn delay={0.35} y={20}>
            <p
              style={{
                color: "#334155",
                fontWeight: 400,
                textTransform: "uppercase",
                letterSpacing: "0.06em",
                lineHeight: 1.35,
                fontSize: "clamp(0.75rem, 1.35vw, 1.25rem)",
                maxWidth: 280,
              }}
            >
              35 engineering, security &amp; design skills for flutter 3.50+ &amp; web
            </p>
          </FadeIn>
        </div>
      </section>

      {/* 2. SCROLL-DRIVEN DUAL-ROW MARQUEE */}
      <section ref={marqueeRef} style={{ background: "#FFFFFF", padding: "56px 0 40px", display: "flex", flexDirection: "column", gap: 10 }}>
        <div className="marquee-row" style={{ transform: `translateX(${marqueeOffset - 320}px)` }}>
          {row1.map((s, i) => (
            <div key={`r1-${i}`} className="marquee-tile">
              <div style={{ display: "flex", alignItems: "center", gap: 6, fontSize: 11, textTransform: "uppercase", letterSpacing: "0.12em", color: "#00529C", fontWeight: 700 }}>
                {s.category === "core" ? <Sparkles size={13} /> : <Layers size={13} />}
                <span>{s.category}</span>
              </div>
              <div style={{ fontSize: 15, fontWeight: 700, color: "#0F172A" }}>{s.name}</div>
              <p style={{ fontSize: 12.5, color: "#334155", fontWeight: 400, lineHeight: 1.4 }}>{s.description}</p>
            </div>
          ))}
        </div>
        <div className="marquee-row" style={{ transform: `translateX(${-(marqueeOffset - 320)}px)` }}>
          {row2.map((s, i) => (
            <div key={`r2-${i}`} className="marquee-tile">
              <div style={{ display: "flex", alignItems: "center", gap: 6, fontSize: 11, textTransform: "uppercase", letterSpacing: "0.12em", color: "#0284C7", fontWeight: 700 }}>
                {s.category === "workflow" ? <GitBranch size={13} /> : <ShieldCheck size={13} />}
                <span>{s.category}</span>
              </div>
              <div style={{ fontSize: 15, fontWeight: 700, color: "#0F172A" }}>{s.name}</div>
              <p style={{ fontSize: 12.5, color: "#334155", fontWeight: 400, lineHeight: 1.4 }}>{s.description}</p>
            </div>
          ))}
        </div>
      </section>

      {/* 3. ABOUT SECTION (Character-by-Character Scroll Reveal) */}
      <section
        id="about"
        style={{
          minHeight: "100vh",
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          justifyContent: "center",
          gap: 48,
          padding: "80px 24px",
          textAlign: "center",
        }}
      >
        <FadeIn delay={0} y={40}>
          <h2 className="hero-heading" style={{ fontWeight: 900, textTransform: "uppercase", lineHeight: 1, fontSize: "clamp(3rem, 11vw, 9.5rem)" }}>
            About system
          </h2>
        </FadeIn>

        <AnimatedText
          text="Built for production Flutter 3.50+ and web teams, fluxterprise-skills stops AI agents from guessing state management, hardcoding strings, or shipping bloated abstractions. Every skill enforces DESIGN.md tokens, .arb localization, Anti-REA security, and real verification."
          className=""
        />
        <style jsx>{`
          p {
            color: #334155;
            font-weight: 500;
            line-height: 1.65;
            max-width: 620px;
            font-size: clamp(1rem, 2vw, 1.35rem);
          }
        `}</style>

        <div style={{ width: "100%", maxWidth: 820, textAlign: "left" }}>
          <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", flexWrap: "wrap", gap: 10, marginBottom: 10 }}>
            <span style={{ fontSize: 13, fontWeight: 700, color: "#0F172A" }}>Install fluxterprise-skills</span>
            <div style={{ display: "flex", gap: 6 }}>
              {(["gemini", "claude", "codex"] as const).map((t) => (
                <button
                  key={t}
                  className="btn-ghost"
                  style={{
                    padding: "5px 12px",
                    fontSize: 11,
                    borderRadius: 8,
                    background: installTarget === t ? "#0F172A" : "#FFFFFF",
                    color: installTarget === t ? "#FFFFFF" : "#334155",
                    borderColor: installTarget === t ? "#0F172A" : "#CBD5E1",
                  }}
                  onClick={() => setInstallTarget(t)}
                >
                  {t === "gemini" ? "Antigravity" : t === "claude" ? "Claude Code" : "Codex"}
                </button>
              ))}
            </div>
          </div>
          <div style={{ background: "#0F172A", color: "#F8FAFC", borderRadius: 12, padding: "14px 16px", display: "flex", alignItems: "center", justifyContent: "space-between", gap: 12, fontFamily: "ui-monospace, SFMono-Regular, Menlo, monospace", fontSize: 12.5 }}>
            <span style={{ overflowX: "auto", whiteSpace: "nowrap" }}>
              npx skills add candraprasetya/fluxterprise-skills --agent {installTarget === "gemini" ? "antigravity" : installTarget === "claude" ? "claude-code" : "codex"}
            </span>
            <button
              style={{ background: "rgba(255,255,255,0.1)", color: "#FFFFFF", border: "1px solid rgba(255,255,255,0.2)", borderRadius: 8, padding: "5px 12px", fontSize: 11.5, fontWeight: 600, cursor: "pointer", flexShrink: 0 }}
              onClick={() => {
                const agent = installTarget === "gemini" ? "antigravity" : installTarget === "claude" ? "claude-code" : "codex";
                navigator.clipboard?.writeText(`npx skills add candraprasetya/fluxterprise-skills --agent ${agent}`);
                setCopiedCmd(true);
                setTimeout(() => setCopiedCmd(false), 1500);
              }}
            >
              {copiedCmd ? "Copied" : "Copy"}
            </button>
          </div>

          <div style={{ marginTop: 20, border: "1px solid #E2E8F0", borderRadius: 14, display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(260px, 1fr))", textAlign: "left", background: "#FFFFFF" }}>
            <div style={{ padding: 24, borderRight: "1px solid #E2E8F0" }}>
              <div style={{ fontSize: 15, fontWeight: 700, color: "#0F172A", marginBottom: 14 }}>When to use these skills</div>
              <ul style={{ listStyle: "none", display: "flex", flexDirection: "column", gap: 10, fontSize: 13.5, color: "#334155" }}>
                <li>→ Building production Flutter 3.50+ or web apps from scratch</li>
                <li>→ Enforcing DESIGN.md tokens, .arb l10n, and Anti-REA security</li>
                <li>→ Auditing architecture, widget rebuilds, or Dart isolates before release</li>
              </ul>
            </div>
            <div style={{ padding: 24 }}>
              <div style={{ fontSize: 15, fontWeight: 700, color: "#0F172A", marginBottom: 14 }}>When not to use</div>
              <ul style={{ listStyle: "none", display: "flex", flexDirection: "column", gap: 10, fontSize: 13.5, color: "#475569" }}>
                <li>× Quick one-off throwaway scripts or 10-line prototypes</li>
                <li>× Backend-only CLI tools with no UI, mobile, or architecture scope</li>
                <li>× Purely static README edits that need no code or design gate</li>
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* 3.5 VALUE PROPOSITION & BEFORE VS AFTER */}
      <section style={{ background: "#FFFFFF", padding: "84px 32px", borderTop: "1px solid #E2E8F0" }}>
        <div style={{ maxWidth: 1024, margin: "0 auto" }}>
          <h2 style={{ fontSize: "clamp(2rem, 5vw, 3.5rem)", fontWeight: 900, textTransform: "uppercase", textAlign: "center", marginBottom: 14, color: "#0F172A" }}>
            Why fluxterprise-skills?
          </h2>
          <p style={{ textAlign: "center", color: "#334155", maxWidth: 640, margin: "0 auto 44px", fontSize: 16 }}>
            Most AI coding agents write code that compiles on the first try, then falls apart in production. This system fixes it at the source.
          </p>

          <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(300px, 1fr))", gap: 20 }}>
            <FadeIn delay={0.05} y={20}>
              <div style={{ background: "#F8FAFC", border: "1px solid #E2E8F0", borderRadius: 20, padding: 24, height: "100%" }}>
                <div style={{ fontSize: 12, fontWeight: 700, textTransform: "uppercase", letterSpacing: "0.12em", color: "#64748B", marginBottom: 14 }}>
                  Without fluxterprise-skills
                </div>
                <ul style={{ listStyle: "none", display: "flex", flexDirection: "column", gap: 10, fontSize: 14, color: "#475569" }}>
                  <li>— Guesses state management &amp; adds empty boilerplate</li>
                  <li>— Hardcodes UI strings &amp; raw <code>Color(0x...)</code> values</li>
                  <li>— Generic gradients, AI-sounding copy &amp; low contrast</li>
                  <li>— Touches unrelated files &amp; skips <code>flutter analyze</code></li>
                </ul>
              </div>
            </FadeIn>
            <FadeIn delay={0.15} y={20}>
              <div style={{ background: "#FFFFFF", border: "1.5px solid #00529C", borderRadius: 20, padding: 24, height: "100%", boxShadow: "0 12px 30px rgba(0, 82, 156, 0.08)" }}>
                <div style={{ fontSize: 12, fontWeight: 700, textTransform: "uppercase", letterSpacing: "0.12em", color: "#00529C", marginBottom: 14 }}>
                  With fluxterprise-skills
                </div>
                <ul style={{ listStyle: "none", display: "flex", flexDirection: "column", gap: 10, fontSize: 14, color: "#0F172A", fontWeight: 500 }}>
                  <li>✓ Asks scope first, recommends Cubit / BLoC / Riverpod</li>
                  <li>✓ Enforces <code>.arb</code> l10n &amp; <code>DESIGN.md</code> tokens</li>
                  <li>✓ Human copy, WCAG AA contrast &amp; 60/120fps motion</li>
                  <li>✓ Surgical diffs verified with <code>analyze</code> &amp; <code>test</code></li>
                </ul>
              </div>
            </FadeIn>
          </div>

          <div style={{ marginTop: 48, padding: "28px 0", borderTop: "1px solid #E2E8F0", borderBottom: "1px solid #E2E8F0", display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(160px, 1fr))", gap: 24 }}>
            {[
              ["35", "Validated Skills"],
              ["7", "Focused Auditors"],
              ["~2,972", "Startup Tokens"],
              ["3.50.0", "Flutter Target"],
            ].map(([val, label], i) => (
              <FadeIn key={label} delay={i * 0.08} y={14}>
                <div>
                  <div style={{ fontSize: 34, fontWeight: 900, color: "#00529C", lineHeight: 1 }}>{val}</div>
                  <div style={{ fontSize: 13, color: "#475569", fontWeight: 500, marginTop: 6 }}>{label}</div>
                </div>
              </FadeIn>
            ))}
          </div>

          <div style={{ marginTop: 40, display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(240px, 1fr))", gap: 32 }}>
            {[
              ["Solo & Indie Builders", "Ship production Flutter & web apps fast without guessing state management or drowning in boilerplate."],
              ["Enterprise & Fintech Teams", "Enforce DESIGN.md tokens, .arb l10n, Anti-REA security, and 7 non-overlapping code auditors."],
              ["AI-First Engineering Leads", "Standardize how Antigravity, Claude Code, and Codex plan, build, and verify every PR."],
            ].map(([who, desc], i) => (
              <FadeIn key={who} delay={i * 0.1} y={16}>
                <div style={{ borderLeft: "2px solid #00529C", paddingLeft: 16 }}>
                  <div style={{ fontSize: 15, fontWeight: 700, color: "#0F172A", marginBottom: 6 }}>{who}</div>
                  <p style={{ fontSize: 13.5, color: "#475569", lineHeight: 1.6 }}>{desc}</p>
                </div>
              </FadeIn>
            ))}
          </div>

          <div style={{ marginTop: 20, border: "1px solid #E2E8F0", borderRadius: 14, display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(260px, 1fr))", textAlign: "left", background: "#FFFFFF" }}>
            <div style={{ padding: 24, borderRight: "1px solid #E2E8F0" }}>
              <div style={{ fontSize: 15, fontWeight: 700, color: "#0F172A", marginBottom: 14 }}>When to use these skills</div>
              <ul style={{ listStyle: "none", display: "flex", flexDirection: "column", gap: 10, fontSize: 13.5, color: "#334155" }}>
                <li>→ Building production Flutter 3.50+ or web apps from scratch</li>
                <li>→ Enforcing DESIGN.md tokens, .arb l10n, and Anti-REA security</li>
                <li>→ Auditing architecture, widget rebuilds, or Dart isolates before release</li>
              </ul>
            </div>
            <div style={{ padding: 24 }}>
              <div style={{ fontSize: 15, fontWeight: 700, color: "#0F172A", marginBottom: 14 }}>When not to use</div>
              <ul style={{ listStyle: "none", display: "flex", flexDirection: "column", gap: 10, fontSize: 13.5, color: "#475569" }}>
                <li>× Quick one-off throwaway scripts or 10-line prototypes</li>
                <li>× Backend-only CLI tools with no UI, mobile, or architecture scope</li>
                <li>× Purely static README edits that need no code or design gate</li>
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* 4. SERVICES / PILLARS SECTION */}
      <section id="pillars" className="pillars-section">
        <h2
          style={{
            color: "#0C0C0C",
            fontWeight: 900,
            textTransform: "uppercase",
            textAlign: "center",
            fontSize: "clamp(3rem, 11vw, 9.5rem)",
            lineHeight: 1,
            marginBottom: 72,
          }}
        >
          Pillars
        </h2>

        <div style={{ maxWidth: 1024, margin: "0 auto" }}>
          {PILLARS.map(([num, name, desc], i) => (
            <FadeIn key={num} delay={i * 0.1} y={24}>
              <div className="pillar-row">
                <span style={{ fontWeight: 900, fontSize: "clamp(3rem, 9vw, 7.5rem)", lineHeight: 0.9, color: "#0C0C0C", minWidth: 160 }}>
                  {num}
                </span>
                <div>
                  <h3 style={{ fontWeight: 600, textTransform: "uppercase", fontSize: "clamp(1.1rem, 2.2vw, 2rem)", marginBottom: 6 }}>
                    {name}
                  </h3>
                  <p style={{ fontWeight: 300, lineHeight: 1.6, maxWidth: 640, fontSize: "clamp(0.9rem, 1.5vw, 1.15rem)", opacity: 0.72 }}>
                    {desc}
                  </p>
                </div>
              </div>
            </FadeIn>
          ))}
        </div>
      </section>

      {/* 5. PROJECTS / STICKY-STACKING SHOWCASE CARDS */}
      <section id="projects" className="projects-section">
        <h2
          className="hero-heading"
          style={{ fontWeight: 900, textTransform: "uppercase", textAlign: "center", fontSize: "clamp(3rem, 11vw, 9.5rem)", lineHeight: 1, marginBottom: 64 }}
        >
          Showcase
        </h2>

        {/* Card 01: Case-by-Case Usage & Quick Start (from README) */}
        <StickyCard index={0} total={3} num="01" category="Case-by-Case & Quick Start" title="How Teams Use fluxterprise-skills">
          {() => (
            <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(260px, 1fr))", gap: 16 }}>
              {[
                ["New Flutter App", "brainstorming → project-init → scalable-app (asks scope, recommends Cubit/BLoC/Riverpod)"],
                ["Banking & Fintech (Anti-REA)", "flutter-anti-rea + cicd-architecture-auditor (Keychain, SSL pinning, --obfuscate, FLAG_SECURE)"],
                ["Performance & Jank Audit", "flutter-debugging + widget-performance-analyzer + runtime-performance-auditor"],
                ["Quick Start (3 Steps)", "1. git clone  2. ./scripts/install.sh --target gemini|claude|codex  3. Prompt normally in chat"],
              ].map(([title, desc]) => (
                <div key={title} style={{ background: "#F8FAFC", border: "1px solid #E2E8F0", borderRadius: 18, padding: 18 }}>
                  <div style={{ fontSize: 15, fontWeight: 700, color: "#0F172A", marginBottom: 6 }}>{title}</div>
                  <div style={{ fontSize: 13, color: "#334155", lineHeight: 1.55 }}>{desc}</div>
                </div>
              ))}
            </div>
          )}
        </StickyCard>

        {/* Card 02: Token-Driven UI Construction */}
        <StickyCard index={1} total={3} num="02" category="Code & UI Gate" title="Construct UI From Tokens">
          {() => (
            <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(260px, 1fr))", gap: 20, alignItems: "center" }}>
              <div>
                <div style={{ display: "flex", gap: 8, marginBottom: 14 }}>
                  <button className="btn-ghost" style={{ background: withSkills ? "#00529C" : "#FFFFFF", color: withSkills ? "#FFFFFF" : "#0F172A", borderColor: withSkills ? "#00529C" : "#CBD5E1" }} onClick={() => setWithSkills(true)}>
                    With Skills
                  </button>
                  <button className="btn-ghost" style={{ background: !withSkills ? "#B91C1C" : "#FFFFFF", color: !withSkills ? "#FFFFFF" : "#0F172A", borderColor: !withSkills ? "#B91C1C" : "#CBD5E1" }} onClick={() => setWithSkills(false)}>
                    Without Skills
                  </button>
                </div>
                <pre style={{ background: "#111827", borderRadius: 18, padding: 16, fontSize: 12, color: "#E2E8F0", overflowX: "auto", lineHeight: 1.6 }}>
                  {withSkills
                    ? `BlocSelector<AuthCubit, AuthState, String>(\n  selector: (s) => s.title,\n  builder: (ctx, _) => Text(\n    AppLocalizations.of(ctx)!.dashboardTitle,\n    style: Theme.of(ctx).textTheme.titleMedium,\n  ),\n)`
                    : `BlocBuilder<AuthBloc, AuthState>(\n  builder: (ctx, state) => Text(\n    "Dashboard", // hardcoded\n    style: TextStyle(color: Color(0xFF2196F3)),\n  ),\n)`}
                </pre>
              </div>
              <div style={{ background: "#FFFFFF", color: "#0F172A", borderRadius: 22, padding: 18 }}>
                <div style={{ background: withSkills ? "#00529C" : "#64748B", color: "#FFF", borderRadius: 10, padding: "10px 14px", fontSize: 13, fontWeight: 600, marginBottom: 12, display: "flex", justifyContent: "space-between" }}>
                  <span>AppLocalizations.dashboardTitle</span>
                  <span>{withSkills ? "Cubit" : "Bloc"}</span>
                </div>
                <div style={{ display: "flex", gap: 8, marginBottom: 12 }}>
                  {["#00529C", "#0284C7", "#EBF4FF", "#0F172A"].map((c) => (
                    <div key={c} style={{ flex: 1, height: 28, borderRadius: 8, background: c, border: "1px solid #E2E8F0" }} />
                  ))}
                </div>
                <div style={{ background: "#F8FAFC", border: "1px solid #E2E8F0", borderRadius: 12, padding: 12, fontSize: 13, color: "#334155" }}>
                  <strong>{withSkills ? "BlocSelector Granular Rebuild" : "Full Tree Rebuild"}</strong>
                  <br />
                  {withSkills ? "0 hardcoded strings · DESIGN.md tokens · Verified" : "Hardcoded text & raw hex"}
                </div>
              </div>
            </div>
          )}
        </StickyCard>

        {/* Card 03: 35 Skills + Anti-REA */}
        <StickyCard index={2} total={3} num="03" category="35 Skills & Anti-REA" title="Full Ecosystem & Security">
          {() => (
            <div>
              <div style={{ display: "flex", flexWrap: "wrap", gap: 8, marginBottom: 16 }}>
                {[
                  ["all", "All (35)"],
                  ["core", "Core (10)"],
                  ["builder", "Builders (8)"],
                  ["workflow", "Workflows (8)"],
                  ["audit", "Auditors & Anti-REA (9)"],
                ].map(([k, label]) => (
                  <button
                    key={k}
                    className="btn-ghost"
                    style={{ padding: "6px 14px", fontSize: 12, background: skillCat === k ? "#00529C" : "#FFFFFF", color: skillCat === k ? "#FFFFFF" : "#0F172A", borderColor: skillCat === k ? "#00529C" : "#CBD5E1" }}
                    onClick={() => setSkillCat(k as "all" | SkillCategory)}
                  >
                    {label}
                  </button>
                ))}
              </div>
              <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(210px, 1fr))", gap: 10, maxHeight: 230, overflowY: "auto", paddingRight: 4 }}>
                {filtered.map((s) => (
                  <div key={s.name} style={{ background: "#F8FAFC", border: "1px solid #E2E8F0", borderRadius: 14, padding: 12 }}>
                    <div style={{ fontSize: 12.5, fontWeight: 700, color: "#00529C" }}>{s.name}</div>
                    <div style={{ fontSize: 11.5, color: "#334155", marginTop: 4 }}>{s.description}</div>
                  </div>
                ))}
              </div>
              <div style={{ display: "flex", flexWrap: "wrap", gap: 16, marginTop: 16, paddingTop: 14, borderTop: "1px solid #E2E8F0", fontSize: 12.5, color: "#334155" }}>
                <span style={{ display: "inline-flex", alignItems: "center", gap: 6 }}><ShieldCheck size={15} color="#00529C" /> SSL Pinning &amp; Keychain</span>
                <span style={{ display: "inline-flex", alignItems: "center", gap: 6 }}><Layers size={15} color="#00529C" /> --obfuscate &amp; FLAG_SECURE</span>
                <span style={{ display: "inline-flex", alignItems: "center", gap: 6 }}><Cpu size={15} color="#00529C" /> ~2,972 Startup Tokens</span>
              </div>
            </div>
          )}
        </StickyCard>
      </section>

      <footer style={{ textAlign: "center", padding: "36px 20px", fontSize: 13, color: "#475569", borderTop: "1px solid #E2E8F0", background: "#FFFFFF" }}>
        Built by <strong style={{ color: "#0F172A" }}>Candra Prasetya</strong> ·{" "}
        <a href="https://github.com/candraprasetya/fluxterprise-skills" style={{ color: "#00529C", textDecoration: "none" }}>
          fluxterprise-skills
        </a>
      </footer>
    </div>
  );
}
