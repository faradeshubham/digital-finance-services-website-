import { Link } from 'react-router-dom'
import { Github, Twitter, MessageCircle, Mail, MapPin, Phone, Zap } from 'lucide-react'

export function Footer() {
  return (
    <footer className="bg-slate-950 border-t border-slate-800/80 pt-16 pb-8 relative overflow-hidden">
      {/* Background radial highlight */}
      <div className="absolute bottom-0 right-0 w-80 h-80 rounded-full bg-indigo-500/5 filter blur-3xl pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-12">
          {/* Brand Info */}
          <div>
            <div className="flex items-center space-x-2 mb-4">
              <div className="flex items-center justify-center w-8 h-8 rounded-lg bg-gradient-to-tr from-violet-600 to-cyan-500 shadow-md">
                <Zap className="h-4.5 w-4.5 text-white" />
              </div>
              <span className="font-extrabold text-lg tracking-wider text-slate-100">
                ERANOVA<span className="text-cyan-400 font-medium text-xs ml-1">TECH</span>
              </span>
            </div>
            <p className="text-slate-400 text-sm leading-relaxed mb-6">
              Eranova Technologies delivers secure, rapid escrow, and payment pathways for high-value digital asset trades, creator coins, token packages, and cash-outs worldwide.
            </p>
            <div className="flex items-center space-x-4">
              <a
                href="https://twitter.com"
                target="_blank"
                rel="noreferrer"
                className="w-9 h-9 rounded-full bg-slate-900 border border-slate-800 flex items-center justify-center text-slate-400 hover:text-cyan-400 hover:border-cyan-400/50 transition-all cursor-pointer"
                aria-label="Twitter link"
              >
                <Twitter className="h-4.5 w-4.5" />
              </a>
              <a
                href="https://wa.me/919999999999"
                target="_blank"
                rel="noreferrer"
                className="w-9 h-9 rounded-full bg-slate-900 border border-slate-800 flex items-center justify-center text-slate-400 hover:text-emerald-400 hover:border-emerald-400/50 transition-all cursor-pointer"
                aria-label="WhatsApp support link"
              >
                <MessageCircle className="h-4.5 w-4.5" />
              </a>
              <a
                href="mailto:support@eranova.tech"
                className="w-9 h-9 rounded-full bg-slate-900 border border-slate-800 flex items-center justify-center text-slate-400 hover:text-indigo-400 hover:border-indigo-400/50 transition-all cursor-pointer"
                aria-label="Email link"
              >
                <Mail className="h-4.5 w-4.5" />
              </a>
              <a
                href="https://github.com"
                target="_blank"
                rel="noreferrer"
                className="w-9 h-9 rounded-full bg-slate-900 border border-slate-800 flex items-center justify-center text-slate-400 hover:text-slate-200 hover:border-slate-700 transition-all cursor-pointer"
                aria-label="Github link"
              >
                <Github className="h-4.5 w-4.5" />
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="text-slate-200 font-bold text-sm uppercase tracking-wider mb-5">Quick Links</h4>
            <ul className="space-y-3.5">
              <li>
                <Link to="/" className="text-slate-400 text-sm hover:text-cyan-400 transition-colors">
                  Home Page
                </Link>
              </li>
              <li>
                <Link to="/top-up" className="text-slate-400 text-sm hover:text-cyan-400 transition-colors">
                  Token Top-Up
                </Link>
              </li>
              <li>
                <Link to="/withdraw" className="text-slate-400 text-sm hover:text-cyan-400 transition-colors">
                  Withdrawal Request
                </Link>
              </li>
              <li>
                <a href="/#faqs" className="text-slate-400 text-sm hover:text-cyan-400 transition-colors">
                  Help / FAQ
                </a>
              </li>
            </ul>
          </div>

          {/* Services */}
          <div>
            <h4 className="text-slate-200 font-bold text-sm uppercase tracking-wider mb-5">Services</h4>
            <ul className="space-y-3.5">
              <li>
                <Link to="/" className="text-slate-400 text-sm hover:text-cyan-400 transition-colors">
                  Social Media Asset Escrow
                </Link>
              </li>
              <li>
                <Link to="/top-up" className="text-slate-400 text-sm hover:text-cyan-400 transition-colors">
                  Token Payout Top-Ups
                </Link>
              </li>
              <li>
                <Link to="/withdraw" className="text-slate-400 text-sm hover:text-cyan-400 transition-colors">
                  Direct Cash Withdrawal
                </Link>
              </li>
              <li>
                <Link to="/" className="text-slate-400 text-sm hover:text-cyan-400 transition-colors">
                  Cryptocurrency Assistance
                </Link>
              </li>
            </ul>
          </div>

          {/* Corporate Info */}
          <div>
            <h4 className="text-slate-200 font-bold text-sm uppercase tracking-wider mb-5">Contact Details</h4>
            <ul className="space-y-4">
              <li className="flex items-start space-x-3 text-slate-400 text-sm">
                <MapPin className="h-5 w-5 text-indigo-400 shrink-0 mt-0.5" />
                <span>Sector 62, Electronic City, Noida, UP, India</span>
              </li>
              <li className="flex items-center space-x-3 text-slate-400 text-sm">
                <Phone className="h-5 w-5 text-cyan-400 shrink-0" />
                <span>+91 99999 88888</span>
              </li>
              <li className="flex items-center space-x-3 text-slate-400 text-sm">
                <Mail className="h-5 w-5 text-indigo-400 shrink-0" />
                <span>support@eranova.tech</span>
              </li>
            </ul>
          </div>
        </div>

        {/* Legal bar */}
        <div className="border-t border-slate-900 pt-8 mt-8 flex flex-col md:flex-row items-center justify-between">
          <p className="text-slate-500 text-xs text-center md:text-left mb-4 md:mb-0">
            &copy; {new Date().getFullYear()} Eranova Technologies Private Limited. All rights reserved.
          </p>
          <div className="flex space-x-6">
            <Link to="/privacy-policy" className="text-slate-500 hover:text-slate-300 text-xs transition-colors">
              Privacy Policy
            </Link>
            <Link to="/terms-conditions" className="text-slate-500 hover:text-slate-300 text-xs transition-colors">
              Terms & Conditions
            </Link>
          </div>
        </div>
      </div>
    </footer>
  )
}
