
import { Link } from 'react-router-dom';
import {
  ShoppingBag,
  Package,
  Heart,
} from 'lucide-react';

const shoppingLinks = [
  { label: 'All Products', path: '/products' },
  { label: 'Groceries', path: '/category/groceries' },
  { label: 'Electronics', path: '/category/electronics' },
  { label: 'Fashion', path: '/category/fashion' },
];

const customerLinks = [
  { label: 'My Account', path: '/login' },
  { label: 'My Orders', path: '/orders' },
  { label: 'Wishlist', path: '/wishlist' },
  { label: 'Shopping Cart', path: '/cart' },
];

function StoreFooter() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="border-t border-slate-200 bg-slate-950 text-slate-300">
      <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-10 sm:grid-cols-2 lg:grid-cols-4">
          {/* Brand */}
          <div className="lg:col-span-2">
            <Link to="/" className="text-2xl font-extrabold tracking-tight text-white">
              <span className="text-blue-400">SME</span> ShopKart
            </Link>

            <p className="mt-4 max-w-md text-sm leading-7 text-slate-400">
              Your everyday shopping destination. Discover groceries, electronics, fashion, home
              essentials and much more in one place.
            </p>
          </div>

          {/* Shopping links */}
          <div>
            <h2 className="text-sm font-semibold uppercase tracking-wider text-white">
              Shopping
            </h2>

            <ul className="mt-5 space-y-3">
              {shoppingLinks.map((item) => (
                <li key={item.path}>
                  <Link
                    to={item.path}
                    className="text-sm text-slate-400 transition hover:text-white"
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Customer links */}
          <div>
            <h2 className="text-sm font-semibold uppercase tracking-wider text-white">
              Customer Services
            </h2>

            <ul className="mt-5 space-y-3">
              {customerLinks.map((item) => (
                <li key={item.path}>
                  <Link
                    to={item.path}
                    className="text-sm text-slate-400 transition hover:text-white"
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Shopping Highlights */}
        <div className="mt-12 grid grid-cols-1 gap-6 border-t border-slate-800 py-8 sm:grid-cols-3">
          <div className="flex items-center justify-center gap-3">
            <ShoppingBag className="text-blue-400" size={24} />
            <div>
              <h3 className="text-sm font-semibold text-white">
                Easy Shopping
              </h3>
              <p className="text-xs text-slate-400">
                Simple shopping experience
              </p>
            </div>
          </div>

          <div className="flex items-center justify-center gap-3">
            <Package className="text-blue-400" size={24} />
            <div>
              <h3 className="text-sm font-semibold text-white">
                Order Management
              </h3>
              <p className="text-xs text-slate-400">
                Manage your orders easily
              </p>
            </div>
          </div>

          <div className="flex items-center justify-center gap-3">
            <Heart className="text-blue-400" size={24} />
            <div>
              <h3 className="text-sm font-semibold text-white">
                Your Wishlist
              </h3>
              <p className="text-xs text-slate-400">
                Save your favorite products
              </p>
            </div>
          </div>
        </div>

        {/* Copyright and Developer Credit */}
        <div className="border-t border-slate-800 pt-6">
          <p className="text-center text-xs text-slate-500">
            © {currentYear} SME ShopKart. All rights reserved.
          </p>

          <p className="mt-3 text-center text-xs text-slate-400">
            Designed & Developed by{' '}
            <a
              href="https://sauryatechnologies.github.io/saurabh-portfolio/"
              target="_blank"
              rel="noopener noreferrer"
              style={{
                color: '#60a5fa',
                textDecoration: 'underline',
                textUnderlineOffset: '4px',
                fontWeight: 700,
                cursor: 'pointer',
              }}
            >
              Saurabh Chaudhari
            </a>
          </p>
        </div>
      </div>
    </footer>
  );
}

export default StoreFooter;
