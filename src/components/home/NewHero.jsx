import { useEffect, useRef, useState } from 'react'
import Header from '../common/Header'

const ANNOUNCEMENTS = [
  'Free shipping on perfume orders above Rs. 999',
  'New luxury fragrance collection is now live',
  'Buy 2 perfumes and get 10% off today',
]

export default function NewHero({ setView }) {
  const timeoutRef = useRef(null)
  const [announcementIndex, setAnnouncementIndex] = useState(0)
  const [isChanging, setIsChanging] = useState(false)
  const [showAnnouncement, setShowAnnouncement] = useState(true)

  const changeAnnouncement = (direction = 1) => {
    clearTimeout(timeoutRef.current)
    setIsChanging(true)

    timeoutRef.current = setTimeout(() => {
      setAnnouncementIndex((current) => (
        current + direction + ANNOUNCEMENTS.length
      ) % ANNOUNCEMENTS.length)
      setIsChanging(false)
    }, 180)
  }

  useEffect(() => {
    const interval = setInterval(() => changeAnnouncement(1), 3200)
    const handleScroll = () => setShowAnnouncement(window.scrollY <= 10)

    window.addEventListener('scroll', handleScroll, { passive: true })
    handleScroll()

    return () => {
      clearInterval(interval)
      clearTimeout(timeoutRef.current)
      window.removeEventListener('scroll', handleScroll)
    }
  }, [])

  return (
    <section className={`new-hero${showAnnouncement ? ' new-hero--top' : ''}`} id="home">
      <div className={`announcement announcement--top${showAnnouncement ? '' : ' announcement--hidden'}`}>
        <button aria-label="previous announcement" className="announcement__arrow" onClick={() => changeAnnouncement(-1)}>
          <svg width="10" height="10" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
            <path d="M15 18l-6-6 6-6" />
          </svg>
        </button>
        <p className={`announcement__text${isChanging ? ' is-changing' : ''}`}>
          {ANNOUNCEMENTS[announcementIndex]}
        </p>
        <button aria-label="next announcement" className="announcement__arrow" onClick={() => changeAnnouncement(1)}>
          <svg width="10" height="10" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
            <path d="M9 18l6-6-6-6" />
          </svg>
        </button>
      </div>

      <Header setView={setView} />

      <div className="new-hero__stage">
        <video
          className="new-hero__video"
          src='/Hero Section (1).mp4'
          autoPlay
          muted
          loop
          playsInline
        />
        <div className="new-hero__overlay-bottom" />

        <div className="new-hero__layout">
          <div className="new-hero__content">
            <p className="new-hero__eyebrow">New Collection · 2025</p>
            <h1 className="new-hero__title">Aura</h1>
            <p className="new-hero__subtitle">The Signature of Luxury Fragrance</p>
            <p className="new-hero__tagline">Crafted for those who wear silence as a statement</p>
            <a href="#shop" className="new-hero__cta">
              <span className="cta-text">Explore Collection</span>
              <svg className="cta-icon" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <path d="M5 12h14M12 5l7 7-7 7" />
              </svg>
            </a>
          </div>

          <div className="new-hero__categories">
            <a href="#woody" className="hero-cat">
              <img src="/categorie1.jfif" alt="Woody" className="hero-cat__img" />
              <div className="hero-cat__info">
                <span className="hero-cat__name">Woody</span>
                <span className="hero-cat__count">12 scents</span>
              </div>
            </a>
            <a href="#oriental" className="hero-cat">
              <img src="/categorie2.jfif" alt="Oriental" className="hero-cat__img" />
              <div className="hero-cat__info">
                <span className="hero-cat__name">Oriental</span>
                <span className="hero-cat__count">8 scents</span>
              </div>
            </a>
            <a href="#floral" className="hero-cat">
              <img src="/categorie3.jfif" alt="Floral" className="hero-cat__img" />
              <div className="hero-cat__info">
                <span className="hero-cat__name">Floral</span>
                <span className="hero-cat__count">15 scents</span>
              </div>
            </a>
          </div>
        </div>
      </div>
    </section>
  )
}
