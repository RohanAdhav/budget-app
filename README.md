# My Budget

A small personal budget tracker for Android and iOS, built with React Native, Expo and TypeScript.
It runs completely on the phone: no account, no server, no tracking. Amounts are in Indian rupees
(₹) and use Indian digit grouping (₹1,00,000.00).

<p>
  <img src="docs/screenshots/home.png" alt="Home screen with balance, month card with totals and monthly budget, and category breakdown" width="260">
  <img src="docs/screenshots/activity.png" alt="List of entries with the Search button" width="260">
  <img src="docs/screenshots/add-entry.png" alt="Bottom sheet for adding an expense with category chips" width="260">
</p>

*The screenshots use made-up demo data.*

## Features

- Add income and expenses with a description, an amount and (for expenses) a category
- Edit any entry by tapping it; remove one and get an **Undo** message for a few seconds
- **Monthly budget**: set a limit and see what is left, with a bar that turns amber near the limit and red when you are over
- Month switcher: totals, budget, category breakdown and the list all follow the selected month
- "Where it went": spending per category for the month, biggest first, with percentages and bars (top 3, expandable)
- **Search** entries by title (opens from the "Recent activity" heading and scrolls itself above the keyboard)
- **Export** every entry as a CSV file and share it (Gmail, Drive, WhatsApp...); it opens in Excel or Google Sheets
- Total balance across all entries
- Decimal amounts (`12,5` and `12.50` both work) and thousands separators (`1,00,000`)
- Small vibration and message feedback for add, save and remove
- Data is saved on the device and survives closing the app
- Responsive sheet and layout: works on phones and in a desktop browser

## Tech stack

| | |
|---|---|
| Framework | Expo SDK 58, React Native 0.88, React 19 |
| Language | TypeScript (strict mode) |
| Storage | `@react-native-async-storage/async-storage` |
| Export | `expo-file-system` and `expo-sharing` (CSV), `expo-haptics` for feedback |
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
                         useMonth, useBudget, useToast, useAppFonts)
  services/              storage.ts is the only file that touches AsyncStorage;
                         exportTransactions.ts writes and shares the CSV
  utils/                 pure functions: money, months, calculations, budget, search,
                         exportCsv (unit tested)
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
- **Undo instead of a confirm dialog.** Removing is immediate and an Undo message restores the entry
  (`Alert.alert` also does nothing on the web, so a native confirm was never an option there).
- **One card for "this month".** The month switcher, the totals and the budget share one card, so
  the screen has a clear order: balance first, then the month, then the list.
- **CSV, not .xlsx.** Excel and Sheets open CSV directly, and it needs no extra library. Titles with
  commas or quotes are escaped, and the escaping is unit tested.
- **One source of truth for wording and options.** The category list is a `const` array and the
  `Category` type is derived from it, so adding a category is a one-line change.

## Tests

`npm test` runs 48 unit tests covering money formatting and parsing, rounding, month arithmetic
(year boundaries, first and last minute of a month), balance and totals, the category breakdown, the
budget maths, title search and the CSV export (including escaping). Writing the first set found and
fixed three real bugs in amount parsing and rounding.

## Notes

- Tested on Android (installed APK and Expo Go) and in desktop Chrome. The iOS build configuration is
  in place, but a native iOS build needs a paid Apple Developer account and has not been tested.
- All data stays on the device. Uninstalling the app deletes it, so use **Export** now and then to keep
  a copy. Importing a CSV back into the app is not built yet.
- Export opens the system share sheet, which exists on Android and iOS but not in a desktop browser.
