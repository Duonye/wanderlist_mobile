# WanderList: materials reconciliation

## Provenance

INFO-3141 — Intermediate Mobile Development, semester 5 (spreadsheet mapping).

Reviewed source materials are kept in the project owner's `5th/Mob Dev Inter/Final Project/Materials` folder. Source document names are recorded here so their provenance remains clear without requiring public access to a private Drive folder.

- Project Documentation.docx

The School Projects spreadsheet provides project identity/context; checked-in source and manifests determine the current implementation and toolchain. Requirements describe intended behavior. They do not establish tested behavior.

## Requirement and source mapping

| Requirement or project component | Repository evidence | Verification status |
|---|---|---|
| Destination list, photos, notes, and visited state | components/DestinationCard.js; components/DestinationForm.js; context/TravelContext.js | Static source evidence; behavior not executed in this review. |
| Google Maps and sharing/export components | screens/BucketListScreen.js; screens/ShareOptionsScreen.js; utils/ | Static source evidence; behavior not executed in this review. |
| Firebase authentication and local persistence | firebase/config.js; screens/AuthScreen.js; storage/destinationStorage.js | Static source evidence; behavior not executed in this review. |

For split projects, `client:` and `server:` refer to the corresponding companion repositories listed in the root README.

## Reconciled differences and remaining work

- Project Documentation.docx names WanderList and lists Expo APIs. That agrees with the JavaScript repository, not the spreadsheet's Kotlin/Java labels.
- Project Structure.txt in the same Materials folder describes DocuScanAI; exclude it from WanderList's architecture.
- The proposal lists Firestore, but the current repository also has local storage. Do not claim implemented cloud synchronization without checking its behavior.

## Evidence quality and repository hygiene

Materials named Plan.txt, Project Logs.txt, or System Design.txt may be templates or incomplete notes. Do not present placeholder content, a proposed architecture, or reconstructed events as an actual delivery history. Record new validation results with their actual date, environment, command, and outcome.

This reconciliation summarizes course context rather than republishing complete assignment handouts. Keep provided tests, starter code, libraries, and their notices attributable to their original sources. Do not add a blanket license to material whose ownership has not been established.

Generated dependency/build/IDE files are excluded by the repository ignore rules. Intentional source assets, lockfiles, wrapper files, migrations, and test fixtures remain part of the source archive. Deployment artifacts already tracked outside generated build directories need an explicit packaging decision; their presence does not establish an active deployment.
