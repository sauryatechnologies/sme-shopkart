
import { Link } from 'react-router-dom'

const navigationItems = [
  { label: 'All Products', path: '/products' },
  { label: 'Groceries', path: '/category/groceries' },
  { label: 'Mobiles', path: '/category/mobiles' },
  { label: 'Electronics', path: '/category/electronics' },
  { label: 'Fashion', path: '/category/fashion' },
  { label: 'Home & Kitchen', path: '/category/home-kitchen' },
  { label: 'Beauty', path: '/category/beauty' },
  { label: 'Health', path: '/category/health' },
  { label: 'Sports', path: '/category/sports' },
]

function CategoryNavigation() {
  return (
    <nav
      className="border-b border-slate-200 bg-white"
      aria-label="Shop by category"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex items-center gap-6 overflow-x-auto py-2.5 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden sm:gap-7">
          {navigationItems.map((item) => (
            <Link
              key={item.path}
              to={item.path}
              className="shrink-0 whitespace-nowrap py-1 text-[13px] font-medium text-slate-600 transition-colors hover:text-blue-600"
            >
              {item.label}
            </Link>
          ))}
        </div>
      </div>
    </nav>
  )
}

export default CategoryNavigation
