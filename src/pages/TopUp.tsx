import { useState, useEffect } from 'react'
import { useSearchParams } from 'react-router-dom'
import { useForm } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'
import { motion, AnimatePresence } from 'framer-motion'
import { Check, ShieldCheck, ArrowRight, ArrowLeft, Radio, Tv, Sparkles, Flame, HelpCircle } from 'lucide-react'
import { Button } from '../components/ui/Button'
import { TOPUP_PLATFORMS, type Platform, type TokenPackage } from '../data/platforms'
import { topUpSchema, type TopUpFormValues } from '../schemas/topUpSchema'

export function TopUp() {
  const [searchParams] = useSearchParams()
  const [step, setStep] = useState(1)
  const [selectedPlatform, setSelectedPlatform] = useState<Platform | null>(null)
  const [selectedPackage, setSelectedPackage] = useState<TokenPackage | null>(null)
  const [orderProcessed, setOrderProcessed] = useState(false)

  const {
    register,
    handleSubmit,
    setValue,
    trigger,
    watch,
    formState: { errors }
  } = useForm<TopUpFormValues>({
    resolver: zodResolver(topUpSchema),
    mode: 'onTouched',
    defaultValues: {
      platformId: '',
      packageId: '',
      userId: '',
      username: '',
      email: '',
      whatsappNumber: '',
      acceptTerms: undefined
    }
  })

  const formValues = watch()

  // Pre-select platform if provided in URL params
  useEffect(() => {
    const platformParam = searchParams.get('platform')
    if (platformParam) {
      const match = TOPUP_PLATFORMS.find((p) => p.id === platformParam)
      if (match) {
        setSelectedPlatform(match)
        setValue('platformId', match.id)
      }
    }
  }, [searchParams, setValue])

  const handlePlatformSelect = (platform: Platform) => {
    setSelectedPlatform(platform)
    setValue('platformId', platform.id, { shouldValidate: true })
    setSelectedPackage(null)
    setValue('packageId', '')
  }

  const handlePackageSelect = (pkg: TokenPackage) => {
    setSelectedPackage(pkg)
    setValue('packageId', pkg.id, { shouldValidate: true })
  }

  const handleNextStep = async () => {
    if (step === 1) {
      const isPlatformValid = await trigger('platformId')
      const isPackageValid = await trigger('packageId')
      if (isPlatformValid && isPackageValid) {
        setStep(2)
      }
    } else if (step === 2) {
      const isDetailsValid = await trigger(['userId', 'username', 'email', 'whatsappNumber'])
      if (isDetailsValid) {
        setStep(3)
      }
    }
  }

  const handlePrevStep = () => {
    if (step > 1) {
      setStep(step - 1)
    }
  }

  const onSubmitForm = async (data: TopUpFormValues) => {
    // Simulate payment / transaction submission
    await new Promise((resolve) => setTimeout(resolve, 2000))
    console.log('Top-Up Order Submitted:', data)
    setOrderProcessed(true)
  }

  const getPlatformIcon = (iconName: string) => {
    switch (iconName) {
      case 'Radio':
        return <Radio className="h-5 w-5" />
      case 'Tv':
        return <Tv className="h-5 w-5" />
      case 'Sparkles':
        return <Sparkles className="h-5 w-5" />
      case 'Flame':
        return <Flame className="h-5 w-5" />
      default:
        return <HelpCircle className="h-5 w-5" />
    }
  }

  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 relative">
      {/* Visual background accents */}
      <div className="absolute top-[20%] right-[-10%] w-64 h-64 rounded-full bg-indigo-500/10 filter blur-3xl pointer-events-none" />
      
      {/* Form Card */}
      <div className="glass-panel p-6 sm:p-10 rounded-2xl border border-slate-800 shadow-2xl relative overflow-hidden">
        
        {/* Wizard progress header */}
        {!orderProcessed && (
          <div className="mb-10">
            <div className="flex justify-between items-center max-w-md mx-auto relative">
              {/* Timeline Connector Line */}
              <div className="absolute left-0 right-0 h-0.5 bg-slate-900 z-0" />
              <div
                className="absolute left-0 h-0.5 bg-gradient-to-r from-violet-600 to-cyan-500 z-0 transition-all duration-300"
                style={{ width: `${((step - 1) / 2) * 100}%` }}
              />

              {[1, 2, 3].map((num) => (
                <div key={num} className="relative z-10 flex flex-col items-center">
                  <div
                    className={`w-9 h-9 rounded-full flex items-center justify-center text-xs font-bold transition-all ${
                      step >= num
                        ? 'bg-gradient-to-r from-violet-600 to-indigo-600 text-white shadow-[0_0_10px_rgba(99,102,241,0.4)]'
                        : 'bg-slate-950 text-slate-500 border border-slate-800'
                    }`}
                  >
                    {step > num ? <Check className="h-4 w-4" /> : num}
                  </div>
                  <span className="text-[10px] uppercase font-extrabold tracking-widest text-slate-500 mt-2">
                    {num === 1 && 'Platform'}
                    {num === 2 && 'Details'}
                    {num === 3 && 'Review'}
                  </span>
                </div>
              ))}
            </div>
          </div>
        )}

        <AnimatePresence mode="wait">
          {orderProcessed ? (
            /* ORDER SUCCESS COMPONENT */
            <motion.div
              key="success"
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              className="text-center py-8 space-y-6"
            >
              <div className="w-16 h-16 rounded-full bg-emerald-500/10 border border-emerald-500/20 flex items-center justify-center mx-auto shadow-[0_0_20px_rgba(16,185,129,0.2)]">
                <ShieldCheck className="h-8 w-8 text-emerald-400" />
              </div>
              <div className="space-y-2">
                <h2 className="text-2xl font-extrabold text-slate-100">Top-Up Order Received!</h2>
                <p className="text-slate-400 text-sm max-w-md mx-auto leading-relaxed">
                  Your token checkout ticket has been registered. An automated agent is reviewing the transaction code.
                </p>
              </div>

              {/* Order Invoice Block */}
              <div className="bg-slate-950/60 border border-slate-900 rounded-xl p-5 max-w-sm mx-auto text-left space-y-3.5 text-xs text-slate-300">
                <div className="flex justify-between">
                  <span className="text-slate-500">Platform:</span>
                  <span className="font-bold text-slate-200">{selectedPlatform?.name}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-slate-500">Token Package:</span>
                  <span className="font-bold text-slate-200">{selectedPackage?.name} ({selectedPackage?.amount} Tokens)</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-slate-500">Account User ID:</span>
                  <span className="font-mono text-cyan-400 font-semibold">{formValues.userId}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-slate-500">Account Username:</span>
                  <span className="font-bold text-slate-200">{formValues.username}</span>
                </div>
                <div className="border-t border-slate-900 pt-3 flex justify-between text-sm font-bold text-slate-100">
                  <span>Grand Total:</span>
                  <span className="text-emerald-400">${selectedPackage?.priceUsd.toFixed(2)} / ₹{selectedPackage?.priceInr}</span>
                </div>
              </div>

              <div className="pt-4 flex flex-col sm:flex-row justify-center gap-3">
                <a href="https://wa.me/919999999999" target="_blank" rel="noreferrer" className="w-full sm:w-auto">
                  <Button variant="emerald" className="w-full sm:w-auto flex items-center justify-center gap-2">
                    <Tv className="h-4 w-4" />
                    <span>Confirm via WhatsApp</span>
                  </Button>
                </a>
                <Button
                  variant="outline"
                  className="w-full sm:w-auto"
                  onClick={() => {
                    setStep(1)
                    setOrderProcessed(false)
                    setSelectedPackage(null)
                  }}
                >
                  Purchase Another Package
                </Button>
              </div>
            </motion.div>
          ) : (
            /* WIZARD FORM IN PROGRESS */
            <form onSubmit={handleSubmit(onSubmitForm)} className="space-y-6">
              
              {/* STEP 1: SELECT PLATFORM & PACKAGE */}
              {step === 1 && (
                <motion.div
                  key="step1"
                  initial={{ opacity: 0, x: 20 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: -20 }}
                  className="space-y-8 animate-in duration-300"
                >
                  <div className="space-y-2">
                    <h2 className="text-xl font-bold text-slate-100">Select Stream Platform</h2>
                    <p className="text-slate-400 text-xs sm:text-sm">Choose the streaming application you want to top up.</p>
                  </div>

                  {/* Platforms Grid */}
                  <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                    {TOPUP_PLATFORMS.map((platform) => {
                      const isSelected = selectedPlatform?.id === platform.id
                      return (
                        <button
                          key={platform.id}
                          type="button"
                          onClick={() => handlePlatformSelect(platform)}
                          className={`p-4 rounded-xl border flex flex-col items-center justify-center gap-2.5 text-center transition-all cursor-pointer ${
                            isSelected
                              ? 'bg-indigo-500/10 border-indigo-500/80 shadow-[0_0_15px_rgba(99,102,241,0.2)] text-indigo-300'
                              : 'bg-slate-950/60 border-slate-900 hover:border-slate-800 text-slate-400 hover:text-slate-200'
                          }`}
                        >
                          <div className={`w-10 h-10 rounded-lg flex items-center justify-center border transition-all ${
                            isSelected ? 'bg-indigo-500/20 border-indigo-500/40' : 'bg-slate-900 border-slate-800'
                          }`}>
                            {getPlatformIcon(platform.icon)}
                          </div>
                          <span className="text-xs font-bold">{platform.name}</span>
                        </button>
                      )
                    })}
                  </div>
                  {errors.platformId && <p className="text-red-400 text-xs font-medium">{errors.platformId.message}</p>}

                  {/* Packages Selection (Only if platform selected) */}
                  {selectedPlatform && (
                    <motion.div
                      initial={{ opacity: 0, y: 10 }}
                      animate={{ opacity: 1, y: 0 }}
                      className="space-y-4 pt-4 border-t border-slate-900"
                    >
                      <div className="space-y-1">
                        <h3 className="text-sm font-bold text-slate-200">Select Token Package</h3>
                        <p className="text-slate-500 text-xs">Verify the rates below. Higher packages offer better coin ratios.</p>
                      </div>

                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                        {selectedPlatform.packages.map((pkg) => {
                          const isPkgSelected = selectedPackage?.id === pkg.id
                          return (
                            <button
                              key={pkg.id}
                              type="button"
                              onClick={() => handlePackageSelect(pkg)}
                              className={`p-4 rounded-xl border flex items-center justify-between transition-all text-left cursor-pointer ${
                                isPkgSelected
                                  ? 'bg-indigo-500/10 border-indigo-500/80 shadow-[0_0_15px_rgba(99,102,241,0.15)]'
                                  : 'bg-slate-950/40 border-slate-900 hover:border-slate-800'
                              }`}
                            >
                              <div className="space-y-1">
                                <div className="flex items-center space-x-2">
                                  <span className="text-sm font-bold text-slate-200">{pkg.amount.toLocaleString()} Tokens</span>
                                  {pkg.popular && (
                                    <span className="text-[9px] uppercase tracking-wider bg-cyan-950 text-cyan-400 font-extrabold px-1.5 py-0.5 rounded border border-cyan-900/60">
                                      Best Value
                                    </span>
                                  )}
                                </div>
                                <span className="text-slate-500 text-xs">{pkg.name}</span>
                              </div>
                              <div className="text-right">
                                <p className="text-sm font-extrabold text-emerald-400">${pkg.priceUsd.toFixed(2)}</p>
                                <p className="text-[10px] text-slate-500">~ ₹{pkg.priceInr}</p>
                              </div>
                            </button>
                          )
                        })}
                      </div>
                      {errors.packageId && <p className="text-red-400 text-xs font-medium">{errors.packageId.message}</p>}
                    </motion.div>
                  )}
                </motion.div>
              )}

              {/* STEP 2: USER DETAILS INPUT */}
              {step === 2 && (
                <motion.div
                  key="step2"
                  initial={{ opacity: 0, x: 20 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: -20 }}
                  className="space-y-6"
                >
                  <div className="space-y-2">
                    <h2 className="text-xl font-bold text-slate-100">Account Details</h2>
                    <p className="text-slate-400 text-xs sm:text-sm">We only require public credentials to execute token transfers.</p>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                    {/* Public User ID */}
                    <div>
                      <label htmlFor="userId" className="block text-xs font-bold text-slate-400 uppercase tracking-wider mb-2">Public User ID</label>
                      <input
                        id="userId"
                        type="text"
                        placeholder="e.g. 56201934"
                        {...register('userId')}
                        className={`w-full px-4 py-3 bg-slate-950 border rounded-lg text-sm text-slate-200 placeholder-slate-600 focus:outline-none focus:ring-1 focus:ring-indigo-500 focus:border-indigo-500 transition-colors ${
                          errors.userId ? 'border-red-500/80' : 'border-slate-800'
                        }`}
                      />
                      {errors.userId && <p className="text-red-400 text-xs mt-1.5 font-medium">{errors.userId.message}</p>}
                    </div>

                    {/* Public Username */}
                    <div>
                      <label htmlFor="username" className="block text-xs font-bold text-slate-400 uppercase tracking-wider mb-2">Public Username / Nickname</label>
                      <input
                        id="username"
                        type="text"
                        placeholder="e.g. AlexStreamer"
                        {...register('username')}
                        className={`w-full px-4 py-3 bg-slate-950 border rounded-lg text-sm text-slate-200 placeholder-slate-600 focus:outline-none focus:ring-1 focus:ring-indigo-500 focus:border-indigo-500 transition-colors ${
                          errors.username ? 'border-red-500/80' : 'border-slate-800'
                        }`}
                      />
                      {errors.username && <p className="text-red-400 text-xs mt-1.5 font-medium">{errors.username.message}</p>}
                    </div>

                    {/* Email for invoice */}
                    <div>
                      <label htmlFor="email" className="block text-xs font-bold text-slate-400 uppercase tracking-wider mb-2">Email Address (for Invoices)</label>
                      <input
                        id="email"
                        type="email"
                        placeholder="alex@gmail.com"
                        {...register('email')}
                        className={`w-full px-4 py-3 bg-slate-950 border rounded-lg text-sm text-slate-200 placeholder-slate-600 focus:outline-none focus:ring-1 focus:ring-indigo-500 focus:border-indigo-500 transition-colors ${
                          errors.email ? 'border-red-500/80' : 'border-slate-800'
                        }`}
                      />
                      {errors.email && <p className="text-red-400 text-xs mt-1.5 font-medium">{errors.email.message}</p>}
                    </div>

                    {/* WhatsApp */}
                    <div>
                      <label htmlFor="whatsappNumber" className="block text-xs font-bold text-slate-400 uppercase tracking-wider mb-2">WhatsApp Number (For Notification)</label>
                      <input
                        id="whatsappNumber"
                        type="text"
                        placeholder="e.g. +91 9999988888"
                        {...register('whatsappNumber')}
                        className={`w-full px-4 py-3 bg-slate-950 border rounded-lg text-sm text-slate-200 placeholder-slate-600 focus:outline-none focus:ring-1 focus:ring-indigo-500 focus:border-indigo-500 transition-colors ${
                          errors.whatsappNumber ? 'border-red-500/80' : 'border-slate-800'
                        }`}
                      />
                      {errors.whatsappNumber && <p className="text-red-400 text-xs mt-1.5 font-medium">{errors.whatsappNumber.message}</p>}
                    </div>
                  </div>
                </motion.div>
              )}

              {/* STEP 3: SUMMARY & CONFIRMATION */}
              {step === 3 && (
                <motion.div
                  key="step3"
                  initial={{ opacity: 0, x: 20 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: -20 }}
                  className="space-y-6"
                >
                  <div className="space-y-2">
                    <h2 className="text-xl font-bold text-slate-100">Review Order</h2>
                    <p className="text-slate-400 text-xs sm:text-sm">Confirm details before executing top-up node.</p>
                  </div>

                  {/* Summary Block */}
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6 bg-slate-950/60 p-6 rounded-xl border border-slate-900 text-slate-300">
                    <div className="space-y-3.5">
                      <h3 className="font-extrabold text-sm text-slate-200 uppercase tracking-wider border-b border-slate-900 pb-2">Order Target</h3>
                      <div className="text-xs space-y-2">
                        <p className="flex justify-between"><span className="text-slate-500">Platform:</span> <span className="font-bold text-slate-200">{selectedPlatform?.name}</span></p>
                        <p className="flex justify-between"><span className="text-slate-500">Package:</span> <span className="font-bold text-slate-200">{selectedPackage?.name}</span></p>
                        <p className="flex justify-between"><span className="text-slate-500">Tokens:</span> <span className="font-bold text-cyan-400 font-mono">{selectedPackage?.amount.toLocaleString()}</span></p>
                      </div>
                    </div>
                    <div className="space-y-3.5">
                      <h3 className="font-extrabold text-sm text-slate-200 uppercase tracking-wider border-b border-slate-900 pb-2">Recipient Info</h3>
                      <div className="text-xs space-y-2">
                        <p className="flex justify-between"><span className="text-slate-500">User ID:</span> <span className="font-mono text-cyan-400 font-bold">{formValues.userId}</span></p>
                        <p className="flex justify-between"><span className="text-slate-500">Username:</span> <span className="font-bold text-slate-200">{formValues.username}</span></p>
                        <p className="flex justify-between"><span className="text-slate-500">WhatsApp:</span> <span className="font-mono text-slate-200">{formValues.whatsappNumber}</span></p>
                      </div>
                    </div>
                  </div>

                  {/* Fee Breakdown */}
                  <div className="bg-slate-950/20 p-5 rounded-xl border border-slate-900 space-y-3 text-xs">
                    <div className="flex justify-between text-slate-400">
                      <span>Package Price:</span>
                      <span>${selectedPackage?.priceUsd.toFixed(2)} / ₹{selectedPackage?.priceInr}</span>
                    </div>
                    <div className="flex justify-between text-slate-400">
                      <span>Gateway & Reseller Fees:</span>
                      <span className="text-emerald-400 font-semibold">FREE / $0.00</span>
                    </div>
                    <div className="border-t border-slate-900 pt-3 flex justify-between text-sm font-extrabold text-slate-200">
                      <span>Grand Total:</span>
                      <span className="text-cyan-400">${selectedPackage?.priceUsd.toFixed(2)} / ₹{selectedPackage?.priceInr}</span>
                    </div>
                  </div>

                  {/* Terms check */}
                  <div className="space-y-2">
                    <label className="flex items-start space-x-3 text-xs text-slate-400 cursor-pointer">
                      <input
                        type="checkbox"
                        {...register('acceptTerms')}
                        className="mt-0.5 accent-indigo-600 rounded cursor-pointer"
                      />
                      <span>
                        I confirm that the User ID (<span className="font-mono text-cyan-400">{formValues.userId}</span>) matches my app profile. I accept the refund rules and transaction processing guidelines.
                      </span>
                    </label>
                    {errors.acceptTerms && <p className="text-red-400 text-[11px] font-medium">{errors.acceptTerms.message}</p>}
                  </div>
                </motion.div>
              )}

              {/* ACTION NAVIGATION CONTROLS */}
              <div className="pt-6 border-t border-slate-900/60 flex justify-between items-center gap-4">
                {step > 1 ? (
                  <Button type="button" variant="secondary" onClick={handlePrevStep} className="flex items-center gap-2">
                    <ArrowLeft className="h-4 w-4" />
                    <span>Back</span>
                  </Button>
                ) : (
                  <div />
                )}

                {step < 3 ? (
                  <Button
                    type="button"
                    onClick={handleNextStep}
                    disabled={!selectedPlatform || !selectedPackage}
                    className="flex items-center gap-2"
                  >
                    <span>Continue</span>
                    <ArrowRight className="h-4 w-4" />
                  </Button>
                ) : (
                  <Button type="submit" variant="emerald" className="flex items-center gap-2">
                    <ShieldCheck className="h-4 w-4" />
                    <span>Proceed & Confirm Payout</span>
                  </Button>
                )}
              </div>
            </form>
          )}
        </AnimatePresence>
      </div>
    </div>
  )
}
export default TopUp
