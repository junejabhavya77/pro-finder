# AI Usage Log & Reflection — Pro Finder (Task 1)

**Author:** Bhavya Juneja  
**Project:** Pro Finder (Expo + React Native + TypeScript)

## Meaningful AI Uses

### 1. Strict Domain Modeling (`types/index.ts`)
* **Goal:** Define strict TypeScript interfaces for pros, service filters, booking inputs, validation errors, and confirmation summaries without using `any`.
* **What I used AI for:** Drafting union types (`ServiceType`, `SortOption`, `EventType`) and a fixed 6-element tuple type for the pro portfolio grid.
* **Verification:** Checked every field against the Task 1 spec (name, services, rating, price, 6 portfolio images, event type, date, start time, 1–12 hours, address, notes).

### 2. Generating 20 Mock Media Pros (`data/pros.json`)
* **Goal:** Create a realistic local JSON dataset of 20 fictional pros with diverse cities, services, prices, ratings, and 6 seeded placeholder portfolio images each.
* **What I used AI for:** Generating all 20 entries with deterministic `picsum.photos` seed URLs so images stay consistent across reloads.
* **Verification:** Verified all 4 service types (`photo`, `video`, `drone`, `reels`) are represented across the dataset and that every entry has exactly 6 portfolio URLs.

### 3. Pure Filtering, Sorting, and Form Validation (`utils/`)
* **Goal:** Keep business logic decoupled from React Native screens so components remain modular and easy to reason about.
* **What I used AI for:** Structuring `filterAndSortPros`, `validateBookingForm` (including calendar-valid `YYYY-MM-DD`, past-date checks, 24-hour `HH:mm`, and `1–12` integer hours), and `createBookingConfirmation`.
* **Verification:** Traced edge cases like `2027-02-30` (caught by comparing parsed year/month/day back to input) and non-integer hours.

### 4. Reusable Component Kit & Design Tokens (`constants/theme.ts`, `components/`)
* **Goal:** Avoid inline colors and keep every screen file under ~200 lines while meeting accessible touch target sizing (48dp) and all required UI states.
* **What I used AI for:** Extracting centralized tokens and splitting UI into `StateView`, `SearchFilterBar`, `ProCard`, `PortfolioGrid`, and `FormField`.
* **Verification:** Checked accessibility labels/roles on interactive controls and ensured `StateView` explicitly covers loading, empty (`"No pros match"`), and error states.

### 5. Rejected / Fixed AI Output — Type-Safe JSON Loading (`data/index.ts`)
* **Initial AI output:** Suggested casting the imported JSON directly with `rawPros as Pro[]` and skipping runtime validation of the 6-image tuple.
* **Why I rejected/fixed it:** Direct `as Pro[]` assertions hide typos in JSON service names or missing portfolio URLs until runtime. I replaced the cast with a `ServiceType` type guard (`isServiceType`) and a `toPortfolioTuple` helper that guarantees all 6 image URLs exist before building `ALL_PROS`.

### 6. Rejected / Fixed AI Output — Default `app.json` Asset References
* **Initial AI output:** Standard Expo templates reference `./assets/icon.png` and `./assets/splash.png` in `app.json`.
* **Why I rejected/fixed it:** Because no local PNG assets were committed yet, keeping those paths causes Metro/Expo startup errors. I removed the unused image paths so the app boots immediately after `pnpm install`.

## Reflection

* **State Flow:** `usePros` manages the dataset, loading/error flags, search query, service filter, and sort option on the Pro List screen (`app/index.tsx`). Tapping a `ProCard` passes only the `id` route param to `app/pro/[id].tsx`, which resolves the pro and passes `proId` to `app/booking/[proId].tsx`. The booking form holds local controlled state plus inline `BookingFormErrors`, blocks submission when `hasBookingFormErrors` is true, and routes the validated summary to `app/confirmation.tsx` via `router.replace` so going back does not resubmit the form.
* **Key Takeaway:** Keeping types, pure utils, custom hooks, and small UI components separated made every screen clean, predictable, and easy to type-check in strict mode.
