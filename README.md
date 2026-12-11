# ShopNest — React E-commerce Storefront

Responsive React storefront using the public Fake Store API.

## Features
- Product listing fetched from `https://fakestoreapi.com/products`.
- Search, category filtering and price sorting.
- Product detail route and custom 404 page.
- Cart with quantity controls, remove action, live badge and total.
- Cart persistence using localStorage.
- Loading and error states.

## Run locally
```bash
npm install
npm run dev
```
Open the localhost URL printed by Vite.

## Routes
- `/` — products
- `/product/:id` — product details
- `/cart` — shopping cart

## Technology
React, Vite, React Router, Context API, useState, useEffect, CSS, Fake Store API.

## Deployment
Build with `npm run build`, then deploy the `dist` folder to Vercel or Netlify. Configure SPA fallback/rewrite so React Router routes work on refresh.

## AI usage note
AI assistance was used for planning, code explanation/debugging and documentation. Review and understand all components before submission.

## Screenshots
Add desktop and mobile screenshots before submitting.
