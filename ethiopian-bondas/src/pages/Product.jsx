import { useState } from 'react'
import { useParams, Link, useNavigate } from 'react-router-dom'
import { products } from '../data/products'

const TelegramIcon = () => (
  <svg className="w-6 h-6" fill="currentColor" viewBox="0 0 24 24">
    <path d="M11.944 0A12 12 0 0 0 0 12a12 12 0 0 0 12 12 12 12 0 0 0 12-12A12 12 0 0 0 12 0a12 12 0 0 0-0.056 0zm4.962 7.224c.1-.002.321.023.465.14a.506.506 0 0 1 .171.325c.016.093.036.306.02.472-.18 1.898-.962 6.502-1.36 8.627-.168.9-.499 1.201-.82 1.23-.696.064-1.225-.46-1.9-.902-1.056-.692-1.653-1.124-2.678-1.8-1.185-.781-.417-1.21.258-1.91.177-.184 3.247-2.977 3.307-3.23.007-.032.014-.15-.056-.212s-.174-.041-.249-.024c-.106.024-1.793 1.14-5.061 3.345-.48.33-.913.49-1.302.48-.428-.008-1.252-.241-1.865-.44-.752-.245-1.349-.374-1.297-.789.027-.216.325-.437.893-.663 3.498-1.524 5.83-2.529 6.998-3.014 3.332-1.386 4.025-1.627 4.476-1.635z"/>
  </svg>
)

const Product = () => {
  const { id } = useParams()
  const navigate = useNavigate()
  const product = products.find(p => p.id === parseInt(id))
  
  const [selectedSize, setSelectedSize] = useState(product?.sizes[0] || 'M')
  const [selectedColor, setSelectedColor] = useState(product?.colors[0] || 'Black')
  const [quantity, setQuantity] = useState(1)
  const [selectedImage, setSelectedImage] = useState(product?.images?.[0] || product?.image)

  if (!product) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-light">
        <div className="text-center bg-white p-8 rounded-2xl shadow-lg max-w-md mx-4">
          <h1 className="font-heading font-bold text-3xl mb-4 text-gray-900">Product Not Found</h1>
          <p className="text-gray-600 mb-6">The product you're looking for doesn't exist.</p>
          <Link to="/shop" className="inline-block bg-accent hover:bg-[#B85F1A] text-white font-bold py-3 px-6 rounded-lg transition-colors">
            Return to Shop
          </Link>
        </div>
      </div>
    )
  }

  const telegramMessage = `Hello Ethiopian Bondas! I want to order:

Product: ${product.name}
Price: ${product.price} ETB
Size: ${selectedSize}
Color: ${selectedColor}
Quantity: ${quantity}
Total: ${(product.price * quantity).toLocaleString()} ETB

My details:
Name: 
Phone: 
Address: 
University: `

  const telegramLink = `https://t.me/EthiopianBondas?text=${encodeURIComponent(telegramMessage)}`

  const handleOrder = () => {
    window.open(telegramLink, '_blank')
  }

  return (
    <div className="min-h-screen py-8 bg-light">
      <div className="container">
        {/* Breadcrumb */}
        <div className="mb-6">
          <nav className="flex items-center text-sm text-gray-600">
            <Link to="/" className="hover:text-accent transition-colors">Home</Link>
            <span className="mx-2">›</span>
            <Link to="/shop" className="hover:text-accent transition-colors">Shop</Link>
            <span className="mx-2">›</span>
            <span className="text-gray-900 font-medium">{product.name}</span>
          </nav>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
          {/* Image Gallery */}
          <div>
            <div className="bg-white p-8 rounded-2xl shadow-sm border border-gray-200 mb-4">
              <div className="aspect-square overflow-hidden rounded-xl">
                <img
                  src={selectedImage}
                  alt={product.name}
                  className="w-full h-full object-contain"
                />
              </div>
            </div>
            
            {/* Thumbnails */}
            <div className="flex space-x-4 overflow-x-auto pb-2">
              {[...(product.images || [product.image]), product.image].map((image, index) => (
                <button
                  key={index}
                  onClick={() => setSelectedImage(image)}
                  className={`shrink-0 w-20 h-20 rounded-lg overflow-hidden border-2 transition-all ${
                    selectedImage === image ? 'border-accent scale-105' : 'border-gray-200 hover:border-gray-300'
                  }`}
                >
                  <img
                    src={image}
                    alt={`${product.name} view ${index + 1}`}
                    className="w-full h-full object-cover"
                  />
                </button>
              ))}
            </div>
          </div>

          {/* Product Info */}
          <div>
            {/* Badges */}
            <div className="flex flex-wrap gap-3 mb-4">
              {product.originalPrice && product.originalPrice > product.price && (
                <span className="bg-red-500 text-white text-sm font-bold px-4 py-2 rounded-full">
                  SAVE {Math.round((1 - product.price / product.originalPrice) * 100)}%
                </span>
              )}
              {product.stock < 10 && (
                <span className="bg-yellow-500 text-white text-sm font-bold px-4 py-2 rounded-full">
                  Only {product.stock} left!
                </span>
              )}
              <span className="bg-green-100 text-green-800 text-sm font-bold px-4 py-2 rounded-full">
                ⭐ {product.rating} Rating
              </span>
            </div>

            <h1 className="font-heading font-bold text-4xl md:text-5xl mb-3 text-gray-900">{product.name}</h1>
            
            <div className="flex items-center space-x-4 mb-6">
              <div className="flex items-center">
                <span className="font-bold text-4xl text-accent">{product.price.toLocaleString()} ETB</span>
                {product.originalPrice && product.originalPrice > product.price && (
                  <span className="text-lg text-gray-500 line-through ml-4">
                    {product.originalPrice.toLocaleString()} ETB
                  </span>
                )}
              </div>
              <div className="flex items-center bg-gray-100 px-3 py-1 rounded-full">
                <svg className="w-5 h-5 text-yellow-400 mr-1" fill="currentColor" viewBox="0 0 20 20">
                  <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                </svg>
                <span className="font-medium">{product.rating}</span>
              </div>
            </div>

            {/* Description */}
            <div className="mb-8">
              <h3 className="font-bold text-xl mb-4 text-gray-900">Description</h3>
              <p className="text-gray-600 mb-6 text-lg leading-relaxed">{product.description}</p>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                {product.features.map((feature, index) => (
                  <div key={index} className="flex items-center bg-gray-50 p-3 rounded-lg">
                    <svg className="w-5 h-5 text-accent mr-3 shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                    </svg>
                    <span className="text-gray-700">{feature}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* Size Selector */}
            <div className="mb-8">
              <div className="flex justify-between items-center mb-4">
                <h3 className="font-bold text-xl text-gray-900">Size</h3>
                <button className="text-sm text-accent hover:underline">Size Guide</button>
              </div>
              <div className="flex flex-wrap gap-3">
                {product.sizes.map((size) => (
                  <button
                    key={size}
                    onClick={() => setSelectedSize(size)}
                    className={`px-6 py-3 rounded-lg border-2 font-medium transition-all ${
                      selectedSize === size
                        ? 'bg-primary border-primary text-white'
                        : 'border-gray-300 text-gray-700 hover:border-gray-400'
                    }`}
                  >
                    {size}
                  </button>
                ))}
              </div>
            </div>

            {/* Color Selector */}
            <div className="mb-8">
              <h3 className="font-bold text-xl mb-4 text-gray-900">Color</h3>
              <div className="flex flex-wrap gap-3">
                {product.colors.map((color) => (
                  <button
                    key={color}
                    onClick={() => setSelectedColor(color)}
                    className={`flex items-center px-5 py-3 rounded-lg border-2 transition-all ${
                      selectedColor === color
                        ? 'border-accent bg-accent/10'
                        : 'border-gray-300 hover:border-gray-400'
                    }`}
                  >
                    <div
                      className="w-8 h-8 rounded-full mr-3 border border-gray-300"
                      style={{ backgroundColor: color.toLowerCase() }}
                    />
                    <span className="font-medium">{color}</span>
                  </button>
                ))}
              </div>
            </div>

            {/* Quantity */}
            <div className="mb-8">
              <h3 className="font-bold text-xl mb-4 text-gray-900">Quantity</h3>
              <div className="flex items-center space-x-6">
                <div className="flex items-center border-2 border-gray-300 rounded-lg">
                  <button
                    onClick={() => setQuantity(Math.max(1, quantity - 1))}
                    className="px-4 py-3 text-xl hover:bg-gray-100 rounded-l-lg"
                    aria-label="Decrease quantity"
                  >
                    −
                  </button>
                  <span className="px-8 py-3 text-xl font-bold">{quantity}</span>
                  <button
                    onClick={() => setQuantity(Math.min(product.stock, quantity + 1))}
                    className="px-4 py-3 text-xl hover:bg-gray-100 rounded-r-lg"
                    aria-label="Increase quantity"
                  >
                    +
                  </button>
                </div>
                <div className="text-gray-600">
                  <span className="font-medium">{product.stock}</span> available in stock
                </div>
              </div>
            </div>

            {/* Order Summary */}
            <div className="bg-gray-50 p-6 rounded-2xl mb-8">
              <div className="flex justify-between items-center mb-4">
                <span className="text-gray-700">Subtotal</span>
                <span className="font-bold text-2xl text-accent">
                  {(product.price * quantity).toLocaleString()} ETB
                </span>
              </div>
              <div className="text-sm text-gray-500 mb-4">
                Free delivery for orders over 3000 ETB to major universities
              </div>
              <div className="space-y-3">
                <button
                  onClick={handleOrder}
                  className="w-full bg-blue-500 hover:bg-blue-600 text-white font-bold py-4 rounded-lg text-lg transition-colors flex items-center justify-center space-x-3"
                >
                  <TelegramIcon />
                  <span>Order via Telegram</span>
                </button>
                <button
                  onClick={() => navigate('/shop')}
                  className="w-full border-2 border-primary text-primary hover:bg-primary hover:text-white font-bold py-4 rounded-lg text-lg transition-colors"
                >
                  Continue Shopping
                </button>
              </div>
            </div>

            {/* Delivery Info */}
            <div className="bg-white border border-gray-200 p-5 rounded-2xl">
              <div className="flex items-start space-x-4">
                <div className="bg-accent/10 p-3 rounded-lg">
                  <svg className="w-6 h-6 text-accent" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                  </svg>
                </div>
                <div>
                  <h4 className="font-bold text-lg mb-1 text-gray-900">Free Campus Delivery</h4>
                  <p className="text-gray-600">
                    Free delivery to major universities in Addis Ababa, Bahir Dar, Hawassa, and Jimma. 
                    Delivery within 2-4 business days.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

export default Product