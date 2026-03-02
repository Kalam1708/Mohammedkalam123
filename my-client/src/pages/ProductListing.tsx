import { useState, useEffect } from 'react'

interface Product {
  id: number
  name: string
  price: number
  image: string
  rating: number
  reviews: number
}

interface ProductListingProps {
  onProductSelect: (productId: number) => void
}

export default function ProductListing({ onProductSelect }: ProductListingProps) {
  const [products, setProducts] = useState<Product[]>([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)

  useEffect(() => {
    // Fetch products from backend
    fetch('http://localhost:3000/api/products')
      .then(res => res.json())
      .then(data => {
        setProducts(data)
        setLoading(false)
      })
      .catch(err => {
        // Fallback demo data
        setProducts([
          {
            id: 1,
            name: 'Premium Wireless Headphones',
            price: 79.99,
            image: '🎧',
            rating: 4.5,
            reviews: 128,
          },
          {
            id: 2,
            name: 'Ultra-Fast USB-C Cable',
            price: 19.99,
            image: '🔌',
            rating: 4.8,
            reviews: 256,
          },
          {
            id: 3,
            name: 'Portable Power Bank',
            price: 49.99,
            image: '🔋',
            rating: 4.6,
            reviews: 189,
          },
          {
            id: 4,
            name: 'Smart Watch Pro',
            price: 299.99,
            image: '⌚',
            rating: 4.7,
            reviews: 342,
          },
          {
            id: 5,
            name: 'Wireless Mouse',
            price: 39.99,
            image: '🖱️',
            rating: 4.4,
            reviews: 95,
          },
          {
            id: 6,
            name: 'Mechanical Keyboard',
            price: 129.99,
            image: '⌨️',
            rating: 4.9,
            reviews: 201,
          },
        ])
        setLoading(false)
      })
  }, [])

  if (loading) return <div className="loading">Loading products...</div>
  if (error) return <div className="error">{error}</div>

  return (
    <div className="product-listing">
      <div className="listing-header">
        <h1>Featured Products</h1>
        <p>Browse our amazing collection of tech products</p>
      </div>
      <div className="products-grid">
        {products.map(product => (
          <div
            key={product.id}
            className="product-card"
            onClick={() => onProductSelect(product.id)}
          >
            <div className="product-image">{product.image}</div>
            <div className="product-info">
              <h3>{product.name}</h3>
              <div className="product-rating">
                <span className="stars">{'⭐'.repeat(Math.floor(product.rating))}</span>
                <span className="rating-value">{product.rating}</span>
                <span className="reviews">({product.reviews} reviews)</span>
              </div>
              <div className="product-footer">
                <span className="price">${product.price}</span>
                <button className="view-btn">View Details</button>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}
