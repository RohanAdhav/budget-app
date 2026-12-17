# My Budget

A small personal budget tracker for Android and iOS, built with React Native, Expo and TypeScript.
It runs completely on the phone: no account, no server, no tracking. Amounts are in Indian rupees
(₹) and use Indian digit grouping (₹1,00,000.00).

<p>
  <img src="docs/screenshots/home.png" alt="Home screen with balance, monthly totals, category breakdown and entries" width="260">
  <img src="docs/screenshots/add-entry.png" alt="Bottom sheet for adding an expense with category chips" width="260">
  <img src="docs/screenshots/delete-confirm.png" alt="Confirmation dialog before deleting an entry" width="260">
</p>

*The screenshots use made-up demo data.*

## Features

- Add income and expenses with a description, an amount and (for expenses) a category
- Edit any entry by tapping it, delete with a confirmation that names the entry
- Month switcher: totals, the category breakdown and the list all follow the selected month
- "Where it went": spending per category for the month, biggest first, with percentages and bars
- Total balance across all entries
- Decimal amounts (`12,5` and `12.50` both work) and thousands separators (`1,00,000`)
- Data is saved on the device and survives closing the app
- Responsive sheet and layout: works on phones and in a desktop browser

## Tech stack

| | |
|---|---|
| Framework | Expo SDK 58, React Native 0.88, React 19 |
| Language | TypeScript (strict mode) |
| Storage | `@react-native-async-storage/async-storage` |
| Fonts | Manrope via `@expo-google-fonts/manrope` |
| Tests | Jest with the `jest-expo` preset |
| Builds | EAS Build (Android APK) |

## Getting started

```bash
npm install
npx expo start          # then scan the QR code with Expo Go, or press w for the web version
```

Other commands:

```bash
npm test                # unit tests
npx tsc --noEmit        # type check
npx expo lint           # lint
```

### Installable Android build

```bash
npx eas-cli@latest login
npx eas-cli@latest build -p android --profile preview   # produces an .apk you can install
```

The `preview` profile in `eas.json` builds an APK for direct install. The free EAS queue can take a
while; the build itself takes about ten minutes.

## Project structure

The code is split by job, so each file has one reason to change:

```
App.tsx                  composes the screen; no business logic
src/
  components/            display only; everything arrives through props
  hooks/                 state and behaviour (useTransactions, useTransactionForm,
                         useMonth, useDeleteConfirmation, useAppFonts)
  services/storage.ts    the only file that touches AsyncStorage
  utils/                 pure functions: money, months, calculations (unit tested)
  constants/             colors, fonts, spacing, categories, wording per transaction type
  types/                 shared TypeScript types
```

## Design decisions worth knowing

- **Pure logic is separate from the UI.** Totals, rounding, month filtering and category grouping are
  plain functions, so they are easy to test without rendering anything.
- **Money is rounded to two decimals everywhere** (`roundToCents`) to avoid floating point errors such
  as `0.1 + 0.2 = 0.30000000000000004`.
- **The month of an entry comes from its `id`** (the timestamp from when it was created), not from the
  saved date text. That text depends on the phone's language, so it is unsafe to parse.
- **Old data keeps working.** `type`, `date` and `category` are optional fields, so entries saved by
  earlier versions load without a migration. Entries without a category count as "Other".
- **Custom confirm dialog** instead of `Alert.alert`, which does nothing on the web.
- **One source of truth for wording and options.** The category list is a `const` array and the
  `Category` type is derived from it, so adding a category is a one-line change.

## Tests

`npm test` runs 35 unit tests covering money formatting and parsing, rounding, month arithmetic
(year boundaries, first and last minute of a month), balance and totals, and the category breakdown.
Writing them found and fixed three real bugs in amount parsing and rounding.

## Notes

- Tested on Android (installed APK and Expo Go) and in desktop Chrome. The iOS build configuration is
  in place, but a native iOS build needs a paid Apple Developer account and has not been tested.
- All data stays on the device. Uninstalling the app deletes it; there is no export or cloud backup yet.
