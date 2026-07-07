import React, { useEffect } from 'react'
import { useSelector, useDispatch } from 'react-redux'
import { fetchProducts } from '../../store/productsSlice'
import ProductCard from './ProductCard'

const SKELETON_COUNT = 8

export default function Shop() {
  const dispatch = useDispatch()
  const { items, loading } = useSelector((state) => state.products)

  useEffect(() => {
    if (items.length === 0) {
      dispatch(fetchProducts())
    }
  }, [dispatch, items.length])

  return (
    <div className="shop-page">
      <div className="shop-header">
        <h1 className="shop-title">Our Collection</h1>
        <p className="shop-subtitle">Discover your signature scent from our exclusive range of luxury fragrances.</p>
      </div>

      <div className="shop-grid">
        {loading
          ? Array.from({ length: SKELETON_COUNT }).map((_, i) => (
              <ProductCard key={i} variant="shop" />
            ))
          : items.map((product) => (
              <ProductCard key={product.id} product={product} variant="shop" />
            ))}
      </div>
    </div>
  )
}
