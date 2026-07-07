export default function ComboOffer() {
  const rotatingText = 'EXCLUSIVE COMBO OFFER • LIMITED TIME DEAL • '

  return (
    <section className="combo-offer-section" aria-label="combo offer">
      <div className="combo-offer">
        <div className="combo-offer__image-panel">
          <img
            src="/comboimg.png"
            alt="Premium perfume combo set"
            className="combo-offer__image"
          />
        </div>

        <div className="combo-badge-wrapper">
          <svg className="combo-badge__ring" viewBox="0 0 200 200">
            <defs>
              <path
                id="circlePath"
                d="M 100,100 m -75,0 a 75,75 0 1,1 150,0 a 75,75 0 1,1 -150,0"
              />
            </defs>
            <text className="combo-badge__ring-text">
              <textPath href="#circlePath" startOffset="0%">
                {rotatingText}
              </textPath>
            </text>
          </svg>
          <div className="combo-badge__inner">
            <span className="combo-badge__label">COMBO</span>
            <span className="combo-badge__price">₹1,999</span>
            <span className="combo-badge__sub">2 Perfumes</span>
          </div>
        </div>

        <div className="combo-offer__video-panel">
          <video
            className="combo-offer__video"
            src="/combobannerbg.mov"
            autoPlay
            muted
            loop
            playsInline
          />
        </div>
      </div>

      <div className="combo-offer__overlay-container">
        <div className="combo-offer__overlay">
          <span className="combo-offer__eyebrow">Limited Combo Offer</span>
          <h3 className="combo-offer__title">Signature Perfume Duo</h3>
          <div className="combo-offer__price-row">
            <span className="combo-offer__price-current">₹1,999</span>
            <span className="combo-offer__price-original">₹3,498</span>
            <span className="combo-offer__discount-badge">43% OFF</span>
          </div>
          <button className="combo-offer__button" type="button">
            <span>SHOP THE COMBO</span>
            <div className="combo-offer__button-icon">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                <line x1="5" y1="12" x2="19" y2="12"></line>
                <polyline points="12 5 19 12 12 19"></polyline>
              </svg>
            </div>
          </button>
        </div>
      </div>
    </section>
  )
}
