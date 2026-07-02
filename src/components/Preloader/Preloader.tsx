import './Preloader.css'

interface PreloaderProps {
  label?: string
}

export function Preloader({ label }: PreloaderProps) {
  return (
    <div className="preloader" role="status" aria-live="polite">
      <span className="preloader__spinner" aria-hidden="true" />
      {label ? <span className="preloader__label">{label}</span> : null}
    </div>
  )
}
