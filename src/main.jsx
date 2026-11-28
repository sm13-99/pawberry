
import React from 'react'
import ReactDOM from 'react-dom/client'
import { BrowserRouter, Routes, Route } from 'react-router-dom'

import App from './App.jsx'
import Shop from './pages/Shop.jsx'
import Cart from './pages/Cart.jsx'
import Playground from './pages/Playground'
import About from './pages/About'
import BrandPage from './pages/BrandPage'
import Checkout from './pages/Checkout'
import OrderConfirmation from './pages/OrderConfirmation'

import Footer from './components/Footer'
import PageLoader from './components/PageLoader'
import { CartProvider } from './context/CartContext'

import './index.css'

ReactDOM.createRoot(document.getElementById('root')).render(
  <React.StrictMode>
    <BrowserRouter>
      <CartProvider>

        <Routes>
          <Route path="/" element={<App />} />
          <Route path="/shop" element={<Shop />} />
          <Route path="/cart" element={<Cart />} />
          <Route path="/playground" element={<Playground />} />
          <Route path="/about" element={<About />} />
          <Route path="/brand" element={<BrandPage />} />
          <Route path="/checkout" element={<Checkout />} />
          <Route path="/order-confirmation" element={<OrderConfirmation />} />
        </Routes>

        {/* Pawberry Loading Animation */}
        <PageLoader />

        {/* Shared Footer */}
        <Footer />

      </CartProvider>
    </BrowserRouter>
  </React.StrictMode>
)
