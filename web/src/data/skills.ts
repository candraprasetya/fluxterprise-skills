export type SkillCategory = "core" | "builder" | "workflow" | "audit";

export interface SkillItem {
  name: string;
  category: SkillCategory;
  description: string;
}

export const SKILLS_DATA: SkillItem[] = [
  { name: "fluxterprise", category: "core", description: "Core router, DESIGN.md & verification gate" },
  { name: "fluxterprise-ui", category: "core", description: "Tokens, typography & spacing craft" },
  { name: "fluxterprise-copywriting", category: "core", description: "Direct, human-sounding UI copy" },
  { name: "fluxterprise-humanizer", category: "core", description: "Removes AI prose tells" },
  { name: "fluxterprise-human", category: "core", description: "WCAG contrast & keyboard accessibility" },
  { name: "fluxterprise-layoutmobile", category: "core", description: "Responsive reflow & tap targets" },
  { name: "fluxterprise-code", category: "core", description: "Surgical diffs & comment hygiene" },
  { name: "fluxterprise-testing", category: "core", description: "Unit, widget & integration tests" },
  { name: "fluxterprise-logo-design", category: "core", description: "Corporate & geometric logo craft" },
  { name: "fluxterprise-logo-generator", category: "core", description: "SVG/HTML logo & showcase generator" },
  { name: "fluxterprise-flutter", category: "builder", description: "Flutter 3.50.0 gate, .arb l10n & tokens" },
  { name: "fluxterprise-flutter-scalable-app", category: "builder", description: "Discovery gate, YAGNI & Cubit/BLoC" },
  { name: "fluxterprise-flutter-best-practices", category: "builder", description: "22+ granular Dart & Flutter rules" },
  { name: "fluxterprise-flutter-ui-ux", category: "builder", description: "Platform-aware Flutter UI/UX" },
  { name: "fluxterprise-flutter-ui-essentials", category: "builder", description: "Reusable UI building blocks" },
  { name: "fluxterprise-flutter-improve-design", category: "builder", description: "Targeted visual hierarchy polish" },
  { name: "fluxterprise-flutter-animating-apps", category: "builder", description: "Smooth Flutter transition patterns" },
  { name: "fluxterprise-flutter-motion", category: "builder", description: "60/120fps physics micro-interactions" },
  { name: "fluxterprise-flutter-brainstorming", category: "workflow", description: "Clarify scope before coding" },
  { name: "fluxterprise-flutter-project-init", category: "workflow", description: "Clean starter & strict lints" },
  { name: "fluxterprise-flutter-planning", category: "workflow", description: "Per-task .md plans for parallel agents" },
  { name: "fluxterprise-flutter-executing", category: "workflow", description: "Disciplined step-by-step execution" },
  { name: "fluxterprise-flutter-debugging", category: "workflow", description: "Root-cause Flutter debugging" },
  { name: "fluxterprise-flutter-verification", category: "workflow", description: "Analyze, test & Play/App Store gates" },
  { name: "fluxterprise-flutter-review-request", category: "workflow", description: "Clean PR summary & checklist" },
  { name: "fluxterprise-flutter-finishing", category: "workflow", description: "Clean branch merge readiness" },
  { name: "fluxterprise-architecture-auditor", category: "audit", description: "Layer boundaries & Architecture Score" },
  { name: "fluxterprise-atomic-design-system-auditor", category: "audit", description: "Atomic hierarchy & token compliance" },
  { name: "fluxterprise-cicd-architecture-auditor", category: "audit", description: "Pipelines, signing & release gates" },
  { name: "fluxterprise-runtime-performance-auditor", category: "audit", description: "Isolates, async & event-loop health" },
  { name: "fluxterprise-state-management-auditor", category: "audit", description: "BLoC/Cubit/Riverpod scoping" },
  { name: "fluxterprise-testability-architecture-auditor", category: "audit", description: "DI seams & mockability" },
  { name: "fluxterprise-widget-performance-analyzer", category: "audit", description: "Rebuilds, saveLayer & GC pressure" },
  { name: "fluxterprise-flutter-anti-rea", category: "audit", description: "SSL pinning, Keychain, --obfuscate" },
  { name: "fluxterprise-flutter-senior-lessons", category: "audit", description: "Drift vs Hive, dispose & profile QA" },
];
