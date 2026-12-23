
import ProductCard from './ProductCard.jsx'
import SectionHeading from '../common/SectionHeading.jsx'

function FeaturedProductsSection({ products }) {
  if (!products.length) {
    return null
  }

  return (
    <section className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8 lg:py-16">
      <SectionHeading
        eyebrow="Handpicked for you"
        title="Featured Products"
        description="Discover some of our popular picks across everyday shopping categories."
        actionLabel="Explore all products"
        actionTo="/products"
      />

      <div className="mt-8 grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-4 lg:gap-6">
        {products.map((product) => (
          <ProductCard key={product.id} product={product} />
        ))}
      </div>
    </section>
  )
}

export default FeaturedProductsSection
