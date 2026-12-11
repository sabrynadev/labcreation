export function AnimatedText({ as: Tag = 'h2', children, className = '', mode = 'line' }) {
  if (mode === 'word') {
    const lines = Array.isArray(children) ? children : [children]
    return <Tag className={className} aria-label={lines.join(' ')}>
      {lines.map((line, index) => <span className="text-line" key={line} aria-hidden="true">
        {line.split(' ').map((word, i) => <span className="word-mask" key={word + i}><span className="hero-word">{word}</span></span>)}{index < lines.length - 1 && <span className="sr-only"> </span>}
      </span>)}
    </Tag>
  }
  return <Tag className={className} data-line><span>{children}</span></Tag>
}

export function RevealImage({ src, alt, caption, className = '', width = 1536, height = 1024 }) {
  return <figure className={'reveal-image ' + className} data-clip>
    <img src={src} alt={alt} width={width} height={height} loading="lazy" decoding="async" />
    {caption && <figcaption>{caption}</figcaption>}
  </figure>
}
