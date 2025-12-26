import { useState } from 'react'
import { Link, useLocation } from 'react-router-dom'

const TelegramIcon = () => (
  <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
    <path d="M11.944 0A12 12 0 0 0 0 12a12 12 0 0 0 12 12 12 12 0 0 0 12-12A12 12 0 0 0 12 0a12 12 0 0 0-0.056 0zm4.962 7.224c.1-.002.321.023.465.14a.506.506 0 0 1 .171.325c.016.093.036.306.02.472-.18 1.898-.962 6.502-1.36 8.627-.168.9-.499 1.201-.82 1.23-.696.064-1.225-.46-1.9-.902-1.056-.692-1.653-1.124-2.678-1.8-1.185-.781-.417-1.21.258-1.91.177-.184 3.247-2.977 3.307-3.23.007-.032.014-.15-.056-.212s-.174-.041-.249-.024c-.106.024-1.793 1.14-5.061 3.345-.48.33-.913.49-1.302.48-.428-.008-1.252-.241-1.865-.44-.752-.245-1.349-.374-1.297-.789.027-.216.325-.437.893-.663 3.498-1.524 5.83-2.529 6.998-3.014 3.332-1.386 4.025-1.627 4.476-1.635z"/>
  </svg>
)

const Navbar = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false)
  const location = useLocation()

  const navLinks = [
    { path: '/', label: 'Home' },
    { path: '/shop', label: 'Shop All' },
    { path: '/shop?category=men', label: "Men's" },
    { path: '/shop?category=women', label: "Women's" },
    { path: '/contact', label: 'Contact' }
  ]

  return (
    <nav className="bg-primary text-white sticky top-0 z-50 shadow-lg">
      <div className="container">
        <div className="flex items-center justify-between h-16">
          {/* Logo */}
          <Link to="/" className="flex items-center space-x-3">
            <div className="h-10 w-10 bg-accent rounded-full flex items-center justify-center">
              <span className="font-heading font-bold text-xl">EB</span>
            </div>
            <div>
              <h1 className="font-heading font-bold text-xl leading-tight">Ethiopian Bondas</h1>
              <p className="text-xs text-gray-300 hidden sm:block">For Ethiopian Students</p>
            </div>
          </Link>

          {/* Desktop Navigation */}
          <div className="hidden md:flex items-center space-x-8">
            {navLinks.map((link) => (
              <Link
                key={link.path}
                to={link.path}
                className={`hover:text-accent transition-colors ${
                  location.pathname + location.search === link.path ? 'text-accent' : ''
                }`}
              >
                {link.label}
              </Link>
            ))}
            
            {/* Telegram Button */}
            <a
              href="https://t.me/EthiopianBondas"
              target="_blank"
              rel="noopener noreferrer"
              className="bg-accent hover:bg-[#B85F1A] px-5 py-2 rounded-full font-medium transition-colors flex items-center space-x-2"
            >
              <TelegramIcon />
              <span>Order on Telegram</span>
            </a>
          </div>

          {/* Mobile Menu Button */}
          <button
            className="md:hidden p-2"
            onClick={() => setIsMenuOpen(!isMenuOpen)}
            aria-label="Toggle menu"
          >
            {isMenuOpen ? (
              <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
              </svg>
            ) : (
              <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
              </svg>
            )}
          </button>
        </div>

        {/* Mobile Menu */}
        {isMenuOpen && (
          <div className="md:hidden pb-4 border-t border-gray-800">
            <div className="flex flex-col space-y-3 mt-4">
              {navLinks.map((link) => (
                <Link
                  key={link.path}
                  to={link.path}
                  className={`px-3 py-2 rounded-lg hover:bg-gray-800 transition-colors ${
                    location.pathname + location.search === link.path ? 'bg-gray-800 text-accent' : ''
                  }`}
                  onClick={() => setIsMenuOpen(false)}
                >
                  {link.label}
                </Link>
              ))}
              <a
                href="https://t.me/EthiopianBondas"
                target="_blank"
                rel="noopener noreferrer"
                className="bg-accent hover:bg-[#B85F1A] px-5 py-2 rounded-full font-medium transition-colors text-center mt-2"
                onClick={() => setIsMenuOpen(false)}
              >
                Order on Telegram
              </a>
            </div>
          </div>
        )}
      </div>
    </nav>
  )
}

export default Navbar