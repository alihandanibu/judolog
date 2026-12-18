# JudoLog

A judo training journal built with Expo, React Native, TypeScript and Expo Router.

## Features

- Data saved on the device.
- Shared persisted Zustand training store with immutable local CRUD actions.
- Reactive details, statistics and badge; shared duration display setting.

- Responsive training list with duration filters and date/duration sorting.
- Training details with photos, techniques, notes and related sessions.
- Native Trainings and Stats tabs, each with its own navigation Stack.
- Statistics for session count, total minutes, average duration and unique techniques.
- A session-count badge on the Trainings tab.
- An Add modal for recording new training sessions with validation.
- The same form edits existing sessions, including notes and training focus.
- A training guide presented as a form sheet with half-height and full-height detents.
- Light and dark themes, typed links and direct-entry navigation.
- Hydration, storage-error, empty and not-found states; confirmed journal reset.

## Getting started

Install Node.js and the project dependencies:

```sh
npm ci
```

Start the development server:

```sh
npx expo start
```

Press `a` to open an Android emulator, `i` for the iOS simulator on macOS, or `w` for the web preview. Expo Go can also open the project on a compatible device.

## Checks

```sh
npx tsc --noEmit
npm run lint
```

Keep Expo running while working on routes so it regenerates the route types. Restart it after moving route files if TypeScript reports outdated paths.

The latest automated web check covered 12 navigation and rendering scenarios. Web screenshots do not verify native gestures. Native tab reselection, Android Back, iOS swipe-to-dismiss and form-sheet detents still require checks on an emulator or device.

## Routes

| Address | Screen |
| --- | --- |
| `/` | Trainings |
| `/training/4` | Training details |
| `/training/4?from=60to89` | Details with the originating filter shown |
| `/stats` | Training statistics |
| `/about` | About JudoLog |
| `/new-training` | Add training form |
| `/edit-training/4` | Edit training form |
| `/training-guide` | Training guide form sheet |

Route groups `(tabs)` and `(trainings)` organise navigators without changing these addresses. Each tab keeps its own Stack. Initial routes place the training list beneath directly opened details and the tabs beneath a directly opened modal.

## Data

The device is the source of truth for training sessions. Zustand persist stores only the training array through AsyncStorage, under judolog-trainings (version 1). The list, details, statistics and badge subscribe to one store; create, edit and delete use immutable set updates. First launch uses sample sessions; later launches restore saved sessions after hydration. The `from` query parameter shows where a training was opened and does not set the list's filter.

The Add and Edit screens share a validated form. They wait for hydration before mounting the form. About contains a confirmed reset to sample sessions.

## Project structure

- `src/app` — routes and navigator layouts.
- `src/components` — cards, details, links and state displays.
- `src/screens` — the training list screen.
- `src/hooks` — theme and shared headers.
- `src/store` — Zustand training data, selectors and async actions.
- `src/context` — shared display settings.
- `src/data` — sample sessions.
- `src/utils` — formatting helpers.

## Screenshots

Web previews of both tabs:

| Trainings | Stats |
| --- | --- |
| ![Trainings, light theme](docs/screenshots/trainings-web-light.png) | ![Stats, light theme](docs/screenshots/stats-web-light.png) |
| ![Trainings, dark theme](docs/screenshots/trainings-web-dark.png) | ![Stats, dark theme](docs/screenshots/stats-web-dark.png) |

Training photos use remote image URLs and require an internet connection.

## Training form plan (Lab 9)

| Field | Input | Keyboard | Rule |
| --- | --- | --- | --- |
| Session title | Text | Default, sentences | At least 3 characters after trimming |
| Date | Text | Numbers and punctuation | Real YYYY-MM-DD date, not in the future |
| Techniques | Text | Default | At least one technique; separate more with commas |
| Duration | Number | Decimal pad | Positive number of minutes, up to 300; comma accepted |
| Training focus | Choice | None | Choose Standing, Groundwork or Randori |
| Add notes | Switch | None | Shows optional notes field when enabled |
| Notes | Text | Default | Optional |

The app generates the session id. The new entry appears at the top of the journal.

## State Management Plan (Lab 10, historical)

| State | Used by | Decision | Reason |
| --- | --- | --- | --- |
| trainings | List, Details, Edit, Stats, Badge | Global | Shared training data |
| status | List, Details, Edit, Stats, Badge | Global | Shared loading status |
| errorMessage | JournalState | Global | Shared loading errors |
| training | Training details | Derived | Select a training by ID from the store |
| values | TrainingForm | Local | Current form input |
| triedSave | TrainingForm | Local | Controls validation visibility |
| saving | TrainingForm | Local | Tracks form submission |
| refreshing | TrainingsScreen | Local | Pull-to-refresh indicator |
| refreshError | TrainingsScreen | Local | Refresh-specific error |
| filter | TrainingsScreen | Local | Duration filter |
| sortOrder | TrainingsScreen | Local | List sorting |
| attempt | Old TrainingsProvider | Remove | Replaced by the store load action |

The Zustand store is the single source of truth for training
sessions and shared loading state. Form inputs, filters, sorting and
refresh indicators remain local.

Derived values such as session count, total minutes, average duration
and related trainings are calculated from the shared training array
instead of being stored separately.

## Selector stability (Lab 10 Task 7)

A selector returning a fresh object on every call can cause an unstable snapshot and a maximum update depth error in Zustand 5; Stats uses useShallow to reuse the previous selection when its fields are unchanged. The equality mechanism can be checked independently, but reproducing the React runtime error and confirming its recovery are manual development checks.

## Duration setting (Lab 10 Optional 1)

SettingsProvider uses React Context to share the minutes/hours display preference across the training list, cards, details and statistics. The form and filter thresholds retain explicitly labelled minutes, so changing display units never changes stored values or validation. In Lab 10 the setting was in memory; Lab 11 Optional 2 now persists it.

The native Trainings tab badge selects only the training count and is hidden for an empty journal (Lab 10 Optional 2).

## Lab 10 verification (historical)

TypeScript, ESLint, whitespace checks and the API import boundary are checked before the final commit. Manual verification: normal and failed startup, Try again, CRUD without navigation reload, refresh after deletion, direct details and edit routes, unknown ID, empty journal, Stats, duration setting and native badge. Native gestures and keyboard behaviour require a device/emulator. Runtime checks are not claimed solely from static checks.

The fake-server failure injection above is no longer applicable after Lab 11.

## Saved on the device

| State | Save? | Reason |
| --- | --- | --- |
| Training sessions (including notes, date, techniques and focus) | Yes | User-created journal data |
| Duration display unit | Yes (optional 2) | User-selected preference saved in a separate store |
| Filter and sort order | No | Temporary list controls |
| Form values, validation, saving and save errors | No | Only current form; unsaved edits are not journal entries |
| Count, totals, average, longest, filtered and related sessions | No | Derived from trainings |
| status, errorMessage, refreshing and refreshError | No | Old fake-server state, removed in Lab 11 |
| hydrated and hydration errors | No | Must be determined anew on each launch |
| Store actions and secrets | No | Functions are code; secrets do not belong in AsyncStorage |

## Lab 11 verification

- Run npx tsc --noEmit, npm run lint and node scripts/lab11-persistence.test.cjs.
- Start Expo fresh after changing the web output.
- On web: verify CRUD, statistics, direct edit after reload, and inspect localStorage (judolog-trainings).
- On a phone in Expo Go: add, edit, delete, fully close the app, reopen, verify all three changes and Stats.
- About: cancel reset, confirm reset, then restart and verify sample sessions.
- Browser storage and phone storage are separate. Native restart results require manual evidence.

## Lab 11 Optional 1: public API

Stats shows outdoor-conditioning weather for fixed Sarajevo coordinates, using Open-Meteo with TanStack Query. Pending, error and retry are handled independently from the saved training journal. Requires internet. Manual check: online result, offline/error and Try again.

## Lab 11 Optional 2: remembered setting

Duration display preference is persisted separately under judolog-settings (version 1). Context still provides the display setting to consumers. Manual check: switch to hours, fully restart and verify hours are retained.
