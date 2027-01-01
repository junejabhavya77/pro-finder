# Pro Finder (Pravah Frontend — Task 1)
**Live Web Demo:** https://pro-finder-kappa.vercel.app/

A cross-platform **Expo (React Native + TypeScript)** mini-app where customers browse media professionals, inspect portfolios, and submit mock booking requests using a local dataset of 20 pros.

## Features

* **Four Core Screens:**
  * **Pro List:** Browse 20 media professionals loaded from local mock JSON data.
  * **Pro Detail:** Full pro profile with a 6-image portfolio grid (placeholder images).
  * **Booking Request Form:** Controlled form with inline validation for event type, date, start time, hours (`1–12`), address, and notes.
  * **Request Confirmation:** Summary confirmation screen displaying submitted booking details.
* **Search, Filter & Sort:** Real-time search by name, service filtering (`photo`, `video`, `drone`, `reels`), and sorting by rating or hourly price.
* **UI States:** Dedicated loading, empty (`"No pros match"`), and error states.
* **Navigation:** Screen navigation powered by Expo Router / React Navigation.
* **Code Quality:** TypeScript strict mode enabled (`no any`) with modular components kept under ~200 lines per file.
* **Cross-Platform:** Runs on both **Android** (Expo Go / emulator) and **Web**.

## Tech Stack

* **Framework:** Expo (React Native)
* **Language:** TypeScript (strict mode)
* **Navigation:** Expo Router / React Navigation
* **Data:** Local JSON mock dataset (20 pros)

## Quick Start

```bash
# 1. Install dependencies
pnpm install

# 2. Start the Expo dev server
pnpm start
```

### Run on Specific Platforms

```bash
# Run on Android (emulator or Expo Go)
pnpm android

# Run on Web
pnpm web
```

### Type Check

```bash
pnpm tsc --noEmit
```

## Project Structure

```text
├── app/               # Screens & navigation routes (Pro List, Pro Detail, Booking Form, Confirmation)
├── components/        # Reusable UI components (cards, filters, portfolio grid, state views)
├── data/              # Local JSON dataset of 20 mock media pros
├── types/             # Strict TypeScript interfaces (Pro, BookingRequest, ServiceType)
└── docs/ai-logs/      # AI usage log & reflection
```
