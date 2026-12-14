<p align="center">
  <img src="assets/logo.png" alt="fluxterprise-skills logo" width="84" />
</p>

<p align="center">
  <img src="assets/readme-header.svg" alt="fluxterprise-skills" width="100%" />
</p>

<p align="center">
  <img src="https://img.shields.io/badge/branch-main-0969DA?style=flat-square" alt="Branch" />
  <img src="https://img.shields.io/badge/skills-35-00529C?style=flat-square" alt="Skills" />
  <img src="https://img.shields.io/badge/owner-candraprasetya-0EA5E9?style=flat-square" alt="Owner" />
</p>

A set of **35 engineering, workflow, and design skills** for AI coding agents, built for production **Flutter** and **web** development.

---

## How It Works

<p align="center">
  <img src="images/how-it-works.svg" alt="How fluxterprise-skills works" width="100%" />
</p>

## Why fluxterprise-skills?

Most AI coding agents write code that compiles on the first try, then falls apart in production: bloated abstractions, hardcoded strings, generic UI, and zero verification. `fluxterprise-skills` fixes this at the source:

- **Asks Before Coding**: Recommends the right state management (Cubit vs BLoC vs Riverpod vs ValueNotifier) and surfaces assumptions before scaffolding.
- **Ponytail & Karpathy Discipline**: Smallest clean architecture that solves the problem (YAGNI), surgical diffs, and zero speculative boilerplate.
- **`DESIGN.md` Native**: Reads `DESIGN.md` as the single source of truth for palette, typography, and mood.
- **Multilingual & No-Hardcode Gate**: Forces externalized localization (`.arb` / `AppLocalizations` / i18n JSON) and design tokens—no magic numbers or hardcoded UI strings.
- **7 Non-Overlapping Auditors**: Evidence-based audits for architecture, widget rebuilds, Dart runtime, state management, atomic design, testability, and CI/CD.

---

## Before vs After

<p align="center">
  <img src="images/before-after.svg" alt="Before vs After fluxterprise-skills" width="100%" />
</p>

### Real Prompt Example

> **User Prompt:** *"Build a Flutter login feature with email and password."*

- **Without `fluxterprise-skills`:**  
  Generates bloated boilerplate (`LoginBloc`, `LoginEvent`, `LoginUseCase`, empty `AuthRepositoryImpl`), hardcodes `"Sign In"` / `"Invalid email"` inside `Text()` widgets, uses raw `Color(0xFF2196F3)`, and claims "done" without running checks.
- **With `fluxterprise-skills`:**  
  1. Asks scope first and recommends **Cubit** (lean default) or **Full BLoC**, plus backend choice.  
  2. Reads `DESIGN.md` for colors, spacing, and typography (`Theme.of(context)`).  
  3. Externalizes all strings into `.arb` files (`AppLocalizations`)—zero hardcoded text.  
  4. Runs `flutter analyze` and `flutter test` before reporting completion.

| Aspect | Without `fluxterprise-skills` | With `fluxterprise-skills` |
| :--- | :--- | :--- |
| **State Management** | Picks random or over-engineered BLoC boilerplate | Asks scope first, recommends Cubit/BLoC/Riverpod/ValueNotifier |
| **UI & Copy** | Generic gradients, magic `Color(0x...)`, AI-sounding copy | Token-based UI from `DESIGN.md`, human copy, WCAG contrast |
| **Localization** | Hardcoded strings scattered in widgets | Structured `.arb` / `AppLocalizations` enforced at gate |
| **Changes** | Rewrites unrelated files and adds unused abstractions | Surgical edits, YAGNI, verified with `flutter analyze` & `flutter test` |

---

## Quality Gate & Design Dials

<p align="center">
  <img src="images/quality-gate-flow.svg" alt="Quality Gate Flow" width="100%" />
</p>

<p align="center">
  <img src="images/three-dials.svg" alt="Three Design Dials" width="100%" />
</p>

## Case-by-Case Usage

| Scenario | Recommended Skill(s) |
| :--- | :--- |
| **Starting a new Flutter app from scratch** | `fluxterprise-flutter-brainstorming` → `fluxterprise-flutter-project-init` → `fluxterprise-flutter-scalable-app` |
| **Building a new screen or feature** | `fluxterprise-flutter-scalable-app` + `fluxterprise-flutter` + `fluxterprise-flutter-ui-ux` |
| **Polishing UI, layout, or animations** | `fluxterprise-flutter-improve-design` + `fluxterprise-flutter-animating-apps` + `fluxterprise-flutter-motion` |
| **Debugging jank, rebuilds, or async bugs** | `fluxterprise-flutter-debugging` + `fluxterprise-widget-performance-analyzer` + `fluxterprise-runtime-performance-auditor` |
| **Auditing an existing codebase before release** | `fluxterprise-architecture-auditor` + `fluxterprise-state-management-auditor` + `fluxterprise-testability-architecture-auditor` |
| **Hardening a banking / fintech app (Security & Anti-REA)** | `fluxterprise-flutter-anti-rea` + `fluxterprise-cicd-architecture-auditor` — blocks plaintext tokens, enforces SSL pinning, `--obfuscate`, `FLAG_SECURE`, and root/debugger checks |
| **Verifying & shipping a PR** | `fluxterprise-flutter-verification` → `fluxterprise-flutter-review-request` → `fluxterprise-flutter-finishing` |

---

## Quick Start (3 Steps)

1. **Download this repo**
   ```bash
   git clone https://github.com/candraprasetya/fluxterprise-skills.git
   ```
2. **Copy `skills/` into your AI agent's skill folder**
   - **Antigravity / Gemini**: copy to `~/.gemini/config/skills/`
   - **Claude Code**: copy to `.claude/skills/` (in your project or `~/.claude/skills/`)
   - **Codex / Cursor**: copy to `.codex/skills/` or reference `skills/fluxterprise/SKILL.md` in your rules file
3. **Just ask normally in chat** — you don't need to memorize skill names. Examples:
   - *"Build a new Flutter app from scratch"* → agent asks your scope, recommends state management, and scaffolds cleanly.
   - *"Audit this Flutter project's performance and architecture"* → agent runs the matching auditors and gives a scored report.

Validate locally anytime:

```bash
python3 fluxterprise-skills/scripts/validate_skills.py
```

---

## Skill Catalog (35 Skills)

<p align="center">
  <img src="images/skill-map.svg" alt="Skill Map" width="100%" />
</p>

<p align="center">
  <img src="images/skills-impact.svg" alt="Per-Pillar Impact" width="100%" />
</p>

### Core & Cross-Platform Craft (8)

<details>
<summary><code>fluxterprise</code></summary>

Quality gate system for AI coding agents. Enforce craft standards before any UI ships.

> **Example Prompt:** *"Build a new dashboard page following our DESIGN.md."*

<p align="center">
  <img src="images/skills/fluxterprise.svg" alt="fluxterprise impact" width="100%" />
</p>

</details>

<details>
<summary><code>fluxterprise-code</code></summary>

Code comment hygiene for AI coding agents: remove generic AI-slop comments, keep the valuable ones, never touch the code.

> **Example Prompt:** *"Clean up noisy comments in this auth repository."*

<p align="center">
  <img src="images/skills/fluxterprise-code.svg" alt="fluxterprise-code impact" width="100%" />
</p>

</details>

<details>
<summary><code>fluxterprise-copywriting</code></summary>

Copy and text skill for fluxterprise. Use when writing or editing prose: headlines, tone, CTAs, and anti-AI-writing patterns. Load with the core.

> **Example Prompt:** *"Rewrite the onboarding headlines and empty-state CTAs."*

<p align="center">
  <img src="images/skills/fluxterprise-copywriting.svg" alt="fluxterprise-copywriting impact" width="100%" />
</p>

</details>

<details>
<summary><code>fluxterprise-humanizer</code></summary>

|

> **Example Prompt:** *"Make this release note sound natural, not AI-generated."*

<p align="center">
  <img src="images/skills/fluxterprise-humanizer.svg" alt="fluxterprise-humanizer impact" width="100%" />
</p>

</details>

<details>
<summary><code>fluxterprise-human</code></summary>

Human and accessibility skill for fluxterprise. Contrast, keyboard, focus, and states for real people. Includes the contrast checker.

> **Example Prompt:** *"Check contrast and keyboard navigation on this form."*

<p align="center">
  <img src="images/skills/fluxterprise-human.svg" alt="fluxterprise-human impact" width="100%" />
</p>

</details>

<details>
<summary><code>fluxterprise-layoutmobile</code></summary>

Mobile layout skill for fluxterprise. Use for layouts that reflow across screen sizes, phone to desktop: grids, overflow, tap targets. Load with the core.

> **Example Prompt:** *"Fix overflow on 390px mobile width for this grid."*

<p align="center">
  <img src="images/skills/fluxterprise-layoutmobile.svg" alt="fluxterprise-layoutmobile impact" width="100%" />
</p>

</details>

<details>
<summary><code>fluxterprise-testing</code></summary>

Testing quality gate. Unit, integration, accessibility, and visual regression testing. Load with the core.

> **Example Prompt:** *"Add unit and widget tests for the checkout flow."*

<p align="center">
  <img src="images/skills/fluxterprise-testing.svg" alt="fluxterprise-testing impact" width="100%" />
</p>

</details>

<details>
<summary><code>fluxterprise-ui</code></summary>

UI and visual skill for fluxterprise. Use when building or editing any interface: color, layout, components, motion. Load with the core.

> **Example Prompt:** *"Design a settings card using our spacing and color tokens."*

<p align="center">
  <img src="images/skills/fluxterprise-ui.svg" alt="fluxterprise-ui impact" width="100%" />
</p>

</details>

### Flutter Builders & Design (8)

<details>
<summary><code>fluxterprise-flutter</code></summary>

Flutter enterprise quality gate. Dart shorthand, architecture, code quality, reuse, memory. Load with the core.

> **Example Prompt:** *"Refactor this screen to use Theme.of(context) and .arb l10n."*

<p align="center">
  <img src="images/skills/fluxterprise-flutter.svg" alt="fluxterprise-flutter impact" width="100%" />
</p>

</details>

<details>
<summary><code>fluxterprise-flutter-scalable-app</code></summary>

Senior Flutter engineer skill for building production-grade apps with clean architecture, flutter_bloc state management, auto_route navigation, get_it + injectable dependency injection, and Firebase integration. Use for requests like "build a Flutter screen", "set up BLoC", "translate Stitch designs to Flutter code", "configure Firebase", "scaffold a Flutter project", "Flutter clean architecture", or "optimize Flutter performance".

> **Example Prompt:** *"Build a Flutter e-commerce app with cart and checkout."*

<p align="center">
  <img src="images/skills/fluxterprise-flutter-scalable-app.svg" alt="fluxterprise-flutter-scalable-app impact" width="100%" />
</p>

</details>

<details>
<summary><code>fluxterprise-flutter-best-practices</code></summary>

Flutter performance optimization guidelines. This skill should be used when writing, reviewing, or refactoring Flutter/Dart code to ensure optimal performance patterns. Triggers on tasks involving Flutter widgets, state management, list rendering, image optimization, animations, or app performance improvements.

> **Example Prompt:** *"Review this Dart service for Flutter best practices."*

<p align="center">
  <img src="images/skills/fluxterprise-flutter-best-practices.svg" alt="fluxterprise-flutter-best-practices impact" width="100%" />
</p>

</details>

<details>
<summary><code>fluxterprise-flutter-ui-ux</code></summary>

|

> **Example Prompt:** *"Design a clean bottom-sheet filter for product search."*

<p align="center">
  <img src="images/skills/fluxterprise-flutter-ui-ux.svg" alt="fluxterprise-flutter-ui-ux impact" width="100%" />
</p>

</details>

<details>
<summary><code>fluxterprise-flutter-ui-essentials</code></summary>

Everyday details to get right while writing Flutter UI, such as text fields and forms, dates and numbers, missing values, network images, lists and scrolling, and tap areas. Use before building or changing a Flutter screen, widget, form or list, or when the user invokes /flutter-ui-essentials.

> **Example Prompt:** *"Build reusable primary button and input field widgets."*

<p align="center">
  <img src="images/skills/fluxterprise-flutter-ui-essentials.svg" alt="fluxterprise-flutter-ui-essentials impact" width="100%" />
</p>

</details>

<details>
<summary><code>fluxterprise-flutter-improve-design</code></summary>

Reviews Flutter code to find UI/UX improvements and writes an implementation plan for the ones you pick.

> **Example Prompt:** *"Polish the visual hierarchy of this profile screen."*

<p align="center">
  <img src="images/skills/fluxterprise-flutter-improve-design.svg" alt="fluxterprise-flutter-improve-design impact" width="100%" />
</p>

</details>

<details>
<summary><code>fluxterprise-flutter-animating-apps</code></summary>

|

> **Example Prompt:** *"Add a smooth hero transition between list and detail."*

<p align="center">
  <img src="images/skills/fluxterprise-flutter-animating-apps.svg" alt="fluxterprise-flutter-animating-apps impact" width="100%" />
</p>

</details>

<details>
<summary><code>fluxterprise-flutter-motion</code></summary>

Flutter 60fps smooth animations, micro-interactions, cross-platform consistency. Load with the core and flutter skills.

> **Example Prompt:** *"Implement a 60fps pull-to-refresh micro-interaction."*

<p align="center">
  <img src="images/skills/fluxterprise-flutter-motion.svg" alt="fluxterprise-flutter-motion impact" width="100%" />
</p>

</details>

### Flutter Workflows (8)

<details>
<summary><code>fluxterprise-flutter-brainstorming</code></summary>

You MUST use this before any creative work - creating features, building components, adding functionality, or modifying behavior. Explores user intent, requirements and design before implementation using Clean Architecture principles.

> **Example Prompt:** *"I want to build a habit tracker app—help me scope it."*

<p align="center">
  <img src="images/skills/fluxterprise-flutter-brainstorming.svg" alt="fluxterprise-flutter-brainstorming impact" width="100%" />
</p>

</details>

<details>
<summary><code>fluxterprise-flutter-project-init</code></summary>

Creates a new Flutter project with Clean Architecture, domain pattern boilerplate, and production-ready setup

> **Example Prompt:** *"Initialize a new Flutter project with strict lints."*

<p align="center">
  <img src="images/skills/fluxterprise-flutter-project-init.svg" alt="fluxterprise-flutter-project-init impact" width="100%" />
</p>

</details>

<details>
<summary><code>fluxterprise-flutter-planning</code></summary>

Use when you have a design or requirements for a multi-step Flutter feature, before touching code

> **Example Prompt:** *"Break down the offline sync feature into small tasks."*

<p align="center">
  <img src="images/skills/fluxterprise-flutter-planning.svg" alt="fluxterprise-flutter-planning impact" width="100%" />
</p>

</details>

<details>
<summary><code>fluxterprise-flutter-executing</code></summary>

Use when you have a written implementation plan to execute with review checkpoints

> **Example Prompt:** *"Execute step 2 of our implementation plan."*

<p align="center">
  <img src="images/skills/fluxterprise-flutter-executing.svg" alt="fluxterprise-flutter-executing impact" width="100%" />
</p>

</details>

<details>
<summary><code>fluxterprise-flutter-debugging</code></summary>

Use when encountering any bug, test failure, or unexpected behavior in Flutter - requires systematic investigation before proposing fixes

> **Example Prompt:** *"Why does this ListView jump when new items load?"*

<p align="center">
  <img src="images/skills/fluxterprise-flutter-debugging.svg" alt="fluxterprise-flutter-debugging impact" width="100%" />
</p>

</details>

<details>
<summary><code>fluxterprise-flutter-verification</code></summary>

Use when about to claim work is complete, fixed, or passing - requires running Flutter verification commands and confirming output before making any success claims; evidence before assertions always

> **Example Prompt:** *"Verify this branch is ready before opening a PR."*

<p align="center">
  <img src="images/skills/fluxterprise-flutter-verification.svg" alt="fluxterprise-flutter-verification impact" width="100%" />
</p>

</details>

<details>
<summary><code>fluxterprise-flutter-review-request</code></summary>

Use when completing tasks, implementing major features, or before merging to verify Flutter code meets requirements

> **Example Prompt:** *"Prepare a structured PR summary for this feature."*

<p align="center">
  <img src="images/skills/fluxterprise-flutter-review-request.svg" alt="fluxterprise-flutter-review-request impact" width="100%" />
</p>

</details>

<details>
<summary><code>fluxterprise-flutter-finishing</code></summary>

Use when implementation is complete, all tests pass, and you need to decide how to integrate the work - guides completion of Flutter development work by presenting structured options

> **Example Prompt:** *"Clean up and finalize this branch for merge."*

<p align="center">
  <img src="images/skills/fluxterprise-flutter-finishing.svg" alt="fluxterprise-flutter-finishing impact" width="100%" />
</p>

</details>

### Flutter Auditors (7)

<details>
<summary><code>fluxterprise-architecture-auditor</code></summary>

Flutter Staff Engineer skill for auditing the architecture of Flutter projects. Analyzes project structure, layer separation, feature modularization, state management strategy, and dependency boundaries to detect architectural risks and technical debt. Use for requests like "review Flutter architecture", "analyze project structure", "audit Flutter codebase", "detect architectural issues", "evaluate scalability of this Flutter app", or "identify technical debt in Flutter project".

> **Example Prompt:** *"Audit layer boundaries and dependencies in lib/."*

<p align="center">
  <img src="images/skills/fluxterprise-architecture-auditor.svg" alt="fluxterprise-architecture-auditor impact" width="100%" />
</p>

</details>

<details>
<summary><code>fluxterprise-atomic-design-system-auditor</code></summary>

Flutter Staff Engineer skill for auditing and enforcing a Design System based on Atomic Design principles (Atoms, Molecules, Organisms, Templates, Pages). Detects violations of atomic hierarchy, duplicated UI primitives, improper component composition, and inconsistent use of design tokens. Use for requests like "audit Flutter design system", "enforce atomic design architecture", "detect UI component duplication", "review Flutter UI structure", or "validate atomic design hierarchy".

> **Example Prompt:** *"Check if our widgets follow atomic design and tokens."*

<p align="center">
  <img src="images/skills/fluxterprise-atomic-design-system-auditor.svg" alt="fluxterprise-atomic-design-system-auditor impact" width="100%" />
</p>

</details>

<details>
<summary><code>fluxterprise-cicd-architecture-auditor</code></summary>

>

> **Example Prompt:** *"Audit our GitHub Actions Flutter build and signing."*

<p align="center">
  <img src="images/skills/fluxterprise-cicd-architecture-auditor.svg" alt="fluxterprise-cicd-architecture-auditor impact" width="100%" />
</p>

</details>

<details>
<summary><code>fluxterprise-runtime-performance-auditor</code></summary>

Flutter Staff Engineer skill for auditing runtime CPU performance in Flutter applications. Detects heavy computation on the main isolate, inefficient async patterns, lack of compute/isolate usage, missing memoization, and suboptimal caching strategies. Use for requests like "analyze Flutter runtime performance", "detect heavy computations", "audit async code", "optimize Flutter CPU usage", "review isolate usage", or "find performance bottlenecks in Flutter business logic".

> **Example Prompt:** *"Find main-thread blocking JSON parsing or async bottlenecks."*

<p align="center">
  <img src="images/skills/fluxterprise-runtime-performance-auditor.svg" alt="fluxterprise-runtime-performance-auditor impact" width="100%" />
</p>

</details>

<details>
<summary><code>fluxterprise-state-management-auditor</code></summary>

Flutter Staff Engineer skill for auditing state management architecture in Flutter projects. Analyzes how state is created, scoped, mutated, and consumed across widgets, blocs, cubits, providers, and streams to detect rebuild inefficiencies, architectural coupling, and long-term scalability risks. Use for requests like "review Flutter state management", "audit BLoC usage", "analyze Riverpod architecture", "detect rebuild problems", "identify state coupling", or "evaluate scalability of state management in this Flutter app".

> **Example Prompt:** *"Audit our Cubits and Providers for unnecessary rebuilds."*

<p align="center">
  <img src="images/skills/fluxterprise-state-management-auditor.svg" alt="fluxterprise-state-management-auditor impact" width="100%" />
</p>

</details>

<details>
<summary><code>fluxterprise-testability-architecture-auditor</code></summary>

Flutter Staff Engineer skill for auditing the architectural testability of Flutter applications. Evaluates whether the architecture enables effective unit, widget, and integration testing by analyzing dependency injection, separation of concerns, state management boundaries, and side-effect isolation. Detects architectural patterns that prevent scalable testing and generates a strategic plan to improve testability across the codebase.

> **Example Prompt:** *"Check why our repositories are hard to mock in tests."*

<p align="center">
  <img src="images/skills/fluxterprise-testability-architecture-auditor.svg" alt="fluxterprise-testability-architecture-auditor impact" width="100%" />
</p>

</details>

<details>
<summary><code>fluxterprise-widget-performance-analyzer</code></summary>

Flutter performance engineering skill for analyzing widget rebuild behavior, render tree efficiency, layout costs, and scroll performance. Detects unnecessary rebuilds, large widget trees, inefficient list implementations, and layout anti-patterns that cause jank or dropped frames. Use for requests like "analyze Flutter UI performance", "detect rebuild issues", "optimize widget tree", "audit Flutter scrolling performance", "identify UI performance bottlenecks", or "find inefficient widgets".

> **Example Prompt:** *"Find expensive build() methods and saveLayer() calls."*

<p align="center">
  <img src="images/skills/fluxterprise-widget-performance-analyzer.svg" alt="fluxterprise-widget-performance-analyzer impact" width="100%" />
</p>

</details>
<details>
<summary><code>fluxterprise-flutter-anti-rea</code></summary>

Flutter mobile security & anti-reverse-engineering (Anti-REA) gate. Enforces obfuscation, SSL pinning, secure storage, root/jailbreak & debugger detection, and zero hardcoded secrets.

> **Example Prompt:** *"Harden our banking app against reverse engineering, plaintext token leaks, and Frida tampering."*

<p align="center">
  <img src="images/skills/fluxterprise-flutter-anti-rea.svg" alt="fluxterprise-flutter-anti-rea impact" width="100%" />
</p>

</details>

<details>
<summary><code>fluxterprise-flutter-senior-lessons</code></summary>

Hard-earned production lessons from senior Flutter engineers: avoiding fear-driven over-engineering, preventing controller/stream memory leaks, scoping state, and profiling on profile/release builds.

> **Example Prompt:** *"Review this feature for memory leaks, over-engineering, and release-build traps."*

<p align="center">
  <img src="images/skills/fluxterprise-flutter-senior-lessons.svg" alt="fluxterprise-flutter-senior-lessons impact" width="100%" />
</p>

</details>

---

## Token Efficiency & Context Budget

Loading 35 skills does **not** load 33 full files into every prompt:

- **Progressive Disclosure (Lazy Loading)**: At session start, AI agents only read each skill's YAML frontmatter (`name` + `description`, ~50–80 tokens per skill).
- **On-Demand Routing**: The full `SKILL.md` and its `references/` or `rules/` are loaded **only** when the user's task matches that skill.
- **Non-Overlapping Scopes**: Auditors and workflows are split by concern so an animation task never pays the token cost of CI/CD or database audit rules.

---

## Roadmap

- **CLI Installer**: One-command installer to sync selected skill subsets into `.gemini/`, `.claude/`, or `.codex/`.
- **CI Integration**: GitHub Action running `scripts/validate_skills.py` on every PR.
- **Flutter Starter Templates**: Pre-wired `DESIGN.md` + `l10n` + `Cubit/GetIt/GoRouter` starter templates.

---

## Author

- **[candraprasetya](https://github.com/candraprasetya)**
