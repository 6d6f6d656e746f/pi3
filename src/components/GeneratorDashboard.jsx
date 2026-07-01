import { useState } from 'react'
import { Moon, Sun, ArrowLeft, Plus, Recycle, Leaf, Zap, Droplets, TrendingUp, Package, Clock, CheckCircle, X } from 'lucide-react'

const WASTE_TYPES = ['Latas y Envases', 'Perfiles y Ángulos', 'Láminas y Chapas', 'Chatarra Mixta', 'Virutas de Mecanizado', 'Cables de Aluminio']
const PRICE_MAP   = { 'Latas y Envases': 5.0, 'Perfiles y Ángulos': 4.80, 'Láminas y Chapas': 4.60, 'Chatarra Mixta': 4.50, 'Virutas de Mecanizado': 3.80, 'Cables de Aluminio': 4.20 }

// ── Mini Bar Chart ─────────────────────────────────────────────────────────────
function BarChart({ lots }) {
  const sold = lots.filter(l => l.status === 'sold')
  // Group by month (last 6)
  const monthData = {}
  sold.forEach(l => {
    const m = l.date.slice(0, 7)
    monthData[m] = (monthData[m] || 0) + l.kg
  })
  const months = Object.entries(monthData).sort().slice(-6)
  const maxKg = Math.max(...months.map(([, v]) => v), 1)

  if (months.length === 0) return (
    <div style={{ textAlign: 'center', color: 'var(--txt-muted)', padding: '3rem 0', fontSize: '0.9rem' }}>
      Aún no hay transacciones completadas. ¡Publica tu primer lote!
    </div>
  )

  return (
    <div style={{ display: 'flex', alignItems: 'flex-end', gap: '0.6rem', height: 140, padding: '0 0.5rem' }}>
      {months.map(([month, kg]) => {
        const pct = (kg / maxKg) * 100
        return (
          <div key={month} style={{ flex: 1, display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '0.4rem' }}>
            <span style={{ fontSize: '0.7rem', color: 'var(--txt-muted)' }}>{kg}kg</span>
            <div style={{
              width: '100%', height: `${pct}%`, minHeight: 6,
              borderRadius: '6px 6px 0 0',
              background: 'linear-gradient(to top, var(--clr-primary-dark), var(--clr-primary-light))',
              transition: 'height 0.6s cubic-bezier(0.34, 1.56, 0.64, 1)',
              boxShadow: 'var(--shadow-glow-primary)',
            }} />
            <span style={{ fontSize: '0.65rem', color: 'var(--txt-muted)' }}>
              {new Date(month + '-01').toLocaleDateString('es-PE', { month: 'short' })}
            </span>
          </div>
        )
      })}
    </div>
  )
}

// ── Add Lot Modal ─────────────────────────────────────────────────────────────
function AddLotModal({ onClose, onAdd }) {
  const [form, setForm] = useState({ generator: '', type: WASTE_TYPES[0], kg: '', location: '', description: '' })
  const price = PRICE_MAP[form.type] || 5.0
  const revenue = form.kg ? (Number(form.kg) * price).toFixed(2) : '—'

  const handleSubmit = (e) => {
    e.preventDefault()
    if (!form.generator || !form.kg || !form.location) return
    onAdd({ ...form, kg: Number(form.kg), price })
    onClose()
  }

  return (
    <div style={{
      position: 'fixed', inset: 0, zIndex: 1000, display: 'flex', alignItems: 'center', justifyContent: 'center',
      background: 'hsla(220,30%,5%,0.6)', backdropFilter: 'blur(6px)', padding: '1rem',
    }}>
      <div className="glass-card" style={{ width: '100%', maxWidth: 500, padding: '2rem', position: 'relative', animation: 'fadeInUp 0.3s ease' }}>
        <button onClick={onClose} style={{ position: 'absolute', top: '1rem', right: '1rem', background: 'none', border: 'none', cursor: 'pointer', color: 'var(--txt-muted)' }}>
          <X size={20} />
        </button>
        <h3 style={{ marginBottom: '1.5rem', fontFamily: 'var(--font-display)' }}>📦 Publicar nuevo lote</h3>
        <form onSubmit={handleSubmit}>
          <div className="form-group">
            <label className="form-label">Empresa / Razón social</label>
            <input className="form-control" placeholder="ej. Industrias ABC S.A.C." required
              value={form.generator} onChange={e => setForm(p => ({ ...p, generator: e.target.value }))} />
          </div>
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '0.75rem' }}>
            <div className="form-group">
              <label className="form-label">Tipo de aluminio</label>
              <select className="form-control" value={form.type} onChange={e => setForm(p => ({ ...p, type: e.target.value }))}>
                {WASTE_TYPES.map(t => <option key={t}>{t}</option>)}
              </select>
            </div>
            <div className="form-group">
              <label className="form-label">Peso (kg)</label>
              <input className="form-control" type="number" min="1" placeholder="ej. 350" required
                value={form.kg} onChange={e => setForm(p => ({ ...p, kg: e.target.value }))} />
            </div>
          </div>
          <div className="form-group">
            <label className="form-label">Ubicación</label>
            <input className="form-control" placeholder="ej. Lima Norte" required
              value={form.location} onChange={e => setForm(p => ({ ...p, location: e.target.value }))} />
          </div>
          <div className="form-group">
            <label className="form-label">Descripción (opcional)</label>
            <textarea className="form-control" rows={2} placeholder="Estado del material, condiciones de entrega..."
              value={form.description} onChange={e => setForm(p => ({ ...p, description: e.target.value }))} />
          </div>

          {form.kg && (
            <div style={{ background: 'var(--bg-surface-2)', borderRadius: 'var(--radius-md)', padding: '1rem', marginBottom: '1rem', display: 'flex', justifyContent: 'space-between' }}>
              <span style={{ color: 'var(--txt-secondary)', fontSize: '0.9rem' }}>Precio base: S/ {price}/kg</span>
              <span style={{ color: 'var(--clr-accent)', fontWeight: 700 }}>≈ S/ {revenue}</span>
            </div>
          )}
          <button type="submit" className="btn btn-primary btn-lg" style={{ width: '100%', justifyContent: 'center' }}>
            <Package size={16} /> Publicar lote
          </button>
        </form>
      </div>
    </div>
  )
}

// ── ESG Metric Card ────────────────────────────────────────────────────────────
function ESGCard({ icon: Icon, label, value, unit, color }) {
  return (
    <div className="glass-card" style={{ padding: '1.25rem', display: 'flex', alignItems: 'center', gap: '1rem' }}>
      <div style={{
        width: 48, height: 48, borderRadius: 'var(--radius-md)', flexShrink: 0,
        background: `${color}22`, display: 'flex', alignItems: 'center', justifyContent: 'center', color,
      }}>
        <Icon size={22} />
      </div>
      <div>
        <div style={{ fontSize: '0.75rem', color: 'var(--txt-muted)', textTransform: 'uppercase', letterSpacing: '0.05em' }}>{label}</div>
        <div style={{ fontFamily: 'var(--font-display)', fontWeight: 700, fontSize: '1.3rem', color }}>
          {value} <span style={{ fontSize: '0.75rem', color: 'var(--txt-muted)', fontWeight: 400 }}>{unit}</span>
        </div>
      </div>
    </div>
  )
}

// ── Lot Status Badge ───────────────────────────────────────────────────────────
function StatusBadge({ status }) {
  return status === 'sold'
    ? <span className="badge badge-success"><CheckCircle size={10} /> Vendido</span>
    : <span className="badge badge-primary"><Clock size={10} /> Disponible</span>
}

// ── Dashboard ─────────────────────────────────────────────────────────────────
export default function GeneratorDashboard({ theme, toggleTheme, lots, transactions, addLot, setView, openCertificate }) {
  const [showModal, setShowModal] = useState(false)

  // Compute totals
  const myLots = lots // in real app, filter by current user
  const soldLots = myLots.filter(l => l.status === 'sold')
  const totalKg  = myLots.reduce((s, l) => s + l.kg, 0)
  const soldKg   = soldLots.reduce((s, l) => s + l.kg, 0)
  const revenue  = transactions.reduce((s, t) => s + t.total, 0)
  const co2      = Math.round(soldKg * 9.5)
  const energy   = Math.round(soldKg * 14)
  const water    = Math.round(soldKg * 1040)

  return (
    <div style={{ minHeight: '100vh', background: 'var(--bg-body)' }}>
      {/* Topbar */}
      <div style={{
        background: 'var(--bg-glass)', backdropFilter: 'blur(20px)', WebkitBackdropFilter: 'blur(20px)',
        borderBottom: '1px solid var(--border-glass)', padding: '0.85rem 0', position: 'sticky', top: 0, zIndex: 100,
      }}>
        <div className="container" style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}>
            <button className="btn btn-ghost btn-sm" onClick={() => setView('landing')} style={{ gap: '0.4rem' }}>
              <ArrowLeft size={16} /> Volver
            </button>
            <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
              <Recycle size={18} style={{ color: 'var(--clr-accent)' }} />
              <span style={{ fontFamily: 'var(--font-display)', fontWeight: 800 }}>
                <span className="gradient-text-primary">AL</span><span className="gradient-text-accent">CORE</span>
              </span>
            </div>
            <span className="badge badge-primary">👷 Panel Generador</span>
          </div>
          <div style={{ display: 'flex', gap: '0.75rem' }}>
            <button className="btn btn-ghost btn-sm" onClick={toggleTheme}>
              {theme === 'dark' ? <Sun size={16} /> : <Moon size={16} />}
            </button>
            <button className="btn btn-primary btn-sm" onClick={() => setShowModal(true)}>
              <Plus size={16} /> Publicar lote
            </button>
          </div>
        </div>
      </div>

      <div className="container" style={{ padding: '2rem 1.5rem' }}>
        {/* Header */}
        <div style={{ marginBottom: '2rem' }}>
          <h1 style={{ fontFamily: 'var(--font-display)', fontSize: 'clamp(1.5rem, 3vw, 2rem)', marginBottom: '0.3rem' }}>
            Dashboard <span className="gradient-text-accent">Generador</span>
          </h1>
          <p style={{ color: 'var(--txt-secondary)', fontSize: '0.9rem' }}>Gestiona tus lotes y mide tu impacto ambiental</p>
        </div>

        {/* KPI Cards */}
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(180px, 1fr))', gap: '1rem', marginBottom: '2rem' }}>
          {[
            { label: 'Total kg registrados', value: totalKg.toLocaleString(), suffix: 'kg', color: 'var(--clr-primary)' },
            { label: 'kg vendidos', value: soldKg.toLocaleString(), suffix: 'kg', color: 'var(--clr-accent)' },
            { label: 'Ingresos totales', value: `S/ ${revenue.toLocaleString()}`, suffix: '', color: 'hsl(147,60%,40%)' },
            { label: 'Lotes activos', value: myLots.filter(l => l.status === 'available').length, suffix: '', color: 'hsl(45,90%,48%)' },
          ].map(({ label, value, suffix, color }) => (
            <div key={label} className="glass-card" style={{ padding: '1.25rem' }}>
              <div style={{ fontSize: '0.75rem', color: 'var(--txt-muted)', textTransform: 'uppercase', letterSpacing: '0.05em', marginBottom: '0.4rem' }}>{label}</div>
              <div style={{ fontFamily: 'var(--font-display)', fontWeight: 800, fontSize: '1.6rem', color }}>
                {value}{suffix && <span style={{ fontSize: '0.8rem', marginLeft: '0.2rem', fontWeight: 500 }}>{suffix}</span>}
              </div>
            </div>
          ))}
        </div>

        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1.5rem', marginBottom: '2rem' }}>
          {/* Chart */}
          <div className="glass-card" style={{ padding: '1.5rem' }}>
            <h3 style={{ fontFamily: 'var(--font-display)', fontSize: '1rem', marginBottom: '1.25rem', display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
              <TrendingUp size={16} style={{ color: 'var(--clr-primary)' }} /> Historial de ventas (kg)
            </h3>
            <BarChart lots={myLots} />
          </div>

          {/* ESG Impact */}
          <div className="glass-card" style={{ padding: '1.5rem' }}>
            <h3 style={{ fontFamily: 'var(--font-display)', fontSize: '1rem', marginBottom: '1.25rem', display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
              <Leaf size={16} style={{ color: 'var(--clr-accent)' }} /> Impacto ambiental ESG
            </h3>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
              <ESGCard icon={Leaf} label="CO₂ evitado" value={co2.toLocaleString()} unit="kg eq." color="var(--clr-accent)" />
              <ESGCard icon={Zap} label="Energía conservada" value={energy.toLocaleString()} unit="kWh" color="hsl(45,90%,48%)" />
              <ESGCard icon={Droplets} label="Agua ahorrada" value={(water/1000).toFixed(1)} unit="m³" color="hsl(200,80%,45%)" />
            </div>
          </div>
        </div>

        {/* Lots Table */}
        <div className="glass-card" style={{ padding: '1.5rem', overflowX: 'auto' }}>
          <h3 style={{ fontFamily: 'var(--font-display)', fontSize: '1rem', marginBottom: '1.25rem' }}>Mis lotes publicados</h3>
          {myLots.length === 0 ? (
            <div style={{ textAlign: 'center', padding: '3rem', color: 'var(--txt-muted)' }}>
              <Package size={40} style={{ marginBottom: '0.75rem', opacity: 0.4 }} />
              <p>Aún no tienes lotes. Publica el primero haciendo clic en "Publicar lote".</p>
            </div>
          ) : (
            <table style={{ width: '100%', borderCollapse: 'collapse', fontSize: '0.875rem' }}>
              <thead>
                <tr style={{ borderBottom: '1px solid var(--border-color)' }}>
                  {['Empresa', 'Tipo', 'Peso', 'Precio/kg', 'Valor est.', 'Ubicación', 'Fecha', 'Estado', 'Certificado'].map(h => (
                    <th key={h} style={{ padding: '0.75rem 0.5rem', textAlign: 'left', color: 'var(--txt-muted)', fontWeight: 600, fontSize: '0.75rem', textTransform: 'uppercase', letterSpacing: '0.05em', whiteSpace: 'nowrap' }}>{h}</th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {myLots.map(lot => {
                  const tx = transactions.find(t => t.lotId === lot.id)
                  return (
                    <tr key={lot.id} style={{ borderBottom: '1px solid var(--border-color)', transition: 'background var(--transition-fast)' }}
                      onMouseEnter={e => e.currentTarget.style.background = 'var(--bg-surface-2)'}
                      onMouseLeave={e => e.currentTarget.style.background = 'transparent'}>
                      <td style={{ padding: '0.75rem 0.5rem', fontWeight: 500, whiteSpace: 'nowrap' }}>{lot.generator}</td>
                      <td style={{ padding: '0.75rem 0.5rem' }}><span className="badge badge-aluminium">{lot.type}</span></td>
                      <td style={{ padding: '0.75rem 0.5rem', fontWeight: 600 }}>{lot.kg} kg</td>
                      <td style={{ padding: '0.75rem 0.5rem' }}>S/ {lot.price?.toFixed(2)}</td>
                      <td style={{ padding: '0.75rem 0.5rem', color: 'var(--clr-accent)', fontWeight: 700 }}>S/ {(lot.kg * (lot.price || 5)).toFixed(0)}</td>
                      <td style={{ padding: '0.75rem 0.5rem', color: 'var(--txt-secondary)' }}>{lot.location}</td>
                      <td style={{ padding: '0.75rem 0.5rem', color: 'var(--txt-muted)', whiteSpace: 'nowrap' }}>{lot.date}</td>
                      <td style={{ padding: '0.75rem 0.5rem' }}><StatusBadge status={lot.status} /></td>
                      <td style={{ padding: '0.75rem 0.5rem' }}>
                        {lot.status === 'sold' ? (
                          <button className="btn btn-sm btn-accent" onClick={() => openCertificate(lot, tx)} style={{ whiteSpace: 'nowrap' }}>
                            📄 Ver cert.
                          </button>
                        ) : <span style={{ color: 'var(--txt-muted)', fontSize: '0.8rem' }}>Pendiente</span>}
                      </td>
                    </tr>
                  )
                })}
              </tbody>
            </table>
          )}
        </div>
      </div>

      {showModal && <AddLotModal onClose={() => setShowModal(false)} onAdd={addLot} />}
    </div>
  )
}
