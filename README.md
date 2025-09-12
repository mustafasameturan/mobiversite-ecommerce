# Mobiversite E-commerce Project ( [https://mobiversite.mustafasamet.me](https://mobiversite.mustafasamet.me) )

## Run the Project

1. **Install dependencies:**

```bash
npm install
```

2. **Start JSON Server (Port 3010):**

```bash
npm run json-server
```

3. **Start Next.js app (Port 3000):**

```bash
npm run dev
```

4. **Access the Project:**

* Live app: [https://mobiversite.mustafasamet.me](https://mobiversite.mustafasamet.me)
* Live JSON API: [https://mobiversite.server-mst.com.tr](https://mobiversite.server-mst.com.tr)
* Local app: [http://localhost:3000](http://localhost:3000)
* Local JSON API: [http://localhost:3010](http://localhost:3010)

## Design Decisions & Trade-offs

I built a simple and clean design.
To make the design smoother and more user-friendly, I used **react-hot-toast** for notifications.
I added **Lottie animations** for more interaction.
Besides the requirements, I added product filtering, search, and infinite scroll pagination on the products page.

## Explanations

#### Authentication Implementation

* When the user logs in, a JWT token is created and stored in a cookie.
* Next.js **middleware.js** checks the token on every request.
* Protected pages (/profile, /wishlist) redirect to login if the token is missing.
* User info is shared across the app with **AuthContext**.

#### State Management Implementation

* I used **React Context API** with 3 contexts: AuthContext, CartContext, WishlistContext.
* The cart is managed with **useReducer** for complex state logic.
* Cart data is saved to **localStorage** and restored after refresh.
* On login, the "remember me" option saves the user’s email in localStorage.
* Product filters update state immutably using spread, filter, and map.

#### API Communication Implementation

* All API requests are made with **Axios**.
* Base URL and defaults are managed in one place.
* Token is automatically added to the Authorization header.
* Server components read the token from cookies, client components from `document.cookie`.
* Error handling and response transformations are centralized.

## Extras

* User registration flow.
* "Remember me" feature.
* Product filtering, search, and pagination.
* Order creation simulation.
* Address management.