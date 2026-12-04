import { Routes, Route, RouterProvider, createBrowserRouter } from 'react-router-dom';
import { MainLayout } from '../layouts/MainLayout';
import { Home } from '../pages/Home';
import { CategoryProducts } from '../pages/CategoryProducts';
import { ProductDetails } from '../pages/ProductDetails';
import { SearchResults } from '../pages/SearchResults';
import { Cart } from '../pages/Cart';
import { Wishlist } from '../pages/Wishlist';
import { Checkout } from '../pages/Checkout';
import { OrderSuccess } from '../pages/OrderSuccess';
import { About } from '../pages/About';
import { Contact } from '../pages/Contact';
import { Login } from '../pages/account/Login';
import { NotFound } from '../pages/NotFound';
import { AdminPanel } from '../pages/admin/AdminPanel';

export const AppRoutes = () => {
  return (
    <Routes>
      <Route path="/admin" element={<AdminPanel />} />
      <Route
        path="/"
        element={
          <MainLayout>
            <Home />
          </MainLayout>
        }
      />

      <Route
        path="/women"
        element={
          <MainLayout>
            <CategoryProducts />
          </MainLayout>
        }
      />

      <Route
        path="/kids"
        element={
          <MainLayout>
            <CategoryProducts />
          </MainLayout>
        }
      />

      <Route
        path="/:category/:subcategory"
        element={
          <MainLayout>
            <CategoryProducts />
          </MainLayout>
        }
      />

      <Route
        path="/category/:category"
        element={
          <MainLayout>
            <CategoryProducts />
          </MainLayout>
        }
      />

      <Route
        path="/category/:category/:subcategory"
        element={
          <MainLayout>
            <CategoryProducts />
          </MainLayout>
        }
      />

      <Route
        path="/product/:slug"
        element={
          <MainLayout>
            <ProductDetails />
          </MainLayout>
        }
      />

      <Route
        path="/search"
        element={
          <MainLayout>
            <SearchResults />
          </MainLayout>
        }
      />

      <Route
        path="/new-arrivals"
        element={
          <MainLayout>
            <CategoryProducts />
          </MainLayout>
        }
      />

      <Route
        path="/offers"
        element={
          <MainLayout>
            <CategoryProducts />
          </MainLayout>
        }
      />

      <Route
        path="/cart"
        element={
          <MainLayout>
            <Cart />
          </MainLayout>
        }
      />

      <Route
        path="/wishlist"
        element={
          <MainLayout>
            <Wishlist />
          </MainLayout>
        }
      />

      <Route
        path="/checkout"
        element={
          <MainLayout>
            <Checkout />
          </MainLayout>
        }
      />

      <Route
        path="/order-success"
        element={
          <MainLayout>
            <OrderSuccess />
          </MainLayout>
        }
      />

      <Route
        path="/login"
        element={
          <MainLayout>
            <Login />
          </MainLayout>
        }
      />

      <Route
        path="/about"
        element={
          <MainLayout>
            <About />
          </MainLayout>
        }
      />

      <Route
        path="/contact"
        element={
          <MainLayout>
            <Contact />
          </MainLayout>
        }
      />

      <Route
        path="*"
        element={
          <MainLayout>
            <NotFound />
          </MainLayout>
        }
      />
    </Routes>
  );
};
