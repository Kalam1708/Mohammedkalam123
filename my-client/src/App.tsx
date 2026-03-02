import { useState } from 'react'
import './App.css'
import Navbar from './components/Navbar'
import ProductListing from './pages/ProductListing'
import ProductDetails from './pages/ProductDetails'
import Cart from './pages/Cart'
import Checkout from './pages/Checkout'

type Page = 'home' | 'product' | 'cart' | 'checkout'

interface SelectedProduct {
  id: number
}

function App() {
  const [currentPage, setCurrentPage] = useState<Page>('home')
  const [selectedProduct, setSelectedProduct] = useState<SelectedProduct | null>(null)
  const [cartItems, setCartItems] = useState<any[]>([])

  const handleProductSelect = (productId: number) => {
    setSelectedProduct({ id: productId })
    setCurrentPage('product')
  }

  const handleAddToCart = (product: any) => {
    const existingItem = cartItems.find(item => item.id === product.id)
    if (existingItem) {
      setCartItems(cartItems.map(item =>
        item.id === product.id ? { ...item, quantity: item.quantity + 1 } : item
      ))
    } else {
      setCartItems([...cartItems, { ...product, quantity: 1 }])
    }
  }

  const handleRemoveFromCart = (productId: number) => {
    setCartItems(cartItems.filter(item => item.id !== productId))
  }

  const handleUpdateQuantity = (productId: number, quantity: number) => {
    if (quantity <= 0) {
      handleRemoveFromCart(productId)
    } else {
      setCartItems(cartItems.map(item =>
        item.id === productId ? { ...item, quantity } : item
      ))
    }
  }

  return (
    <div className="app">
      <Navbar
        cartCount={cartItems.length}
        onCartClick={() => setCurrentPage('cart')}
        onLogoClick={() => setCurrentPage('home')}
      />
      <main>
        {currentPage === 'home' && (
          <ProductListing onProductSelect={handleProductSelect} />
        )}
        {currentPage === 'product' && selectedProduct && (
          <ProductDetails
            productId={selectedProduct.id}
            onAddToCart={handleAddToCart}
            onBackClick={() => setCurrentPage('home')}
          />
        )}
        {currentPage === 'cart' && (
          <Cart
            items={cartItems}
            onRemoveItem={handleRemoveFromCart}
            onUpdateQuantity={handleUpdateQuantity}
            onCheckout={() => setCurrentPage('checkout')}
          />
        )}
        {currentPage === 'checkout' && (
          <Checkout
            items={cartItems}
            onBackClick={() => setCurrentPage('cart')}
            onOrderComplete={() => {
              setCartItems([])
              setCurrentPage('home')
            }}
          />
        )}
      </main>
    </div>
  )
}

export default App
