# AradShop

Monorepo starter for a cross-platform online store, containing a web storefront (React + Vite) and a mobile client (Expo + React Native).

## Structure

- `apps/web` — Web storefront (`index.html`, `package.json`, `src/App.jsx`, `src/main.jsx`, `src/style.css`)
- `apps/mobile` — Mobile app (`App.js`, `app.json`, `package.json`)
- `LICENSE` — Project license

## Getting Started

Install dependencies and run each app separately:

### Web (`apps/web`)
```bash
cd apps/web
npm install
npm run dev
```

### Mobile (`apps/mobile`)
```bash
cd apps/mobile
npm install
npx expo start
```

## Roadmap

- [ ] Connect product catalog and cart state
- [ ] Add checkout flow and order summary
- [ ] Add screenshots and deployment instructions

## License

See [LICENSE](LICENSE).
