# Mangalam - Fashion E-Commerce Frontend

A complete, responsive, premium fashion e-commerce website frontend built with React and Vite.

The storefront can also use the Express/MongoDB API in `../server` to publish products created in the admin panel.

## Features

✨ **Premium Fashion Experience**
- Modern, elegant UI with professional design
- Fully responsive across all devices
- Smooth animations and transitions
- High-quality product imagery

🛍️ **Complete Shopping Experience**
- Browse products by categories and subcategories
- Advanced filtering (price, size, color, fabric, discount)
- Multiple sorting options
- Product search functionality
- Product details with gallery and zoom
- Size and color selection

🛒 **Shopping Bag & Wishlist**
- Add/remove products from bag
- Update quantities
- Apply coupon codes (SAVE10, SAVE20)
- Persistent cart using LocalStorage
- Wishlist functionality
- Move products between bag and wishlist

💳 **Checkout**
- Delivery address form
- Payment method selection (Cash on Delivery, UPI, Card)
- Order summary with pricing
- Demo order placement
- Order confirmation page

🎨 **Design**
- Color Scheme: Green (#064E3B) & Gold (#D4AF37)
- White and off-white backgrounds
- Professional typography
- Minimal and clean layouts
- Hover effects and animations

📱 **Responsive Design**
- Mobile: 320px - 767px
- Tablet: 768px - 1023px
- Laptop: 1024px - 1439px
- Desktop: 1440px+

## Project Structure

```
src/
├── components/
│   ├── common/           # Reusable components
│   ├── layout/           # Header, Footer, Navigation
│   └── product/          # Product-related components
├── pages/                # Page components
├── context/              # React Context (Cart, Wishlist)
├── hooks/                # Custom hooks
├── data/                 # Product and configuration data
├── config/               # Site configuration
├── utils/                # Utility functions
├── layouts/              # Layout wrappers
├── routes/               # Routing configuration
├── styles/               # Global styles
└── App.jsx              # Main app component
```

## Tech Stack

- **Frontend Framework:** React 18
- **Build Tool:** Vite
- **Styling:** Tailwind CSS
- **Routing:** React Router DOM v6
- **Icons:** Lucide React
- **Animations:** Framer Motion
- **State Management:** React Context API
- **Storage:** LocalStorage
- **Backend:** Express and MongoDB with Mongoose
- **Image storage:** Cloudinary

## Setup Instructions

### Prerequisites
- Node.js 16+ and npm
- Git

### Storefront installation

1. **Navigate to project directory:**
```bash
cd client
```

2. **Install dependencies:**
```bash
npm install
```

3. **Start development server:**
```bash
npm run dev
```

The application will open at `http://localhost:5173`

### Admin API setup

The admin panel is available at `http://localhost:5173/admin`. Start the API and configure its secrets before signing in:

1. Install the server dependencies and create a local environment file:
```powershell
cd ..\server
npm install
Copy-Item .env.example .env
```
2. In `server/.env`, set a MongoDB connection string, your admin email, a strong `ADMIN_PASSWORD`, a random `JWT_SECRET` of at least 32 characters, and the Cloudinary credentials. Keep the password and Cloudinary secret in the server environment only; never commit them or put them in frontend variables.
3. Start the API in a server terminal:
```bash
npm run dev
```
4. In a separate terminal, start the storefront from `client` with `npm run dev`.

The Vite development proxy sends `/api` requests to `http://localhost:5000`. In production, serve the API at the same origin or set `VITE_API_URL` to the API's `/api` base URL.

### Production Build

```bash
npm run build
npm run preview
```

## Available Routes

### Shopping
- `/` - Home
- `/women`, `/new-arrivals` - Catalog categories
- `/category/:category` - Category products
- `/category/:category/:subcategory` - Subcategory products
- `/product/:slug` - Product details
- `/search` - Product search
- `/new-arrivals` - New arrival products
- `/offers` - Discounted products

### Shopping
- `/cart` - Shopping bag
- `/wishlist` - Wishlist
- `/checkout` - Checkout page
- `/order-success` - Order confirmation

### Account
- `/login` - Login/Registration (Demo)
- `/admin` - Secure product catalog administration

### Info
- `/about` - About Mangalam
- `/contact` - Contact information
- `*` - 404 Not Found

## Configuration

Edit `src/config/siteConfig.js` to customize:
- Shop name and branding
- Contact information
- Operating hours
- Social media links
- Color scheme

```javascript
export const siteConfig = {
  name: "Mangalam",
  email: "contact@mangalam.com",
  phone: "+91-9876543210",
  whatsapp: "+91-9876543210",
  address: "123 Fashion Street, New Delhi",
  // ... more config
};
```

## Product Data

The storefront reads its product catalog from the backend API. Product images are uploaded to Cloudinary through `/admin`; local demo products and product photos are not displayed. Each product includes:
- ID and slug
- Name, brand, category
- Pricing (original & selling)
- Available sizes and colors
- Product images
- Stock status
- Descriptions and care instructions

Add products from the admin panel after configuring MongoDB and Cloudinary.

## Features Details

### Shopping Bag
- LocalStorage persistence
- Quantity management
- Coupon code support (Demo: SAVE10, SAVE20)
- Shipping calculation
- Price summary

### Wishlist
- Add/remove products
- Persistent storage
- Quick add to bag
- Wishlist count in header

### Filtering & Sorting
- Price range filtering
- Size and color filtering
- Discount filtering
- Recommended sorting
- Price low-to-high / high-to-low
- Popularity sorting
- Highest discount sorting

### Responsive Mobile Menu
- Touch-friendly navigation
- Category expansion on mobile
- Quick links to important pages

## Catalog categories

The catalog contains women's products and a New Arrivals collection. Product photos shown in the storefront come from product uploads stored in Cloudinary.

## Styling

The project uses Tailwind CSS with custom extensions:
- Primary Color: `primary-500` (#064E3B)
- Secondary Color: `secondary-400` (#D4AF37)
- Light Background: `light-100` (#F8F8F5)
- Dark Text: `dark-50` (#1A1A1A)

Custom utilities available:
- `.btn-primary`, `.btn-secondary`, `.btn-outline`
- `.badge`, `.badge-new`, `.badge-sale`
- `.card` - Reusable card component
- `.container` - Max-width wrapper

## Important Notes

✅ **Store and admin boundaries**
- The product catalog is loaded from MongoDB through the API.
- Admin credentials, JWT signing key, MongoDB URI and Cloudinary keys are server-only environment variables.
- Checkout and customer sign-in remain demo features; payments are not processed.

✅ **Data Persistence**
- Cart and wishlist use LocalStorage
- Data persists across page refreshes
- Clear browser storage to reset

✅ **Demo Features**
- Login is demo only (no password storage)
- Checkout doesn't process real payments
- Order confirmation is local demo
- Coupon codes: SAVE10 (10% off), SAVE20 (20% off)

## Browser Support

- Chrome (Latest)
- Firefox (Latest)
- Safari (Latest)
- Edge (Latest)

## Performance

- Product images loaded from Cloudinary uploads
- Lazy loading for images
- Code splitting with Vite
- Fast build times with Vite
- Tailwind CSS minification

## Customization

### Change Brand Colors

Edit `tailwind.config.js`:
```javascript
colors: {
  primary: { 500: '#YOUR_COLOR' },
  secondary: { 400: '#YOUR_COLOR' },
}
```

### Add More Products

Add products from the `/admin` panel and upload their images to Cloudinary.

### Customize Business Info

Edit `src/config/siteConfig.js`:
```javascript
export const siteConfig = {
  name: "Your Store Name",
  email: "your@email.com",
  // ... more fields
};
```

## Troubleshooting

### Port Already in Use
```bash
npm run dev -- --port 3000
```

### Module Not Found
```bash
rm -rf node_modules package-lock.json
npm install
```

### Build Errors
```bash
npm run build
```

## Future Enhancements

Potential additions for future versions:
- Product editing and deletion
- Real payment gateway (Stripe, Razorpay)
- Order history & tracking
- Review and rating system
- Wishlist sharing
- Product comparison
- Advanced analytics
- Admin dashboard

## License

This project is created for demonstration purposes.

## Support

For issues or questions:
- 📧 Email: contact@mangalam.com
- 📱 Phone: +91-9876543210
- 💬 WhatsApp: +91-9876543210

---

**Made with ❤️ for fashion lovers**

Built with React, Vite, and Tailwind CSS | 2024 Mangalam
#   M a n g a l a m  
 