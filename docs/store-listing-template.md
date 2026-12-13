# Store Listing Template — {{APP_NAME}}

Use this template to prepare **Google Play Store** and **Apple App Store** metadata without exceeding character limits.

---

## 1. Google Play Store

- **App Name** *(max 30 chars)*: `{{APP_NAME}}`
- **Short Description** *(max 80 chars)*: `{{ONE_LINE_VALUE_PROP}}`
- **Full Description** *(max 4,000 chars)*:
  ```text
  {{APP_NAME}} helps you {{CORE_OUTCOME}} without {{MAIN_PAIN_POINT}}.

  KEY FEATURES
  • {{FEATURE_1}}
  • {{FEATURE_2}}
  • {{FEATURE_3}}

  PRIVACY & SECURITY
  • Encrypted local storage and HTTPS/TLS by default.
  • Delete your account and data anytime from Settings.

  Support: {{SUPPORT_EMAIL}}
  Privacy Policy: {{PRIVACY_POLICY_URL}}
  ```
- **Data Safety Checklist**:
  - [ ] Declare collected data types accurately (Email, Name, Crash logs)
  - [ ] Mark data as encrypted in transit
  - [ ] Provide account deletion URL / in-app flow

---

## 2. Apple App Store

- **Name** *(max 30 chars)*: `{{APP_NAME}}`
- **Subtitle** *(max 30 chars)*: `{{SHORT_TAGLINE}}`
- **Promotional Text** *(max 170 chars)*: `{{WHAT_IS_NEW_OR_PROMO}}`
- **Keywords** *(max 100 chars, comma-separated, no spaces after commas)*: `{{keyword1,keyword2,keyword3}}`
- **Description** *(max 4,000 chars)*:
  ```text
  {{APP_NAME}} is built for {{TARGET_AUDIENCE}} who want {{CORE_OUTCOME}}.

  WHAT YOU CAN DO
  - {{FEATURE_1}}
  - {{FEATURE_2}}
  - {{FEATURE_3}}

  Questions or feedback? Reach us at {{SUPPORT_EMAIL}}.
  ```
- **App Review Notes** *(for Apple reviewers)*:
  - Demo account (if login is required): `{{DEMO_EMAIL}}` / `{{DEMO_PASSWORD}}`
  - Privacy Policy URL: `{{PRIVACY_POLICY_URL}}`
  - `PrivacyInfo.xcprivacy` included in iOS bundle
  - Sign in with Apple enabled (if other social logins exist)

---

## 3. Release Notes (What's New)

```text
- {{CHANGE_1}}
- {{CHANGE_2}}
- Performance and stability improvements.
```
