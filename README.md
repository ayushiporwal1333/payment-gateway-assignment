# Payment Gateway UI

A mock payment gateway built with Next.js App Router, TypeScript, Tailwind CSS, and Zustand.

## Setup

```bash
npm install
npm run dev
```

Open http://localhost:3000

## Tech Decisions

**Zustand over Redux Toolkit**: This is a medium-sized app. Zustand required ~5 lines of store setup vs Redux's 30+. No Provider wrapper needed. The `persist` middleware handles localStorage automatically.

## Test Cards

- Any card starting with **4** = Visa
- Any card starting with **51-55** = Mastercard
- Any card starting with **34** or **37** = Amex (needs 4-digit CVV)

## What I'd Improve With More Time

- Add animation transitions between payment states
- Add receipt download (PDF)
- Add unit tests for validation utils
- Add dark mode
