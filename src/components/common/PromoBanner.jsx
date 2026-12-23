
import { ArrowRight } from 'lucide-react'
import { Link } from 'react-router-dom'

function PromoBanner({ banner }) {
  return (
    <section
      className="relative isolate overflow-hidden rounded-3xl"
      style={{ backgroundColor: banner.backgroundColor }}
    >
      <div className="grid min-h-[280px] items-center md:grid-cols-2">
        <div className="relative z-10 p-7 sm:p-10 lg:p-12">
          <span
            className="text-xs font-bold uppercase tracking-[0.18em] opacity-80"
            style={{ color: banner.textColor }}
          >
            Special offer
          </span>

          <h2
            className="mt-3 max-w-lg text-3xl font-extrabold leading-tight sm:text-4xl"
            style={{ color: banner.textColor }}
          >
            {banner.title}
          </h2>

          <p
            className="mt-3 max-w-md text-sm leading-7 opacity-85 sm:text-base"
            style={{ color: banner.textColor }}
          >
            {banner.description || banner.subtitle}
          </p>

          <Link
            to={banner.link || '/products'}
            className="mt-7 inline-flex items-center gap-2 rounded-xl bg-white px-5 py-3 text-sm font-semibold text-slate-900 shadow-sm transition hover:-translate-y-0.5 hover:shadow-md"
          >
            {banner.buttonText || 'Shop Now'}
            <ArrowRight size={17} aria-hidden="true" />
          </Link>
        </div>

        <div className="relative h-56 overflow-hidden md:h-full md:min-h-[280px]">
          <img
            src={banner.image}
            alt={banner.title}
            loading="lazy"
            className="absolute inset-0 h-full w-full object-cover"
          />

          <div className="absolute inset-0 bg-gradient-to-r from-black/10 to-transparent md:bg-gradient-to-l md:from-transparent md:to-black/10" />
        </div>
      </div>
    </section>
  )
}

export default PromoBanner
