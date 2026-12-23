
import CategoryCard from './CategoryCard.jsx'
import SectionHeading from './SectionHeading.jsx'

function CategorySection({ categories }) {
  if (!categories.length) {
    return null
  }

  return (
    <section className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8 lg:py-16">
      <SectionHeading
        eyebrow="Explore our collection"
        title="Shop by Category"
        description="Find everything you need across our carefully selected shopping categories."
      />

      <div className="mt-8 grid grid-cols-2 gap-4 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-8">
        {categories.map((category) => (
          <CategoryCard key={category.id} category={category} />
        ))}
      </div>
    </section>
  )
}

export default CategorySection
