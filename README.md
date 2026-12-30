# TechDrop

A responsive tech e-commerce storefront built with **Next.js**, **React**, and **Tailwind CSS**.

## Features

- **Category Filtering & Search:** Filter products by category (including a dedicated **Wishlist** tab), search in real time, and sort by price.
- **Persistent Wishlist:** Save/remove favorites with heart SVG icons, live Navbar count (hidden when empty), clickable jump-to-wishlist filter, and `localStorage` persistence.
- **Stock-Aware Cart:** Add/remove items, enforce stock limits, persist cart state across reloads, and show a checkout confirmation.
- **Hydration-Safe State:** Uses an `isLoaded` guard to prevent React/Next.js hydration mismatches with `localStorage`.

## Tech Stack

- **Framework:** Next.js 16 (App Router, Turbopack)
- **UI:** React, Tailwind CSS, inline SVGs
- **State & Storage:** React `useState` / `useEffect` + browser `localStorage`

## Getting Started

```bash
# Install dependencies
npm install

# Run the development server
npm run dev

# Build for production
npm run build
