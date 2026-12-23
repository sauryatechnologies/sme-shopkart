
import {
  Dumbbell,
  HeartPulse,
  House,
  Monitor,
  Shirt,
  ShoppingBasket,
  Smartphone,
  Sparkles,
} from 'lucide-react'
import { Link } from 'react-router-dom'

const categoryIcons = {
  groceries: ShoppingBasket,
  mobiles: Smartphone,
  electronics: Monitor,
  fashion: Shirt,
  'home-kitchen': House,
  beauty: Sparkles,
  health: HeartPulse,
  sports: Dumbbell,
}

const categoryColors = {
  groceries: 'bg-emerald-50 text-emerald-600 group-hover:bg-emerald-100',
  mobiles: 'bg-blue-50 text-blue-600 group-hover:bg-blue-100',
  electronics: 'bg-violet-50 text-violet-600 group-hover:bg-violet-100',
  fashion: 'bg-pink-50 text-pink-600 group-hover:bg-pink-100',
  'home-kitchen': 'bg-amber-50 text-amber-600 group-hover:bg-amber-100',
  beauty: 'bg-rose-50 text-rose-600 group-hover:bg-rose-100',
  health: 'bg-teal-50 text-teal-600 group-hover:bg-teal-100',
  sports: 'bg-orange-50 text-orange-600 group-hover:bg-orange-100',
}

function CategoryCard({ category }) {
  const Icon = categoryIcons[category.slug] || ShoppingBasket
  const colorClass =
    categoryColors[category.slug] || 'bg-blue-50 text-blue-600'

  return (
    <Link
      to={`/category/${category.slug}`}
      className="group flex flex-col items-center rounded-2xl border border-slate-100 bg-white p-5 text-center shadow-sm transition duration-300 hover:-translate-y-1 hover:border-blue-100 hover:shadow-lg"
    >
      <div
        className={`flex h-16 w-16 items-center justify-center rounded-2xl transition-colors duration-300 ${colorClass}`}
      >
        <Icon size={29} strokeWidth={1.8} aria-hidden="true" />
      </div>

      <h3 className="mt-4 text-sm font-semibold text-slate-800 transition-colors group-hover:text-blue-600">
        {category.name}
      </h3>

      {category.description && (
        <p className="mt-1 line-clamp-2 text-xs leading-5 text-slate-500">
          {category.description}
        </p>
      )}
    </Link>
  )
}

export default CategoryCard
