
import { useState } from 'react'
import { ImageOff } from 'lucide-react'

function ProductImageGallery({ images = [], productName = '' }) {
  const [selectedImage, setSelectedImage] = useState('')
  const [failedImages, setFailedImages] = useState([])

  const validImages = [...new Set(images.filter(Boolean))]
  const activeImage = validImages.includes(selectedImage)
    ? selectedImage
    : validImages[0] || ''

  const isMainImageFailed = failedImages.includes(activeImage)

  const availableImages = validImages.filter(
    (image) => !failedImages.includes(image),
  )

  function handleImageError(image) {
    setFailedImages((current) =>
      current.includes(image) ? current : [...current, image],
    )
  }

  function handleImageChange(image) {
    setSelectedImage(image)
  }

  return (
    <div className="space-y-4">
      {/* Main Image */}
      <div className="relative overflow-hidden rounded-3xl border border-slate-200 bg-white p-5 shadow-sm">
        {activeImage && !isMainImageFailed ? (
          <img
            src={activeImage}
            alt={productName}
            onError={() => handleImageError(activeImage)}
            className="mx-auto aspect-square w-full max-w-lg object-contain transition duration-500 hover:scale-105"
          />
        ) : (
          <div className="flex aspect-square flex-col items-center justify-center gap-3 text-slate-400">
            <ImageOff size={64} strokeWidth={1.2} />

            <span className="text-sm font-medium">
              Product image unavailable
            </span>
          </div>
        )}
      </div>

      {/* Thumbnail Gallery */}
      {validImages.length > 1 && (
        <div className="flex flex-wrap gap-3">
          {validImages.map((image, index) => {
            const isFailed = failedImages.includes(image)

            return (
              <button
                key={`${image}-${index}`}
                type="button"
                onClick={() => handleImageChange(image)}
                disabled={isFailed}
                aria-label={`View product image ${index + 1}`}
                aria-pressed={activeImage === image}
                className={`flex h-20 w-20 items-center justify-center overflow-hidden rounded-xl border-2 bg-white p-2 transition ${
                  activeImage === image
                    ? 'border-blue-600 shadow-md'
                    : 'border-slate-200 hover:border-blue-300'
                } disabled:cursor-not-allowed disabled:opacity-40`}
              >
                {isFailed ? (
                  <ImageOff size={22} className="text-slate-400" />
                ) : (
                  <img
                    src={image}
                    alt={`${productName} view ${index + 1}`}
                    onError={() => handleImageError(image)}
                    className="h-full w-full object-contain"
                  />
                )}
              </button>
            )
          })}
        </div>
      )}

      {validImages.length > 1 && availableImages.length > 0 && (
        <p className="text-xs text-slate-400">
          {availableImages.length} product images available
        </p>
      )}
    </div>
  )
}

export default ProductImageGallery
