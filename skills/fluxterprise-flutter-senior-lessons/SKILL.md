---
name: fluxterprise-flutter-senior-lessons
description: "Hard-earned production lessons from senior Flutter engineers: avoiding fear-driven over-engineering, preventing controller/stream memory leaks, scoping state, and profiling on profile/release builds."
---

> Created by **Candra Prasetya**
> Part of the fluxterprise system.

# fluxterprise-flutter-senior-lessons

Production lessons from senior Flutter developers—preventing the subtle architectural, memory, and release-build traps that only surface after shipping.

## 1. Architecture Scales with Complexity, Not Imagination

- **Avoid Fear-Driven Over-Engineering**: Do not create 6 layers (DataSource, Repository, Interface, UseCase, Mapper, Entity) for a simple CRUD screen. If a change requires editing 5+ files for one field, simplify.
- **Avoid Type-First "Big Ball of Mud"**: Never organize large apps by `/screens`, `/widgets`, `/models`. Use **feature-first** folders (`lib/features/<feature>/`) so domain code stays cohesive.

## 2. Memory Leaks (The Silent Production Killers)

- **Always Dispose Controllers**: Every `TextEditingController`, `AnimationController`, `ScrollController`, `FocusNode`, and `TabController` created in `initState()` must be disposed in `dispose()`.
- **Always Cancel Streams & Timers**: Store `StreamSubscription` and `Timer` references and `.cancel()` them on teardown.
- **No `BuildContext` Across Async Gaps**: Never capture `context` in long-lived closures; check `if (!context.mounted) return;` after `await`.

## 3. State Management & `build()` Discipline

- **Keep `build()` Pure**: Never trigger API calls, DB queries, or heavy transformations inside `build()`.
- **Granular Rebuilds**: Use `BlocSelector` or Riverpod `.select()` so widgets only rebuild for the exact slice of state they render.

## 4. Profile/Release Builds & Lifecycle

- **Never Trust Debug Mode Performance**: Debug mode uses JIT and assertions that mask jank. Always verify performance on **Profile/Release** builds on mid-tier devices.
- **Handle App Lifecycle**: Use `WidgetsBindingObserver` to pause animations, flush drafts, or trim image caches when backgrounded.

## 5. Field-Tested Production Traps (Offline, Storage, Web, FFI)

- **Offline-First Storage (Hive OOM vs Drift)**: Avoid loading large Hive boxes into memory on older Android devices (OOM during compaction) or faking relations in Dart. Use **Drift (SQLite)** for ACID guarantees and relational integrity.
- **Avoid GetX in Long-Lived Apps**: GetX controllers frequently leak or dispose early across complex navigation stacks. Use **Cubit/BLoC** for deterministic state machines (`Syncing -> Partial Success -> Retry -> Failed`) or **Riverpod** / **Signals**.
- **Connectivity ≠ Internet Access**: `connectivity_plus` only reports link state, not actual reachability. Verify with lightweight socket pings or `HEAD` requests before triggering sync storms.
- **`InheritedWidget` Ghost Rebuilds**: Never read `context.watch` / `InheritedWidget` conditionally behind an `if` in `build()`—the element stays subscribed until unmount. Split conditional branches into separate `Widget` classes.
- **Flutter Web Scope**: Use Flutter Web for authenticated apps/dashboards; keep public, SEO-critical marketing/content portals on native web stacks (Next.js/Astro).
- **Heavy Compute via FFI / Native Assets**: Bypass `MethodChannel` serialization overhead using **Dart FFI** (FFIgen/JNIgen, Rust/C++) for DSP, scanning, or heavy native pipelines.
