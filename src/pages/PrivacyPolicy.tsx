import { Link } from 'react-router-dom'
import { ShieldCheck, Info, Mail, Lock, ArrowRight } from 'lucide-react'

export function PrivacyPolicy() {
  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 py-6 space-y-8 relative">
      {/* Decorative Glow */}
      <div className="absolute top-[10%] right-[-5%] w-60 h-60 bg-indigo-500/5 filter blur-3xl pointer-events-none" />

      {/* Header */}
      <div className="space-y-3 text-center">
        <div className="inline-flex items-center justify-center w-12 h-12 rounded-full bg-indigo-500/10 border border-indigo-500/20 mb-2">
          <Lock className="h-6 w-6 text-indigo-400" />
        </div>
        <h1 className="text-3xl font-extrabold text-slate-100">Privacy Policy</h1>
        <p className="text-slate-500 text-xs sm:text-sm">Last Updated: June 26, 2026</p>
      </div>

      {/* Content Block */}
      <div className="glass-panel p-6 sm:p-10 rounded-2xl border border-slate-800 space-y-8 text-sm text-slate-300 leading-relaxed">
        {/* Intro */}
        <section className="space-y-3">
          <h2 className="text-lg font-bold text-slate-100 flex items-center gap-2">
            <ShieldCheck className="h-5 w-5 text-cyan-400" />
            <span>1. Introduction</span>
          </h2>
          <p>
            At Eranova Technologies, we value your trust. This Privacy Policy details the types of personal data we collect, how we secure and use that information, and your choices regarding control. By using our website and escrow top-up/withdrawal channels, you agree to the conditions outline below.
          </p>
        </section>

        {/* Data Collection */}
        <section className="space-y-3">
          <h2 className="text-lg font-bold text-slate-100 flex items-center gap-2">
            <Info className="h-5 w-5 text-cyan-400" />
            <span>2. Data We Collect</span>
          </h2>
          <p>
            To fulfill transactions on our platform, we collect:
          </p>
          <ul className="list-disc pl-5 space-y-1.5 text-slate-400">
            <li><strong>Personal Contact Data:</strong> Name, Email, and WhatsApp number.</li>
            <li><strong>Streaming App Metadata:</strong> App public User ID, nickname, and account names.</li>
            <li><strong>Financial Coordinates:</strong> UPI addresses, bank credentials, and cryptocurrency wallet keys for transaction processing.</li>
          </ul>
        </section>

        {/* Data Usage */}
        <section className="space-y-3">
          <h2 className="text-lg font-bold text-slate-100 flex items-center gap-2">
            <ShieldCheck className="h-5 w-5 text-cyan-400" />
            <span>3. How We Use Data</span>
          </h2>
          <p>
            The collected information is solely utilized to verify, process, and secure transaction requests. Specifically:
          </p>
          <ul className="list-disc pl-5 space-y-1.5 text-slate-400">
            <li>To match app-side diamond transfers to our reseller wallets.</li>
            <li>To dispatch invoices and communicate confirmation tokens.</li>
            <li>To prevent fraud and maintain network safety.</li>
          </ul>
          <p>
            We <strong>never sell or share</strong> your information with third-party advertising companies.
          </p>
        </section>

        {/* User Rights */}
        <section className="space-y-3">
          <h2 className="text-lg font-bold text-slate-100 flex items-center gap-2">
            <Info className="h-5 w-5 text-cyan-400" />
            <span>4. User Rights</span>
          </h2>
          <p>
            You have full control over your credentials:
          </p>
          <ul className="list-disc pl-5 space-y-1.5 text-slate-400">
            <li>Right to access, modify, or download your transactional invoices.</li>
            <li>Right to request full deletion of contact records from our dashboard.</li>
            <li>Right to retract marketing opt-ins.</li>
          </ul>
        </section>

        {/* Cookies */}
        <section className="space-y-3">
          <h2 className="text-lg font-bold text-slate-100 flex items-center gap-2">
            <Lock className="h-5 w-5 text-cyan-400" />
            <span>5. Cookies & Tracking</span>
          </h2>
          <p>
            We use technical session cookies to track form progression (e.g. wizard step persistence) and maintain interface preferences. You can configure your browser to disable cookies, but certain interactive form wizards may lose structural state.
          </p>
        </section>

        {/* Contact Info */}
        <section className="space-y-3 border-t border-slate-900 pt-6">
          <h2 className="text-lg font-bold text-slate-100 flex items-center gap-2">
            <Mail className="h-5 w-5 text-indigo-400" />
            <span>6. Contact Information</span>
          </h2>
          <p>
            For privacy queries or request deletions, write to:
          </p>
          <p className="font-mono text-cyan-400">privacy@eranova.tech</p>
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
export default PrivacyPolicy
