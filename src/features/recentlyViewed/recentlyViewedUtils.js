
const STORAGE_KEY = 'smeShopKartRecentlyViewed';
const MAX_RECENT_PRODUCTS = 6;

export function getRecentlyViewedProducts() {
  try {
    const storedProducts = localStorage.getItem(STORAGE_KEY);
    return storedProducts ? JSON.parse(storedProducts) : [];
  } catch {
    return [];
  }
}

export function addRecentlyViewedProduct(product) {
  if (!product?.id || !product?.slug) return;

  try {
    const existingProducts = getRecentlyViewedProducts();

    const updatedProducts = [
      {
        id: product.id,
        slug: product.slug,
        name: product.name,
        price: product.price,
        mrp: product.mrp,
        rating: product.rating,
        thumbnail: product.thumbnail || product.images?.[0],
        brand: product.brand,
      },
      ...existingProducts.filter((item) => item.id !== product.id),
    ].slice(0, MAX_RECENT_PRODUCTS);

    localStorage.setItem(STORAGE_KEY, JSON.stringify(updatedProducts));
  } catch {
    // Recently viewed products are optional.
  }
}
