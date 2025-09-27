sbae-cosmetics/
├── backend/
│   ├── server.js              # Node.js + Express backend entry point
│   ├── config/
│   │   └── db.js              # Database connection (MySQL or MongoDB)
│   ├── models/
│   │   └── Order.js           # Order schema/model
│   ├── routes/
│   │   └── orders.js          # API routes (place order, fetch orders, verify payments)
│   ├── controllers/
│   │   └── orderController.js # Business logic for orders
│   ├── public/
│   │   └── uploads/           # (Optional) QR codes, receipts
│   └── package.json           # Dependencies for backend
│
├── frontend/
│   ├── index.html             # Landing page (Home + Products + Connect With Us)
│   ├── cart.html              # Cart + Checkout (GCash QR modal)
│   ├── admin.html             # Admin dashboard (view/manage orders)
│   ├── style.css              # Shared styles
│   ├── script.js              # Product listing + Add to cart logic
│   ├── cart.js                # Cart & Checkout functionality
│   ├── admin.js               # Admin dashboard logic (fetch/display orders)
│   ├── images/
│   │   ├── logo.png
│   │   ├── gcash-qr.png
│   │   ├── placeholder.png
│   │   ├── products/
│   │   │   ├── shade1.png
│   │   │   ├── shade2.png
│   │   │   └── shade3.png
│   └── icons/
│       ├── facebook.svg
│       ├── instagram.svg
│       ├── tiktok.svg
│
├── database/
│   └── schema.sql             # SQL file to create orders table
│
└── README.md                  # Documentation for setup
