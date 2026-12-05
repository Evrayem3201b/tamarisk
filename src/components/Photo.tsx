type Props = { src: string; alt: string; className?: string; eager?: boolean }

// Shows a warm, dark tonal field until the photograph exists in /public/images.
// The <img> stays invisible until it has actually loaded, so a missing file
// never shows a broken-image icon or its alt text.
export function Photo({ src, alt, className = '', eager = false }: Props) {
  return (
    <div className={`photo ${className}`}>
      <img
        src={src}
        alt={alt}
        loading={eager ? 'eager' : 'lazy'}
        ref={(el) => {
          if (el && el.complete && el.naturalWidth > 0) el.dataset.loaded = 'true'
        }}
        onLoad={(e) => {
          e.currentTarget.dataset.loaded = 'true'
        }}
      />
    </div>
  )
}
