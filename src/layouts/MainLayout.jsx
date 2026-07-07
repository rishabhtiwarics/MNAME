import React from 'react'
import { Outlet } from 'react-router-dom'
import Sidebar from '../components/common/Sidebar'
import Footer from '../components/common/Footer'

export default function MainLayout() {
  return (
    <div className="app">
      <Sidebar />
      <Outlet />
      <Footer />
    </div>
  )
}
