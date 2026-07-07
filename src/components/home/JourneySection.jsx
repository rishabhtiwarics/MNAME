import React, { useEffect } from 'react'
import { useSelector, useDispatch } from 'react-redux'
import { fetchProducts } from '../../store/productsSlice'
import ProductCard from '../shop/ProductCard'

const JOURNEY_COUNT = 5

export default function JourneySection() {
  const dispatch = useDispatch()
  const { items, loading } = useSelector((state) => state.products)

  useEffect(() => {
    if (items.length === 0) {
      dispatch(fetchProducts())
    }
  }, [dispatch, items.length])

  // Show first 5 products (or 5 skeletons while loading)
  const products = items.slice(0, JOURNEY_COUNT)

  return (
    <section className="journey-section" id="shop">
      <div className="journey-section__container">
        <div className="journey-section__header">
          <div className="journey-section__header-left">
            <span className="journey-section__eyebrow">Curated For You</span>
            <h2 className="journey-section__title">Begin your journey. Discover your fragrance.</h2>
          </div>
          <a href="#collection" className="journey-section__viewall">
            VIEW ALL
            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
              <path d="M5 12h14M12 5l7 7-7 7" />
            </svg>
          </a>
        </div>

        <div className="journey-layout">
          <div className="journey-banner">
            <img src="/BestSellers.jfif" alt="Hero Banner" className="journey-banner__img" />
            <div className="journey-banner__content">
              <div className="journey-banner__badge">UP TO 50% OFF</div>
              <h3 className="journey-banner__title">Super Natural<br />Beauty</h3>
              <div className="journey-banner__price-row">
                <span className="journey-banner__price">₹1,999</span>
                <span className="journey-banner__original">₹3,499</span>
                <span className="journey-banner__off">42% OFF</span>
              </div>
              <button className="journey-banner__btn" type="button">
                SHOP NOW
                <span className="journey-banner__btn-icon">
                  <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
                    <path d="M5 12h14M12 5l7 7-7 7" />
                  </svg>
                </span>
              </button>
            </div>
          </div>

          <div className="journey-grid">
            {loading
              ? Array.from({ length: JOURNEY_COUNT }).map((_, i) => (
                  <ProductCard key={i} variant="journey" />
                ))
              : products.map((product) => (
                  <ProductCard key={product.id} product={product} variant="journey" />
                ))}
          </div>
        </div>
      </div>
    </section>
  )
}
