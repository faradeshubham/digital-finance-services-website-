import { Link } from 'react-router-dom'
import { ShieldAlert, BookOpen, CreditCard, RefreshCw, AlertTriangle, Mail, ArrowRight } from 'lucide-react'

export function Terms() {
  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 py-6 space-y-8 relative">
      {/* Decorative Glow */}
      <div className="absolute top-[10%] right-[-5%] w-60 h-60 bg-indigo-500/5 filter blur-3xl pointer-events-none" />

      {/* Header */}
      <div className="space-y-3 text-center">
        <div className="inline-flex items-center justify-center w-12 h-12 rounded-full bg-indigo-500/10 border border-indigo-500/20 mb-2">
          <BookOpen className="h-6 w-6 text-indigo-400" />
        </div>
        <h1 className="text-3xl font-extrabold text-slate-100">Terms & Conditions</h1>
        <p className="text-slate-500 text-xs sm:text-sm">Last Updated: June 26, 2026</p>
      </div>

      {/* Content Block */}
      <div className="glass-panel p-6 sm:p-10 rounded-2xl border border-slate-800 space-y-8 text-sm text-slate-300 leading-relaxed">
        {/* Service Usage */}
        <section className="space-y-3">
          <h2 className="text-lg font-bold text-slate-100 flex items-center gap-2">
            <ShieldAlert className="h-5 w-5 text-cyan-400" />
            <span>1. Service Usage Guidelines</span>
          </h2>
          <p>
            Eranova Technologies operates reseller payout networks and digital assets escrow tools. By placing a request:
          </p>
          <ul className="list-disc pl-5 space-y-1.5 text-slate-400">
            <li>You guarantee that all digital channels, profiles, and payouts submitted are legally owned by you.</li>
            <li>You agree not to bypass, hack, or feed malicious transaction hashes to our validation nodes.</li>
            <li>You represent that you are at least 18 years of age or have legal guardian approval to access currency portals.</li>
          </ul>
        </section>

        {/* User Responsibilities */}
        <section className="space-y-3">
          <h2 className="text-lg font-bold text-slate-100 flex items-center gap-2">
            <BookOpen className="h-5 w-5 text-cyan-400" />
            <span>2. User Responsibilities</span>
          </h2>
          <p>
            When utilizing our Token Top-up and Cash-out models:
          </p>
          <ul className="list-disc pl-5 space-y-1.5 text-slate-400">
            <li>You are solely responsible for verifying the accuracy of the destination User ID and UPI/bank numbers. Eranova cannot recover funds dispatched to incorrect details provided by the user.</li>
            <li>You must coordinate transfers within the specified timeframes (e.g. 48 hours for diamond escrow rerouting).</li>
          </ul>
        </section>

        {/* Payment Terms */}
        <section className="space-y-3">
          <h2 className="text-lg font-bold text-slate-100 flex items-center gap-2">
            <CreditCard className="h-5 w-5 text-cyan-400" />
            <span>3. Payment & Reseller Commission Terms</span>
          </h2>
          <p>
            All prices and token exchange parameters are updated dynamically in our data models. Specifically:
          </p>
          <ul className="list-disc pl-5 space-y-1.5 text-slate-400">
            <li>A flat commission of 2% is deducted from withdrawal requests to pay for network gateway costs.</li>
            <li>Top-up payments are processed via local banking rails or crypto and are non-adjustable once verified on-chain.</li>
          </ul>
        </section>

        {/* Refund Policy */}
        <section className="space-y-3">
          <h2 className="text-lg font-bold text-slate-100 flex items-center gap-2">
            <RefreshCw className="h-5 w-5 text-cyan-400" />
            <span>4. Refund & Cancellation Policy</span>
          </h2>
          <p>
            Since tokens represent immediate virtual assets delivery:
          </p>
          <ul className="list-disc pl-5 space-y-1.5 text-slate-400">
            <li>Once tokens or diamonds land in your destination profile, the transaction is irreversible and cannot be refunded.</li>
            <li>If a transaction fails validation or cannot be processed due to system errors, we will issue a complete refund within 48 business hours.</li>
          </ul>
        </section>

        {/* Liability Disclaimer */}
        <section className="space-y-3">
          <h2 className="text-lg font-bold text-slate-100 flex items-center gap-2">
            <AlertTriangle className="h-5 w-5 text-cyan-400" />
            <span>5. Liability Disclaimer</span>
          </h2>
          <p>
            Eranova Technologies operates strictly as a reseller escrow pathway and software solutions architect. We are not affiliated with YouTube, Facebook, Elo Elo, Bigo, or Poppo Live corporations. We are not responsible for any platform changes, profile bans, or system outages occurring within external application networks.
          </p>
        </section>

        {/* Contact Info */}
        <section className="space-y-3 border-t border-slate-900 pt-6">
          <h2 className="text-lg font-bold text-slate-100 flex items-center gap-2">
            <Mail className="h-5 w-5 text-indigo-400" />
            <span>6. Corporate Support Address</span>
          </h2>
          <p>
            For legal inquiries or dispute resolutions:
          </p>
          <p className="font-mono text-cyan-400">legal@eranova.tech</p>
        </section>
      </div>

      <div className="text-center pt-4">
        <Link to="/" className="text-indigo-400 hover:text-indigo-300 font-bold text-sm inline-flex items-center gap-1.5 hover:underline">
          Return to Home <ArrowRight className="h-4 w-4" />
        </Link>
      </div>
    </div>
  )
}
export default Terms
