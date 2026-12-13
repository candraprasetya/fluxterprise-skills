---
name: fluxterprise-flutter-anti-rea
description: "Flutter mobile security & anti-reverse-engineering (Anti-REA) gate. Enforces obfuscation, SSL pinning, secure storage, root/jailbreak & debugger detection, and zero hardcoded secrets."
---

> Created by **Candra Prasetya**
> Part of the fluxterprise system.

# fluxterprise-flutter-anti-rea

Mobile security and Anti-Reverse-Engineering (Anti-REA) quality gate for production Flutter apps (fintech, banking, enterprise).

## When to Use

- Hardening a Flutter app against reverse engineering, tampering, or static/dynamic analysis (Frida, Objection, APK decompilation).
- Auditing or building authentication, token storage, payment, or banking flows.
- Preparing a release build for Play Store / App Store security review.

## Core Anti-REA Rules

1. **Zero Hardcoded Secrets**: Never store API keys, client secrets, signing keys, or encryption keys in Dart source, `.env` bundled assets, or `pubspec.yaml` assets. Fetch short-lived tokens from a backend or use platform-backed secure storage.
2. **Secure Local Storage**: Never store tokens, PII, or session data in `SharedPreferences` or plain `Hive`/`SQLite`. Use `flutter_secure_storage` (Keychain on iOS, EncryptedSharedPreferences / Keystore on Android) or encrypted boxes with hardware-backed keys.
3. **Network & Certificate Pinning**: Enforce HTTPS/TLS 1.2+ only (disable cleartext traffic in `AndroidManifest.xml` and `Info.plist` ATS). Implement SSL/TLS certificate pinning for sensitive endpoints (auth, transfer, payment).
4. **Code Obfuscation & Symbol Stripping**: Release builds must use `--obfuscate --split-debug-info=build/symbols` (and R8/ProGuard on Android) so Dart symbols and class names are stripped.
5. **Runtime Integrity (Root / Jailbreak / Debugger / Frida)**:
   - Detect rooted/jailbroken devices, emulators (for high-risk flows), and attached debuggers.
   - Disable `debugPrint` / verbose logging in release builds (`kReleaseMode` guard) so sensitive payloads never leak to `logcat` or system logs.
   - Set `FLAG_SECURE` on sensitive Android screens (PIN, OTP, balance, card details) to block screenshots and screen recording.

## Verification Checklist

- [ ] No hardcoded secrets, keys, or tokens in `lib/` or `assets/`
- [ ] Sensitive data stored only in hardware-backed secure storage
- [ ] Cleartext HTTP disabled; SSL pinning configured for sensitive APIs
- [ ] Release build command includes `--obfuscate --split-debug-info=...`
- [ ] `FLAG_SECURE` enabled on sensitive screens; release logs stripped
