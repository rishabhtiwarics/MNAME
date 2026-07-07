import React from 'react'
import { Outlet } from 'react-router-dom'

export default function AuthLayout() {
  return (
    <div className="app app--auth">
      <Outlet />
    </div>
  )
}
