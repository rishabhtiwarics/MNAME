export default function CenterModal({ isOpen, onClose }) {
  if (!isOpen) return null

  return (
    <div className="center-modal-overlay" onClick={onClose}>
      <div className="center-modal" onClick={e => e.stopPropagation()}>
        <button className="center-modal__close" onClick={onClose} aria-label="close">
          <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
            <path d="M18 6L6 18M6 6l12 12" />
          </svg>
        </button>

        <p className="center-modal__message">CONGRATULATIONS! YOU'VE GOT FREE SHIPPING.</p>

        <div className="center-modal__header">
          <span>PRODUCT</span>
          <span>TOTAL</span>
        </div>

        <div className="center-modal__item">
          <div className="center-modal__item-image">
            <div className="center-modal__item-overlay-text">Somersault<br/><span style={{fontSize:'8px', fontWeight:'normal'}}>Engrave on Glass</span></div>
          </div>
          <div className="center-modal__item-details">
            <div className="center-modal__item-title-row">
              <span className="center-modal__item-name">SOMERSAULT</span>
              <span className="center-modal__item-price">RS. 1,899.00</span>
            </div>
            <div className="center-modal__item-subprice">RS. 1,899.00</div>
            <div className="center-modal__item-actions">
              <div className="center-modal__qty">
                <button aria-label="decrease">-</button>
                <span>1</span>
                <button aria-label="increase">+</button>
              </div>
              <button className="center-modal__remove" aria-label="remove">
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
                  <path d="M3 6h18M19 6v14a2 2 0 01-2 2H7a2 2 0 01-2-2V6m3 0V4a2 2 0 012-2h4a2 2 0 012 2v2" />
                </svg>
              </button>
            </div>
          </div>
        </div>

        <div className="center-modal__totals">
          <div className="center-modal__total-row"><span>CART TOTAL</span><span>RS. 1,899.00</span></div>
          <div className="center-modal__total-row"><span>SUBTOTAL</span><span>RS. 1,899.00</span></div>
          <p className="center-modal__tax-note">TAX INCLUDED AND SHIPPING CALCULATED AT CHECKOUT</p>
        </div>

        <div className="center-modal__buttons">
          <button className="btn-checkout">CHECKOUT</button>
          <button className="btn-viewcart">VIEW CART</button>
        </div>
      </div>
    </div>
  )
}
