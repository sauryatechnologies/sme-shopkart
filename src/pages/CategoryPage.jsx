import { useEffect, useMemo, useState } from 'react';
import { ArrowLeft, Search } from 'lucide-react';
import { Link, useParams, useSearchParams } from 'react-router-dom';

import ProductCard from '../components/product/ProductCard.jsx';
import { categoryRepository, productRepository } from '../services/repositories/index.js';
import { searchProducts } from '../features/search/searchUtils.js';

function CategoryPage() {
  const { categorySlug } = useParams();
  const [searchParams] = useSearchParams();

  const searchTerm = searchParams.get('search') || '';
  const sortBy = searchParams.get('sort') || 'featured';

  const [category, setCategory] = useState(null);
  const [products, setProducts] = useState([]);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState(null);
  const [reloadKey, setReloadKey] = useState(0);

  useEffect(() => {
    let isMounted = true;

    async function loadCategoryData() {
      try {
        setIsLoading(true);
        setError(null);
        setCategory(null);
        setProducts([]);

        const categoryData = await categoryRepository.getBySlug(categorySlug);

        if (!isMounted) return;

        if (!categoryData) {
          setIsLoading(false);
          return;
        }

        const productData = await productRepository.getByCategory(categoryData.id);

        if (!isMounted) return;

        setCategory(categoryData);
        setProducts(productData.filter((product) => product.isActive));
      } catch (err) {
        if (isMounted) {
          setError(
            err instanceof Error ? err.message : 'Unable to load this category. Please try again.',
          );
        }
      } finally {
        if (isMounted) {
          setIsLoading(false);
        }
      }
    }

    loadCategoryData();

    return () => {
      isMounted = false;
    };
  }, [categorySlug, reloadKey]);

  const filteredProducts = useMemo(() => {
    let result = searchProducts(products, searchTerm);

    switch (sortBy) {
      case 'price-low':
        result = [...result].sort((a, b) => a.price - b.price);
        break;

      case 'price-high':
        result = [...result].sort((a, b) => b.price - a.price);
        break;

      case 'rating':
        result = [...result].sort((a, b) => b.rating - a.rating);
        break;

      case 'featured':
      default:
        result = [...result].sort((a, b) => Number(b.isFeatured) - Number(a.isFeatured));
        break;
    }

    return result;
  }, [products, searchTerm, sortBy]);

  function handleRetry() {
    setReloadKey((currentKey) => currentKey + 1);
  }

  if (isLoading) {
    return (
      <div className="min-h-screen bg-slate-50">
        <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
          <div className="animate-pulse">
            <div className="h-4 w-32 rounded bg-slate-200" />
            <div className="mt-5 h-10 w-2/3 max-w-lg rounded bg-slate-200" />
            <div className="mt-4 h-4 w-full max-w-xl rounded bg-slate-200" />

            <div className="mt-10 grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-4 lg:gap-6">
              {Array.from({ length: 8 }).map((_, index) => (
                <div key={index} className="overflow-hidden rounded-2xl bg-white">
                  <div className="aspect-square bg-slate-200" />
                  <div className="space-y-3 p-4">
                    <div className="h-3 w-1/3 rounded bg-slate-200" />
                    <div className="h-4 w-3/4 rounded bg-slate-200" />
                    <div className="h-4 w-1/2 rounded bg-slate-200" />
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="flex min-h-[60vh] items-center justify-center bg-slate-50 px-4">
        <div className="w-full max-w-lg rounded-2xl border border-rose-100 bg-white p-8 text-center shadow-sm">
          <h2 className="text-lg font-semibold text-slate-900">Unable to load category</h2>
          <p className="mt-2 text-sm leading-6 text-slate-500">{error}</p>

          <button type="button" onClick={handleRetry} className="btn btn-primary mt-6">
            Try Again
          </button>
        </div>
      </div>
    );
  }

  if (!category) {
    return (
      <div className="flex min-h-[60vh] items-center justify-center bg-slate-50 px-4">
        <div className="max-w-md text-center">
          <h1 className="text-2xl font-bold text-slate-900">Category Not Found</h1>
          <p className="mt-3 text-sm leading-7 text-slate-500">
            This category may have been removed or is currently unavailable. Explore our other
            shopping categories instead.
          </p>

          <Link to="/products" className="btn btn-primary mt-6 inline-flex items-center gap-2">
            <ArrowLeft size={17} aria-hidden="true" />
            Browse All Products
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-slate-50">
      {/* Category information */}
      <section className="bg-gradient-to-br from-blue-50 via-white to-violet-50">
        <div className="mx-auto max-w-7xl px-4 py-4 sm:px-6 sm:py-5 lg:px-8">
          <div className="max-w-3xl">
            <span className="text-xs font-bold uppercase tracking-[0.18em] text-blue-600">
              Explore our collection
            </span>

            <h1 className="mt-2 text-3xl font-extrabold tracking-tight text-slate-900 sm:text-4xl lg:text-5xl">
              {category.name}
            </h1>

            <p className="mt-2 text-sm leading-6 text-slate-500 sm:text-base">
              {category.description ||
                `Explore our collection of ${category.name.toLowerCase()} products and find something you love.`}
            </p>
          </div>
        </div>
      </section>

      {/* Product listing */}
      <section className="mx-auto max-w-7xl px-4 py-6 sm:px-6 sm:py-8 lg:px-8">
        <div className="mb-6 flex flex-wrap items-center justify-between gap-3">
          <p className="text-sm text-slate-500">
            <span className="font-semibold text-slate-900">{filteredProducts.length}</span> products
            found in {category.name}
          </p>

          {searchTerm && (
            <p className="text-sm text-slate-500">
              Search results for{' '}
              <span className="font-semibold text-slate-800">"{searchTerm}"</span>
            </p>
          )}
        </div>

        {filteredProducts.length > 0 ? (
          <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-4 lg:gap-6">
            {filteredProducts.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
        ) : (
          <div className="rounded-2xl border border-slate-100 bg-white px-6 py-16 text-center">
            <Search size={36} className="mx-auto text-slate-300" aria-hidden="true" />

            <h2 className="mt-4 text-lg font-semibold text-slate-800">
              {searchTerm ? 'No matching products found' : 'No products available yet'}
            </h2>

            <p className="mt-2 text-sm text-slate-500">
              {searchTerm
                ? `No products in ${category.name} match "${searchTerm}". Try another search.`
                : `We are working on adding products to ${category.name}. Please check back soon.`}
            </p>
          </div>
        )}
      </section>
    </div>
  );
}

export default CategoryPage;
