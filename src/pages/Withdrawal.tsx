import { useState } from 'react'
import { useForm } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'
import { motion, AnimatePresence } from 'framer-motion'
import {
  ShieldCheck,
  Clock,
  TrendingDown,
  Info
} from 'lucide-react'
import { Button } from '../components/ui/Button'
import { withdrawalSchema, type WithdrawalFormValues } from '../schemas/withdrawalSchema'

export function Withdrawal() {
  const [success, setSuccess] = useState(false)
  const [calculatedPayout, setCalculatedPayout] = useState<{ fee: number; net: number } | null>(null)

  const {
    register,
    handleSubmit,
    watch,
    reset,
    formState: { errors, isSubmitting }
  } = useForm<WithdrawalFormValues>({
    resolver: zodResolver(withdrawalSchema),
    mode: 'onTouched',
    defaultValues: {
      platformId: '',
      amount: '',
      currency: 'USD',
      userId: '',
      username: '',
      paymentMethod: 'UPI',
      paymentDetails: '',
      contactNumber: '',
      additionalNotes: '',
      acceptTerms: undefined
    }
  })

  const formValues = watch()

  // Dynamic fee calculation as user types amount
  const handleAmountChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const val = parseFloat(e.target.value)
    if (!isNaN(val) && val >= 10) {
      const feeRate = 0.02 // 2% processing fee
      const fee = val * feeRate
      const net = val - fee
      setCalculatedPayout({ fee, net })
    } else {
      setCalculatedPayout(null)
    }
  }

  const onSubmitWithdrawal = async (data: WithdrawalFormValues) => {
    // Simulate transaction submission
    await new Promise((resolve) => setTimeout(resolve, 2000))
    console.log('Withdrawal Request Submitted:', data)
    setSuccess(true)
  }

  const resetForm = () => {
    reset()
    setSuccess(false)
    setCalculatedPayout(null)
  }

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative">
      {/* Decorative glows */}
      <div className="absolute top-[10%] left-[-10%] w-72 h-72 rounded-full bg-cyan-500/5 filter blur-3xl pointer-events-none" />

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        {/* Left Column: Instructions & Information (Col 5) */}
        <div className="lg:col-span-5 space-y-6">
          <div className="space-y-3">
            <div className="inline-flex items-center space-x-2 bg-cyan-950/60 border border-cyan-500/30 px-3 py-1 rounded-full">
              <Clock className="h-3.5 w-3.5 text-cyan-400" />
              <span className="text-[10px] font-extrabold text-cyan-300 uppercase tracking-wide">Processing Under 24 Hours</span>
            </div>
            <h1 className="text-3xl font-extrabold text-slate-100">Withdraw Streaming Earnings</h1>
            <p className="text-slate-400 text-sm leading-relaxed">
              Convert your app diamond payouts, virtual gold, or agency credits into local currencies. Follow our verified redirect workflow to cash out securely.
            </p>
          </div>

          {/* Workflow Cards */}
          <div className="glass-panel p-6 rounded-xl border border-slate-800 space-y-4">
            <h3 className="font-extrabold text-xs text-slate-300 uppercase tracking-wider border-b border-slate-900 pb-3 flex items-center gap-2">
              <Info className="h-4.5 w-4.5 text-indigo-400" />
              <span>Step-by-Step Instructions</span>
            </h3>

            <div className="space-y-4 text-xs">
              <div className="flex space-x-3">
                <span className="w-5 h-5 rounded-full bg-slate-900 text-indigo-400 flex items-center justify-center shrink-0 border border-slate-800 font-bold">1</span>
                <p className="text-slate-400 leading-normal">
                  Fill in the request form with your application ID, payout method, and requested cash-out amount.
                </p>
              </div>
              <div className="flex space-x-3">
                <span className="w-5 h-5 rounded-full bg-slate-900 text-indigo-400 flex items-center justify-center shrink-0 border border-slate-800 font-bold">2</span>
                <p className="text-slate-400 leading-normal">
                  Reroute your app diamonds or agency points payout to our verified corporate portal ID: <span className="font-mono text-cyan-400 font-bold">ERANOVA_RESIDUAL_VAULT_901</span>.
                </p>
              </div>
              <div className="flex space-x-3">
                <span className="w-5 h-5 rounded-full bg-slate-900 text-indigo-400 flex items-center justify-center shrink-0 border border-slate-800 font-bold">3</span>
                <p className="text-slate-400 leading-normal">
                  Once our nodes confirm the app-side transfer, we automatically dispatch equivalent local currency payouts via UPI, IMPS, or crypto wallet.
                </p>
              </div>
            </div>
          </div>

          {/* SLA Timeline */}
          <div className="glass-panel p-6 rounded-xl border border-slate-800 space-y-3.5">
            <h4 className="font-bold text-xs text-slate-300 uppercase tracking-widest">SLA Timelines & Fees</h4>
            <div className="grid grid-cols-2 gap-4 text-xs">
              <div className="p-3 bg-slate-950/60 rounded-lg border border-slate-900">
                <span className="text-slate-500 block mb-1">Verification:</span>
                <span className="font-bold text-slate-200">1 to 3 hours</span>
              </div>
              <div className="p-3 bg-slate-950/60 rounded-lg border border-slate-900">
                <span className="text-slate-500 block mb-1">Reseller Fee:</span>
                <span className="font-bold text-emerald-400">Flat 2%</span>
              </div>
            </div>
          </div>
        </div>

        {/* Right Column: Form Wizard (Col 7) */}
        <div className="lg:col-span-7">
          <div className="glass-panel p-8 rounded-xl border border-slate-800 relative">
            <AnimatePresence mode="wait">
              {success ? (
                /* SUCCESS VIEW */
                <motion.div
                  key="success"
                  initial={{ opacity: 0, scale: 0.95 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0 }}
                  className="text-center py-8 space-y-6 animate-in duration-300"
                >
                  <div className="w-14 h-14 rounded-full bg-emerald-500/10 border border-emerald-500/20 flex items-center justify-center mx-auto shadow-lg">
                    <ShieldCheck className="h-7 w-7 text-emerald-400" />
                  </div>
                  <div className="space-y-2">
                    <h3 className="text-xl font-bold text-slate-100">Withdrawal Request Dispatched!</h3>
                    <p className="text-slate-400 text-xs sm:text-sm max-w-md mx-auto leading-relaxed">
                      Your payout request ticket has been queued. Please finalize the diamond rerouting to execute.
                    </p>
                  </div>

                  {/* Summary card */}
                  <div className="bg-slate-950/80 border border-slate-900 rounded-lg p-5 max-w-sm mx-auto text-left text-xs space-y-2.5 text-slate-300">
                    <div className="flex justify-between">
                      <span className="text-slate-500">Platform:</span>
                      <span className="font-bold text-slate-200 uppercase">{formValues.platformId}</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-slate-500">Requested Amount:</span>
                      <span className="font-bold text-slate-200">${parseFloat(formValues.amount).toFixed(2)}</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-slate-500">Payout Net Total:</span>
                      <span className="font-bold text-emerald-400 font-mono">${calculatedPayout?.net.toFixed(2)}</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-slate-500">Payment Route:</span>
                      <span className="font-bold text-slate-200">{formValues.paymentMethod}</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-slate-500">Target ID:</span>
                      <span className="font-mono text-cyan-400">{formValues.userId}</span>
                    </div>
                  </div>

                  <div className="pt-4 flex flex-col sm:flex-row justify-center gap-3">
                    <a href="https://wa.me/919999999999" target="_blank" rel="noreferrer" className="w-full sm:w-auto">
                      <Button variant="emerald" className="w-full sm:w-auto flex items-center justify-center gap-2">
                        <TrendingDown className="h-4 w-4" />
                        <span>Send WhatsApp Receipt</span>
                      </Button>
                    </a>
                    <Button variant="outline" className="w-full sm:w-auto" onClick={resetForm}>
                      New Withdrawal
                    </Button>
                  </div>
                </motion.div>
              ) : (
                /* FORM VIEW */
                <form onSubmit={handleSubmit(onSubmitWithdrawal)} className="space-y-5">
                  <h3 className="text-lg font-bold text-slate-100 mb-2">Payout Credentials</h3>
                  
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                    {/* Platform Selector */}
                    <div>
                      <label htmlFor="platformId" className="block text-xs font-bold text-slate-400 uppercase tracking-wider mb-2">Stream App Platform</label>
                      <select
                        id="platformId"
                        {...register('platformId')}
                        className={`w-full px-4 py-3 bg-slate-950 border rounded-lg text-sm text-slate-200 focus:outline-none focus:ring-1 focus:ring-indigo-500 focus:border-indigo-500 transition-colors ${
                          errors.platformId ? 'border-red-500/80' : 'border-slate-800'
                        }`}
                      >
                        <option value="">-- Choose Platform --</option>
                        <option value="elo-elo">Elo Elo</option>
                        <option value="bigo-live">Bigo Live</option>
                        <option value="poppo-live">Poppo Live</option>
                        <option value="bathe-live">Bathe Live</option>
                        <option value="other">Other Live / Freelance App</option>
                      </select>
                      {errors.platformId && <p className="text-red-400 text-xs mt-1.5 font-medium">{errors.platformId.message}</p>}
                    </div>

                    {/* Withdrawal Amount */}
                    <div>
                      <label htmlFor="amount" className="block text-xs font-bold text-slate-400 uppercase tracking-wider mb-2">Withdrawal Amount</label>
                      <div className="relative">
                        <span className="absolute left-3.5 top-3 text-slate-500 text-sm">$</span>
                        <input
                          id="amount"
                          type="text"
                          placeholder="Min 10.00"
                          {...register('amount')}
                          onChange={handleAmountChange}
                          className={`w-full pl-8 pr-4 py-3 bg-slate-950 border rounded-lg text-sm text-slate-200 placeholder-slate-600 focus:outline-none focus:ring-1 focus:ring-indigo-500 focus:border-indigo-500 transition-colors ${
                            errors.amount ? 'border-red-500/80' : 'border-slate-800'
                          }`}
                        />
                      </div>
                      {errors.amount && <p className="text-red-400 text-xs mt-1.5 font-medium">{errors.amount.message}</p>}
                    </div>

                    {/* Currency Selector */}
                    <div>
                      <label htmlFor="currency" className="block text-xs font-bold text-slate-400 uppercase tracking-wider mb-2">Preferred Currency</label>
                      <select
                        id="currency"
                        {...register('currency')}
                        className="w-full px-4 py-3 bg-slate-950 border border-slate-800 rounded-lg text-sm text-slate-200 focus:outline-none"
                      >
                        <option value="USD">USD ($)</option>
                        <option value="INR">INR (₹)</option>
                        <option value="USDT">USDT (Crypto)</option>
                        <option value="BTC">BTC (Bitcoin)</option>
                      </select>
                    </div>

                    {/* Contact Number */}
                    <div>
                      <label htmlFor="contactNumber" className="block text-xs font-bold text-slate-400 uppercase tracking-wider mb-2">WhatsApp Contact</label>
                      <input
                        id="contactNumber"
                        type="text"
                        placeholder="e.g. +91 9999988888"
                        {...register('contactNumber')}
                        className={`w-full px-4 py-3 bg-slate-950 border rounded-lg text-sm text-slate-200 placeholder-slate-600 focus:outline-none focus:ring-1 focus:ring-indigo-500 focus:border-indigo-500 transition-colors ${
                          errors.contactNumber ? 'border-red-500/80' : 'border-slate-800'
                        }`}
                      />
                      {errors.contactNumber && <p className="text-red-400 text-xs mt-1.5 font-medium">{errors.contactNumber.message}</p>}
                    </div>

                    {/* User ID */}
                    <div>
                      <label htmlFor="userId" className="block text-xs font-bold text-slate-400 uppercase tracking-wider mb-2">App User ID</label>
                      <input
                        id="userId"
                        type="text"
                        placeholder="Public account UID"
                        {...register('userId')}
                        className={`w-full px-4 py-3 bg-slate-950 border rounded-lg text-sm text-slate-200 placeholder-slate-600 focus:outline-none focus:ring-1 focus:ring-indigo-500 focus:border-indigo-500 transition-colors ${
                          errors.userId ? 'border-red-500/80' : 'border-slate-800'
                        }`}
                      />
                      {errors.userId && <p className="text-red-400 text-xs mt-1.5 font-medium">{errors.userId.message}</p>}
                    </div>

                    {/* Username */}
                    <div>
                      <label htmlFor="username" className="block text-xs font-bold text-slate-400 uppercase tracking-wider mb-2">App Username</label>
                      <input
                        id="username"
                        type="text"
                        placeholder="Public account nickname"
                        {...register('username')}
                        className={`w-full px-4 py-3 bg-slate-950 border rounded-lg text-sm text-slate-200 placeholder-slate-600 focus:outline-none focus:ring-1 focus:ring-indigo-500 focus:border-indigo-500 transition-colors ${
                          errors.username ? 'border-red-500/80' : 'border-slate-800'
                        }`}
                      />
                      {errors.username && <p className="text-red-400 text-xs mt-1.5 font-medium">{errors.username.message}</p>}
                    </div>
                  </div>

                  {/* Payout Method */}
                  <div>
                    <label htmlFor="paymentMethod" className="block text-xs font-bold text-slate-400 uppercase tracking-wider mb-2">Select Payout Destination</label>
                    <select
                      id="paymentMethod"
                      {...register('paymentMethod')}
                      className="w-full px-4 py-3 bg-slate-950 border border-slate-800 rounded-lg text-sm text-slate-200 focus:outline-none"
                    >
                      <option value="UPI">UPI (Google Pay, PhonePe, Paytm)</option>
                      <option value="BANK_TRANSFER">Direct IMPS/NEFT Bank Transfer</option>
                      <option value="CRYPTO_WALLET">Cryptocurrency Address (USDT / BTC)</option>
                      <option value="LOCAL_CASH">Local Cash-Out Network Vouchers</option>
                    </select>
                  </div>

                  {/* Payment Method Details */}
                  <div>
                    <label htmlFor="paymentDetails" className="block text-xs font-bold text-slate-400 uppercase tracking-wider mb-2">Payout Destination Address / Coordinates</label>
                    <textarea
                      id="paymentDetails"
                      rows={2}
                      placeholder="Specify UPI ID, Bank details (A/C number + IFSC code), or Wallet Address (e.g. TRC20/ERC20)"
                      {...register('paymentDetails')}
                      className={`w-full px-4 py-3 bg-slate-950 border rounded-lg text-sm text-slate-200 placeholder-slate-600 focus:outline-none focus:ring-1 focus:ring-indigo-500 focus:border-indigo-500 transition-colors ${
                        errors.paymentDetails ? 'border-red-500/80' : 'border-slate-800'
                      }`}
                    />
                    {errors.paymentDetails && <p className="text-red-400 text-xs mt-1.5 font-medium">{errors.paymentDetails.message}</p>}
                  </div>

                  {/* Additional Notes */}
                  <div>
                    <label htmlFor="additionalNotes" className="block text-xs font-bold text-slate-400 uppercase tracking-wider mb-2">Additional Notes (Optional)</label>
                    <input
                      id="additionalNotes"
                      type="text"
                      placeholder="Special instructions or timeline preferences"
                      {...register('additionalNotes')}
                      className="w-full px-4 py-3 bg-slate-950 border border-slate-800 rounded-lg text-sm text-slate-200 placeholder-slate-600 focus:outline-none"
                    />
                  </div>

                  {/* Dynamic calculation banner */}
                  {calculatedPayout && (
                    <motion.div
                      initial={{ opacity: 0, scale: 0.98 }}
                      animate={{ opacity: 1, scale: 1 }}
                      className="p-4 bg-slate-950/80 border border-slate-900 rounded-lg flex justify-between items-center text-xs"
                    >
                      <div className="space-y-1">
                        <span className="text-slate-500">Processing Reseller Commission (2%):</span>
                        <p className="text-slate-300 font-medium">Net Payout sum in target account:</p>
                      </div>
                      <div className="text-right space-y-1">
                        <span className="text-red-400 font-semibold">-${calculatedPayout.fee.toFixed(2)}</span>
                        <p className="text-emerald-400 font-extrabold text-sm">${calculatedPayout.net.toFixed(2)}</p>
                      </div>
                    </motion.div>
                  )}

                  {/* T&C Acceptance */}
                  <div className="space-y-2">
                    <label className="flex items-start space-x-3 text-xs text-slate-400 cursor-pointer">
                      <input
                        type="checkbox"
                        {...register('acceptTerms')}
                        className="mt-0.5 accent-indigo-600 rounded cursor-pointer"
                      />
                      <span>
                        I understand that I must redirect my streaming points/diamonds to the Eranova escrow vault within 48 hours, else this transaction ticket will automatically expire.
                      </span>
                    </label>
                    {errors.acceptTerms && <p className="text-red-400 text-xs font-medium">{errors.acceptTerms.message}</p>}
                  </div>

                  <Button type="submit" isLoading={isSubmitting} variant="primary" className="w-full">
                    Submit Payout Request
                  </Button>
                </form>
              )}
            </AnimatePresence>
          </div>
        </div>
      </div>
    </div>
  )
}
export default Withdrawal
