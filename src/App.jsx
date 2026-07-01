import { useState, useEffect } from 'react'
import './index.css'
import LandingPage from './components/LandingPage'
import GeneratorDashboard from './components/GeneratorDashboard'
import BuyerDashboard from './components/BuyerDashboard'
import CertificateGenerator from './components/CertificateGenerator'

// ── Initial seed data ─────────────────────────────────────────────────────────
const SEED_LOTS = [
  { id: 1, generator: 'Candelaria Mining S.A.', type: 'Latas y Envases', kg: 240, price: 5.0, status: 'available', date: '2026-06-15', location: 'Lima Norte', description: 'Latas de aluminio prensadas, material limpio.' },
  { id: 2, generator: 'FabriMet Peru', type: 'Perfiles y Ángulos', kg: 850, price: 4.80, status: 'available', date: '2026-06-20', location: 'Callao', description: 'Perfiles de ventanas y puertas de aluminio.' },
  { id: 3, generator: 'Textil Los Andes', type: 'Chatarra Mixta', kg: 320, price: 4.50, status: 'sold', date: '2026-06-10', location: 'Lima Sur', description: 'Mezcla de aluminio estructural y láminas.' },
]

const SEED_TRANSACTIONS = [
  { id: 1, lotId: 3, buyer: 'SCRAP CYCLE S.A.C.', kg: 320, total: 1440, date: '2026-06-12', certificate: true },
]

// ─────────────────────────────────────────────────────────────────────────────
export default function App() {
  const [theme, setTheme]       = useState(() => localStorage.getItem('alcore-theme') || 'dark')
  const [view, setView]         = useState('landing')  // 'landing' | 'generator' | 'buyer' | 'certificate'
  const [certLot, setCertLot]   = useState(null)

  // Lots & transactions persisted in localStorage
  const [lots, setLots] = useState(() => {
    try { return JSON.parse(localStorage.getItem('alcore-lots')) || SEED_LOTS } catch { return SEED_LOTS }
  })
  const [transactions, setTransactions] = useState(() => {
    try { return JSON.parse(localStorage.getItem('alcore-txs')) || SEED_TRANSACTIONS } catch { return SEED_TRANSACTIONS }
  })

  // Persist to localStorage
  useEffect(() => { localStorage.setItem('alcore-lots', JSON.stringify(lots)) }, [lots])
  useEffect(() => { localStorage.setItem('alcore-txs', JSON.stringify(transactions)) }, [transactions])
  useEffect(() => {
    localStorage.setItem('alcore-theme', theme)
    document.documentElement.setAttribute('data-theme', theme)
  }, [theme])

  const toggleTheme = () => setTheme(t => t === 'dark' ? 'light' : 'dark')

  const addLot = (lot) => {
    const newLot = { ...lot, id: Date.now(), status: 'available', date: new Date().toISOString().slice(0, 10) }
    setLots(prev => [newLot, ...prev])
  }

  const buyLot = (lotId, buyerName) => {
    const lot = lots.find(l => l.id === lotId)
    if (!lot) return
    setLots(prev => prev.map(l => l.id === lotId ? { ...l, status: 'sold' } : l))
    const tx = {
      id: Date.now(),
      lotId,
      buyer: buyerName,
      kg: lot.kg,
      total: parseFloat((lot.kg * lot.price).toFixed(2)),
      date: new Date().toISOString().slice(0, 10),
      certificate: false,
      lotRef: lot,
    }
    setTransactions(prev => [tx, ...prev])
    return tx
  }

  const openCertificate = (lot, tx) => {
    setCertLot({ lot, tx })
    setView('certificate')
  }

  const sharedProps = { theme, toggleTheme, lots, transactions, addLot, buyLot, openCertificate, setView }

  return (
    <div className="app-root">
      {view === 'landing'     && <LandingPage     {...sharedProps} />}
      {view === 'generator'   && <GeneratorDashboard {...sharedProps} />}
      {view === 'buyer'       && <BuyerDashboard  {...sharedProps} />}
      {view === 'certificate' && <CertificateGenerator {...sharedProps} certData={certLot} />}
    </div>
  )
}
