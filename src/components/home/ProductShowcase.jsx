import React, { useRef, useState } from 'react'
import { Swiper, SwiperSlide } from 'swiper/react'
import { Autoplay, EffectFade } from 'swiper/modules'
import 'swiper/css'
import 'swiper/css/effect-fade'
import { useSelector, useDispatch } from 'react-redux'
import { useEffect } from 'react'
import { fetchProducts } from '../../store/productsSlice'
import ProductCard from '../shop/ProductCard'

export default function ProductShowcase() {
  const swiperRef = useRef(null)
  const [activeProduct, setActiveProduct] = useState(0)

  const dispatch = useDispatch()
  const { items, loading } = useSelector((state) => state.products)

  useEffect(() => {
    if (items.length === 0) {
      dispatch(fetchProducts())
    }
  }, [dispatch, items.length])

  // Use last 3 products for showcase
  const products = items.slice(-3)

  if (loading || products.length === 0) {
    return (
      <section className="product-showcase" id="shop">
        <ProductCard variant="showcase" />
      </section>
    )
  }

  return (
    <section className="product-showcase" id="shop">
      <Swiper
        modules={[Autoplay, EffectFade]}
        effect="fade"
        fadeEffect={{ crossFade: true }}
        speed={1800}
        grabCursor
        autoplay={{ delay: 3200, disableOnInteraction: false, pauseOnMouseEnter: true }}
        loop={true}
        onSwiper={(swiper) => {
          swiperRef.current = swiper
          setActiveProduct(swiper.realIndex)
        }}
        onSlideChange={(swiper) => setActiveProduct(swiper.realIndex)}
        className="showcase-swiper"
      >
        {products.map((product, idx) => (
          <SwiperSlide key={idx}>
            <ProductCard 
              product={product} 
              variant="showcase" 
              onPrev={() => swiperRef.current?.slidePrev()}
              onNext={() => swiperRef.current?.slideNext()}
            />
          </SwiperSlide>
        ))}
      </Swiper>
    </section>
  )
}
