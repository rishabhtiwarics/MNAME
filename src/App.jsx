import { BrowserRouter as Router, Routes, Route } from 'react-router-dom'
import MainLayout from './layouts/MainLayout'
import AuthLayout from './layouts/AuthLayout'
import Home from './pages/Home'
import Shop from './components/shop/Shop'
import Login from './pages/auth/Login'
import Register from './pages/auth/Register'
import ForgotPassword from './pages/auth/ForgotPassword'
import Header from './components/common/Header'
import ScrollProgressIndicator from './components/common/ScrollProgressIndicator'

export default function App() {
  return (
    <Router>
      <ScrollProgressIndicator />
      <Routes>
        {/* Routes with Sidebar */}
        <Route element={<MainLayout />}>
          <Route path="/" element={<Home />} />
          <Route path="/shop" element={
            <>
              <Header />
              <Shop />
            </>
          } />
        </Route>

        {/* Routes without Sidebar */}
        <Route element={<AuthLayout />}>
          <Route path="/login" element={<Login />} />
          <Route path="/register" element={<Register />} />
          <Route path="/forgot-password" element={<ForgotPassword />} />
        </Route>
      </Routes>
    </Router>
  )
}

