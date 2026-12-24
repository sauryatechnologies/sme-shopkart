
export function normalizeSearchTerm(value = '') {
  return value.trim().toLowerCase()
}

export function matchesProductSearch(product, searchTerm) {
  const query = normalizeSearchTerm(searchTerm)

  if (!query) return true

  const searchableFields = [
    product.name,
    product.brand,
    product.description,
    product.sku,
    ...(product.tags || []),
  ]

  return searchableFields.some((field) =>
    String(field || '').toLowerCase().includes(query),
  )
}

export function searchProducts(products, searchTerm) {
  return products.filter((product) =>
    matchesProductSearch(product, searchTerm),
  )
}
