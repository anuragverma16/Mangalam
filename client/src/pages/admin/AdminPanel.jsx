import { useCallback, useEffect, useMemo, useState } from 'react';
import {
  ArrowUpRight,
  CheckCircle2,
  ImagePlus,
  LogOut,
  Mail,
  Package,
  Pencil,
  Plus,
  Search,
  ShieldCheck,
  ShoppingBag,
  Trash2,
  X,
} from 'lucide-react';
import { Link } from 'react-router-dom';
import { siteConfig } from '../../config/siteConfig';
import { useProducts } from '../../context/ProductsContext';
import { apiRequest } from '../../services/api';
import { SafeImage } from '../../components/common/SafeImage';
import './AdminPanel.css';

const TOKEN_KEY = 'mangalam_admin_token';
const MAX_IMAGE_SIZE = 5 * 1024 * 1024;
const currency = new Intl.NumberFormat('en-IN', {
  style: 'currency',
  currency: 'INR',
  maximumFractionDigits: 0,
});

const initialProduct = {
  name: '',
  category: 'women',
  subcategory: '',
  sellingPrice: '',
  originalPrice: '',
  stock: '1',
  description: '',
  fabric: '',
  washCare: '',
  sizes: 'S, M, L, XL',
  colors: '',
  isNewArrival: true,
  isBestSeller: false,
  isFeatured: true,
};

const StatCard = ({ icon: Icon, label, value, detail }) => (
  <div className="admin-card rounded-2xl border border-[#eeeae2] bg-white p-5 shadow-sm transition-shadow">
    <div className="flex items-start justify-between gap-3">
      <div>
        <p className="text-sm text-[#74796f]">{label}</p>
        <p className="mt-2 text-2xl font-semibold text-[#20251f]">{value}</p>
        <p className="mt-1 text-xs text-[#8b9087]">{detail}</p>
      </div>
      <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#edf4ef] text-[#064e3b]">
        <Icon size={19} />
      </span>
    </div>
  </div>
);

export const AdminPanel = () => {
  const [token, setToken] = useState(() => sessionStorage.getItem(TOKEN_KEY) || '');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [products, setProducts] = useState([]);
  const [messages, setMessages] = useState([]);
  const [selectedSection, setSelectedSection] = useState('products');
  const [query, setQuery] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [isMessagesLoading, setIsMessagesLoading] = useState(false);
  const [isLoginPending, setIsLoginPending] = useState(false);
  const [isSaving, setIsSaving] = useState(false);
  const [isFormOpen, setIsFormOpen] = useState(false);
  const [editingProduct, setEditingProduct] = useState(null);
  const [deletingProductId, setDeletingProductId] = useState('');
  const [form, setForm] = useState(initialProduct);
  const [images, setImages] = useState([]);
  const [error, setError] = useState('');
  const [notice, setNotice] = useState('');
  const { refreshProducts: refreshStorefrontProducts } = useProducts();
  const imagePreviews = useMemo(
    () => images.map((image) => URL.createObjectURL(image)),
    [images]
  );

  const loadProducts = useCallback(async () => {
    if (!token) return;
    setIsLoading(true);
    setError('');
    try {
      const result = await apiRequest('/admin/products', { token });
      setProducts(result.products);
    } catch (requestError) {
      setError(requestError.message);
    } finally {
      setIsLoading(false);
    }
  }, [token]);

  const loadMessages = useCallback(async () => {
    if (!token) return;
    setIsMessagesLoading(true);
    setError('');
    try {
      const result = await apiRequest('/admin/messages', { token });
      setMessages(result.messages);
    } catch (requestError) {
      setError(requestError.message);
    } finally {
      setIsMessagesLoading(false);
    }
  }, [token]);

  useEffect(() => {
    loadProducts();
  }, [loadProducts]);

  useEffect(() => {
    if (selectedSection === 'messages') loadMessages();
  }, [loadMessages, selectedSection]);

  useEffect(() => () => imagePreviews.forEach((url) => URL.revokeObjectURL(url)), [imagePreviews]);

  const filteredProducts = useMemo(() => {
    const normalizedQuery = query.trim().toLowerCase();
    if (!normalizedQuery) return products;
    return products.filter((product) =>
      [product.name, product.category, product.subcategory]
        .filter(Boolean)
        .some((value) => value.toLowerCase().includes(normalizedQuery))
    );
  }, [products, query]);

  const handleLogin = async (event) => {
    event.preventDefault();
    setIsLoginPending(true);
    setError('');
    try {
      const result = await apiRequest('/admin/login', {
        method: 'POST',
        body: JSON.stringify({ email, password }),
      });
      sessionStorage.setItem(TOKEN_KEY, result.token);
      setToken(result.token);
      setPassword('');
    } catch (requestError) {
      setError(requestError.message);
    } finally {
      setIsLoginPending(false);
    }
  };

  const handleLogout = () => {
    sessionStorage.removeItem(TOKEN_KEY);
    setToken('');
    setProducts([]);
    setMessages([]);
    setError('');
    setNotice('');
  };

  const handleImageChange = (event) => {
    const selectedImages = Array.from(event.target.files || []);
    if (selectedImages.length > 5) {
      setError('Choose up to 5 product images.');
      event.target.value = '';
      return;
    }
    if (selectedImages.some((image) => !image.type.startsWith('image/'))) {
      setError('Only image files can be uploaded.');
      event.target.value = '';
      return;
    }
    if (selectedImages.some((image) => image.size > MAX_IMAGE_SIZE)) {
      setError('Each image must be 5 MB or smaller.');
      event.target.value = '';
      return;
    }
    setError('');
    setImages(selectedImages);
  };

  const handleEditProduct = (product) => {
    setEditingProduct(product);
    setForm({
      name: product.name,
      category: product.category,
      subcategory: product.subcategory || '',
      sellingPrice: String(product.sellingPrice),
      originalPrice: String(product.originalPrice),
      stock: String(product.stock),
      description: product.description,
      fabric: product.fabric || '',
      washCare: product.washCare || '',
      sizes: (product.sizes || []).join(', '),
      colors: (product.colors || []).join(', '),
      isNewArrival: Boolean(product.isNewArrival),
      isBestSeller: Boolean(product.isBestSeller),
      isFeatured: Boolean(product.isFeatured),
    });
    setImages([]);
    setError('');
    setNotice('');
    setIsFormOpen(true);
  };

  const handleDeleteProduct = async (product) => {
    if (!window.confirm(`Delete "${product.name}" from the catalog?`)) return;

    const productId = product.id || product._id;
    setDeletingProductId(productId);
    setError('');
    setNotice('');
    try {
      const result = await apiRequest(`/admin/products/${productId}`, {
        method: 'DELETE',
        token,
      });
      setProducts((currentProducts) =>
        currentProducts.filter((item) => (item.id || item._id) !== productId)
      );
      setNotice(result.warning || `${product.name} was deleted from the catalog.`);
      await refreshStorefrontProducts();
    } catch (requestError) {
      setError(requestError.message);
    } finally {
      setDeletingProductId('');
    }
  };

  const handleProductSubmit = async (event) => {
    event.preventDefault();
    setError('');
    setNotice('');
    if (!editingProduct && images.length === 0) {
      setError('Add at least one product image.');
      return;
    }
    if (Number(form.originalPrice) < Number(form.sellingPrice)) {
      setError('The MRP must be equal to or higher than the selling price.');
      return;
    }

    const body = new FormData();
    Object.entries(form).forEach(([key, value]) => {
      body.append(key, String(value));
    });
    images.forEach((image) => body.append('images', image));

    setIsSaving(true);
    try {
      const productId = editingProduct?.id || editingProduct?._id;
      const result = await apiRequest(
        editingProduct ? `/admin/products/${productId}` : '/admin/products',
        {
        method: editingProduct ? 'PUT' : 'POST',
        token,
        body,
        }
      );
      setProducts((currentProducts) => (
        editingProduct
          ? currentProducts.map((product) =>
            (product.id || product._id) === productId ? result.product : product
          )
          : [result.product, ...currentProducts]
      ));
      setForm(initialProduct);
      setImages([]);
      setEditingProduct(null);
      setIsFormOpen(false);
      setNotice(result.warning || (
        editingProduct
          ? `${result.product.name} was updated in the catalog.`
          : `${result.product.name} was added to the catalog.`
      ));
      await refreshStorefrontProducts();
    } catch (requestError) {
      setError(requestError.message);
    } finally {
      setIsSaving(false);
    }
  };

  if (!token) {
    return (
      <main className="admin-theme min-h-screen p-4 sm:p-8">
        <div className="mx-auto grid min-h-[min(760px,calc(100vh-4rem))] max-w-6xl overflow-hidden rounded-[2rem] bg-white shadow-xl lg:grid-cols-[1.05fr_.95fr]">
          <section className="relative flex min-h-64 flex-col justify-between overflow-hidden bg-[#073c30] p-7 text-white sm:p-10 lg:p-12">
            <div className="absolute -right-20 -top-20 h-72 w-72 rounded-full border border-white/10" />
            <div className="absolute -bottom-36 -left-20 h-96 w-96 rounded-full border border-[#d4af37]/25" />
            <Link to="/" className="relative z-10 inline-flex w-fit items-center gap-3">
              <img src={siteConfig.logo} alt="Mangalam" className="h-12 w-auto rounded bg-white p-1.5" />
              <span className="text-sm font-medium tracking-wide text-white/80">Store administration</span>
            </Link>
            <div className="relative z-10 mt-12 max-w-lg">
              <p className="mb-3 text-xs font-semibold uppercase tracking-[.24em] text-[#e6c879]">
                Mangalam collection
              </p>
              <h1 className="font-display text-3xl font-semibold leading-tight text-white sm:text-4xl">
                Your catalog, beautifully in order.
              </h1>
              <p className="mt-4 max-w-md text-sm leading-6 text-white/70">
                Sign in to manage products, pricing and the images customers see in your store.
              </p>
            </div>
            <p className="relative z-10 mt-12 text-xs text-white/50">Secure administrator access</p>
          </section>

          <section className="flex items-center justify-center p-6 sm:p-10 lg:p-14">
            <form onSubmit={handleLogin} className="w-full max-w-md">
              <div className="mb-8 flex h-12 w-12 items-center justify-center rounded-2xl bg-[#edf4ef] text-[#064e3b]">
                <ShieldCheck size={23} />
              </div>
              <p className="text-xs font-semibold uppercase tracking-[.2em] text-[#8c7950]">Admin portal</p>
              <h2 className="mt-2 font-display text-3xl font-semibold text-[#20251f]">Welcome back</h2>
              <p className="mt-2 text-sm text-[#74796f]">Enter your administrator email and password.</p>

              {error && (
                <p role="alert" className="mt-6 rounded-xl border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-700">
                  {error}
                </p>
              )}

              <label className="mt-7 block text-sm font-medium text-[#343a34]" htmlFor="admin-email">
                Admin email
              </label>
              <input
                id="admin-email"
                type="email"
                autoComplete="email"
                required
                value={email}
                onChange={(event) => setEmail(event.target.value)}
                className="mt-2 h-12 w-full rounded-xl border border-[#e5e3dc] bg-white px-4 text-sm outline-none transition focus:border-[#064e3b] focus:ring-4 focus:ring-[#064e3b]/10"
                placeholder="admin@example.com"
              />
              <label className="mt-5 block text-sm font-medium text-[#343a34]" htmlFor="admin-password">
                Password
              </label>
              <input
                id="admin-password"
                type="password"
                autoComplete="current-password"
                required
                value={password}
                onChange={(event) => setPassword(event.target.value)}
                className="mt-2 h-12 w-full rounded-xl border border-[#e5e3dc] bg-white px-4 text-sm outline-none transition focus:border-[#064e3b] focus:ring-4 focus:ring-[#064e3b]/10"
                placeholder="Enter your password"
              />
              <button
                type="submit"
                disabled={isLoginPending}
                className="mt-7 inline-flex h-12 w-full items-center justify-center rounded-xl bg-[#064e3b] px-5 text-sm font-semibold text-white transition hover:bg-[#043d2e] disabled:cursor-wait disabled:opacity-70"
              >
                {isLoginPending ? 'Signing in…' : 'Sign in to admin'}
              </button>
              <Link to="/" className="mt-6 inline-flex items-center gap-2 text-sm font-medium text-[#064e3b] hover:underline">
                <ArrowUpRight size={16} /> Return to the store
              </Link>
            </form>
          </section>
        </div>
      </main>
    );
  }

  const stockCount = products.reduce((total, product) => total + Number(product.stock || 0), 0);
  const discountedCount = products.filter((product) => product.originalPrice > product.sellingPrice).length;

  return (
    <div className="admin-theme min-h-screen lg:pl-64">
      <aside className="admin-sidebar fixed inset-y-0 left-0 z-20 hidden w-64 flex-col border-r border-[#e9e7df] bg-white px-6 py-7 lg:flex">
        <Link to="/" className="flex items-center gap-3">
          <img src={siteConfig.logo} alt="Mangalam" className="admin-sidebar-brand h-11 w-auto" />
          <span className="text-[10px] font-semibold uppercase tracking-[.16em] text-white/75">Admin</span>
        </Link>
        <div className="mt-12">
          <p className="admin-sidebar-label px-3 text-[10px] font-semibold uppercase tracking-[.2em]">Workspace</p>
          <nav className="mt-3 space-y-1">
            <button
              type="button"
              onClick={() => setSelectedSection('products')}
              className={`flex w-full items-center gap-3 rounded-xl px-3 py-3 text-left text-sm font-semibold ${selectedSection === 'products' ? 'admin-sidebar-active' : 'admin-sidebar-link'}`}
            >
              <Package size={18} /> Product catalog
            </button>
            <button
              type="button"
              onClick={() => setSelectedSection('messages')}
              className={`flex w-full items-center justify-between rounded-xl px-3 py-3 text-left text-sm font-semibold ${selectedSection === 'messages' ? 'admin-sidebar-active' : 'admin-sidebar-link'}`}
            >
              <span className="flex items-center gap-3"><Mail size={18} /> Contact messages</span>
              {messages.some((message) => message.status === 'new') && (
                <span className="rounded-full bg-[#d4af37] px-2 py-0.5 text-[10px] font-bold text-[#183b2e]">
                  {messages.filter((message) => message.status === 'new').length}
                </span>
              )}
            </button>
          </nav>
        </div>
        <div className="mt-auto space-y-3">
          <Link to="/" className="admin-sidebar-link flex items-center gap-2 rounded-xl px-3 py-2 text-sm">
            <ArrowUpRight size={16} /> View storefront
          </Link>
          <button onClick={handleLogout} className="admin-sidebar-link admin-sidebar-link-danger flex w-full items-center gap-2 rounded-xl px-3 py-3 text-sm font-medium">
            <LogOut size={17} /> Sign out
          </button>
        </div>
      </aside>

      <header className="admin-topbar sticky top-0 z-10 flex h-[72px] items-center justify-between border-b border-[#e9e7df] bg-white/95 px-4 backdrop-blur sm:px-8">
        <div className="flex items-center gap-3 lg:hidden">
          <img src={siteConfig.logo} alt="Mangalam" className="h-9 w-auto" />
          <span className="text-xs font-semibold uppercase tracking-wider text-[#787d74]">Admin</span>
        </div>
        <p className="hidden text-sm font-medium text-[#656b62] lg:block">
          {selectedSection === 'products' ? 'Catalog overview' : 'Customer messages'}
        </p>
        <div className="ml-auto flex items-center gap-3">
          <span className="hidden text-xs text-[#74796f] sm:inline">Signed in as admin</span>
          <button onClick={handleLogout} className="inline-flex items-center gap-2 rounded-lg border border-[#e6e3db] px-3 py-2 text-xs font-semibold text-[#4c554d] hover:bg-[#f7f7f2] lg:hidden" aria-label="Sign out">
            <LogOut size={15} /> Sign out
          </button>
          <span className="flex h-9 w-9 items-center justify-center rounded-full bg-[#073c30] text-sm font-semibold text-white">M</span>
        </div>
      </header>

      <main className="mx-auto max-w-7xl px-4 py-7 sm:px-8 sm:py-10">
        <div className="mb-7 flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
          <div>
            <p className="text-xs font-semibold uppercase tracking-[.2em] text-[#9a7c31]">Store management</p>
            <h1 className="mt-2 font-display text-3xl font-semibold text-[#20251f]">
              {selectedSection === 'products' ? 'Product catalog' : 'Contact messages'}
            </h1>
            <p className="mt-2 text-sm text-[#74796f]">
              {selectedSection === 'products'
                ? 'Add items and keep your live storefront up to date.'
                : 'Messages submitted through the storefront contact form.'}
            </p>
          </div>
          {selectedSection === 'products' ? (
            <button
              onClick={() => {
                setError('');
                setEditingProduct(null);
                setForm(initialProduct);
                setImages([]);
                setIsFormOpen(true);
              }}
              className="inline-flex h-11 items-center justify-center gap-2 rounded-xl bg-[#064e3b] px-5 text-sm font-semibold text-white shadow-sm transition hover:bg-[#043d2e]"
            >
              <Plus size={18} /> Add product
            </button>
          ) : (
            <button
              type="button"
              onClick={loadMessages}
              disabled={isMessagesLoading}
              className="inline-flex h-11 items-center justify-center gap-2 rounded-xl border border-[#dfe6df] bg-white px-5 text-sm font-semibold text-[#344a3a] transition hover:bg-[#f7f9f7] disabled:opacity-60"
            >
              {isMessagesLoading ? 'Refreshing…' : 'Refresh messages'}
            </button>
          )}
        </div>

        {error && (
          <div role="alert" className="mb-5 flex items-start justify-between gap-4 rounded-xl border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-700">
            <span>{error}</span>
            <button onClick={() => setError('')} aria-label="Dismiss error"><X size={17} /></button>
          </div>
        )}
        {notice && (
          <div role="status" className="mb-5 flex items-center gap-2 rounded-xl border border-emerald-200 bg-emerald-50 px-4 py-3 text-sm text-emerald-800">
            <CheckCircle2 size={17} /> {notice}
            <button onClick={() => setNotice('')} className="ml-auto" aria-label="Dismiss message"><X size={17} /></button>
          </div>
        )}

        {selectedSection === 'products' && <div className="mb-7 grid gap-4 sm:grid-cols-2 xl:grid-cols-3">
          <StatCard icon={ShoppingBag} label="Products" value={products.length} detail="Items in your catalog" />
          <StatCard icon={Package} label="Units in stock" value={stockCount} detail="Across all products" />
          <StatCard icon={CheckCircle2} label="On offer" value={discountedCount} detail="Products with a reduced price" />
        </div>}

        {selectedSection === 'products' ? <section className="admin-card overflow-hidden rounded-2xl border border-[#eeeae2] bg-white shadow-sm">
          <div className="flex flex-col gap-4 border-b border-[#f0eee8] p-5 sm:flex-row sm:items-center sm:justify-between sm:px-6">
            <div>
              <h2 className="font-display text-xl font-semibold">All products</h2>
              <p className="mt-1 text-xs text-[#858a81]">Products added here are published to the shop.</p>
            </div>
            <label className="flex h-10 w-full items-center gap-2 rounded-xl border border-[#e9e6df] px-3 text-[#81867d] sm:max-w-xs">
              <Search size={16} />
              <input
                value={query}
                onChange={(event) => setQuery(event.target.value)}
                placeholder="Search products"
                aria-label="Search products"
                className="min-w-0 flex-1 bg-transparent text-sm text-[#20251f] outline-none placeholder:text-[#9a9e96]"
              />
            </label>
          </div>

          <div className="overflow-x-auto">
            <table className="w-full min-w-[860px] text-left">
              <thead className="admin-table bg-[#faf9f6] text-[10px] font-semibold uppercase tracking-[.15em] text-[#83877f]">
                <tr>
                  <th className="px-6 py-3">Product</th>
                  <th className="px-4 py-3">Category</th>
                  <th className="px-4 py-3">Price</th>
                  <th className="px-4 py-3">Stock</th>
                  <th className="px-6 py-3 text-right">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#f1efe9]">
                {isLoading ? (
                  <tr><td colSpan="6" className="px-6 py-12 text-center text-sm text-[#74796f]">Loading products…</td></tr>
                ) : filteredProducts.length === 0 ? (
                  <tr>
                    <td colSpan="6" className="px-6 py-14 text-center">
                      <Package className="mx-auto text-[#a6aaa2]" size={28} />
                      <p className="mt-3 text-sm font-medium text-[#454b43]">{query ? 'No matching products' : 'No products yet'}</p>
                      <p className="mt-1 text-xs text-[#858a81]">{query ? 'Try another search.' : 'Add your first product to start building the catalog.'}</p>
                    </td>
                  </tr>
                ) : filteredProducts.map((product) => (
                  <tr key={product.id || product._id} className="transition hover:bg-[#fdfcf9]">
                    <td className="px-6 py-4">
                      <div className="flex items-center gap-3">
                        <SafeImage src={product.images?.[0]} alt="" className="h-12 w-10 rounded-lg bg-[#f1efe9] object-cover" />
                        <div>
                          <p className="max-w-xs truncate text-sm font-semibold text-[#30362f]">{product.name}</p>
                          <p className="mt-1 text-xs text-[#858a81]">{product.slug}</p>
                        </div>
                      </div>
                    </td>
                    <td className="px-4 py-4 text-sm capitalize text-[#596057]">{product.category}{product.subcategory ? ` · ${product.subcategory.replaceAll('-', ' ')}` : ''}</td>
                    <td className="px-4 py-4">
                      <p className="text-sm font-semibold text-[#30362f]">{currency.format(product.sellingPrice)}</p>
                      {product.originalPrice > product.sellingPrice && <p className="mt-1 text-xs text-[#90948c] line-through">{currency.format(product.originalPrice)}</p>}
                    </td>
                    <td className="px-4 py-4 text-sm text-[#596057]">{product.stock} units</td>
                    <td className="px-6 py-4">
                      <div className="flex items-center justify-end gap-2">
                        <span className="mr-2 inline-flex rounded-full bg-[#edf4ef] px-2.5 py-1 text-[10px] font-semibold uppercase tracking-wide text-[#064e3b]">Live</span>
                        <button
                          type="button"
                          onClick={() => handleEditProduct(product)}
                          aria-label={`Edit ${product.name}`}
                          title="Edit product"
                          className="inline-flex h-9 w-9 items-center justify-center rounded-lg border border-[#dfe6df] text-[#315642] transition hover:border-[#064e3b] hover:bg-[#edf4ef]"
                        >
                          <Pencil size={15} />
                        </button>
                        <button
                          type="button"
                          onClick={() => handleDeleteProduct(product)}
                          disabled={deletingProductId === (product.id || product._id)}
                          aria-label={`Delete ${product.name}`}
                          title="Delete product"
                          className="inline-flex h-9 w-9 items-center justify-center rounded-lg border border-[#f0d9d4] text-[#9c3d2c] transition hover:bg-[#fbf0ed] disabled:cursor-wait disabled:opacity-50"
                        >
                          <Trash2 size={15} />
                        </button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <div className="border-t border-[#f0eee8] px-6 py-3 text-xs text-[#858a81]">
            Showing {filteredProducts.length} of {products.length} products
          </div>
        </section> : (
          <section className="space-y-4">
            {isMessagesLoading ? (
              <div className="admin-card rounded-2xl border border-[#eeeae2] bg-white px-6 py-14 text-center text-sm text-[#74796f]">
                Loading contact messages…
              </div>
            ) : messages.length === 0 ? (
              <div className="admin-card rounded-2xl border border-[#eeeae2] bg-white px-6 py-16 text-center shadow-sm">
                <Mail className="mx-auto text-[#8b978d]" size={30} />
                <h2 className="mt-4 font-display text-xl font-semibold text-[#30362f]">No messages yet</h2>
                <p className="mt-2 text-sm text-[#74796f]">Messages will appear here after someone submits the contact form.</p>
              </div>
            ) : messages.map((message) => (
              <article key={message._id || message.id} className="admin-card rounded-2xl border border-[#eeeae2] bg-white p-5 shadow-sm sm:p-6">
                <div className="flex flex-col justify-between gap-3 sm:flex-row sm:items-start">
                  <div className="min-w-0">
                    <div className="flex flex-wrap items-center gap-2">
                      <h2 className="font-semibold text-[#30362f]">{message.name}</h2>
                      {message.status === 'new' && (
                        <span className="rounded-full bg-[#edf4ef] px-2.5 py-1 text-[10px] font-semibold uppercase tracking-wide text-[#064e3b]">New</span>
                      )}
                    </div>
                    <a href={`mailto:${message.email}`} className="mt-1 inline-block text-sm text-[#276344] hover:underline">{message.email}</a>
                  </div>
                  <time className="shrink-0 text-xs text-[#74796f]" dateTime={message.createdAt}>
                    {new Intl.DateTimeFormat('en-IN', {
                      dateStyle: 'medium',
                      timeStyle: 'short',
                    }).format(new Date(message.createdAt))}
                  </time>
                </div>
                <p className="mt-4 whitespace-pre-wrap border-t border-[#f0eee8] pt-4 text-sm leading-5 text-[#454b43]">{message.message}</p>
              </article>
            ))}
            {messages.length > 0 && (
              <p className="px-1 text-xs text-[#74796f]">Showing the latest {messages.length} messages.</p>
            )}
          </section>
        )}
      </main>

      {isFormOpen && (
        <div className="fixed inset-0 z-40 flex items-end justify-center bg-[#16231d]/45 p-0 backdrop-blur-sm sm:items-center sm:p-5" onMouseDown={(event) => {
          if (event.target === event.currentTarget && !isSaving) setIsFormOpen(false);
        }}>
          <section role="dialog" aria-modal="true" aria-labelledby="add-product-title" className="admin-dialog max-h-[94vh] w-full max-w-3xl overflow-y-auto rounded-t-2xl bg-white shadow-2xl sm:rounded-2xl">
            <div className="sticky top-0 z-10 flex items-start justify-between border-b border-[#eeeae2] bg-white/95 px-5 py-4 backdrop-blur sm:px-7">
              <div>
                <p className="text-[10px] font-semibold uppercase tracking-[.18em] text-[#9a7c31]">Catalog item</p>
                <h2 id="add-product-title" className="mt-1 font-display text-2xl font-semibold">
                  {editingProduct ? 'Edit product' : 'Add a product'}
                </h2>
              </div>
              <button type="button" onClick={() => setIsFormOpen(false)} disabled={isSaving} aria-label="Close form" className="rounded-full p-2 text-[#697067] hover:bg-[#f3f2ed] disabled:opacity-50">
                <X size={20} />
              </button>
            </div>

            <form onSubmit={handleProductSubmit} className="space-y-6 p-5 sm:p-7">
              {error && (
                <p role="alert" className="rounded-xl border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-700">
                  {error}
                </p>
              )}
              <div>
                <label htmlFor="product-images" className="mb-2 block text-sm font-medium text-[#343a34]">
                  Product images {!editingProduct && <span className="text-red-600">*</span>}
                </label>
                <label htmlFor="product-images" className="flex min-h-32 cursor-pointer flex-col items-center justify-center rounded-xl border border-dashed border-[#c9d4ca] bg-[#f8faf7] px-4 py-5 text-center transition hover:border-[#064e3b] hover:bg-[#f2f7f3]">
                  <ImagePlus className="text-[#064e3b]" size={24} />
                  <span className="mt-2 text-sm font-semibold text-[#30362f]">
                    {editingProduct ? 'Choose replacement photos (optional)' : 'Choose product photos'}
                  </span>
                  <span className="mt-1 text-xs text-[#858a81]">PNG, JPG, WEBP · up to 5 images · 5 MB each</span>
                  <input id="product-images" type="file" accept="image/*" multiple onChange={handleImageChange} className="sr-only" />
                </label>
                {editingProduct && images.length === 0 && (
                  <div className="mt-3 flex flex-wrap gap-3">
                    {(editingProduct.images || []).map((image, index) => (
                      <SafeImage
                        key={image}
                        src={image}
                        alt={`Current product image ${index + 1}`}
                        className="h-20 w-16 rounded-lg bg-[#f1efe9] object-cover"
                      />
                    ))}
                    <p className="self-center text-xs text-[#858a81]">Leave empty to keep current photos.</p>
                  </div>
                )}
                {images.length > 0 && (
                  <div className="mt-3 flex flex-wrap gap-3">
                    {imagePreviews.map((url, index) => (
                      <div key={`${images[index].name}-${images[index].lastModified}`} className="relative">
                        <img src={url} alt={`Selected product ${index + 1}`} className="h-20 w-16 rounded-lg object-cover" />
                        {index === 0 && <span className="absolute inset-x-1 bottom-1 rounded bg-white/90 px-1 py-0.5 text-center text-[9px] font-semibold text-[#064e3b]">Cover</span>}
                      </div>
                    ))}
                  </div>
                )}
              </div>

              <div className="grid gap-4 sm:grid-cols-2">
                <label className="sm:col-span-2">
                  <span className="mb-2 block text-sm font-medium text-[#343a34]">Product name <span className="text-red-600">*</span></span>
                  <input required minLength="2" maxLength="120" value={form.name} onChange={(event) => setForm({ ...form, name: event.target.value })} className="h-11 w-full rounded-xl border border-[#e5e3dc] px-3.5 text-sm outline-none focus:border-[#064e3b] focus:ring-4 focus:ring-[#064e3b]/10" placeholder="e.g. Cotton Kurta Set" />
                </label>
                <label>
                  <span className="mb-2 block text-sm font-medium text-[#343a34]">Category <span className="text-red-600">*</span></span>
                  <select value={form.category} onChange={(event) => setForm({ ...form, category: event.target.value })} className="h-11 w-full rounded-xl border border-[#e5e3dc] bg-white px-3.5 text-sm outline-none focus:border-[#064e3b]">
                    <option value="women">Women</option>
                    <option value="new-arrivals">New Arrivals</option>
                  </select>
                </label>
                <label>
                  <span className="mb-2 block text-sm font-medium text-[#343a34]">Subcategory</span>
                  <input value={form.subcategory} onChange={(event) => setForm({ ...form, subcategory: event.target.value })} className="h-11 w-full rounded-xl border border-[#e5e3dc] px-3.5 text-sm outline-none focus:border-[#064e3b]" placeholder="e.g. kurta-sets" />
                </label>
                <label>
                  <span className="mb-2 block text-sm font-medium text-[#343a34]">Selling price (₹) <span className="text-red-600">*</span></span>
                  <input required type="number" min="0.01" step="0.01" value={form.sellingPrice} onChange={(event) => setForm({ ...form, sellingPrice: event.target.value })} className="h-11 w-full rounded-xl border border-[#e5e3dc] px-3.5 text-sm outline-none focus:border-[#064e3b]" placeholder="999" />
                </label>
                <label>
                  <span className="mb-2 block text-sm font-medium text-[#343a34]">MRP / original price (₹) <span className="text-red-600">*</span></span>
                  <input required type="number" min="0.01" step="0.01" value={form.originalPrice} onChange={(event) => setForm({ ...form, originalPrice: event.target.value })} className="h-11 w-full rounded-xl border border-[#e5e3dc] px-3.5 text-sm outline-none focus:border-[#064e3b]" placeholder="1299" />
                </label>
                <label>
                  <span className="mb-2 block text-sm font-medium text-[#343a34]">Stock quantity <span className="text-red-600">*</span></span>
                  <input required type="number" min="0" step="1" value={form.stock} onChange={(event) => setForm({ ...form, stock: event.target.value })} className="h-11 w-full rounded-xl border border-[#e5e3dc] px-3.5 text-sm outline-none focus:border-[#064e3b]" />
                </label>
                <label>
                  <span className="mb-2 block text-sm font-medium text-[#343a34]">Sizes</span>
                  <input value={form.sizes} onChange={(event) => setForm({ ...form, sizes: event.target.value })} className="h-11 w-full rounded-xl border border-[#e5e3dc] px-3.5 text-sm outline-none focus:border-[#064e3b]" placeholder="S, M, L, XL" />
                </label>
                <label>
                  <span className="mb-2 block text-sm font-medium text-[#343a34]">Colors</span>
                  <input value={form.colors} onChange={(event) => setForm({ ...form, colors: event.target.value })} className="h-11 w-full rounded-xl border border-[#e5e3dc] px-3.5 text-sm outline-none focus:border-[#064e3b]" placeholder="Black, Cream" />
                </label>
                <label>
                  <span className="mb-2 block text-sm font-medium text-[#343a34]">Fabric</span>
                  <input value={form.fabric} onChange={(event) => setForm({ ...form, fabric: event.target.value })} className="h-11 w-full rounded-xl border border-[#e5e3dc] px-3.5 text-sm outline-none focus:border-[#064e3b]" placeholder="100% Cotton" />
                </label>
                <label className="sm:col-span-2">
                  <span className="mb-2 block text-sm font-medium text-[#343a34]">Description <span className="text-red-600">*</span></span>
                  <textarea required minLength="5" maxLength="2000" rows="3" value={form.description} onChange={(event) => setForm({ ...form, description: event.target.value })} className="w-full resize-y rounded-xl border border-[#e5e3dc] px-3.5 py-3 text-sm outline-none focus:border-[#064e3b]" placeholder="Describe the product, fit and occasion." />
                </label>
                <label className="sm:col-span-2">
                  <span className="mb-2 block text-sm font-medium text-[#343a34]">Care instructions</span>
                  <input value={form.washCare} onChange={(event) => setForm({ ...form, washCare: event.target.value })} className="h-11 w-full rounded-xl border border-[#e5e3dc] px-3.5 text-sm outline-none focus:border-[#064e3b]" placeholder="Machine wash cold" />
                </label>
              </div>

              <div className="flex flex-wrap gap-x-6 gap-y-3 border-t border-[#f0eee8] pt-5">
                {[
                  ['isNewArrival', 'Mark as new arrival'],
                  ['isFeatured', 'Show in featured products'],
                  ['isBestSeller', 'Mark as best seller'],
                ].map(([key, label]) => (
                  <label key={key} className="inline-flex items-center gap-2 text-sm text-[#596057]">
                    <input type="checkbox" checked={form[key]} onChange={(event) => setForm({ ...form, [key]: event.target.checked })} className="h-4 w-4 accent-[#064e3b]" />
                    {label}
                  </label>
                ))}
              </div>

              <div className="flex flex-col-reverse gap-3 border-t border-[#f0eee8] pt-5 sm:flex-row sm:justify-end">
                <button type="button" onClick={() => setIsFormOpen(false)} disabled={isSaving} className="h-11 rounded-xl border border-[#e5e3dc] px-5 text-sm font-semibold text-[#596057] hover:bg-[#faf9f6] disabled:opacity-50">Cancel</button>
                <button type="submit" disabled={isSaving} className="inline-flex h-11 items-center justify-center gap-2 rounded-xl bg-[#064e3b] px-5 text-sm font-semibold text-white hover:bg-[#043d2e] disabled:cursor-wait disabled:opacity-70">
                  {editingProduct ? <Pencil size={16} /> : <Plus size={17} />}
                  {isSaving
                    ? (editingProduct ? 'Updating product…' : 'Uploading and saving…')
                    : (editingProduct ? 'Save changes' : 'Save product')}
                </button>
              </div>
            </form>
          </section>
        </div>
      )}
    </div>
  );
};
