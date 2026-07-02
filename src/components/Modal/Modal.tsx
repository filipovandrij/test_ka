import type { ReactNode } from 'react'
import './Modal.css'

interface ModalProps {
  title: string
  children: ReactNode
  onClose: () => void
}

export function Modal({ title, children, onClose }: ModalProps) {
  return (
    <div className="modal" role="dialog" aria-modal="true" aria-labelledby="modal-title">
      <button
        type="button"
        className="modal__backdrop"
        aria-label="Close"
        onClick={onClose}
      />
      <div className="modal__dialog">
        <h2 id="modal-title" className="modal__title">
          {title}
        </h2>
        <div className="modal__content">{children}</div>
      </div>
    </div>
  )
}
