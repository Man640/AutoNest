
```
AutoNest
├─ Backend
│  ├─ .env
│  ├─ config
│  │  └─ db.js
│  ├─ controllers
│  │  ├─ authController.js
│  │  ├─ cartController.js
│  │  ├─ orderController.js
│  │  ├─ sparePartController.js
│  │  └─ vehicleController.js
│  ├─ middleware
│  │  └─ authMiddleware.js
│  ├─ models
│  │  ├─ Cart.js
│  │  ├─ Order.js
│  │  ├─ Payment.js
│  │  ├─ SpareParts.js
│  │  ├─ User.js
│  │  └─ Vehicle.js
│  ├─ package-lock.json
│  ├─ package.json
│  ├─ routes
│  │  ├─ authRoutes.js
│  │  ├─ cartRoutes.js
│  │  ├─ orderRoutes.js
│  │  ├─ sparePartsRoutes.js
│  │  └─ vehicleRoutes.js
│  ├─ server.js
│  └─ utils
│     └─ generateToken.js
└─ Frontend
   ├─ README.md
   ├─ eslint.config.js
   ├─ index.html
   ├─ package-lock.json
   ├─ package.json
   ├─ public
   │  ├─ favicon.svg
   │  └─ icons.svg
   ├─ src
   │  ├─ App.css
   │  ├─ App.jsx
   │  ├─ assets
   │  │  ├─ hero.png
   │  │  ├─ react.svg
   │  │  └─ vite.svg
   │  ├─ components
   │  │  └─ layout
   │  │     ├─ Footer.jsx
   │  │     └─ Navbar.jsx
   │  ├─ context
   │  │  ├─ AuthContext.jsx
   │  │  └─ CartContext.jsx
   │  ├─ index.css
   │  ├─ main.jsx
   │  ├─ pages
   │  │  ├─ admin
   │  │  │  ├─ AdminDashboard.jsx
   │  │  │  ├─ ManageOrders.jsx
   │  │  │  ├─ ManageParts.jsx
   │  │  │  ├─ ManageVehicles.jsx
   │  │  │  ├─ PartForm.jsx
   │  │  │  └─ VehicleForm.jsx
   │  │  ├─ customer
   │  │  │  ├─ CartPage.jsx
   │  │  │  ├─ CheckoutPage.jsx
   │  │  │  ├─ MyOrdersPage.jsx
   │  │  │  ├─ OrderDetailPage.jsx
   │  │  │  ├─ OrderSuccessPage.jsx
   │  │  │  └─ ProfilePage.jsx
   │  │  └─ public
   │  │     ├─ HomePage.jsx
   │  │     ├─ LoginPage.jsx
   │  │     ├─ PartDetailPage.jsx
   │  │     ├─ PartsPage.jsx
   │  │     ├─ RegisterPage.jsx
   │  │     ├─ VehicleDetailPage.jsx
   │  │     └─ VehiclesPage.jsx
   │  ├─ services
   │  │  └─ api.js
   │  ├─ styles
   │  │  ├─ Authform.css
   │  │  ├─ homepage.css
   │  │  ├─ navbar.css
   │  │  ├─ partspage.css
   │  │  └─ vehiclepage.css
   │  └─ utils
   │     └─ helpers.js
   └─ vite.config.js

```