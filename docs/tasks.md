# Frontend tasks

Web client for the API in `../E-Commerce-api`. One task per day. The code here is written by Claude; the backend is still written by the learner.

- **Stack:** Next.js (App Router), JavaScript only, Tailwind CSS. Changed from React + Vite on 2026-12-29, before F04.
- **Data flow:** pages are Server Components, and only the Next.js server calls the API (`src/lib/api.js`). The browser never calls it directly, so CORS is not involved.
- **Design:** a market. Every category is a "stall" with its own colour (`src/features/catalog/tones.js`), and product photos stand on those colours. Tokens are in `src/app/globals.css`.
- **UI language:** English. Money is shown in EGP (the API sends integer piasters). Dates are shown in Africa/Cairo time.
- **Rules:** no fake features (nothing that looks working but has no endpoint behind it). The server is the only source of prices and totals. Every page handles loading, empty and error states, and works on mobile.

## Part 1: can be built now

|     | ID   | Task                                                            | Backend it uses                                                                | Done when                                                                                                                                                         |
| --- | ---- | --------------------------------------------------------------- | ------------------------------------------------------------------------------ | ----------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| [x] | F01  | Project setup and design system                                 | `GET /health`                                                                  | Lint and build pass; design tokens and base components are visible on a `/styleguide` page; one API client handles the `{ success, data, meta }` shape and errors |
| [x] | F02  | Layout: header, search bar, category menu, footer, 404          | `GET /categories`                                                              | Every page shares the layout; the category menu shows real categories; search goes to `/products?q=`                                                              |
| [x] | F03  | Home page: hero, category tiles, new arrivals                   | `GET /categories`, `GET /products`                                             | Real data, streamed with skeletons                                                                                                                                |
| [x] | F04  | Product listing: search, filters, sort, pagination              | `GET /products`                                                                | Filter state lives in the URL, so refresh and back keep it                                                                                                        |
| [x] | F05  | Product page: gallery, variant picker, related products         | `GET /products/:slug`                                                          | Sold-out variants are marked; an unknown product gives a 404                                                                                                      |
| [x] | F06  | Register, login, logout, forgot and reset password, add to cart | `/auth/*`, `GET /users/me`, `POST /cart/...`                                   | Session survives a refresh; protected pages redirect to login; an expired token logs out; out-of-stock variants cannot be added                                   |
| [x] | F07  | Cart page                                                       | `/cart`                                                                        | Update, remove and clear work; unavailable lines are explained                                                                                                    |
| [x] | F08  | Account: profile, password, addresses                           | `/users/me`, `/users/me/addresses`                                             | Full address CRUD; field errors from the API appear under their fields                                                                                            |
| [x] | F09  | Checkout: address, quote, coupon, place order                   | `POST /checkout/quote`, `POST /orders`                                         | Sends `expectedTotal`; a changed total is shown to the customer before retrying                                                                                   |
| [ ] | F11a | Admin: categories, products, variants, inventory                | `/admin/categories`, `/admin/products`                                         | Visible to admin and catalog manager only                                                                                                                         |
| [ ] | F11b | Admin: coupons, shipping zones, staff, audit log                | `/admin/coupons`, `/admin/shipping-zones`, `/admin/users`, `/admin/audit-logs` | Visible to admin only                                                                                                                                             |

## Part 2: waiting for backend tasks

Do not start a task here until every task in "Unblocked by" is ticked in `../E-Commerce-api/docs/tasks/00-index.md`.

|     | ID  | Task                                                                 | Unblocked by                     | Done when                                                                          |
| --- | --- | -------------------------------------------------------------------- | -------------------------------- | ---------------------------------------------------------------------------------- |
| [ ] | F10 | My orders: history, detail, cancel                                   | P5-T02, P5-T04, P5-T05           | A customer sees only their own orders and can cancel a `pending` or `accepted` one |
| [ ] | F12 | Admin orders: queue, status changes, COD payment, staff cancellation | P6-T01 to P6-T04                 | Only allowed transitions are offered; order operator has access                    |
| [ ] | F13 | Return requests                                                      | P7-T04                           | Request from the order detail page; staff can see it                               |
| [ ] | F14 | Admin dashboard: sales summary and low stock                         | P7-T02, P7-T03                   | Real report data only                                                              |
| [ ] | F15 | Brands and subcategories                                             | P8-T01, P8-T02                   | Filters and menu include them                                                      |
| [ ] | F16 | Reviews and ratings                                                  | P8-T03                           | Stars on cards and product page                                                    |
| [ ] | F17 | Wishlist                                                             | P8-T04                           | Save and remove from card and product page                                         |
| [ ] | F18 | Final polish: accessibility, responsive pass, performance, README    | all the above that will be built | Keyboard use works; no console errors                                              |

## Notes per task

- **F03 / F05:** images are URL strings (no upload in the backend), so the demo data needs good image URLs.
- **F06:** the reset email contains a token, not a link to the site. The reset page asks the user to paste it.
- **F06:** the login token is kept in an `httpOnly` cookie set by the Next.js server, so browser scripts cannot read it.
- **F06:** the API limits login attempts per IP. The web server sends the customer's IP in `X-Forwarded-For`, and the backend reads it only when its `TRUST_PROXY` is `1`. In production, the proxy in front of the web server must overwrite that header, and the API must not be reachable directly, or anyone can fake an IP.
- **F06:** signing out deletes the cookie only. The API has no logout, so a copied token stays valid until it expires.
