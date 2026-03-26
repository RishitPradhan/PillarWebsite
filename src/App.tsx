import { BrowserRouter as Router, Routes, Route } from 'react-router-dom'
import Layout from './components/Layout'
import HomePage from './HomePage'
import BookCallPage from './BookCallPage'
import PricingPage from './PricingPage'

export default function App() {
  return (
    <Router>
      <Routes>
        <Route path="/" element={<Layout />}>
          <Route index element={<HomePage />} />
          <Route path="book" element={<BookCallPage />} />
          <Route path="pricing" element={<PricingPage />} />
        </Route>
      </Routes>
    </Router>
  )
}
