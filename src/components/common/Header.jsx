import { useEffect, useRef, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import ProductCard from '../shop/ProductCard'
import { products } from '../../data/products'

export default function Header({ setView }) {
  const [scrollState, setScrollState] = useState('top')
  const lastScroll = useRef(0)
  const [isCartModalOpen, setIsCartModalOpen] = useState(false)
  const [isMenuModalOpen, setIsMenuModalOpen] = useState(false)

  const openCartModal = () => setIsCartModalOpen(true)
  const closeCartModal = () => setIsCartModalOpen(false)
  const openMenuModal = () => setIsMenuModalOpen(true)
  const closeMenuModal = () => setIsMenuModalOpen(false)

  const [isSearchOpen, setIsSearchOpen] = useState(false)
  const [searchQuery, setSearchQuery] = useState('')
  const [isSearching, setIsSearching] = useState(false)

  const toggleSearch = () => {
    setIsSearchOpen(!isSearchOpen)
    if (isSearchOpen) setSearchQuery('')
  }

  useEffect(() => {
    if (!searchQuery) { setIsSearching(false); return }
    setIsSearching(true)
    const timer = setTimeout(() => setIsSearching(false), 800)
    return () => clearTimeout(timer)
  }, [searchQuery])

  const filteredProducts = products.filter(p =>
    p.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
    (p.description && p.description.toLowerCase().includes(searchQuery.toLowerCase()))
  ).slice(0, 4)

  useEffect(() => {
    const handleScroll = () => {
      const current = window.scrollY
      if (current <= 10) setScrollState('top')
      else if (current > lastScroll.current) setScrollState('hidden')
      else setScrollState('glass')
      lastScroll.current = current
    }
    window.addEventListener('scroll', handleScroll, { passive: true })
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  const navigate = useNavigate()

  // Dynamic import to avoid circular deps
  const [CenterModal, setCenterModal] = useState(null)
  const [MenuModal, setMenuModal] = useState(null)

  useEffect(() => {
    import('./CenterModal').then(m => setCenterModal(() => m.default))
    import('./MenuModal').then(m => setMenuModal(() => m.default))
  }, [])

  return (
    <>
      <header className={`header header--${scrollState}`}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '16px' }}>
          <button className="header__menu-btn" onClick={openMenuModal} aria-label="menu">
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <path d="M4 6h16M4 12h16M4 18h16" />
            </svg>
          </button>
          <button aria-label="search" className="icon-btn" onClick={toggleSearch}>
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <circle cx="11" cy="11" r="7" />
              <line x1="21" y1="21" x2="16.65" y2="16.65" />
            </svg>
          </button>
        </div>

        <div
          className="header__logo-text"
          onClick={() => navigate('/')}
          style={{ cursor: 'pointer' }}
        >
          MNAME
        </div>

        <div className="header__right-icons">
          <button aria-label="account" className="icon-btn" onClick={() => navigate('/login')}>
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <circle cx="12" cy="8" r="4" />
              <path d="M4 20c0-4 4-6 8-6s8 2 8 6" />
            </svg>
          </button>
          <button aria-label="cart" className="icon-btn" onClick={openCartModal}>
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <circle cx="9" cy="21" r="1" />
              <circle cx="20" cy="21" r="1" />
              <path d="M1 1h4l2.68 13.39a2 2 0 002 1.61h9.72a2 2 0 002-1.61L23 6H6" />
            </svg>
            <span className="cart-badge">1</span>
          </button>
        </div>
      </header>

      {/* SEARCH BAR */}
      <div className={`header__search-container ${isSearchOpen ? 'header__search-container--open' : ''} ${scrollState === 'hidden' ? 'header__search-container--hidden' : ''}`}>
        <div className="header__search-bar">
          <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="#666" strokeWidth="2">
            <circle cx="11" cy="11" r="7" />
            <line x1="21" y1="21" x2="16.65" y2="16.65" />
          </svg>
          <input
            type="text"
            placeholder="Search fragrances..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="header__search-input"
            autoFocus={isSearchOpen}
          />
          <button 
            type="button" 
            onClick={() => searchQuery ? setSearchQuery('') : setIsSearchOpen(false)}
            style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', color: '#999', transition: 'color 0.2s ease' }}
            onMouseEnter={(e) => e.currentTarget.style.color = '#333'}
            onMouseLeave={(e) => e.currentTarget.style.color = '#999'}
            aria-label="Close search"
          >
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <line x1="18" y1="6" x2="6" y2="18" />
              <line x1="6" y1="6" x2="18" y2="18" />
            </svg>
          </button>
        </div>

        {searchQuery && (
          <div className="header__search-results">
            {isSearching ? (
              <div className="header__search-skeleton-grid">
                {[1, 2, 3, 4].map(i => (
                  <ProductCard key={i} variant="search" />
                ))}
              </div>
            ) : filteredProducts.length > 0 ? (
              <div className="header__search-grid">
                {filteredProducts.map(product => (
                  <ProductCard key={product.id} product={product} variant="search" />
                ))}
              </div>
            ) : (
              <div className="header__search-empty">No products found for "{searchQuery}"</div>
            )}
          </div>
        )}
      </div>

      {CenterModal && <CenterModal isOpen={isCartModalOpen} onClose={closeCartModal} />}
      {MenuModal && <MenuModal isOpen={isMenuModalOpen} onClose={closeMenuModal} setView={setView} />}
    </>
  )
}
