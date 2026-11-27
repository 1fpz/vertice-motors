import { useEffect, useRef, useState } from 'react'
import { IMAGE_WIDTHS, imagePlaceholders } from '@/data/image-placeholders'
import { cn } from '@/lib/cn'

interface SmartImageProps {
  base: string
  alt: string
  sizes?: string
  priority?: boolean
  ratio?: string
  className?: string
  imageClassName?: string
  objectPosition?: string
}

const MEDIA_BASE = `${import.meta.env.BASE_URL}media`

export function SmartImage({
  base,
  alt,
  sizes = '100vw',
  priority = false,
  ratio,
  className,
  imageClassName,
  objectPosition = 'center',
}: SmartImageProps) {
  const [loaded, setLoaded] = useState(false)
  const imageRef = useRef<HTMLImageElement>(null)

  useEffect(() => {
    if (imageRef.current?.complete) setLoaded(true)
  }, [])

  const srcSet = IMAGE_WIDTHS.map((width) => `${MEDIA_BASE}/${base}-${width}.webp ${width}w`).join(
    ', ',
  )
  const placeholder = imagePlaceholders[base]

  return (
    <div
      className={cn('relative overflow-hidden bg-bone-deep', !ratio && 'h-full w-full', className)}
      style={ratio ? { aspectRatio: ratio } : undefined}
    >
      {placeholder ? (
        <div
          aria-hidden="true"
          className={cn(
            'absolute inset-0 bg-cover bg-center transition-opacity duration-500',
            loaded ? 'opacity-0' : 'opacity-100',
          )}
          style={{ backgroundImage: `url("${placeholder}")` }}
        />
      ) : null}
      <img
        ref={imageRef}
        src={`${MEDIA_BASE}/${base}-1120.webp`}
        srcSet={srcSet}
        sizes={sizes}
        alt={alt}
        loading={priority ? 'eager' : 'lazy'}
        decoding="async"
        fetchPriority={priority ? 'high' : 'auto'}
        draggable={false}
        onLoad={() => setLoaded(true)}
        className={cn(
          'absolute inset-0 h-full w-full object-cover transition-opacity duration-700 ease-out',
          loaded ? 'opacity-100' : 'opacity-0',
          imageClassName,
        )}
        style={{ objectPosition }}
      />
    </div>
  )
}
