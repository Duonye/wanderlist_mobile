# WanderList: materials reconciliation

## Provenance

**Project class: Coursework.**

**Assignment type: Course-assigned individual final project.**

**Build ownership: Individually built.**

The owner confirmed that this was a final project assigned for the course, rather than a project developed progressively through the semester.

INFO-3141 — Intermediate Mobile Development, semester 5 (spreadsheet mapping).

Reviewed source materials are kept in the project owner's `5th/Mob Dev Inter/WanderList/Materials` folder. Source document names are recorded here so their provenance remains clear without requiring public access to a private Drive folder.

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
- The misplaced structure document describing DocuScanAI was moved to its sixth-semester Materials folder; it does not describe WanderList.
- The proposal lists Firestore, but the current repository also has local storage. Do not claim implemented cloud synchronization without checking its behavior.

## Evidence quality and repository hygiene

The obsolete Plan.txt, Project Logs.txt, and System Design.txt placeholders are not maintained. Keep requirements, decisions, and dated verification evidence in the project's current documentation and review records. Do not present reconstructed events or proposed architecture as delivery history.

This reconciliation summarizes course context rather than republishing complete assignment handouts. Keep provided tests, starter code, libraries, and their notices attributable to their original sources. Do not add a blanket license to material whose ownership has not been established.

Generated dependency/build/IDE files are excluded by the repository ignore rules. Intentional source assets, lockfiles, wrapper files, migrations, and test fixtures remain part of the source archive. Deployment artifacts already tracked outside generated build directories need an explicit packaging decision; their presence does not establish an active deployment.
