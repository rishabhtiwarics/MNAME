import React from 'react'
import { useNavigate } from 'react-router-dom'

export default function MenuModal({ isOpen, onClose }) {
  const navigate = useNavigate()
  
  if (!isOpen) return null

  const handleNavigation = (view) => {
    navigate(view === 'home' ? '/' : `/${view}`)
    onClose()
  }

  return (
    <div className="menu-modal-overlay" onClick={onClose}>
      <div className="menu-modal" onClick={e => e.stopPropagation()}>
        <button className="menu-modal__close" onClick={onClose} aria-label="close">
          <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
            <path d="M18 6L6 18M6 6l12 12" />
          </svg>
        </button>

        <div className="menu-modal__logo">MNAME</div>

        <nav className="menu-modal__links">
          <a onClick={() => handleNavigation('home')}>Home</a>
          <a href="#about" onClick={onClose}>About Us</a>
          <a onClick={() => handleNavigation('shop')}>Collections</a>
          <a href="#contact" onClick={onClose}>Contact</a>
        </nav>

        <div className="menu-modal__footer">
          <a href="#" className="menu-modal__social-icon" aria-label="Facebook">
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <path d="M18 2h-3a5 5 0 00-5 5v3H7v4h3v8h4v-8h3.81l.39-4h-4.2V7a1 1 0 011-1h3z" />
            </svg>
          </a>
          <a href="#" className="menu-modal__social-icon" aria-label="Instagram">
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <rect x="2" y="2" width="20" height="20" rx="5" ry="5" />
              <path d="M16 11.37A4 4 0 1112.63 8 4 4 0 0116 11.37z" />
              <line x1="17.5" y1="6.5" x2="17.51" y2="6.5" />
            </svg>
          </a>
          <a href="#" className="menu-modal__social-icon" aria-label="Twitter">
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <path d="M23 3a10.9 10.9 0 01-3.14 1.53 4.48 4.48 0 00-7.86 3v1A10.66 10.66 0 013 4s-4 9 5 13a11.64 11.64 0 01-7 2c9 5 20 0 20-11.5a4.5 4.5 0 00-.08-.83A7.72 7.72 0 0023 3z" />
            </svg>
          </a>
        </div>
      </div>
    </div>
  )
}
