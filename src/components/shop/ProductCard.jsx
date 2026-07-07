import React from 'react'

// ─────────────────────────────────────────────
// SKELETON COMPONENTS (per variant)
// ─────────────────────────────────────────────

function SearchCardSkeleton() {
  return (
    <div className="skeleton-card" style={{ display: 'flex', alignItems: 'center', gap: '12px', padding: '10px', borderRadius: '10px' }}>
      <div className="skeleton-img" style={{ width: '56px', height: '56px', flexShrink: 0, borderRadius: '8px' }}></div>
      <div style={{ flex: 1 }}>
        <div className="skeleton-text" style={{ width: '70%', marginBottom: '6px' }}></div>
        <div className="skeleton-text" style={{ width: '40%' }}></div>
      </div>
    </div>
  )
}

function DefaultCardSkeleton() {
  return (
    <div className="skeleton-card">
      <div className="skeleton-img"></div>
      <div style={{ padding: '12px 14px 16px' }}>
        <div className="skeleton-text" style={{ width: '70%', marginBottom: '8px' }}></div>
        <div className="skeleton-text" style={{ width: '40%' }}></div>
      </div>
    </div>
  )
}

// ─────────────────────────────────────────────
// SEARCH VARIANT  — compact row card (Header)
// ─────────────────────────────────────────────
function SearchCard({ product }) {
  return (
    <div className="pc-search">
      <div className="pc-search__img-wrap">
        <img src={product.image} alt={product.name} className="pc-search__img" />
      </div>
      <div className="pc-search__info">
        <p className="pc-search__name">{product.name}</p>
        <div className="pc-search__price-row">
          <span className="pc-search__price">{product.price}</span>
          {product.original && (
            <span className="pc-search__original">{product.original}</span>
          )}
        </div>
      </div>
    </div>
  )
}

// ─────────────────────────────────────────────
// JOURNEY / SHOP VARIANT — uses original .product-card styles
// ─────────────────────────────────────────────
function DefaultCard({ product }) {
  return (
    <div className="product-card">
      <div className="product-card__img-wrap">
        <img src={product.image} alt={product.name} className="product-card__img" />
        <button className="product-card__cart-btn" type="button" aria-label="Add to cart">
          <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
            <circle cx="9" cy="21" r="1" />
            <circle cx="20" cy="21" r="1" />
            <path d="M1 1h4l2.68 13.39a2 2 0 002 1.61h9.72a2 2 0 002-1.61L23 6H6" />
          </svg>
        </button>
      </div>
      <div className="product-card__body">
        <h3 className="product-card__name">{product.name}</h3>
        <div className="product-card__price-row">
          <span className="product-card__price">{product.price}</span>
          {product.original && (
            <span className="product-card__original">{product.original}</span>
          )}
        </div>
      </div>
    </div>
  )
}

// ─────────────────────────────────────────────
// SHOWCASE VARIANT (Used in ProductShowcase)
// ─────────────────────────────────────────────
function ShowcaseCardSkeleton() {
  return (
    <div className="product-showcase__container">
      <div className="product-showcase__left">
        <div className="skeleton skeleton-img-showcase"></div>
      </div>
      <div className="product-showcase__right skeleton-right">
        <div className="skeleton skeleton-text-sm short" style={{ marginBottom: '8px' }}></div>
        <div className="skeleton skeleton-title" style={{ marginBottom: '10px' }}></div>
        <div className="skeleton skeleton-text-sm short" style={{ marginBottom: '14px', height: '16px' }}></div>
        <div className="skeleton skeleton-text-sm long"></div>
        <div className="skeleton skeleton-text-sm long"></div>
        
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: '12px', margin: '18px 0', borderBottom: '1px solid rgba(23, 23, 26, 0.1)', paddingBottom: '18px' }}>
           <div>
              <div className="skeleton skeleton-text-sm short" style={{ height: '10px', marginBottom: '7px' }}></div>
              <div className="skeleton skeleton-text-sm"></div>
           </div>
           <div>
              <div className="skeleton skeleton-text-sm short" style={{ height: '10px', marginBottom: '7px' }}></div>
              <div className="skeleton skeleton-text-sm"></div>
           </div>
           <div>
              <div className="skeleton skeleton-text-sm short" style={{ height: '10px', marginBottom: '7px' }}></div>
              <div className="skeleton skeleton-text-sm"></div>
           </div>
        </div>

        <div style={{ display: 'flex', gap: '10px', width: '100%' }}>
          <div className="skeleton" style={{ width: '80px', height: '46px', borderRadius: '30px' }}></div>
          <div className="skeleton" style={{ flex: 1, height: '46px', borderRadius: '30px' }}></div>
          <div className="skeleton" style={{ width: '86px', height: '46px', borderRadius: '30px' }}></div>
        </div>
      </div>
    </div>
  )
}

function ShowcaseCard({ product, onPrev, onNext }) {
  return (
    <div className="product-showcase__container">
      <div className="product-showcase__left" aria-label={`${product.name} preview`}>
        <div className="product-showcase__strip-grid">
          {[0, 1, 2, 3].map((i) => (
            <div className="product-showcase__strip" key={i}>
              <div
                className="product-showcase__strip-img"
                style={{
                  backgroundImage: `url(${product.image})`,
                  backgroundPosition: `${i * (100 / 3)}% center`,
                }}
              />
            </div>
          ))}
        </div>
      </div>

      <div className="product-showcase__right">
        <span className="product__eyebrow">Explore Collection</span>
        <h2 className="product__title">
          <span className="product__name">{product.name}</span>
          <span className="product__separator">|</span>
          <span className="product__size">{product.size || '50 ML'}</span>
          <span className="product__accent">\ {product.type || 'EAU DE PARFUM'}</span>
        </h2>
        <div className="product__reviews">
          <div className="product__stars">
            {[...Array(5)].map((_, i) => (
              <svg key={i} width="16" height="16" viewBox="0 0 24 24" fill="currentColor">
                <path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z" />
              </svg>
            ))}
          </div>
          <span className="product__review-count">{product.reviews || '240'} reviews</span>
        </div>
        <p className="product__description">{product.description}</p>
        
        {product.notes && (
          <div className="product__notes">
            <div className="note-col">
              <h4>THE INTRODUCTION:</h4>
              <p>{product.notes.intro}</p>
            </div>
            <div className="note-col">
              <h4>THE DISCOVERY:</h4>
              <p>{product.notes.discovery}</p>
            </div>
            <div className="note-col">
              <h4>THE IMPRESSION:</h4>
              <p>{product.notes.impression}</p>
            </div>
          </div>
        )}

        <div className="product__action-row">
          <div className="product__size-selector" aria-label="selected size">
            <button className="size-btn active">{product.size || '50 ML'}</button>
          </div>
          <button className="add-to-cart-btn">
            <span className="btn-text">ADD TO CART</span>
            <span className="btn-price">{product.price}</span>
          </button>
          <div className="product__pagination" aria-label="product slides">
            <button
              aria-label="previous product"
              className="product__arrow-btn"
              onClick={onPrev}
              type="button"
            >
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <path d="M15 18l-6-6 6-6" />
              </svg>
            </button>
            <button
              aria-label="next product"
              className="product__arrow-btn"
              onClick={onNext}
              type="button"
            >
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <path d="M9 18l6-6-6-6" />
              </svg>
            </button>
          </div>
        </div>
      </div>
    </div>
  )
}

// ─────────────────────────────────────────────
// MAIN EXPORT — ProductCard
// Props:
//   product  — product object (if undefined/null → renders skeleton)
//   variant  — "search" | "journey" | "shop" | "showcase" (default: "shop")
//   onPrev   — (showcase only) function for previous slide
//   onNext   — (showcase only) function for next slide
// ─────────────────────────────────────────────
export default function ProductCard({ product, variant = 'shop', onPrev, onNext }) {
  if (!product) {
    if (variant === 'search') return <SearchCardSkeleton />
    if (variant === 'showcase') return <ShowcaseCardSkeleton />
    return <DefaultCardSkeleton />
  }

  if (variant === 'search') return <SearchCard product={product} />
  if (variant === 'showcase') return <ShowcaseCard product={product} onPrev={onPrev} onNext={onNext} />
  
  return <DefaultCard product={product} />
}
