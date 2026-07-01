import { useState, useEffect } from 'react'
import './index.css'
import LandingPage from './components/LandingPage'
import GeneratorDashboard from './components/GeneratorDashboard'
import BuyerDashboard from './components/BuyerDashboard'
import CertificateGenerator from './components/CertificateGenerator'

// ── Initial seed data ─────────────────────────────────────────────────────────
const SEED_LOTS = [
  // ── Cervecerias ──────────────────────────────────────────────────────────────
  { id: 1,  generator: 'Pilsen Callao S.A.',          type: 'Latas y Envases',      kg: 1840, price: 5.00, status: 'sold',      date: '2026-02-08', location: 'Callao',      description: 'Latas de cerveza prensadas en pacas. Material limpio, libre de residuos orgánicos.' },
  { id: 2,  generator: 'Pilsen Callao S.A.',          type: 'Latas y Envases',      kg: 2100, price: 5.00, status: 'sold',      date: '2026-04-14', location: 'Callao',      description: 'Segunda entrega mensual. Clasificadas por tamaño, densidad compacta.' },
  { id: 3,  generator: 'Pilsen Callao S.A.',          type: 'Latas y Envases',      kg: 1950, price: 5.00, status: 'available', date: '2026-06-18', location: 'Callao',      description: 'Latas post-consumo seleccionadas en planta. Pureza > 98%.' },
  { id: 4,  generator: 'Barbarian Craft Beer',        type: 'Latas y Envases',      kg:  430, price: 5.00, status: 'sold',      date: '2026-03-22', location: 'Miraflores',  description: 'Latas de edición especial y lotes descartados de línea. Aluminio 3104.' },
  { id: 5,  generator: 'Barbarian Craft Beer',        type: 'Chatarra Mixta',       kg:  185, price: 4.50, status: 'available', date: '2026-06-05', location: 'Miraflores',  description: 'Retazos de chapa y conectores de la línea de embotellado.' },
  { id: 6,  generator: 'Corona – AB InBev Perú',     type: 'Latas y Envases',      kg: 3200, price: 5.00, status: 'sold',      date: '2026-01-30', location: 'Lima Este',   description: 'Gran volumen latas 355 ml. Compactadas en fardos de 400 kg c/u.' },
  { id: 7,  generator: 'Corona – AB InBev Perú',     type: 'Latas y Envases',      kg: 2750, price: 5.00, status: 'sold',      date: '2026-05-10', location: 'Lima Este',   description: 'Latas post-línea de producción, sin líquido residual.' },
  { id: 8,  generator: 'Corona – AB InBev Perú',     type: 'Láminas y Chapas',     kg:  620, price: 4.60, status: 'available', date: '2026-06-22', location: 'Lima Este',   description: 'Chapas de recorte de tapa y fondo de lata (alloy 5182).' },
  { id: 9,  generator: 'Candelaria Cervecería S.A.', type: 'Latas y Envases',      kg:  560, price: 5.00, status: 'sold',      date: '2026-04-03', location: 'San Isidro',  description: 'Latas de aluminio artesanal, material mixto 355/500 ml.' },
  { id: 10, generator: 'Candelaria Cervecería S.A.', type: 'Latas y Envases',      kg:  390, price: 5.00, status: 'available', date: '2026-06-28', location: 'San Isidro',  description: 'Latas prensadas, entrega en planta. Certificado de trazabilidad incluido.' },
  // ── Manufactura & Metalmecánica ───────────────────────────────────────────────
  { id: 11, generator: 'FabriMet Perú S.A.C.',       type: 'Perfiles y Ángulos',   kg:  850, price: 4.80, status: 'available', date: '2026-06-20', location: 'Callao',      description: 'Perfiles de ventanas y puertas de aluminio, serie 6063.' },
  { id: 12, generator: 'FabriMet Perú S.A.C.',       type: 'Virutas de Mecanizado',kg:  270, price: 3.80, status: 'sold',      date: '2026-03-11', location: 'Callao',      description: 'Viruta seca de torno CNC, aleación 6061. Densidad media.' },
  { id: 13, generator: 'Indus Metal & Fab S.R.L.',   type: 'Láminas y Chapas',     kg: 1100, price: 4.60, status: 'sold',      date: '2026-02-19', location: 'Villa El Salvador', description: 'Retales de lámina 1050 de línea de prensado.' },
  { id: 14, generator: 'Indus Metal & Fab S.R.L.',   type: 'Cables de Aluminio',   kg:  340, price: 4.20, status: 'available', date: '2026-06-12', location: 'Villa El Salvador', description: 'Cable AWG desnudo recuperado de obra civil. Sin recubrimiento PVC.' },
  { id: 15, generator: 'Metalúrgica Andina E.I.R.L.',type: 'Chatarra Mixta',       kg:  490, price: 4.50, status: 'available', date: '2026-06-25', location: 'Ate Vitarte',  description: 'Chatarra mixta de fundición. Incluye lingotes fuera de tolerancia.' },
  // ── Industria Alimentaria & Otros ─────────────────────────────────────────────
  { id: 16, generator: 'Alicorp S.A.A.',             type: 'Latas y Envases',      kg:  780, price: 5.00, status: 'sold',      date: '2026-05-28', location: 'Lima Norte',  description: 'Envases de aceite y conservas descartados. Limpios y aplastados.' },
  { id: 17, generator: 'Textil Los Andes S.A.',      type: 'Chatarra Mixta',       kg:  320, price: 4.50, status: 'sold',      date: '2026-06-10', location: 'Lima Sur',    description: 'Mezcla de aluminio estructural y láminas de maquinaria textil.' },
  { id: 18, generator: 'Constructora Cumbres S.A.C.',type: 'Perfiles y Ángulos',   kg: 1450, price: 4.80, status: 'available', date: '2026-06-30', location: 'San Juan de Lurigancho', description: 'Perfiles de andamios y encofrados metálicos. Bien clasificados.' },
]

const SEED_TRANSACTIONS = [
  { id: 101, lotId: 1,  buyer: 'SCRAP CYCLE S.A.C.',        kg: 1840, total: 9200.00, date: '2026-02-10', certificate: true  },
  { id: 102, lotId: 2,  buyer: 'MetaRecicla del Perú',      kg: 2100, total: 10500.00,date: '2026-04-16', certificate: true  },
  { id: 103, lotId: 4,  buyer: 'Green Loop Metals',         kg:  430, total: 2150.00, date: '2026-03-24', certificate: true  },
  { id: 104, lotId: 6,  buyer: 'SCRAP CYCLE S.A.C.',        kg: 3200, total: 16000.00,date: '2026-02-01', certificate: true  },
  { id: 105, lotId: 7,  buyer: 'Aluminios del Pacífico',    kg: 2750, total: 13750.00,date: '2026-05-12', certificate: true  },
  { id: 106, lotId: 9,  buyer: 'Green Loop Metals',         kg:  560, total: 2800.00, date: '2026-04-05', certificate: true  },
  { id: 107, lotId: 12, buyer: 'Fundición Técnica S.A.',    kg:  270, total: 1026.00, date: '2026-03-13', certificate: true  },
  { id: 108, lotId: 13, buyer: 'MetaRecicla del Perú',      kg: 1100, total: 5060.00, date: '2026-02-21', certificate: true  },
  { id: 109, lotId: 16, buyer: 'Aluminios del Pacífico',    kg:  780, total: 3900.00, date: '2026-05-30', certificate: true  },
  { id: 110, lotId: 17, buyer: 'SCRAP CYCLE S.A.C.',        kg:  320, total: 1440.00, date: '2026-06-12', certificate: true  },
]

// ─────────────────────────────────────────────────────────────────────────────
export default function App() {
  const [view, setView]       = useState('landing')  // 'landing' | 'generator' | 'buyer' | 'certificate'
  const [certLot, setCertLot] = useState(null)

  // Always light mode
  useEffect(() => {
    document.documentElement.removeAttribute('data-theme')
  }, [])

  // Lots & transactions persisted in localStorage
  const [lots, setLots] = useState(() => {
    try { return JSON.parse(localStorage.getItem('alcore-lots-v2')) || SEED_LOTS } catch { return SEED_LOTS }
  })
  const [transactions, setTransactions] = useState(() => {
    try { return JSON.parse(localStorage.getItem('alcore-txs-v2')) || SEED_TRANSACTIONS } catch { return SEED_TRANSACTIONS }
  })

  // Persist to localStorage
  useEffect(() => { localStorage.setItem('alcore-lots-v2', JSON.stringify(lots)) }, [lots])
  useEffect(() => { localStorage.setItem('alcore-txs-v2', JSON.stringify(transactions)) }, [transactions])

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

  const sharedProps = { lots, transactions, addLot, buyLot, openCertificate, setView }

  return (
    <div className="app-root">
      {view === 'landing'     && <LandingPage     {...sharedProps} />}
      {view === 'generator'   && <GeneratorDashboard {...sharedProps} />}
      {view === 'buyer'       && <BuyerDashboard  {...sharedProps} />}
      {view === 'certificate' && <CertificateGenerator {...sharedProps} certData={certLot} />}
    </div>
  )
}
