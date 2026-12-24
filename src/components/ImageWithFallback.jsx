import { useState } from 'react'

function ImageWithFallback({
  src,
  alt,
  className = '',
  frameClassName = '',
  loading = 'lazy',
  fallbackLabel,
}) {
  const [hasError, setHasError] = useState(false)

  return (
    <div className={`img-frame ${frameClassName}`.trim()}>
      {hasError || !src ? (
        <div className="img-fallback" role="img" aria-label={alt}>
          <span>{fallbackLabel || alt}</span>
        </div>
      ) : (
        <img
          src={src}
          alt={alt}
          className={className}
          loading={loading}
          decoding="async"
          onError={() => setHasError(true)}
        />
      )}
    </div>
  )
}

export default ImageWithFallback
