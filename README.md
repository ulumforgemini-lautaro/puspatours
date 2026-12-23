# Puspa Tours — Landing Page (Svelte)

Landing page Svelte 5 + Vite + Tailwind CSS v3 untuk 9 paket wisata Jogja & sekitarnya dari Puspa Tours.

## Menjalankan

```bash
npm install
npm run dev    # Vite dev server -> http://localhost:5173
```

Perintah lain:

```bash
npm run build  # build produksi ke dist/
npm run preview # preview build produksi
npm test       # tes builder WhatsApp
```

## Struktur

| Path | Isi |
| --- | --- |
| `index.html` | Entry HTML (Vite) |
| `src/main.mjs` | Bootstrap aplikasi |
| `src/App.svelte` | Markup halaman (port dari lp-travel) |
| `src/app.css` | Tailwind + font-face |
| `src/appLogic.js` | Perilaku UI (menu, planner, toast, scroll spy, reveal, back-to-top) |
| `src/config.js` | Sumber tunggal `brandName` dan `whatsappNumber` |
| `src/whatsapp.js` | Builder tautan `wa.me` dan pesan planner |
| `public/assets` | Aset statis (gambar, font, favicon) |
| `tests/whatsapp.test.js` | Tes builder WhatsApp |