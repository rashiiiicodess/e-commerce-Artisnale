import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.jsx'
import { CartProvider } from './context/CartContext.jsx'
import { WishProvider } from './context/wishContext.jsx'
import {OrderProvider} from './context/orderContext.jsx'


createRoot(document.getElementById('root')).render(
  <StrictMode>
    <OrderProvider>
    <WishProvider>
    <CartProvider>
    <App />
    </CartProvider>
    </WishProvider>
    </OrderProvider>
  </StrictMode>,
)
