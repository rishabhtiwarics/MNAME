import React from 'react'
import NewHero from '../components/home/NewHero'
import ProductShowcase from '../components/home/ProductShowcase'
import ComboOffer from '../components/home/ComboOffer'
import JourneySection from '../components/home/JourneySection'
import DiscoveryMarquee from '../components/home/DiscoveryMarquee'
import InstagramSection from '../components/home/InstagramSection'
import { useNavigate } from 'react-router-dom'

export default function Home() {
  const navigate = useNavigate()
  
  // Adapt old setView logic for the router
  const setView = (view) => {
    if (view === 'shop') navigate('/shop')
    else navigate('/')
  }

  return (
    <>
      <NewHero setView={setView} />
      <ProductShowcase />
      <ComboOffer />
      <JourneySection />
      <DiscoveryMarquee />
      <InstagramSection />
    </>
  )
}
