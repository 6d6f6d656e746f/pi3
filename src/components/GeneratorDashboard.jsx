import { useState } from 'react'
import { ArrowLeft, Plus, Recycle, Leaf, Zap, Droplets, TrendingUp, TrendingDown, Package, Clock, CheckCircle, X, Minus } from 'lucide-react'

const WASTE_TYPES = ['Latas y Envases', 'Perfiles y Ángulos', 'Láminas y Chapas', 'Chatarra Mixta', 'Virutas de Mecanizado', 'Cables de Aluminio']
const PRICE_MAP   = { 'Latas y Envases': 5.0, 'Perfiles y Ángulos': 4.80, 'Láminas y Chapas': 4.60, 'Chatarra Mixta': 4.50, 'Virutas de Mecanizado': 3.80, 'Cables de Aluminio': 4.20 }

// ── Enhanced Bar Chart ─────────────────────────────────────────────────────────
function BarChart({ lots }) {
  const [hovered, setHovered] = useState(null)

  const sold = lots.filter(l => l.status === 'sold')
  const monthData = {}
  sold.forEach(l => {
    const m = l.date.slice(0, 7)
    monthData[m] = (monthData[m] || 0) + l.kg
  })
  const months = Object.entries(monthData).sort().slice(-6)
  const maxKg = Math.max(...months.map(([, v]) => v), 1)
  const totalKg = months.reduce((s, [, v]) => s + v, 0)

  // Trend: compare last month vs previous
  const trend = months.length >= 2
    ? ((months[months.length - 1][1] - months[months.length - 2][1]) / months[months.length - 2][1]) * 100
    : null

  // Y-axis grid levels
  const gridLevels = [0, 25, 50, 75, 100]

  if (months.length === 0) return (
    <div style={{
      textAlign: 'center', color: 'var(--txt-muted)', padding: '3rem 0',
      fontSize: '0.85rem', display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '0.5rem'
    }}>
      <Package size={28} style={{ opacity: 0.3 }} />
      Aún no hay transacciones completadas.
    </div>
  )

  return (
    <div>
      {/* Summary row */}
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1.4rem' }}>
        <div>
          <span style={{ fontSize: '0.7rem', color: 'var(--txt-muted)', display: 'block', marginBottom: '0.1rem' }}>
            Total últimos {months.length} meses
          </span>
          <span style={{ fontFamily: 'var(--font-display)', fontWeight: 700, fontSize: '1.25rem', color: 'var(--clr-primary)' }}>
            {totalKg.toLocaleString()} <span style={{ fontSize: '0.7rem', fontWeight: 400, color: 'var(--txt-muted)' }}>kg</span>
          </span>
        </div>
        {trend !== null && (
          <div style={{
            display: 'flex', alignItems: 'center', gap: '0.3rem', fontSize: '0.78rem', fontWeight: 600,
            color: trend > 0 ? 'var(--clr-accent)' : trend < 0 ? 'hsl(0,65%,55%)' : 'var(--txt-muted)',
            background: trend > 0 ? 'hsla(160,55%,40%,0.1)' : trend < 0 ? 'hsla(0,65%,55%,0.1)' : 'var(--bg-surface)',
            padding: '0.3rem 0.65rem', borderRadius: '999px',
            border: `1px solid ${trend > 0 ? 'hsla(160,55%,40%,0.2)' : trend < 0 ? 'hsla(0,65%,55%,0.2)' : 'var(--border-subtle)'}`,
          }}>
            {trend > 0 ? <TrendingUp size={13} /> : trend < 0 ? <TrendingDown size={13} /> : <Minus size={13} />}
            {Math.abs(trend).toFixed(1)}% vs mes ant.
          </div>
        )}
      </div>

      {/* Chart area */}
      <div style={{ position: 'relative' }}>
        {/* Y-axis labels — span only the bars area (height 160px) */}
        <div style={{
          position: 'absolute', top: 0, left: 0, height: '160px',
          width: '2.2rem', display: 'flex', flexDirection: 'column', justifyContent: 'space-between',
          pointerEvents: 'none',
        }}>
          {[maxKg, Math.round(maxKg * 0.75), Math.round(maxKg * 0.5), Math.round(maxKg * 0.25), 0].map(v => (
            <span key={v} style={{ fontSize: '0.57rem', color: 'var(--txt-muted)', lineHeight: 1, textAlign: 'right', paddingRight: '0.4rem' }}>
              {v > 0 ? v : ''}
            </span>
          ))}
        </div>

        {/* Grid lines — span only the bars area */}
        <div style={{ position: 'absolute', top: 0, left: '2.2rem', right: 0, height: '160px', pointerEvents: 'none' }}>
          {[0, 25, 50, 75, 100].map(pct => (
            <div key={pct} style={{
              position: 'absolute',
              bottom: `${pct}%`,
              left: 0, right: 0,
              borderTop: pct === 0 ? '1px solid var(--border-subtle)' : '1px dashed hsla(0,0%,50%,0.10)',
            }} />
          ))}
        </div>

        {/* Bars — no paddingBottom, pure bar area */}
        <div style={{ display: 'flex', alignItems: 'flex-end', gap: '0.6rem', paddingLeft: '2.2rem', paddingRight: '0.25rem', height: '160px' }}>
          {months.map(([month, kg]) => {
            const CHART_H = 155 // px — max bar height (slightly less than container for visual comfort)
            const barPx = Math.max(4, Math.round((kg / maxKg) * CHART_H))
            const isHovered = hovered === month
            const isMax = kg === maxKg
            const ratio = kg / maxKg

            return (
              <div
                key={month}
                style={{ flex: 1, display: 'flex', alignItems: 'flex-end', justifyContent: 'center', position: 'relative', height: '100%', cursor: 'pointer' }}
                onMouseEnter={() => setHovered(month)}
                onMouseLeave={() => setHovered(null)}
              >
                {/* Tooltip */}
                {isHovered && (
                  <div style={{
                    position: 'absolute', bottom: '100%', left: '50%', transform: 'translateX(-50%)',
                    background: 'var(--bg-elevated)', border: '1px solid var(--border-subtle)',
                    borderRadius: 'var(--radius-md)', padding: '0.45rem 0.7rem',
                    boxShadow: '0 4px 20px rgba(0,0,0,0.3)',
                    whiteSpace: 'nowrap', zIndex: 20, marginBottom: '8px',
                    fontSize: '0.75rem', pointerEvents: 'none',
                  }}>
                    <div style={{ fontWeight: 700, color: 'var(--clr-primary)', fontSize: '0.9rem' }}>{kg.toLocaleString()} kg</div>
                    <div style={{ color: 'var(--txt-muted)', fontSize: '0.68rem' }}>
                      {new Date(month + '-01').toLocaleDateString('es-PE', { month: 'long', year: 'numeric' })}
                    </div>
                    <div style={{ color: 'var(--clr-accent)', fontSize: '0.68rem', marginTop: '0.15rem' }}>
                      ≈ S/ {(kg * 4.7).toLocaleString('es-PE', { maximumFractionDigits: 0 })}
                    </div>
                    <div style={{
                      position: 'absolute', bottom: -5, left: '50%', transform: 'translateX(-50%) rotate(45deg)',
                      width: 8, height: 8, background: 'var(--bg-elevated)',
                      border: '1px solid var(--border-subtle)', borderTop: 'none', borderLeft: 'none',
                    }} />
                  </div>
                )}

                {/* Bar */}
                <div style={{
                  width: '100%',
                  height: `${barPx}px`,
                  borderRadius: '5px 5px 0 0',
                  background: isHovered
                    ? 'linear-gradient(to top, hsl(220,70%,35%), hsl(220,80%,65%))'
                    : isMax
                    ? 'linear-gradient(to top, hsl(220,70%,35%), hsl(220,65%,58%))'
                    : `linear-gradient(to top, hsl(220,60%,${28 + Math.round(ratio * 18)}%), hsl(220,60%,${42 + Math.round(ratio * 14)}%))`,
                  boxShadow: isHovered
                    ? '0 0 16px hsla(220,65%,58%,0.5)'
                    : isMax ? '0 0 8px hsla(220,65%,50%,0.3)' : 'none',
                  filter: isHovered ? 'brightness(1.15)' : 'brightness(1)',
                  transition: 'box-shadow 0.2s, filter 0.2s, background 0.2s',
                  position: 'relative', flexShrink: 0,
                }}>
                  {isMax && (
                    <div style={{
                      position: 'absolute', top: -5, left: '50%', transform: 'translateX(-50%)',
                      width: 7, height: 7, borderRadius: '50%',
                      background: 'var(--clr-accent)', boxShadow: '0 0 7px var(--clr-accent)',
                    }} />
                  )}
                </div>
              </div>
            )
          })}
        </div>

        {/* Baseline */}
        <div style={{ marginLeft: '2.2rem', height: '1px', background: 'var(--border-subtle)' }} />

        {/* Month labels — own row, flush with baseline, no dead space */}
        <div style={{ display: 'flex', gap: '0.6rem', paddingLeft: '2.2rem', paddingRight: '0.25rem', marginTop: '0.5rem' }}>
          {months.map(([month]) => (
            <div key={month} style={{ flex: 1, textAlign: 'center' }}>
              <span style={{
                fontSize: '0.65rem',
                color: hovered === month ? 'var(--txt-primary)' : 'var(--txt-muted)',
                fontWeight: hovered === month ? 600 : 400,
                transition: 'color 0.2s',
                textTransform: 'capitalize',
                letterSpacing: '0.01em',
              }}>
                {new Date(month + '-01').toLocaleDateString('es-PE', { month: 'short' })}
              </span>
            </div>
          ))}
        </div>
      </div>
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
    <div className="modal-overlay">
      <div className="modal-content" style={{ maxWidth: 480 }}>
        <button className="modal-close" onClick={onClose}>
          <X size={18} />
        </button>
        <h3 style={{ marginBottom: '0.3rem', fontFamily: 'var(--font-display)', fontSize: '1.1rem' }}>
          Publicar nuevo lote
        </h3>
        <p style={{ color: 'var(--txt-muted)', fontSize: '0.82rem', marginBottom: '1.25rem' }}>
          Completa los datos para publicar tu lote de aluminio.
        </p>
        <form onSubmit={handleSubmit}>
          <div className="form-group">
            <label className="form-label">Empresa / Razón social</label>
            <input className="form-control" placeholder="ej. Industrias ABC S.A.C." required
              value={form.generator} onChange={e => setForm(p => ({ ...p, generator: e.target.value }))} />
          </div>
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '0.65rem' }}>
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
            <div className="surface-inset" style={{ padding: '0.85rem', marginBottom: '1rem', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
              <span style={{ color: 'var(--txt-secondary)', fontSize: '0.84rem' }}>Precio base: S/ {price}/kg</span>
              <span style={{ color: 'var(--clr-accent)', fontWeight: 700, fontSize: '0.95rem' }}>≈ S/ {revenue}</span>
            </div>
          )}
          <button type="submit" className="btn btn-primary btn-lg" style={{ width: '100%', justifyContent: 'center' }}>
            <Package size={15} /> Publicar lote
          </button>
        </form>
      </div>
    </div>
  )
}

// ── ESG Metric Card ────────────────────────────────────────────────────────────
function ESGCard({ icon: Icon, label, value, unit, color }) {
  return (
    <div className="surface-flat" style={{ padding: '0.9rem', display: 'flex', alignItems: 'center', gap: '0.85rem' }}>
      <div style={{
        width: 38, height: 38, borderRadius: 'var(--radius-md)', flexShrink: 0,
        background: `${color}12`, display: 'flex', alignItems: 'center', justifyContent: 'center', color,
      }}>
        <Icon size={18} />
      </div>
      <div>
        <div className="stat-label" style={{ marginBottom: '0.1rem' }}>{label}</div>
        <div style={{ fontFamily: 'var(--font-display)', fontWeight: 700, fontSize: '1.15rem', color }}>
          {value} <span style={{ fontSize: '0.7rem', color: 'var(--txt-muted)', fontWeight: 400 }}>{unit}</span>
        </div>
      </div>
    </div>
  )
}

// ── Lot Status Badge ───────────────────────────────────────────────────────────
function StatusBadge({ status }) {
  return status === 'sold'
    ? <span className="badge badge-success"><CheckCircle size={9} /> Vendido</span>
    : <span className="badge badge-primary"><Clock size={9} /> Disponible</span>
}

// ── Dashboard ─────────────────────────────────────────────────────────────────
export default function GeneratorDashboard({ lots, transactions, addLot, setView, openCertificate }) {
  const [showModal, setShowModal] = useState(false)

  const myLots = lots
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
      <div className="topbar">
        <div className="container topbar-inner">
          <div style={{ display: 'flex', alignItems: 'center', gap: '0.85rem' }}>
            <button className="btn btn-ghost btn-sm" onClick={() => setView('landing')} style={{ gap: '0.3rem' }}>
              <ArrowLeft size={15} /> Volver
            </button>
            <div className="logo">
              <div className="logo-icon">
                <Recycle size={13} color="white" />
              </div>
              <span className="logo-text">AL<span>CORE</span></span>
            </div>
            <span className="badge badge-primary">Panel Generador</span>
          </div>
          <button className="btn btn-primary btn-sm" onClick={() => setShowModal(true)}>
            <Plus size={15} /> Publicar lote
          </button>
        </div>
      </div>

      <div className="container" style={{ padding: '1.75rem 1.5rem' }}>
        {/* Header */}
        <div style={{ marginBottom: '1.75rem' }}>
          <h1 style={{ fontSize: 'clamp(1.3rem, 2.5vw, 1.75rem)', marginBottom: '0.2rem' }}>
            Dashboard <span className="gradient-text-accent">Generador</span>
          </h1>
          <p style={{ color: 'var(--txt-secondary)', fontSize: '0.85rem' }}>Gestiona tus lotes y mide tu impacto ambiental</p>
        </div>

        {/* KPI Cards */}
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(170px, 1fr))', gap: '0.85rem', marginBottom: '1.75rem' }}>
          {[
            { label: 'Total kg registrados', value: totalKg.toLocaleString(), suffix: 'kg', color: 'var(--clr-primary)' },
            { label: 'kg vendidos', value: soldKg.toLocaleString(), suffix: 'kg', color: 'var(--clr-accent)' },
            { label: 'Ingresos totales', value: `S/ ${revenue.toLocaleString()}`, suffix: '', color: 'hsl(147,50%,36%)' },
            { label: 'Lotes activos', value: myLots.filter(l => l.status === 'available').length, suffix: '', color: 'hsl(45,75%,45%)' },
          ].map(({ label, value, suffix, color }) => (
            <div key={label} className="surface-flat stat-card">
              <div className="stat-label">{label}</div>
              <div className="stat-value" style={{ color }}>
                {value}{suffix && <span className="stat-suffix">{suffix}</span>}
              </div>
            </div>
          ))}
        </div>

        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1rem', marginBottom: '1.75rem' }}>
          {/* Chart */}
          <div className="surface-elevated" style={{ padding: '1.5rem 1.5rem 1.75rem' }}>
            <h3 style={{ fontSize: '0.9rem', marginBottom: '1.25rem', display: 'flex', alignItems: 'center', gap: '0.4rem' }}>
              <TrendingUp size={15} style={{ color: 'var(--clr-primary)' }} /> Historial de ventas (kg)
            </h3>
            <BarChart lots={myLots} />
          </div>

          {/* ESG Impact */}
          <div className="surface-elevated" style={{ padding: '1.25rem' }}>
            <h3 style={{ fontSize: '0.9rem', marginBottom: '1rem', display: 'flex', alignItems: 'center', gap: '0.4rem' }}>
              <Leaf size={15} style={{ color: 'var(--clr-accent)' }} /> Impacto ambiental ESG
            </h3>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.6rem' }}>
              <ESGCard icon={Leaf} label="CO₂ evitado" value={co2.toLocaleString()} unit="kg eq." color="var(--clr-accent)" />
              <ESGCard icon={Zap} label="Energía conservada" value={energy.toLocaleString()} unit="kWh" color="hsl(45,75%,45%)" />
              <ESGCard icon={Droplets} label="Agua ahorrada" value={(water/1000).toFixed(1)} unit="m³" color="hsl(200,65%,42%)" />
            </div>
          </div>
        </div>

        {/* Lots Table */}
        <div className="surface-elevated" style={{ padding: '1.25rem', overflowX: 'auto' }}>
          <h3 style={{ fontSize: '0.9rem', marginBottom: '1rem' }}>Mis lotes publicados</h3>
          {myLots.length === 0 ? (
            <div style={{ textAlign: 'center', padding: '2.5rem', color: 'var(--txt-muted)' }}>
              <Package size={36} style={{ marginBottom: '0.6rem', opacity: 0.35 }} />
              <p style={{ fontSize: '0.85rem' }}>Aún no tienes lotes. Publica el primero.</p>
            </div>
          ) : (
            <table className="data-table">
              <thead>
                <tr>
                  {['Empresa', 'Tipo', 'Peso', 'Precio/kg', 'Valor est.', 'Ubicación', 'Fecha', 'Estado', 'Certificado'].map(h => (
                    <th key={h}>{h}</th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {myLots.map(lot => {
                  const tx = transactions.find(t => t.lotId === lot.id)
                  return (
                    <tr key={lot.id}>
                      <td style={{ fontWeight: 500, whiteSpace: 'nowrap' }}>{lot.generator}</td>
                      <td><span className="badge badge-aluminium">{lot.type}</span></td>
                      <td style={{ fontWeight: 600 }}>{lot.kg} kg</td>
                      <td>S/ {lot.price?.toFixed(2)}</td>
                      <td style={{ color: 'var(--clr-accent)', fontWeight: 600 }}>S/ {(lot.kg * (lot.price || 5)).toFixed(0)}</td>
                      <td style={{ color: 'var(--txt-secondary)' }}>{lot.location}</td>
                      <td style={{ color: 'var(--txt-muted)', whiteSpace: 'nowrap' }}>{lot.date}</td>
                      <td><StatusBadge status={lot.status} /></td>
                      <td>
                        {lot.status === 'sold' ? (
                          <button className="btn btn-sm btn-accent" onClick={() => openCertificate(lot, tx)} style={{ whiteSpace: 'nowrap' }}>
                            Ver cert.
                          </button>
                        ) : <span style={{ color: 'var(--txt-muted)', fontSize: '0.75rem' }}>Pendiente</span>}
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
