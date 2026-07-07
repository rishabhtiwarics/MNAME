import React from 'react'

export default function DiscoveryMarquee() {
  return (
    <section className="discovery-marquee">
      <div className="discovery-marquee__bg" />
      <div className="discovery-marquee__overlay" />
      <div className="discovery-marquee__ticker">
        <div className="discovery-marquee__track">
          <span>Discover the Essence of Luxury • Discover the Essence of Luxury • Discover the Essence of Luxury • Discover the Essence of Luxury • </span>
        </div>
      </div>
      <img src="/bg-images.png" alt="Luxury Fragrance" className="discovery-marquee__product" />
    </section>
  )
}
