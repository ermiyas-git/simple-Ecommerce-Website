import { Link } from 'react-router-dom'

const ProductCard = ({ product }) => {
  const telegramLink = `https://t.me/EthiopianBondas?text=${encodeURIComponent(
    `Hello Ethiopian Bondas! I want to order:\n\n` +
    `Product: ${product.name}\n` +
    `Price: ${product.price} ETB\n` +
    `Size: \n` +
    `Color: \n` +
    `Quantity: 1`
  )}`

  return (
    <div className="group relative bg-white rounded-xl shadow-sm hover:shadow-xl transition-all duration-300 overflow-hidden border border-gray-200">
      {/* Sale Badge */}
      {product.originalPrice && product.originalPrice > product.price && (
        <div className="absolute top-3 left-3 bg-red-500 text-white text-xs font-bold px-3 py-1 rounded-lg z-10">
          SAVE {Math.round((1 - product.price / product.originalPrice) * 100)}%
        </div>
      )}
      
      {/* Stock Alert */}
      {product.stock < 10 && (
        <div className="absolute top-3 right-3 bg-yellow-500 text-white text-xs font-bold px-3 py-1 rounded-lg z-10">
          {product.stock} LEFT
        </div>
      )}
      
      {/* Product Image */}
      <div className="h-64 overflow-hidden bg-gray-100">
        <img
          src={product.image}
          alt={product.name}
          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
          loading="lazy"
        />
      </div>

      {/* Product Info */}
      <div className="p-5">
        <div className="flex justify-between items-start mb-2">
          <h3 className="font-heading font-semibold text-lg text-gray-900 line-clamp-1">
            {product.name}
          </h3>
        </div>

        {/* Rating */}
        <div className="flex items-center mb-3">
          <div className="flex">
            {[...Array(5)].map((_, i) => (
              <svg
                key={i}
                className={`w-4 h-4 ${i < Math.floor(product.rating) ? 'text-yellow-400' : 'text-gray-300'}`}
                fill="currentColor"
                viewBox="0 0 20 20"
              >
                <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
              </svg>
            ))}
          </div>
          <span className="text-sm text-gray-500 ml-2">{product.rating}</span>
        </div>

        {/* Price */}
        <div className="flex items-center space-x-2 mb-4">
          <span className="font-bold text-2xl text-accent">{product.price.toLocaleString()} ETB</span>
          {product.originalPrice && product.originalPrice > product.price && (
            <span className="text-sm text-gray-500 line-through">
              {product.originalPrice.toLocaleString()} ETB
            </span>
          )}
        </div>

        {/* Features */}
        <div className="flex flex-wrap gap-1 mb-5">
          {product.features.slice(0, 2).map((feature, index) => (
            <span key={index} className="text-xs bg-gray-100 text-gray-700 px-2 py-1 rounded">
              {feature}
            </span>
          ))}
        </div>

        {/* Buttons */}
        <div className="flex flex-col sm:flex-row gap-2">
          <Link
            to={`/product/${product.id}`}
            className="flex-1 bg-primary hover:bg-gray-900 text-white text-center py-3 px-4 rounded-lg font-medium transition-colors"
          >
            View Details
          </Link>
          <a
            href={telegramLink}
            target="_blank"
            rel="noopener noreferrer"
            className="flex-1 bg-secondary hover:bg-[#253719] text-white text-center py-3 px-4 rounded-lg font-medium transition-colors"
          >
            Order Now
          </a>
        </div>
      </div>
    </div>
  )
}

export default ProductCard