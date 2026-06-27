import { useState } from 'react'
import { Link } from 'react-router-dom'
import { useForm } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'
import { z } from 'zod'
import { motion, AnimatePresence } from 'framer-motion'
import {
  ArrowRight,
  TrendingUp,
  ShieldCheck,
  Zap,
  Youtube,
  Instagram,
  Facebook,
  ChevronDown,
  MessageCircle,
  Mail,
  CheckCircle,
  Coins,
  Cpu,
  Clock,
  ThumbsUp
} from 'lucide-react'
import { Button } from '../components/ui/Button'
import { TOPUP_PLATFORMS, SOCIAL_ASSETS, FAQS } from '../data/platforms'

// Simple contact form validation schema
const contactSchema = z.object({
  name: z.string().min(2, 'Name must be at least 2 characters'),
  email: z.string().email('Please enter a valid email address'),
  message: z.string().min(10, 'Message must be at least 10 characters'),
})

type ContactFormValues = z.infer<typeof contactSchema>

export function Home() {
  const [activeServiceTab, setActiveServiceTab] = useState<'trading' | 'topup' | 'withdrawal' | 'crypto' | 'digital'>('trading')
  const [expandedFaqIndex, setExpandedFaqIndex] = useState<number | null>(null)
  const [contactSuccess, setContactSuccess] = useState(false)

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors, isSubmitting }
  } = useForm<ContactFormValues>({
    resolver: zodResolver(contactSchema)
  })

  const onSubmitContact = async (data: ContactFormValues) => {
    // Simulate API call
    await new Promise((resolve) => setTimeout(resolve, 1500))
    console.log('Contact form submitted:', data)
    setContactSuccess(true)
    reset()
    setTimeout(() => setContactSuccess(false), 5000)
  }

  const toggleFaq = (index: number) => {
    setExpandedFaqIndex(expandedFaqIndex === index ? null : index)
  }

  return (
    <div className="relative overflow-hidden">
      {/* 1. HERO SECTION */}
      <section className="relative pt-12 pb-24 md:pt-20 md:pb-32 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="absolute top-[20%] right-[-10%] w-[350px] h-[350px] rounded-full bg-indigo-500/10 filter blur-3xl animate-pulse-slow pointer-events-none" />
        <div className="absolute top-[40%] left-[-10%] w-[300px] h-[300px] rounded-full bg-cyan-500/10 filter blur-3xl animate-pulse-slow pointer-events-none" />

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          <div className="lg:col-span-7 space-y-8 text-center lg:text-left">
            {/* Promo Tag */}
            <div className="inline-flex items-center space-x-2 bg-indigo-950/60 border border-indigo-500/30 px-3.5 py-1.5 rounded-full shadow-[0_0_15px_rgba(99,102,241,0.15)]">
              <span className="flex h-2 w-2 relative">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-indigo-400 opacity-75"></span>
                <span className="relative inline-flex rounded-full h-2 w-2 bg-indigo-500"></span>
              </span>
              <span className="text-xs font-semibold text-indigo-300 tracking-wide uppercase">Trusted Escrow & Digital Payouts</span>
            </div>

            {/* Headline */}
            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-extrabold tracking-tight leading-none text-slate-100">
              Grow, Exchange, and <br />
              <span className="text-gradient">Secure Your Digital Assets</span>
            </h1>

            {/* Description */}
            <p className="text-slate-400 text-base sm:text-lg max-w-2xl mx-auto lg:mx-0 leading-relaxed">
              Eranova Technologies provides premium social media trading escrow, lightning-fast game token top-ups, and alternative cash-out services. Trade with absolute trust.
            </p>

            {/* CTAs */}
            <div className="flex flex-col sm:flex-row items-center justify-center lg:justify-start gap-4">
              <Link to="/top-up" className="w-full sm:w-auto">
                <Button className="w-full sm:w-auto flex items-center justify-center gap-2 group" size="lg">
                  <span>Top-Up Tokens</span>
                  <ArrowRight className="h-4.5 w-4.5 group-hover:translate-x-1 transition-transform" />
                </Button>
              </Link>
              <Link to="/withdraw" className="w-full sm:w-auto">
                <Button variant="secondary" className="w-full sm:w-auto flex items-center justify-center gap-2" size="lg">
                  <TrendingUp className="h-4.5 w-4.5 text-cyan-400" />
                  <span>Withdraw Earnings</span>
                </Button>
              </Link>
            </div>

            {/* Trust Indicators */}
            <div className="pt-6 border-t border-slate-900 grid grid-cols-3 gap-4 text-center lg:text-left max-w-md mx-auto lg:mx-0">
              <div>
                <p className="text-2xl font-bold text-slate-100">12K+</p>
                <p className="text-xs text-slate-500 uppercase tracking-wider">Completed Trades</p>
              </div>
              <div>
                <p className="text-2xl font-bold text-slate-100">3 Sec</p>
                <p className="text-xs text-slate-500 uppercase tracking-wider">Avg. Processing</p>
              </div>
              <div>
                <p className="text-2xl font-bold text-slate-100">99.9%</p>
                <p className="text-xs text-slate-500 uppercase tracking-wider">Trust Score</p>
              </div>
            </div>
          </div>

          {/* Graphical Promo Display */}
          <div className="lg:col-span-5 relative flex justify-center">
            <div className="relative w-full max-w-[420px] aspect-square rounded-2xl glass-panel p-8 shadow-2xl flex flex-col justify-between overflow-hidden border border-slate-800">
              {/* Card visual elements */}
              <div className="absolute top-0 right-0 w-48 h-48 bg-gradient-to-bl from-indigo-500/20 to-transparent filter blur-2xl pointer-events-none" />
              
              <div className="flex justify-between items-start">
                <div className="w-12 h-12 rounded-xl bg-slate-900 border border-slate-800 flex items-center justify-center">
                  <ShieldCheck className="h-6 w-6 text-emerald-400 animate-pulse" />
                </div>
                <div className="text-right">
                  <span className="text-[10px] text-slate-400 uppercase tracking-widest font-semibold">Security Level</span>
                  <p className="text-xs text-emerald-400 font-bold">Military Escrow Grade</p>
                </div>
              </div>

              <div className="space-y-4 my-8">
                <span className="text-[10px] text-slate-400 uppercase tracking-widest font-semibold">Active Services</span>
                <div className="space-y-3">
                  <div className="flex items-center justify-between p-3 rounded-lg bg-slate-950/80 border border-slate-900">
                    <div className="flex items-center space-x-3">
                      <Youtube className="h-5 w-5 text-red-500" />
                      <span className="text-xs font-semibold text-slate-200">YouTube Channel Trading</span>
                    </div>
                    <span className="text-[10px] text-slate-400 font-bold bg-slate-900 px-2 py-0.5 rounded">Verified</span>
                  </div>
                  <div className="flex items-center justify-between p-3 rounded-lg bg-slate-950/80 border border-slate-900">
                    <div className="flex items-center space-x-3">
                      <Coins className="h-5 w-5 text-yellow-500" />
                      <span className="text-xs font-semibold text-slate-200">Token Packages (Bigo / Poppo)</span>
                    </div>
                    <span className="text-[10px] text-cyan-400 font-bold bg-slate-900 px-2 py-0.5 rounded">Auto-Refill</span>
                  </div>
                  <div className="flex items-center justify-between p-3 rounded-lg bg-slate-950/80 border border-slate-900">
                    <div className="flex items-center space-x-3">
                      <Cpu className="h-5 w-5 text-cyan-400" />
                      <span className="text-xs font-semibold text-slate-200">Alternative Cash Withdrawals</span>
                    </div>
                    <span className="text-[10px] text-indigo-400 font-bold bg-slate-900 px-2 py-0.5 rounded">Instant</span>
                  </div>
                </div>
              </div>

              <div className="flex justify-between items-center pt-4 border-t border-slate-900/60">
                <span className="text-xs text-slate-400">Escrow Agent Status</span>
                <div className="flex items-center space-x-1.5">
                  <span className="w-2 h-2 rounded-full bg-emerald-500" />
                  <span className="text-xs font-bold text-slate-200">System Online</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 2. ABOUT US SECTION */}
      <section className="py-20 bg-slate-900/40 border-y border-slate-900/80 relative">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-3xl mx-auto mb-16 space-y-4">
            <h2 className="text-3xl md:text-4xl font-extrabold text-slate-100">
              Why Trust Eranova Technologies?
            </h2>
            <div className="w-16 h-1 bg-gradient-to-r from-violet-600 to-cyan-500 mx-auto rounded-full" />
            <p className="text-slate-400 leading-relaxed">
              We bridges the gap between creators, digital traders, and global networks. By focusing on transaction security, live support, and rapid turnaround times, we provide the ultimate peace of mind.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            <div className="glass-card glass-card-hover p-6 rounded-xl space-y-4">
              <div className="w-10 h-10 rounded-lg bg-indigo-500/10 border border-indigo-500/25 flex items-center justify-center">
                <ShieldCheck className="h-5 w-5 text-indigo-400" />
              </div>
              <h3 className="font-bold text-lg text-slate-100">Secure Escrow</h3>
              <p className="text-slate-400 text-sm leading-relaxed">
                Transactions are held in our verified accounts until both trading parties fulfill their deliverables. No risk of scam.
              </p>
            </div>

            <div className="glass-card glass-card-hover p-6 rounded-xl space-y-4">
              <div className="w-10 h-10 rounded-lg bg-cyan-500/10 border border-cyan-500/25 flex items-center justify-center">
                <Clock className="h-5 w-5 text-cyan-400" />
              </div>
              <h3 className="font-bold text-lg text-slate-100">24×7 Instant Payout</h3>
              <p className="text-slate-400 text-sm leading-relaxed">
                Withdrawals and token top-ups run automatically round the clock. Get your capital or assets inside minutes.
              </p>
            </div>

            <div className="glass-card glass-card-hover p-6 rounded-xl space-y-4">
              <div className="w-10 h-10 rounded-lg bg-emerald-500/10 border border-emerald-500/25 flex items-center justify-center">
                <MessageCircle className="h-5 w-5 text-emerald-400" />
              </div>
              <h3 className="font-bold text-lg text-slate-100">Live Support</h3>
              <p className="text-slate-400 text-sm leading-relaxed">
                Skip automated bots. Chat directly with specialized agents anytime on WhatsApp or via live email tickets.
              </p>
            </div>

            <div className="glass-card glass-card-hover p-6 rounded-xl space-y-4">
              <div className="w-10 h-10 rounded-lg bg-violet-500/10 border border-violet-500/25 flex items-center justify-center">
                <ThumbsUp className="h-5 w-5 text-violet-400" />
              </div>
              <h3 className="font-bold text-lg text-slate-100">Fair Pricing</h3>
              <p className="text-slate-400 text-sm leading-relaxed">
                Low commission tiers for digital assets and zero extra hidden fees. What you see on the invoice is what you pay.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* 3. INTERACTIVE SERVICES TABBED SECTION */}
      <section className="py-24 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative" id="services">
        <div className="text-center max-w-3xl mx-auto mb-16 space-y-4">
          <h2 className="text-3xl md:text-4xl font-extrabold text-slate-100">
            Our Digital Solutions & Services
          </h2>
          <div className="w-16 h-1 bg-gradient-to-r from-violet-600 to-cyan-500 mx-auto rounded-full" />
          <p className="text-slate-400 leading-relaxed">
            Choose a service below to explore our platform packages, trade parameters, and custom business solutions.
          </p>
        </div>

        {/* Tab Selection */}
        <div className="flex flex-wrap items-center justify-center gap-2 mb-12 bg-slate-900/60 border border-slate-800/80 p-1.5 rounded-xl max-w-4xl mx-auto">
          <button
            onClick={() => setActiveServiceTab('trading')}
            className={`px-4 py-2.5 rounded-lg text-xs md:text-sm font-semibold transition-all cursor-pointer ${
              activeServiceTab === 'trading'
                ? 'bg-gradient-to-r from-violet-600 to-indigo-600 text-white shadow'
                : 'text-slate-400 hover:text-slate-200'
            }`}
          >
            Digital Trading
          </button>
          <button
            onClick={() => setActiveServiceTab('topup')}
            className={`px-4 py-2.5 rounded-lg text-xs md:text-sm font-semibold transition-all cursor-pointer ${
              activeServiceTab === 'topup'
                ? 'bg-gradient-to-r from-violet-600 to-indigo-600 text-white shadow'
                : 'text-slate-400 hover:text-slate-200'
            }`}
          >
            Token Top-Ups
          </button>
          <button
            onClick={() => setActiveServiceTab('withdrawal')}
            className={`px-4 py-2.5 rounded-lg text-xs md:text-sm font-semibold transition-all cursor-pointer ${
              activeServiceTab === 'withdrawal'
                ? 'bg-gradient-to-r from-violet-600 to-indigo-600 text-white shadow'
                : 'text-slate-400 hover:text-slate-200'
            }`}
          >
            Withdrawal Escrow
          </button>
          <button
            onClick={() => setActiveServiceTab('crypto')}
            className={`px-4 py-2.5 rounded-lg text-xs md:text-sm font-semibold transition-all cursor-pointer ${
              activeServiceTab === 'crypto'
                ? 'bg-gradient-to-r from-violet-600 to-indigo-600 text-white shadow'
                : 'text-slate-400 hover:text-slate-200'
            }`}
          >
            Crypto Services
          </button>
          <button
            onClick={() => setActiveServiceTab('digital')}
            className={`px-4 py-2.5 rounded-lg text-xs md:text-sm font-semibold transition-all cursor-pointer ${
              activeServiceTab === 'digital'
                ? 'bg-gradient-to-r from-violet-600 to-indigo-600 text-white shadow'
                : 'text-slate-400 hover:text-slate-200'
            }`}
          >
            Digital Solutions
          </button>
        </div>

        {/* Tab Viewport Content */}
        <div className="relative min-h-[400px]">
          <AnimatePresence mode="wait">
            {/* A: DIGITAL ASSET TRADING TAB */}
            {activeServiceTab === 'trading' && (
              <motion.div
                key="trading"
                initial={{ opacity: 0, y: 15 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -15 }}
                transition={{ duration: 0.3 }}
                className="space-y-8"
              >
                <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
                  <div className="lg:col-span-5 space-y-6">
                    <h3 className="text-2xl font-bold text-slate-100">Trade Verified Social Media Assets</h3>
                    <p className="text-slate-400 text-sm leading-relaxed">
                      Safe escrow for buying and selling YouTube channels, Instagram accounts, and Facebook pages. We verify demographics, monetization status, and historical standing.
                    </p>
                    <ul className="space-y-3">
                      <li className="flex items-center space-x-2.5 text-xs text-slate-300">
                        <CheckCircle className="h-4.5 w-4.5 text-emerald-400 shrink-0" />
                        <span>Instant verification of subscribers and ad revenue</span>
                      </li>
                      <li className="flex items-center space-x-2.5 text-xs text-slate-300">
                        <CheckCircle className="h-4.5 w-4.5 text-emerald-400 shrink-0" />
                        <span>Escrow protection protects both buyer funds & logins</span>
                      </li>
                      <li className="flex items-center space-x-2.5 text-xs text-slate-300">
                        <CheckCircle className="h-4.5 w-4.5 text-emerald-400 shrink-0" />
                        <span>Fast 24-48h transition handoff with account guarantee</span>
                      </li>
                    </ul>
                    <div className="pt-2">
                      <a href="#contact">
                        <Button className="flex items-center gap-2">
                          <span>Request Trade Quote</span>
                          <ArrowRight className="h-4 w-4" />
                        </Button>
                      </a>
                    </div>
                  </div>

                  {/* Right: Mock Social Assets Grid */}
                  <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-2 gap-4">
                    {SOCIAL_ASSETS.map((asset) => (
                      <div key={asset.id} className="glass-card p-5 rounded-xl border border-slate-800 space-y-4">
                        <div className="flex items-center justify-between">
                          <div className="flex items-center space-x-2">
                            {asset.platform === 'youtube' && <Youtube className="h-5 w-5 text-red-500" />}
                            {asset.platform === 'instagram' && <Instagram className="h-5 w-5 text-pink-500" />}
                            {asset.platform === 'facebook' && <Facebook className="h-5 w-5 text-blue-500" />}
                            <span className="text-xs font-bold text-slate-400 capitalize">{asset.platform}</span>
                          </div>
                          <span className={`text-[10px] font-bold px-2 py-0.5 rounded ${
                            asset.isMonetized 
                              ? 'bg-emerald-950/80 text-emerald-400 border border-emerald-900/60' 
                              : 'bg-slate-900 text-slate-400'
                          }`}>
                            {asset.isMonetized ? 'Monetized' : 'Ready'}
                          </span>
                        </div>
                        <div>
                          <h4 className="font-bold text-sm text-slate-200 line-clamp-1">{asset.title}</h4>
                          <p className="text-slate-400 text-xs mt-1">{asset.niche} &bull; {asset.subscribers} followers</p>
                        </div>
                        <div className="flex items-center justify-between pt-3 border-t border-slate-900/60">
                          <div>
                            <span className="text-[10px] text-slate-500 block uppercase">Engagement</span>
                            <span className="text-xs font-bold text-slate-300">{asset.engagementRate}</span>
                          </div>
                          <div>
                            <span className="text-xs font-extrabold text-cyan-400">${asset.price.toLocaleString()}</span>
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              </motion.div>
            )}

            {/* B: TOKEN TOP-UPS TAB */}
            {activeServiceTab === 'topup' && (
              <motion.div
                key="topup"
                initial={{ opacity: 0, y: 15 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -15 }}
                transition={{ duration: 0.3 }}
                className="space-y-8"
              >
                <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
                  <div className="lg:col-span-5 space-y-6">
                    <h3 className="text-2xl font-bold text-slate-100">Live Streaming Token Top-Ups</h3>
                    <p className="text-slate-400 text-sm leading-relaxed">
                      Instant coin and diamond delivery for popular broadcasting networks. We are authorized payout resellers, ensuring safe processing.
                    </p>
                    <div className="space-y-3">
                      <div className="p-3 bg-slate-900/50 rounded-lg border border-slate-800 flex items-start space-x-3">
                        <Zap className="h-5 w-5 text-cyan-400 shrink-0 mt-0.5" />
                        <div>
                          <h4 className="text-xs font-bold text-slate-200">Instant Automated Refill</h4>
                          <p className="text-slate-400 text-[11px] mt-0.5">Tokens land in your app account immediately after transaction verification.</p>
                        </div>
                      </div>
                      <div className="p-3 bg-slate-900/50 rounded-lg border border-slate-800 flex items-start space-x-3">
                        <ShieldCheck className="h-5 w-5 text-emerald-400 shrink-0 mt-0.5" />
                        <div>
                          <h4 className="text-xs font-bold text-slate-200">No App Passwords Required</h4>
                          <p className="text-slate-400 text-[11px] mt-0.5">We only require your public ID to execute top-ups. Your credentials stay secure.</p>
                        </div>
                      </div>
                    </div>
                    <div className="pt-2">
                      <Link to="/top-up">
                        <Button className="flex items-center gap-2">
                          <span>Open Top-Up Center</span>
                          <ArrowRight className="h-4 w-4" />
                        </Button>
                      </Link>
                    </div>
                  </div>

                  {/* Right: Platforms Cards */}
                  <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-2 gap-4">
                    {TOPUP_PLATFORMS.map((platform) => (
                      <div key={platform.id} className="glass-card p-5 rounded-xl border border-slate-800 flex flex-col justify-between h-48">
                        <div>
                          <div className="flex items-center justify-between mb-3">
                            <span className="text-xs font-extrabold text-indigo-400 uppercase tracking-widest">{platform.name}</span>
                            <span className="text-[10px] text-emerald-400 font-bold bg-emerald-950/30 px-2 py-0.5 rounded border border-emerald-900/30">Active</span>
                          </div>
                          <p className="text-slate-400 text-xs leading-normal">{platform.description}</p>
                        </div>
                        <div className="flex items-center justify-between pt-4 border-t border-slate-900/60 mt-4">
                          <span className="text-[10px] text-slate-500">Packages: {platform.packages.length} options</span>
                          <Link to={`/top-up?platform=${platform.id}`}>
                            <span className="text-xs font-bold text-cyan-400 hover:underline flex items-center gap-1 cursor-pointer">
                              Top Up <ArrowRight className="h-3 w-3" />
                            </span>
                          </Link>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              </motion.div>
            )}

            {/* C: WITHDRAWAL SERVICES TAB */}
            {activeServiceTab === 'withdrawal' && (
              <motion.div
                key="withdrawal"
                initial={{ opacity: 0, y: 15 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -15 }}
                transition={{ duration: 0.3 }}
                className="space-y-8"
              >
                <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
                  <div className="lg:col-span-6 space-y-6">
                    <h3 className="text-2xl font-bold text-slate-100">Alternative Payout & Withdrawal Escrow</h3>
                    <p className="text-slate-400 text-sm leading-relaxed">
                      Don't have a direct bank account, credit card, or crypto wallet? No problem. Our withdrawal system receives your earnings from major live streaming and freelancer portals, exchanges the credits, and transfers cash to you via local cash delivery networks, UPI, or direct vouchers.
                    </p>
                    
                    {/* Workflow diagram/steps */}
                    <div className="space-y-4 relative before:absolute before:left-4 before:top-2 before:bottom-2 before:w-0.5 before:bg-indigo-950">
                      <div className="flex items-start space-x-3.5 relative z-10">
                        <div className="w-8 h-8 rounded-full bg-slate-900 border border-slate-800 flex items-center justify-center text-xs font-bold text-indigo-400">1</div>
                        <div>
                          <h4 className="text-xs font-bold text-slate-200">Submit Payout Request</h4>
                          <p className="text-slate-400 text-[11px] mt-0.5">Specify the platform, user ID, details, and how you want to receive your local cash.</p>
                        </div>
                      </div>
                      <div className="flex items-start space-x-3.5 relative z-10">
                        <div className="w-8 h-8 rounded-full bg-slate-900 border border-slate-800 flex items-center justify-center text-xs font-bold text-indigo-400">2</div>
                        <div>
                          <h4 className="text-xs font-bold text-slate-200">Reroute App Balances</h4>
                          <p className="text-slate-400 text-[11px] mt-0.5">Transfer your diamonds, points, or earnings directly to our registered reseller partner nodes.</p>
                        </div>
                      </div>
                      <div className="flex items-start space-x-3.5 relative z-10">
                        <div className="w-8 h-8 rounded-full bg-slate-900 border border-slate-800 flex items-center justify-center text-xs font-bold text-indigo-400">3</div>
                        <div>
                          <h4 className="text-xs font-bold text-slate-200">Collect Equivalent Cash</h4>
                          <p className="text-slate-400 text-[11px] mt-0.5">We receive the digital tokens and pay you cash/UPI instantly under 24 hours.</p>
                        </div>
                      </div>
                    </div>
                    
                    <div className="pt-2">
                      <Link to="/withdraw">
                        <Button className="flex items-center gap-2">
                          <span>Request Cash-Out Now</span>
                          <ArrowRight className="h-4 w-4" />
                        </Button>
                      </Link>
                    </div>
                  </div>

                  <div className="lg:col-span-6">
                    <div className="glass-panel p-6 rounded-xl border border-slate-800 space-y-6">
                      <h4 className="font-bold text-sm text-slate-200 uppercase tracking-wider">Withdrawal Benefits</h4>
                      <div className="grid grid-cols-2 gap-4">
                        <div className="p-4 bg-slate-950/60 rounded-lg border border-slate-900 space-y-2">
                          <CheckCircle className="h-5 w-5 text-emerald-400" />
                          <h5 className="text-xs font-bold text-slate-300">No Bank Required</h5>
                          <p className="text-[10px] text-slate-500">Perfect for student creators and global nomads.</p>
                        </div>
                        <div className="p-4 bg-slate-950/60 rounded-lg border border-slate-900 space-y-2">
                          <CheckCircle className="h-5 w-5 text-emerald-400" />
                          <h5 className="text-xs font-bold text-slate-300">Super Low Fee</h5>
                          <p className="text-[10px] text-slate-500">Only 1.5% to 3% fee depending on payout amount.</p>
                        </div>
                        <div className="p-4 bg-slate-950/60 rounded-lg border border-slate-900 space-y-2">
                          <CheckCircle className="h-5 w-5 text-emerald-400" />
                          <h5 className="text-xs font-bold text-slate-300">UPI/IMPS/Cash</h5>
                          <p className="text-[10px] text-slate-500">Receive cash directly where you want it.</p>
                        </div>
                        <div className="p-4 bg-slate-950/60 rounded-lg border border-slate-900 space-y-2">
                          <CheckCircle className="h-5 w-5 text-emerald-400" />
                          <h5 className="text-xs font-bold text-slate-300">Guaranteed Escrow</h5>
                          <p className="text-[10px] text-slate-500">Fully backed by our escrow vault liquidity.</p>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </motion.div>
            )}

            {/* D: CRYPTO ASSISTANCE TAB */}
            {activeServiceTab === 'crypto' && (
              <motion.div
                key="crypto"
                initial={{ opacity: 0, y: 15 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -15 }}
                transition={{ duration: 0.3 }}
                className="space-y-8"
              >
                <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
                  <div className="lg:col-span-5 space-y-6">
                    <h3 className="text-2xl font-bold text-slate-100">Cryptocurrency Purchase & Assistance</h3>
                    <p className="text-slate-400 text-sm leading-relaxed">
                      Need help buying or selling Bitcoin, Ethereum, or USDT? We provide verified crypto exchange routes and direct advisory assistance to set up wallets, secure private keys, and perform operations.
                    </p>
                    <ul className="space-y-3">
                      <li className="flex items-center space-x-2.5 text-xs text-slate-300">
                        <CheckCircle className="h-4.5 w-4.5 text-emerald-400 shrink-0" />
                        <span>Support for BTC, ETH, USDT on ERC20, TRC20, and BEP20</span>
                      </li>
                      <li className="flex items-center space-x-2.5 text-xs text-slate-300">
                        <CheckCircle className="h-4.5 w-4.5 text-emerald-400 shrink-0" />
                        <span>Zero-commission onboarding assistance for beginners</span>
                      </li>
                      <li className="flex items-center space-x-2.5 text-xs text-slate-300">
                        <CheckCircle className="h-4.5 w-4.5 text-emerald-400 shrink-0" />
                        <span>OTC liquidity support for large volume digital trades</span>
                      </li>
                    </ul>
                    <div className="pt-2">
                      <a href="#contact">
                        <Button className="flex items-center gap-2">
                          <span>Request Crypto Help</span>
                          <ArrowRight className="h-4 w-4" />
                        </Button>
                      </a>
                    </div>
                  </div>

                  {/* Right: Crypto cards */}
                  <div className="lg:col-span-7 grid grid-cols-1 md:grid-cols-3 gap-4">
                    <div className="glass-card p-5 rounded-xl border border-slate-800 space-y-4 text-center">
                      <div className="w-12 h-12 rounded-full bg-yellow-500/10 border border-yellow-500/20 flex items-center justify-center mx-auto">
                        <Coins className="h-6 w-6 text-yellow-500" />
                      </div>
                      <div>
                        <h4 className="font-bold text-sm text-slate-200">Bitcoin (BTC)</h4>
                        <p className="text-[10px] text-slate-500 mt-1">Buy/Sell Assist</p>
                      </div>
                    </div>
                    <div className="glass-card p-5 rounded-xl border border-slate-800 space-y-4 text-center">
                      <div className="w-12 h-12 rounded-full bg-emerald-500/10 border border-emerald-500/20 flex items-center justify-center mx-auto">
                        <CheckCircle className="h-6 w-6 text-emerald-400" />
                      </div>
                      <div>
                        <h4 className="font-bold text-sm text-slate-200">Tether (USDT)</h4>
                        <p className="text-[10px] text-slate-500 mt-1">Multi-Chain Nodes</p>
                      </div>
                    </div>
                    <div className="glass-card p-5 rounded-xl border border-slate-800 space-y-4 text-center">
                      <div className="w-12 h-12 rounded-full bg-violet-500/10 border border-violet-500/20 flex items-center justify-center mx-auto">
                        <TrendingUp className="h-6 w-6 text-violet-400" />
                      </div>
                      <div>
                        <h4 className="font-bold text-sm text-slate-200">Ethereum (ETH)</h4>
                        <p className="text-[10px] text-slate-500 mt-1">Contract Escrows</p>
                      </div>
                    </div>
                  </div>
                </div>
              </motion.div>
            )}

            {/* E: DIGITAL SOLUTIONS TAB */}
            {activeServiceTab === 'digital' && (
              <motion.div
                key="digital"
                initial={{ opacity: 0, y: 15 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -15 }}
                transition={{ duration: 0.3 }}
                className="space-y-8"
              >
                <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
                  <div className="lg:col-span-5 space-y-6">
                    <h3 className="text-2xl font-bold text-slate-100">Professional Engineering & Solutions</h3>
                    <p className="text-slate-400 text-sm leading-relaxed">
                      We design and construct premium custom software, websites, and business automations to scale your brand.
                    </p>
                    <ul className="space-y-3">
                      <li className="flex items-center space-x-2.5 text-xs text-slate-300">
                        <CheckCircle className="h-4.5 w-4.5 text-emerald-400 shrink-0" />
                        <span>Sleek marketing site designs & branding templates</span>
                      </li>
                      <li className="flex items-center space-x-2.5 text-xs text-slate-300">
                        <CheckCircle className="h-4.5 w-4.5 text-emerald-400 shrink-0" />
                        <span>Web applications (Vite, NextJS) & complex workflows</span>
                      </li>
                      <li className="flex items-center space-x-2.5 text-xs text-slate-300">
                        <CheckCircle className="h-4.5 w-4.5 text-emerald-400 shrink-0" />
                        <span>API integration & cloud database setups</span>
                      </li>
                    </ul>
                    <div className="pt-2">
                      <a href="#contact">
                        <Button className="flex items-center gap-2">
                          <span>Get Free Tech Consultation</span>
                          <ArrowRight className="h-4 w-4" />
                        </Button>
                      </a>
                    </div>
                  </div>

                  {/* Right: Solutions Listing */}
                  <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div className="glass-card p-5 rounded-xl border border-slate-800">
                      <h4 className="font-bold text-sm text-indigo-400 mb-2">Web/Software Development</h4>
                      <p className="text-slate-400 text-xs leading-normal">
                        Bespoke single-page applications, SaaS dashboards, and database designs tailored to your digital workflow.
                      </p>
                    </div>
                    <div className="glass-card p-5 rounded-xl border border-slate-800">
                      <h4 className="font-bold text-sm text-cyan-400 mb-2">Business Automation</h4>
                      <p className="text-slate-400 text-xs leading-normal">
                        Zapier hooks, custom script configurations, CRM setups, and payout flow reselling integrations.
                      </p>
                    </div>
                    <div className="glass-card p-5 rounded-xl border border-slate-800">
                      <h4 className="font-bold text-sm text-emerald-400 mb-2">Branding & Strategy</h4>
                      <p className="text-slate-400 text-xs leading-normal">
                        High-converting marketing strategies, digital assets valuation, and user journey optimizations.
                      </p>
                    </div>
                    <div className="glass-card p-5 rounded-xl border border-slate-800">
                      <h4 className="font-bold text-sm text-violet-400 mb-2">Security Auditing</h4>
                      <p className="text-slate-400 text-xs leading-normal">
                        Escrow security evaluations, digital wallet auditing, and smart contract sanity checks.
                      </p>
                    </div>
                  </div>
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </section>

      {/* 4. EXPANDABLE FAQS SECTION */}
      <section className="py-20 bg-slate-900/30 border-y border-slate-900/80 scroll-mt-24" id="faqs">
        <div className="max-w-4xl mx-auto px-4 sm:px-6">
          <div className="text-center mb-12 space-y-3">
            <h2 className="text-3xl font-extrabold text-slate-100">Frequently Asked Questions</h2>
            <div className="w-12 h-1 bg-indigo-500 mx-auto rounded-full" />
            <p className="text-slate-400 text-sm">Everything you need to know about our token systems and escrow security.</p>
          </div>

          <div className="space-y-4">
            {FAQS.map((faq, index) => {
              const isExpanded = expandedFaqIndex === index
              return (
                <div key={index} className="glass-card rounded-xl overflow-hidden border border-slate-800/80">
                  <button
                    onClick={() => toggleFaq(index)}
                    className="w-full px-6 py-5 flex items-center justify-between text-left focus:outline-none cursor-pointer"
                  >
                    <span className="font-bold text-sm md:text-base text-slate-200 hover:text-cyan-300 transition-colors">
                      {faq.question}
                    </span>
                    <ChevronDown
                      className={`h-5 w-5 text-slate-400 transition-transform duration-300 ${
                        isExpanded ? 'rotate-180 text-cyan-400' : ''
                      }`}
                    />
                  </button>
                  <AnimatePresence initial={false}>
                    {isExpanded && (
                      <motion.div
                        initial={{ height: 0 }}
                        animate={{ height: 'auto' }}
                        exit={{ height: 0 }}
                        transition={{ duration: 0.25 }}
                        className="overflow-hidden"
                      >
                        <div className="px-6 pb-6 text-xs md:text-sm text-slate-400 leading-relaxed border-t border-slate-900/40 pt-4">
                          {faq.answer}
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              )
            })}
          </div>
        </div>
      </section>

      {/* 5. CONTACT & LEAD CAPTURE SECTION */}
      <section className="py-24 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 scroll-mt-24" id="contact">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
          {/* Left Info Column */}
          <div className="lg:col-span-5 space-y-6">
            <h2 className="text-3xl font-extrabold text-slate-100">Ready to Get Started?</h2>
            <p className="text-slate-400 text-sm leading-relaxed">
              Have questions about selling a channel, processing a custom payout amount, or initiating a code consultancy project? Send us a message, or connect with our support agents instantly on WhatsApp.
            </p>
            
            <div className="pt-4 space-y-4">
              <a
                href="https://wa.me/919999999999"
                target="_blank"
                rel="noreferrer"
                className="flex items-center space-x-3.5 p-4 rounded-xl bg-slate-900/80 border border-slate-800/80 hover:border-emerald-500/30 transition-all cursor-pointer group"
              >
                <div className="w-10 h-10 rounded-lg bg-emerald-500/10 flex items-center justify-center group-hover:bg-emerald-500/20 transition-all">
                  <MessageCircle className="h-5 w-5 text-emerald-400" />
                </div>
                <div>
                  <h4 className="text-xs font-bold text-slate-200">Connect via WhatsApp</h4>
                  <p className="text-[10px] text-slate-500 mt-0.5">Average reply time: under 2 minutes</p>
                </div>
              </a>

              <a
                href="mailto:support@eranova.tech"
                className="flex items-center space-x-3.5 p-4 rounded-xl bg-slate-900/80 border border-slate-800/80 hover:border-indigo-500/30 transition-all cursor-pointer group"
              >
                <div className="w-10 h-10 rounded-lg bg-indigo-500/10 flex items-center justify-center group-hover:bg-indigo-500/20 transition-all">
                  <Mail className="h-5 w-5 text-indigo-400" />
                </div>
                <div>
                  <h4 className="text-xs font-bold text-slate-200">Email Customer Support</h4>
                  <p className="text-[10px] text-slate-500 mt-0.5">support@eranova.tech</p>
                </div>
              </a>
            </div>
          </div>

          {/* Right: Contact Form */}
          <div className="lg:col-span-7">
            <div className="glass-panel p-8 rounded-xl border border-slate-800 relative">
              <h3 className="text-lg font-bold text-slate-100 mb-6">Send an Inquiry</h3>
              
              <AnimatePresence>
                {contactSuccess ? (
                  <motion.div
                    initial={{ opacity: 0, scale: 0.95 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0 }}
                    className="p-4 bg-emerald-950/60 border border-emerald-900/50 rounded-lg flex items-start space-x-3"
                  >
                    <CheckCircle className="h-5 w-5 text-emerald-400 shrink-0 mt-0.5" />
                    <div>
                      <h4 className="text-sm font-bold text-emerald-400">Inquiry Sent Successfully!</h4>
                      <p className="text-xs text-slate-400 mt-1">Our support managers will review your ticket and reply to your email within 2 to 4 hours.</p>
                    </div>
                  </motion.div>
                ) : (
                  <form onSubmit={handleSubmit(onSubmitContact)} className="space-y-5">
                    {/* Name input */}
                    <div>
                      <label htmlFor="contact-name" className="block text-xs font-bold text-slate-400 uppercase tracking-wider mb-2">Full Name</label>
                      <input
                        id="contact-name"
                        type="text"
                        placeholder="John Doe"
                        {...register('name')}
                        className={`w-full px-4 py-3 bg-slate-950 border rounded-lg text-sm text-slate-200 placeholder-slate-600 focus:outline-none focus:ring-1 focus:ring-indigo-500 focus:border-indigo-500 transition-colors ${
                          errors.name ? 'border-red-500/80' : 'border-slate-800'
                        }`}
                      />
                      {errors.name && <p className="text-red-400 text-xs mt-1.5 font-medium">{errors.name.message}</p>}
                    </div>

                    {/* Email input */}
                    <div>
                      <label htmlFor="contact-email" className="block text-xs font-bold text-slate-400 uppercase tracking-wider mb-2">Email Address</label>
                      <input
                        id="contact-email"
                        type="email"
                        placeholder="john@example.com"
                        {...register('email')}
                        className={`w-full px-4 py-3 bg-slate-950 border rounded-lg text-sm text-slate-200 placeholder-slate-600 focus:outline-none focus:ring-1 focus:ring-indigo-500 focus:border-indigo-500 transition-colors ${
                          errors.email ? 'border-red-500/80' : 'border-slate-800'
                        }`}
                      />
                      {errors.email && <p className="text-red-400 text-xs mt-1.5 font-medium">{errors.email.message}</p>}
                    </div>

                    {/* Message input */}
                    <div>
                      <label htmlFor="contact-message" className="block text-xs font-bold text-slate-400 uppercase tracking-wider mb-2">How can we help you?</label>
                      <textarea
                        id="contact-message"
                        rows={4}
                        placeholder="Please details your inquiry..."
                        {...register('message')}
                        className={`w-full px-4 py-3 bg-slate-950 border rounded-lg text-sm text-slate-200 placeholder-slate-600 focus:outline-none focus:ring-1 focus:ring-indigo-500 focus:border-indigo-500 transition-colors ${
                          errors.message ? 'border-red-500/80' : 'border-slate-800'
                        }`}
                      />
                      {errors.message && <p className="text-red-400 text-xs mt-1.5 font-medium">{errors.message.message}</p>}
                    </div>

                    <Button type="submit" isLoading={isSubmitting} className="w-full">
                      Submit Ticket Inquiry
                    </Button>
                  </form>
                )}
              </AnimatePresence>
            </div>
          </div>
        </div>
      </section>
    </div>
  )
}
export default Home
