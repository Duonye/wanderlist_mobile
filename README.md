# WanderList

**Project class: Coursework.**

**Assignment type: Course-assigned individual final project.**

**Build ownership: Individually built.**

The owner confirmed that this was a final project assigned for the course, rather than a project developed progressively through the semester.

A React Native/Expo travel bucket-list application with destination photos/notes, visited-state tracking, map links, authentication, and sharing/export components.

INFO-3141 — Intermediate Mobile Development, semester 5 (spreadsheet mapping).

## Technology and repository scope

JavaScript / React Native / Expo / Firebase SDK / AsyncStorage.

The repository contains the application source.

## Setup

Use the repository's `package.json` and lockfile to install the recorded dependencies:

```powershell
npm ci
npm start
```

The manifest also provides `npm run android`, `npm run ios`, and `npm run web`. iOS simulator use requires macOS; physical-device support depends on the Expo/native-module setup.

Review `firebase/config.js` and configure your own Firebase project and authentication providers. Never put service-account private keys in a client application. A Firebase client configuration is not a substitute for access rules.

The manifest combines Expo 53 with React 18.3.1 and React Native 0.76.9. Compatibility has not been validated; resolve dependency/platform failures before claiming a reproducible mobile build.

## Verification

No test script or automated feature suite was found. Manually check sign-in, destination create/edit, photos, visited-state changes, persistence, Google Maps linking, import/export, and sharing on the intended device.

## Project materials and status

See [the materials reconciliation](docs/materials.md) for requirement/source mappings, provenance, and known discrepancies. This coursework archive is under review; no passing build, complete rubric compliance, live deployment, or performance result is asserted by this documentation update.

## Contributing and attribution

See [CONTRIBUTING.md](CONTRIBUTING.md). Preserve existing author, course-support, framework, and third-party notices. No repository-wide LICENSE file was found during this review; dependency metadata alone does not establish licensing terms for all repository content.
