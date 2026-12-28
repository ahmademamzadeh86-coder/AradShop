# AradShop

A beginner-friendly starter project for a small online shop, with a web app (React + Vite) and a mobile app (Expo + React Native).

## What's included
- Product listing and search
- Product detail view (web)
- Add/remove items and quantity controls in a shopping cart
- Responsive web layout
- Basic mobile product list and cart counter
- Sample products stored locally (no backend or payments yet)

## Requirements
- Node.js 20 or newer
- npm
- For mobile: Expo Go on a phone, or an Android/iOS simulator

## Run the website
```bash
cd apps/web
npm install
npm run dev
```
Open the local URL printed by Vite.

## Run the mobile app
```bash
cd apps/mobile
npm install
npx expo start
```
Scan the QR code with Expo Go, or use a simulator.

## Next steps
1. Replace the sample products and branding.
2. Add a real backend and database before storing real customer data.
3. Add authentication and secure checkout only when ready.
4. Add tests, accessibility improvements, and deployment configuration.

This starter does not process payments and does not store customer information.
