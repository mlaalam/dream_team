import { Route, Routes } from 'react-router-dom'
import './App.css'

import AboutUs from './pages/AboutUs'
import Contact from './pages/Contact'
import Home from './pages/Home'
import Services from './pages/Services'
import PrivacyPolicy from './pages/PrivacyPolicy'
import MainPages from './layouts/MainPages'
import TermsOfUse from './pages/TermsOfUse'
import RefundPolicy from './pages/RefundPolicy'
import ShippingPolicy from './pages/ShippingPolicy'
import Chat from './pages/Chat'
import { useState, useEffect } from 'react'
import Login from './pages/auth/login'
import Register from './pages/auth/register'
import PublicRoute from './layouts/PublicRoute'
import ProtectedRoute from './layouts/ProtectedRoute'
import Profile from './components/client/Profile'
import Navbar from './components/layout/Navbar'
import Footer from './components/layout/Footer'
import FavoriteServices from './components/client/FavoriteServices'

function App() {
const [showChat , setShowChat] = useState(false)

  return (
    <div className="text-white">
      <Navbar />
      <Chat isOpen={showChat} onClose={()=>setShowChat(false)} />
     <Routes>
        <Route path='/' element={<MainPages /> } />
        <Route path='/services' element={<Services />} />
        <Route element={<PublicRoute />}>
          <Route path='/login' element={<Login />} />
          <Route path='/register' element={<Register />} />
        </Route>
        <Route element={<ProtectedRoute />}>
          <Route path="/profile" element={<Profile />} />
          <Route path="/favorites" element={<FavoriteServices />} />
        </Route>
        <Route path="/privacy-policy" element={<PrivacyPolicy />} />
        <Route path="/terms-of-use" element={<TermsOfUse />} />
        <Route path="/refund-cancellation" element={<RefundPolicy />} />
        <Route path="/shipping-digital" element={<ShippingPolicy />} />
      </Routes>
      <Footer />
    </div>
  )
}

export default App
