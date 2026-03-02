import { useState, useEffect } from 'react'

interface Product {
  id: number
  name: string
  price: number
  image: string
  rating: number
  reviews: number
  description: string
  stock: number
}

interface ProductDetailsProps {
  productId: number
  onAddToCart: (product: Product) => void
  onBackClick: () => void
}

export default function ProductDetails({ productId, onAddToCart, onBackClick }: ProductDetailsProps) {
  const [product, setProduct] = useState<Product | null>(null)
  const [quantity, setQuantity] = useState(1)
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    // Fetch product details from backend
    fetch(`http://localhost:3000/api/products/${productId}`)
      .then(res => res.json())
      .then(data => {
        setProduct(data)
        setLoading(false)
      })
      .catch(err => {
        // Demo data
        setProduct({
          id: productId,
          name: 'Premium Product',
          price: 99.99,
          image: '📦',
          rating: 4.7,
          reviews: 256,
          description: 'This is a high-quality product with exceptional features and durability. Perfect for everyday use.',
          stock: 25,
        })
        setLoading(false)
      })
  }, [productId])

  if (loading) return <div className="loading">Loading...</div>
  if (!product) return <div className="error">Product not found</div>

  return (
    <div className="product-details">
      <button className="back-btn" onClick={onBackClick}>← Back to Products</button>
      
      <div className="details-container">
        <div className="details-image">
          <div className="large-image">{product.image}</div>
        </div>
        
        <div className="details-info">
          <h1>{product.name}</h1>
          
          <div className="rating-section">
            <span className="stars">{'⭐'.repeat(Math.floor(product.rating))}</span>
            <span className="rating-value">{product.rating}</span>
            <span className="reviews">({product.reviews} customer reviews)</span>
          </div>

          <div className="price-section">
            <h2 className="price">${product.price}</h2>
            <span className={`stock ${product.stock > 0 ? 'in-stock' : 'out-of-stock'}`}>
              {product.stock > 0 ? `✓ In Stock (${product.stock} available)` : 'Out of Stock'}
            </span>
          </div>

          <p className="description">{product.description}</p>

          <div className="purchase-section">
            <div className="quantity-selector">
              <label>Quantity:</label>
              <button onClick={() => setQuantity(Math.max(1, quantity - 1))}>−</button>
              <input type="number" value={quantity} onChange={(e) => setQuantity(parseInt(e.target.value) || 1)} min="1" />
              <button onClick={() => setQuantity(quantity + 1)}>+</button>
            </div>

            <button
              className="add-to-cart-btn"
              onClick={() => {
                onAddToCart({ ...product, quantity })
                setQuantity(1)
              }}
              disabled={product.stock === 0}
            >
              🛒 Add to Cart
            </button>
          </div>

          <div className="features">
            <h3>Key Features</h3>
            <ul>
              <li>✓ High Quality Material</li>
              <li>✓ 2 Year Warranty</li>
              <li>✓ Free Shipping</li>
              <li>✓ 30 Day Money Back Guarantee</li>
            </ul>
          </div>
        </div>
      </div>
    </div>
  )
}
