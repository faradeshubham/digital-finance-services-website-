import { useEffect } from 'react'
import { Outlet, useLocation } from 'react-router-dom'
import { Navbar } from './Navbar'
import { Footer } from './Footer'

export function Layout() {
  const { pathname } = useLocation()

  // Scroll to top on route change
  useEffect(() => {
    window.scrollTo(0, 0)
  }, [pathname])

  return (
    <div className="min-h-screen bg-slate-950 text-slate-100 flex flex-col selection:bg-indigo-500/30 selection:text-indigo-200">
      {/* Decorative ambient background glows */}
      <div className="fixed top-[-10%] left-[-10%] w-[50%] h-[50%] rounded-full bg-violet-900/10 filter blur-[120px] pointer-events-none z-0" />
      <div className="fixed bottom-[-10%] right-[-10%] w-[50%] h-[50%] rounded-full bg-cyan-900/10 filter blur-[120px] pointer-events-none z-0" />

      {/* Navigation bar */}
      <Navbar />

      {/* Main page content */}
      <main className="flex-grow pt-24 pb-12 relative z-10">
        <Outlet />
      </main>

      {/* Footer bar */}
      <Footer />
    </div>
  )
}
export default Layout
