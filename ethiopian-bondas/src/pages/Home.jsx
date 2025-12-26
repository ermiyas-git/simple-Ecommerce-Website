import { Link } from 'react-router-dom'
import ProductCard from '../components/ProductCard'
import { products, categories } from '../data/products'

const Home = () => {
  const featuredProducts = products.slice(0, 4)

  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section className="relative h-[85vh] md:h-[90vh] overflow-hidden bg-linear-to-br from-primary via-primary to-secondary">
        <div className="absolute inset-0 bg-black/40"></div>
        
        <div className="relative container h-full flex items-center">
          <div className="max-w-3xl">
            <h1 className="font-heading font-bold text-4xl md:text-6xl text-white mb-6 leading-tight">
              Affordable <span className="text-accent">Bonda Styles</span> for Campus Life
            </h1>
            <p className="text-xl text-gray-200 mb-8 max-w-2xl">
              Made for Ethiopian students. Comfortable, stylish, and budget-friendly outfits for university life.
            </p>
            <div className="flex flex-col sm:flex-row gap-4">
              <Link
                to="/shop"
                className="bg-accent hover:bg-[#B85F1A] text-white font-bold py-3 px-8 rounded-lg text-center transition-colors text-lg"
              >
                Shop Now
              </Link>
              <a
                href="https://t.me/EthiopianBondas"
                target="_blank"
                rel="noopener noreferrer"
                className="bg-white hover:bg-gray-100 text-primary font-bold py-3 px-8 rounded-lg text-center transition-colors text-lg"
              >
                Order via Telegram
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* Categories Section */}
      <section className="py-16 bg-white">
        <div className="container">
          <div className="text-center mb-12">
            <h2 className="font-heading font-bold text-3xl md:text-4xl mb-4">Shop by Category</h2>
            <p className="text-gray-600 max-w-2xl mx-auto text-lg">
              Find the perfect Bonda for your campus style
            </p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {categories.slice(1).map((category) => (
              <Link
                key={category.id}
                to={`/shop?category=${category.id}`}
                className="group relative overflow-hidden rounded-2xl h-64"
              >
                <div className="absolute inset-0 bg-linear-to-br from-primary/90 to-secondary/90 group-hover:from-primary group-hover:to-secondary transition-all duration-300"></div>
                <div className="relative h-full flex flex-col items-center justify-center p-8 text-center">
                  <h3 className="text-white text-2xl font-bold mb-2 group-hover:scale-105 transition-transform">
                    {category.name}
                  </h3>
                  <p className="text-gray-200">{category.count} products</p>
                </div>
                <div className="absolute bottom-4 right-4 bg-white text-primary px-4 py-2 rounded-full text-sm font-medium transform translate-y-2 group-hover:translate-y-0 transition-transform">
                  Shop Now →
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Featured Products */}
      <section className="py-16 bg-light">
        <div className="container">
          <div className="text-center mb-12">
            <h2 className="font-heading font-bold text-3xl md:text-4xl mb-4">Featured Products</h2>
            <p className="text-gray-600">Best selling Bondas for Ethiopian students</p>
          </div>
          
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
            {featuredProducts.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
          
          <div className="text-center mt-12">
            <Link
              to="/shop"
              className="inline-block border-2 border-primary text-primary hover:bg-primary hover:text-white font-bold py-3 px-8 rounded-lg transition-colors text-lg"
            >
              View All Products
            </Link>
          </div>
        </div>
      </section>

      {/* Why Choose Us */}
      <section className="py-16 bg-secondary text-white">
        <div className="container">
          <div className="text-center mb-12">
            <h2 className="font-heading font-bold text-3xl md:text-4xl mb-4">Why Choose Ethiopian Bondas</h2>
            <p className="text-gray-200 text-lg">Designed specifically for Ethiopian students</p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {[
              {
                icon: "🎓",
                title: "Student Prices",
                desc: "Affordable prices designed for student budgets"
              },
              {
                icon: "🇪🇹",
                title: "Local Brand",
                desc: "Made for Ethiopian youth by Ethiopians"
              },
              {
                icon: "🚚",
                title: "Fast Delivery",
                desc: "Quick and reliable delivery across Ethiopia"
              },
              {
                icon: "💬",
                title: "Easy Ordering",
                desc: "Simple Telegram ordering system"
              }
            ].map((feature, index) => (
              <div key={index} className="text-center bg-white/10 p-6 rounded-2xl backdrop-blur-sm">
                <div className="text-5xl mb-4">{feature.icon}</div>
                <h3 className="font-bold text-xl mb-3">{feature.title}</h3>
                <p className="text-gray-200">{feature.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section className="py-16 bg-white">
        <div className="container">
          <div className="text-center mb-12">
            <h2 className="font-heading font-bold text-3xl md:text-4xl mb-4">What Students Say</h2>
            <p className="text-gray-600">Real feedback from Ethiopian students</p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {[
              {
                name: "Abebe K.",
                university: "Addis Ababa University",
                text: "The quality is amazing for the price! Perfect for campus life.",
                rating: 5
              },
              {
                name: "Marta S.",
                university: "Hawassa University",
                text: "Fast delivery and great customer service on Telegram.",
                rating: 5
              },
              {
                name: "Yohannes T.",
                university: "Bahir Dar University",
                text: "Finally, Bonda that fits well and looks modern!",
                rating: 4
              }
            ].map((testimonial, index) => (
              <div key={index} className="bg-white p-8 rounded-2xl shadow-lg border border-gray-100">
                <div className="flex mb-4">
                  {[...Array(5)].map((_, i) => (
                    <svg
                      key={i}
                      className={`w-5 h-5 ${i < testimonial.rating ? 'text-yellow-400' : 'text-gray-300'}`}
                      fill="currentColor"
                      viewBox="0 0 20 20"
                    >
                      <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                    </svg>
                  ))}
                </div>
                <p className="text-gray-600 mb-6 italic text-lg">"{testimonial.text}"</p>
                <div>
                  <p className="font-bold text-lg">{testimonial.name}</p>
                  <p className="text-gray-500">{testimonial.university}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-16 bg-linear-to-r from-primary to-secondary">
        <div className="container text-center text-white">
          <h2 className="font-heading font-bold text-4xl md:text-5xl mb-6">
            Get Your Campus Look Today
          </h2>
          <p className="text-xl mb-8 max-w-2xl mx-auto">
            Join thousands of Ethiopian students who trust us for their campus fashion
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link
              to="/shop"
              className="bg-white text-primary hover:bg-gray-100 font-bold py-3 px-8 rounded-lg transition-colors text-lg"
            >
              Browse Collection
            </Link>
            <a
              href="https://t.me/EthiopianBondas"
              target="_blank"
              rel="noopener noreferrer"
              className="bg-accent hover:bg-[#B85F1A] text-white font-bold py-3 px-8 rounded-lg transition-colors text-lg"
            >
              Chat on Telegram
            </a>
          </div>
        </div>
      </section>
    </div>
  )
}

export default Home