# Ironridge Arms (Demo Storefront)

A React + Vite practice project for full-stack learning. It is a demo catalogue with an enquiry form. No real sales, payments or products.

## Run it

```bash
npm install
npm run dev
```

Open http://localhost:5173 in Chrome.

## Folder structure

```
gunstore/
├── index.html
├── package.json
├── vite.config.js
├── public/
│   └── images/
│       ├── hero.jpg                     # photo on the right of the home banner
│       ├── ridgeback-9.jpg
│       ├── falcon-compact-380.jpg
│       ├── timberline-hunter-308.jpg
│       ├── prairie-lite-22-lr.jpg
│       ├── stormfront-12-pump.jpg
│       └── ironclad-over-under-20.jpg
└── src/
    ├── main.jsx          # entry point
    ├── App.jsx           # page layout, age gate, shared state
    ├── index.css         # global styles, variables, resets
    ├── App.css           # component styles
    ├── data/products.js  # demo products (INR prices, image paths)
    ├── utils/currency.js # formats numbers as Indian rupees
    └── components/
        ├── AgeGate.jsx
        ├── Navbar.jsx
        ├── Hero.jsx          # banner + quick category bar
        ├── Features.jsx
        ├── ProductList.jsx   # tabs, search, sort
        ├── ProductCard.jsx
        ├── ContactForm.jsx   # validated customer + query form
        └── Footer.jsx
```

## Next steps for full-stack practice

1. Build a backend (Node/Express or FastAPI) with `POST /api/enquiries` and `GET /api/products`.
2. Uncomment the `fetch` call in `ContactForm.jsx` and store enquiries in MongoDB or MySQL.
3. Replace `data/products.js` with a fetch from your API.
4. Add an admin login page to view enquiries.
