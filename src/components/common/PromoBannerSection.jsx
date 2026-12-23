
import PromoBanner from './PromoBanner.jsx'

function PromoBannerSection({ banners }) {
  if (!banners.length) {
    return null
  }

  return (
    <section className="mx-auto max-w-7xl px-4 pt-10 sm:px-6 lg:px-8 lg:pt-14">
      <div className="grid gap-6">
        {banners.map((banner) => (
          <PromoBanner key={banner.id} banner={banner} />
        ))}
      </div>
    </section>
  )
}

export default PromoBannerSection
