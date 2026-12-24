import { useEffect, useMemo, useState } from 'react';
import {
  Search,
  X,
  ShoppingCart,
  Heart,
  UserRound,
  Package,
  ArrowLeft,
  SlidersHorizontal,
  Check,
  LogIn,
  UserPlus,
} from 'lucide-react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { useSelector } from 'react-redux';

import { searchProducts } from '../../features/search/searchUtils';
import { categoryRepository, productRepository } from '../../services/repositories/index.js';

const sortOptions = [
  { value: 'featured', label: 'Featured First' },
  { value: 'price-low', label: 'Price: Low to High' },
  { value: 'price-high', label: 'Price: High to Low' },
  { value: 'rating', label: 'Highest Rated' },
];

function StoreHeader() {
  const location = useLocation();
  const navigate = useNavigate();

  const cartItems = useSelector((state) => state.cart.items);
  const wishlistItems = useSelector((state) => state.wishlist.items);

  const customer = useSelector((state) => state.auth.customer);
  const isAuthenticated = useSelector((state) => state.auth.isAuthenticated);

  const searchParams = new URLSearchParams(location.search);
  const searchTerm = searchParams.get('search') || '';
  const sortBy = searchParams.get('sort') || 'featured';

  const categoryMatch = location.pathname.match(/^\/category\/([^/]+)/);
  const categorySlug = categoryMatch ? decodeURIComponent(categoryMatch[1]) : null;

  const isCategoryPage = Boolean(categorySlug);

  const [products, setProducts] = useState([]);
  const [categoryId, setCategoryId] = useState(null);
  const [draftSearchTerm, setDraftSearchTerm] = useState(searchTerm);
  const [isSearchFocused, setIsSearchFocused] = useState(false);
  const [isFilterOpen, setIsFilterOpen] = useState(false);

  const searchStateKey = `${location.pathname}?${searchTerm}`;

  const [previousSearchStateKey, setPreviousSearchStateKey] = useState(searchStateKey);

  if (previousSearchStateKey !== searchStateKey) {
    setPreviousSearchStateKey(searchStateKey);
    setDraftSearchTerm(searchTerm);
  }

  const cartCount = cartItems.reduce((total, item) => total + item.quantity, 0);

  const wishlistCount = wishlistItems.length;

  useEffect(() => {
    let isMounted = true;

    async function loadProducts() {
      try {
        const productData = await productRepository.getAll();

        if (isMounted) {
          setProducts(productData.filter((product) => product.isActive));
        }
      } catch {
        if (isMounted) {
          setProducts([]);
        }
      }
    }

    loadProducts();

    return () => {
      isMounted = false;
    };
  }, []);

  useEffect(() => {
    let isMounted = true;

    async function loadCategory() {
      setCategoryId(null);

      if (!categorySlug) return;

      try {
        const category = await categoryRepository.getBySlug(categorySlug);

        if (isMounted) {
          setCategoryId(category?.id || null);
        }
      } catch {
        if (isMounted) {
          setCategoryId(null);
        }
      }
    }

    loadCategory();

    return () => {
      isMounted = false;
    };
  }, [categorySlug]);

  const categoryProducts = useMemo(() => {
    if (!isCategoryPage || !categoryId) return products;

    return products.filter((product) => product.categoryId === categoryId);
  }, [products, categoryId, isCategoryPage]);

  const suggestions = useMemo(() => {
    const query = draftSearchTerm.trim();

    if (!query) return [];

    return searchProducts(categoryProducts, query).slice(0, 5);
  }, [categoryProducts, draftSearchTerm]);

  function handleSearch(event) {
    event.preventDefault();
    setIsSearchFocused(false);

    const query = draftSearchTerm.trim();
    const params = new URLSearchParams(location.search);

    if (query) {
      params.set('search', query);
    } else {
      params.delete('search');
    }

    const destination = isCategoryPage
      ? `${location.pathname}${params.toString() ? `?${params}` : ''}`
      : `/products${params.toString() ? `?${params}` : ''}`;

    navigate(destination);
  }

  function handleSuggestionClick(product) {
    setDraftSearchTerm(product.name);
    setIsSearchFocused(false);

    const params = new URLSearchParams(location.search);
    params.set('search', product.name);

    const destination = isCategoryPage
      ? `${location.pathname}?${params.toString()}`
      : `/products?${params.toString()}`;

    navigate(destination);
  }

  function handleSortChange(value) {
    const params = new URLSearchParams(location.search);

    if (value === 'featured') {
      params.delete('sort');
    } else {
      params.set('sort', value);
    }

    navigate(`${location.pathname}${params.toString() ? `?${params}` : ''}`);

    setIsFilterOpen(false);
  }

  function renderSearchForm(mobile = false) {
    const suggestionsId = mobile
      ? 'mobile-header-search-suggestions'
      : 'desktop-header-search-suggestions';

    return (
      <div className="flex min-w-0 flex-1 items-center gap-2">
        {isCategoryPage && (
          <Link
            to="/products"
            aria-label="Back to all products"
            className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-slate-200 text-slate-700 transition hover:border-primary-200 hover:bg-primary-50 hover:text-primary-600"
          >
            <ArrowLeft size={19} aria-hidden="true" />
          </Link>
        )}

        <form onSubmit={handleSearch} role="search" className="relative min-w-0 flex-1">
          <div className="relative">
            <Search
              size={17}
              className="pointer-events-none absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400"
            />

            <input
              type="search"
              value={draftSearchTerm}
              onChange={(event) => setDraftSearchTerm(event.target.value)}
              onFocus={() => setIsSearchFocused(true)}
              onBlur={() => setIsSearchFocused(false)}
              onKeyDown={(event) => {
                if (event.key === 'Escape') {
                  setIsSearchFocused(false);
                }
              }}
              placeholder="Search products, brands..."
              aria-label="Search products"
              aria-expanded={isSearchFocused && Boolean(draftSearchTerm.trim())}
              aria-controls={suggestionsId}
              autoComplete="off"
              className="h-10 w-full rounded-full border border-slate-200 bg-slate-50 pl-10 pr-24 text-sm text-slate-800 outline-none transition placeholder:text-slate-400 focus:border-primary-400 focus:bg-white focus:ring-2 focus:ring-primary-100"
            />

            {draftSearchTerm && (
              <button
                type="button"
                onClick={() => setDraftSearchTerm('')}
                aria-label="Clear search"
                className="absolute right-[4.2rem] top-1/2 -translate-y-1/2 rounded-full p-1 text-slate-400 transition hover:bg-slate-100 hover:text-slate-700"
              >
                <X size={15} />
              </button>
            )}

            <button
              type="submit"
              className="absolute right-1 top-1/2 -translate-y-1/2 rounded-full bg-primary-600 px-3.5 py-2 text-xs font-semibold text-white transition hover:bg-primary-700"
            >
              Search
            </button>
          </div>

          {isSearchFocused && draftSearchTerm.trim() && (
            <div
              id={suggestionsId}
              className="absolute left-0 right-0 top-full z-50 mt-2 overflow-hidden rounded-xl border border-slate-200 bg-white shadow-xl"
            >
              {suggestions.length > 0 ? (
                <div className="py-1.5">
                  {suggestions.map((product) => (
                    <button
                      key={product.id}
                      type="button"
                      onMouseDown={(event) => event.preventDefault()}
                      onClick={() => handleSuggestionClick(product)}
                      className="flex w-full items-center gap-3 px-3.5 py-2.5 text-left transition hover:bg-slate-50"
                    >
                      <img
                        src={product.thumbnail || product.images?.[0]}
                        alt=""
                        className="h-10 w-10 rounded-lg bg-slate-100 object-cover"
                      />

                      <span className="min-w-0 flex-1">
                        <span className="block truncate text-sm font-medium text-slate-800">
                          {product.name}
                        </span>

                        <span className="block truncate text-xs text-slate-500">
                          {product.brand}
                        </span>
                      </span>

                      <span className="text-xs font-semibold text-primary-600">View</span>
                    </button>
                  ))}
                </div>
              ) : (
                <p className="px-4 py-3 text-sm text-slate-500">No matching products found.</p>
              )}

              <button
                type="submit"
                onMouseDown={(event) => event.preventDefault()}
                className="w-full border-t border-slate-100 px-4 py-2.5 text-left text-sm font-semibold text-primary-600 transition hover:bg-slate-50"
              >
                View all search results
              </button>
            </div>
          )}
        </form>

        {isCategoryPage && (
          <div className="relative shrink-0">
            <button
              type="button"
              onClick={() => setIsFilterOpen((open) => !open)}
              aria-label="Filter and sort products"
              aria-expanded={isFilterOpen}
              className={`relative flex h-10 w-10 items-center justify-center rounded-xl border transition ${
                isFilterOpen || sortBy !== 'featured'
                  ? 'border-primary-200 bg-primary-50 text-primary-700'
                  : 'border-slate-200 text-slate-700 hover:border-primary-200 hover:text-primary-600'
              }`}
            >
              <SlidersHorizontal size={19} aria-hidden="true" />

              {sortBy !== 'featured' && (
                <span className="absolute right-2 top-2 h-2 w-2 rounded-full bg-primary-600" />
              )}
            </button>

            {isFilterOpen && (
              <div className="absolute right-0 top-full z-50 mt-2 w-60 rounded-2xl border border-slate-100 bg-white p-3 shadow-xl">
                <div className="flex items-center justify-between border-b border-slate-100 px-2 pb-3">
                  <h2 className="text-sm font-bold text-slate-900">Sort Products</h2>

                  <button
                    type="button"
                    onClick={() => setIsFilterOpen(false)}
                    aria-label="Close filter menu"
                    className="rounded-lg p-1.5 text-slate-400 hover:bg-slate-100"
                  >
                    <X size={16} />
                  </button>
                </div>

                <div className="space-y-1 py-2">
                  {sortOptions.map((option) => (
                    <button
                      key={option.value}
                      type="button"
                      onClick={() => handleSortChange(option.value)}
                      className={`flex w-full items-center justify-between rounded-xl px-3 py-2.5 text-left text-sm transition ${
                        sortBy === option.value
                          ? 'bg-primary-50 font-semibold text-primary-700'
                          : 'text-slate-600 hover:bg-slate-50'
                      }`}
                    >
                      {option.label}

                      {sortBy === option.value && <Check size={16} aria-hidden="true" />}
                    </button>
                  ))}
                </div>
              </div>
            )}
          </div>
        )}
      </div>
    );
  }

  return (
    <header className="sticky top-0 z-40 border-b border-slate-100 bg-white/95 backdrop-blur-xl">
      <div className="mx-auto w-full max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex h-16 items-center justify-between gap-4">
          <Link to="/" className="shrink-0 text-xl font-extrabold tracking-tight text-slate-900">
            SME <span className="text-primary-600">ShopKart</span>
          </Link>

          <div className="hidden min-w-0 flex-1 justify-center px-6 lg:flex">
            {renderSearchForm()}
          </div>

          <nav className="flex shrink-0 items-center gap-3 sm:gap-5">
            <Link
              to="/orders"
              aria-label="My orders"
              className="hidden items-center gap-1.5 text-sm font-medium text-slate-600 transition hover:text-primary-600 sm:flex"
            >
              <Package size={18} />
              <span>Orders</span>
            </Link>

            <Link
              to="/wishlist"
              aria-label={`Wishlist, ${wishlistCount} items`}
              className="relative text-slate-600 transition hover:text-primary-600"
            >
              <Heart size={21} />

              {wishlistCount > 0 && (
                <span className="absolute -right-2 -top-2 flex h-4 min-w-4 items-center justify-center rounded-full bg-rose-500 px-1 text-[10px] font-bold text-white">
                  {wishlistCount}
                </span>
              )}
            </Link>

            <Link
              to="/cart"
              aria-label={`Shopping cart, ${cartCount} items`}
              className="relative text-slate-600 transition hover:text-primary-600"
            >
              <ShoppingCart size={21} />

              <span className="absolute -right-2 -top-2 z-50 flex h-5 min-w-5 items-center justify-center rounded-full bg-red-600 px-1 text-xs font-bold text-white">
                {cartCount}
              </span>
            </Link>

            {isAuthenticated ? (
              <Link
                to="/account"
                aria-label="My account"
                className="flex items-center gap-2 text-slate-600 transition hover:text-primary-600"
              >
                <UserRound size={21} />

                <span className="hidden max-w-28 truncate text-sm font-semibold sm:inline">
                  {customer?.name?.split(' ')[0] || 'Account'}
                </span>
              </Link>
            ) : (
              <div className="flex items-center gap-2">
                <Link
                  to="/login"
                  aria-label="Sign in"
                  className="flex items-center gap-1.5 text-sm font-semibold text-slate-600 transition hover:text-primary-600"
                >
                  <LogIn size={19} />
                  <span className="hidden sm:inline">Login</span>
                </Link>

                <Link
                  to="/register"
                  aria-label="Create account"
                  className="hidden items-center gap-1.5 rounded-full bg-primary-600 px-3.5 py-2 text-xs font-bold text-white transition hover:bg-primary-700 sm:flex"
                >
                  <UserPlus size={15} />
                  Register
                </Link>
              </div>
            )}
          </nav>
        </div>

        <div className="pb-3 lg:hidden">{renderSearchForm(true)}</div>
      </div>
    </header>
  );
}

export default StoreHeader;
