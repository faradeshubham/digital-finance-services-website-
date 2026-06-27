import { BrowserRouter, Routes, Route } from 'react-router-dom'
import { Layout } from './components/Layout'
import { Home } from './pages/Home'
import { TopUp } from './pages/TopUp'
import { Withdrawal } from './pages/Withdrawal'
import { PrivacyPolicy } from './pages/PrivacyPolicy'
import { Terms } from './pages/Terms'

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Layout />}>
          <Route index element={<Home />} />
          <Route path="top-up" element={<TopUp />} />
          <Route path="withdraw" element={<Withdrawal />} />
          <Route path="privacy-policy" element={<PrivacyPolicy />} />
          <Route path="terms-conditions" element={<Terms />} />
        </Route>
      </Routes>
    </BrowserRouter>
  )
}

export default App
