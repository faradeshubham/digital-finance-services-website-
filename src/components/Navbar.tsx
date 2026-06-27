import { useState, useEffect } from 'react'
import { Link, useLocation } from 'react-router-dom'
import { Menu, X, Wallet, ShieldCheck, Zap } from 'lucide-react'
import { Button } from './ui/Button'

export function Navbar() {
  const [isOpen, setIsOpen] = useState(false)
  const [isScrolled, setIsScrolled] = useState(false)
  const location = useLocation()

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 20) {
        setIsScrolled(true)
      } else {
        setIsScrolled(false)
      }
    }
    window.addEventListener('scroll', handleScroll)
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  // Close mobile menu on route change
  useEffect(() => {
    setIsOpen(false)
  }, [location.pathname])

  const isActive = (path: string) => location.pathname === path

  const scrollToContact = (e: React.MouseEvent) => {
    if (location.pathname === '/') {
      e.preventDefault()
      const contactSection = document.getElementById('contact')
      if (contactSection) {
        contactSection.scrollIntoView({ behavior: 'smooth' })
      }
    }
  }

  return (
    <nav
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        isScrolled
          ? 'glass-panel py-3 shadow-[0_4px_30px_rgba(0,0,0,0.4)] border-b border-white/5'
          : 'bg-transparent py-5'
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between">
          {/* Logo */}
          <div className="flex items-center">
            <Link to="/" className="flex items-center space-x-2 group">
              <div className="relative flex items-center justify-center w-10 h-10 rounded-lg bg-gradient-to-tr from-violet-600 to-cyan-500 shadow-[0_0_15px_rgba(139,92,246,0.5)] group-hover:shadow-[0_0_25px_rgba(139,92,246,0.8)] transition-all">
                <Zap className="h-5 w-5 text-white" />
              </div>
              <span className="font-extrabold text-xl tracking-wider text-slate-100 group-hover:text-white transition-colors">
                ERANOVA<span className="text-cyan-400 font-medium text-sm ml-1 tracking-normal">TECH</span>
              </span>
            </Link>
          </div>

          {/* Desktop Navigation Links */}
          <div className="hidden md:flex items-center space-x-8">
            <Link
              to="/"
              className={`text-sm font-medium transition-colors hover:text-cyan-400 ${
                isActive('/') ? 'text-cyan-400 border-b-2 border-cyan-400 pb-1' : 'text-slate-300'
              }`}
            >
              Home
            </Link>
            <Link
              to="/top-up"
              className={`text-sm font-medium transition-colors hover:text-cyan-400 ${
                isActive('/top-up') ? 'text-cyan-400 border-b-2 border-cyan-400 pb-1' : 'text-slate-300'
              }`}
            >
              Token Top-Up
            </Link>
            <Link
              to="/withdraw"
              className={`text-sm font-medium transition-colors hover:text-cyan-400 ${
                isActive('/withdraw') ? 'text-cyan-400 border-b-2 border-cyan-400 pb-1' : 'text-slate-300'
              }`}
            >
              Withdrawals
            </Link>
            <a
              href="#contact"
              onClick={scrollToContact}
              className="text-slate-300 text-sm font-medium transition-colors hover:text-cyan-400"
            >
              Contact Us
            </a>
          </div>

          {/* Desktop CTA Action Buttons */}
          <div className="hidden md:flex items-center space-x-4">
            <Link to="/withdraw">
              <Button variant="secondary" size="sm" className="flex items-center gap-1.5 border-slate-700/60 bg-slate-900/40">
                <Wallet className="h-3.5 w-3.5 text-slate-400" />
                <span>Withdraw Cash</span>
              </Button>
            </Link>
            <Link to="/top-up">
              <Button size="sm" className="flex items-center gap-1.5">
                <ShieldCheck className="h-3.5 w-3.5" />
                <span>Buy Tokens</span>
              </Button>
            </Link>
          </div>

          {/* Mobile Hamburger Menu Button */}
          <div className="md:hidden">
            <button
              onClick={() => setIsOpen(!isOpen)}
              className="inline-flex items-center justify-center p-2 rounded-md text-slate-400 hover:text-slate-200 hover:bg-slate-800/50 focus:outline-none"
              aria-label="Toggle menu"
            >
              {isOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Drawer Dropdown Menu */}
      {isOpen && (
        <div className="md:hidden glass-panel absolute top-full left-0 right-0 border-b border-white/5 animate-in fade-in slide-in-from-top-5 duration-200 shadow-xl">
          <div className="px-2 pt-2 pb-4 space-y-1 sm:px-3">
            <Link
              to="/"
              className={`block px-3 py-2.5 rounded-md text-base font-medium ${
                isActive('/') ? 'text-cyan-400 bg-slate-900/60' : 'text-slate-300 hover:text-white hover:bg-slate-800/40'
              }`}
            >
              Home
            </Link>
            <Link
              to="/top-up"
              className={`block px-3 py-2.5 rounded-md text-base font-medium ${
                isActive('/top-up') ? 'text-cyan-400 bg-slate-900/60' : 'text-slate-300 hover:text-white hover:bg-slate-800/40'
              }`}
            >
              Token Top-Up
            </Link>
            <Link
              to="/withdraw"
              className={`block px-3 py-2.5 rounded-md text-base font-medium ${
                isActive('/withdraw') ? 'text-cyan-400 bg-slate-900/60' : 'text-slate-300 hover:text-white hover:bg-slate-800/40'
              }`}
            >
              Withdrawals
            </Link>
            <a
              href="#contact"
              onClick={scrollToContact}
              className="block px-3 py-2.5 rounded-md text-base font-medium text-slate-300 hover:text-white hover:bg-slate-800/40"
            >
              Contact Us
            </a>
            
            <div className="pt-4 pb-2 border-t border-white/5 px-3 flex flex-col space-y-2">
              <Link to="/withdraw" className="w-full">
                <Button variant="secondary" className="w-full justify-center flex items-center gap-2">
                  <Wallet className="h-4 w-4" />
                  Withdraw Cash
                </Button>
              </Link>
              <Link to="/top-up" className="w-full">
                <Button className="w-full justify-center flex items-center gap-2">
                  <ShieldCheck className="h-4 w-4" />
                  Buy Tokens
                </Button>
              </Link>
            </div>
          </div>
        </div>
      )}
    </nav>
  )
}
