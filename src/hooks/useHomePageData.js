
import { useCallback, useEffect, useState } from 'react'

import {
  bannerRepository,
  categoryRepository,
  productRepository,
} from '../services/repositories/index.js'

function useHomePageData() {
  const [categories, setCategories] = useState([])
  const [products, setProducts] = useState([])
  const [banners, setBanners] = useState([])
  const [isLoading, setIsLoading] = useState(true)
  const [error, setError] = useState(null)
  const [reloadKey, setReloadKey] = useState(0)

  const retry = useCallback(() => {
    setReloadKey((currentKey) => currentKey + 1)
  }, [])

  useEffect(() => {
    let isMounted = true

    async function loadHomePageData() {
      try {
        setIsLoading(true)
        setError(null)

        const [categoryData, productData, bannerData] = await Promise.all([
          categoryRepository.getAll(),
          productRepository.getFeatured(),
          bannerRepository.getAll(),
        ])

        if (!isMounted) {
          return
        }

        setCategories(categoryData)
        setProducts(productData)
        setBanners(bannerData)
      } catch (err) {
        if (isMounted) {
          setError(
            err instanceof Error
              ? err.message
              : 'Unable to load homepage data. Please try again.',
          )
        }
      } finally {
        if (isMounted) {
          setIsLoading(false)
        }
      }
    }

    loadHomePageData()

    return () => {
      isMounted = false
    }
  }, [reloadKey])

  return {
    categories,
    products,
    banners,
    isLoading,
    error,
    retry,
  }
}

export default useHomePageData
