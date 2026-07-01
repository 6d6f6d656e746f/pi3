import { useState } from 'react'
import { ArrowLeft, Search, Filter, ShoppingCart, CheckCircle, MapPin, Calendar, Recycle, X, Leaf } from 'lucide-react'

// ── Buy Confirmation Modal ─────────────────────────────────────────────────────
function BuyModal({ lot, onClose, onConfirm }) {
  const [buyerName, setBuyerName] = useState('')
  const revenue = (lot.kg * lot.price).toFixed(2)

  const handleSubmit = (e) => {
    e.preventDefault()
    if (!buyerName) return
    onConfirm(lot.id, buyerName)
    onClose()
  }

  return (
    <div className="modal-overlay">
      <div className="modal-content" style={{ maxWidth: 420 }}>
        <button className="modal-close" onClick={onClose}>
          <X size={18} />
        </button>
        <h3 style={{ fontFamily: 'var(--font-display)', fontSize: '1.1rem', marginBottom: '0.3rem' }}>Confirmar compra</h3>
        <p style={{ color: 'var(--txt-secondary)', fontSize: '0.82rem', marginBottom: '1.25rem' }}>
          Estás a punto de adquirir este lote de aluminio certificado.
        </p>

        {/* Lot Summary */}
        <div className="surface-inset" style={{ padding: '0.9rem', marginBottom: '1.1rem' }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'start', marginBottom: '0.4rem' }}>
            <div>
              <span className="badge badge-aluminium" style={{ marginBottom: '0.3rem' }}>{lot.type}</span>
              <p style={{ fontWeight: 600, fontSize: '0.9rem' }}>{lot.generator}</p>
            </div>
            <div style={{ textAlign: 'right' }}>
              <div style={{ fontFamily: 'var(--font-display)', fontWeight: 700, fontSize: '1.35rem', color: 'var(--clr-accent)' }}>S/ {revenue}</div>
              <div style={{ fontSize: '0.7rem', color: 'var(--txt-muted)' }}>S/ {lot.price}/kg × {lot.kg} kg</div>
            </div>
          </div>
          <div style={{ display: 'flex', gap: '0.85rem', fontSize: '0.75rem', color: 'var(--txt-muted)', marginTop: '0.4rem' }}>
            <span><MapPin size={11} style={{ verticalAlign: 'middle' }} /> {lot.location}</span>
            <span><Calendar size={11} style={{ verticalAlign: 'middle' }} /> {lot.date}</span>
          </div>
        </div>

        <form onSubmit={handleSubmit}>
          <div className="form-group">
            <label className="form-label">Tu empresa compradora</label>
            <input className="form-control" placeholder="ej. SCRAP CYCLE S.A.C." required
              value={buyerName} onChange={e => setBuyerName(e.target.value)} />
          </div>
          <div style={{ padding: '0.65rem 0.85rem', background: 'hsla(160,50%,38%,0.06)', borderRadius: 'var(--radius-md)', border: '1px solid hsla(160,50%,38%,0.14)', marginBottom: '1.1rem', fontSize: '0.78rem', color: 'var(--txt-secondary)', display: 'flex', alignItems: 'flex-start', gap: '0.35rem' }}>
            <CheckCircle size={13} style={{ color: 'var(--clr-accent)', marginTop: '0.1rem', flexShrink: 0 }} />
            <span>Se generará automáticamente el certificado de cumplimiento DL 1278 tras la compra.</span>
          </div>
          <button type="submit" className="btn btn-accent btn-lg" style={{ width: '100%', justifyContent: 'center' }}>
            <ShoppingCart size={15} /> Confirmar compra
          </button>
        </form>
      </div>
    </div>
  )
}

// ── Lot Card ───────────────────────────────────────────────────────────────────
function LotCard({ lot, onBuy }) {
  const revenue  = (lot.kg * lot.price).toFixed(2)
  const co2      = Math.round(lot.kg * 9.5)
  const isSold   = lot.status === 'sold'

  return (
    <div className={`lot-card ${isSold ? 'lot-card--sold' : 'lot-card--active'}`}>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start' }}>
        <div>
          <span className="badge badge-aluminium" style={{ marginBottom: '0.35rem' }}>{lot.type}</span>
          <h4 style={{ fontFamily: 'var(--font-display)', fontSize: '0.95rem', fontWeight: 700 }}>{lot.generator}</h4>
        </div>
        {isSold
          ? <span className="badge badge-success"><CheckCircle size={9} /> Vendido</span>
          : <span className="badge badge-primary">Disponible</span>
        }
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr 1fr', gap: '0.4rem' }}>
        {[
          { label: 'Peso', value: `${lot.kg} kg` },
          { label: 'Precio/kg', value: `S/ ${lot.price}` },
          { label: 'Total', value: `S/ ${revenue}`, highlight: true },
        ].map(({ label, value, highlight }) => (
          <div key={label} className="surface-inset" style={{ padding: '0.5rem', textAlign: 'center' }}>
            <div style={{ fontSize: '0.65rem', color: 'var(--txt-muted)', marginBottom: '0.1rem' }}>{label}</div>
            <div style={{ fontWeight: 700, fontSize: '0.88rem', color: highlight ? 'var(--clr-accent)' : 'var(--txt-primary)' }}>{value}</div>
          </div>
        ))}
      </div>

      {lot.description && <p style={{ fontSize: '0.78rem', color: 'var(--txt-secondary)', lineHeight: 1.55 }}>{lot.description}</p>}

      <div style={{ display: 'flex', gap: '0.85rem', fontSize: '0.72rem', color: 'var(--txt-muted)' }}>
        <span><MapPin size={10} style={{ verticalAlign: 'middle' }} /> {lot.location}</span>
        <span><Calendar size={10} style={{ verticalAlign: 'middle' }} /> {lot.date}</span>
        <span style={{ color: 'var(--clr-accent)', display: 'flex', alignItems: 'center', gap: '0.2rem' }}>
          <Leaf size={10} /> {co2} kg CO₂
        </span>
      </div>

      {!isSold && (
        <button className="btn btn-accent" onClick={() => onBuy(lot)} style={{ justifyContent: 'center', marginTop: '0.15rem' }}>
          <ShoppingCart size={14} /> Comprar este lote
        </button>
      )}
    </div>
  )
}

// ── Dashboard ─────────────────────────────────────────────────────────────────
export default function BuyerDashboard({ lots, transactions, buyLot, setView, openCertificate }) {
  const [search, setSearch]   = useState('')
  const [typeFilter, setFilter] = useState('Todos')
  const [selectedLot, setSelected] = useState(null)
  const [successMsg, setSuccessMsg] = useState('')

  const types = ['Todos', ...new Set(lots.map(l => l.type))]

  const filtered = lots.filter(l => {
    const matchSearch = l.generator.toLowerCase().includes(search.toLowerCase()) ||
      l.type.toLowerCase().includes(search.toLowerCase()) ||
      l.location.toLowerCase().includes(search.toLowerCase())
    const matchType = typeFilter === 'Todos' || l.type === typeFilter
    return matchSearch && matchType
  })

  const available  = filtered.filter(l => l.status === 'available')
  const sold       = filtered.filter(l => l.status === 'sold')
  const totalAvailableKg = available.reduce((s, l) => s + l.kg, 0)

  const handleConfirmBuy = (lotId, buyerName) => {
    const tx = buyLot(lotId, buyerName)
    const lot = lots.find(l => l.id === lotId)
    setSuccessMsg(`Compra exitosa — ${lot.kg} kg de ${lot.type} adquiridos por S/ ${(lot.kg * lot.price).toFixed(2)}`)
    setTimeout(() => setSuccessMsg(''), 5000)
    if (tx) openCertificate(lots.find(l => l.id === lotId), tx)
  }

  return (
    <div style={{ minHeight: '100vh', background: 'var(--bg-body)' }}>
      {/* Topbar */}
      <div className="topbar">
        <div className="container topbar-inner">
          <div style={{ display: 'flex', alignItems: 'center', gap: '0.85rem' }}>
            <button className="btn btn-ghost btn-sm" onClick={() => setView('landing')}><ArrowLeft size={15} /> Volver</button>
            <div className="logo">
              <div className="logo-icon">
                <Recycle size={13} color="white" />
              </div>
              <span className="logo-text">AL<span>CORE</span></span>
            </div>
            <span className="badge badge-accent">Panel Comprador</span>
          </div>
          <div />
        </div>
      </div>

      <div className="container" style={{ padding: '1.75rem 1.5rem' }}>
        <div style={{ marginBottom: '1.75rem' }}>
          <h1 style={{ fontSize: 'clamp(1.3rem, 2.5vw, 1.75rem)', marginBottom: '0.2rem' }}>
            Marketplace de <span className="gradient-text-primary">Aluminio Reciclado</span>
          </h1>
          <p style={{ color: 'var(--txt-secondary)', fontSize: '0.85rem' }}>Proveedores certificados DL 1278 — compra directo, sin intermediarios</p>
        </div>

        {/* Success Toast */}
        {successMsg && (
          <div className="toast-success" style={{ marginBottom: '1.25rem', display: 'flex', alignItems: 'center', gap: '0.4rem' }}>
            <CheckCircle size={14} style={{ flexShrink: 0 }} />
            {successMsg}
          </div>
        )}

        {/* Stats */}
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(155px, 1fr))', gap: '0.85rem', marginBottom: '1.75rem' }}>
          {[
            { label: 'Lotes disponibles', value: available.length, color: 'var(--clr-primary)' },
            { label: 'kg disponibles', value: `${totalAvailableKg.toLocaleString()} kg`, color: 'var(--clr-accent)' },
            { label: 'Proveedores activos', value: new Set(available.map(l => l.generator)).size, color: 'hsl(45,75%,45%)' },
            { label: 'Transacciones', value: transactions.length, color: 'hsl(270,50%,50%)' },
          ].map(({ label, value, color }) => (
            <div key={label} className="surface-flat stat-card">
              <div className="stat-label">{label}</div>
              <div className="stat-value" style={{ color }}>{value}</div>
            </div>
          ))}
        </div>

        {/* Search & Filters */}
        <div className="surface-flat" style={{ padding: '0.85rem 1rem', marginBottom: '1.25rem', display: 'flex', gap: '0.65rem', flexWrap: 'wrap', alignItems: 'center' }}>
          <div style={{ flex: 1, minWidth: 200, position: 'relative' }}>
            <Search size={14} style={{ position: 'absolute', left: '0.7rem', top: '50%', transform: 'translateY(-50%)', color: 'var(--txt-muted)' }} />
            <input className="form-control" placeholder="Buscar por empresa, tipo o ubicación..." value={search}
              onChange={e => setSearch(e.target.value)}
              style={{ paddingLeft: '2rem' }} />
          </div>
          <div style={{ display: 'flex', gap: '0.35rem', flexWrap: 'wrap', alignItems: 'center' }}>
            <Filter size={13} style={{ color: 'var(--txt-muted)' }} />
            {types.map(t => (
              <button key={t} onClick={() => setFilter(t)}
                className={`btn btn-sm ${typeFilter === t ? 'btn-primary' : 'btn-ghost'}`}>
                {t}
              </button>
            ))}
          </div>
        </div>

        {/* Available Lots */}
        <h2 style={{ fontSize: '1rem', marginBottom: '0.85rem', display: 'flex', alignItems: 'center', gap: '0.4rem' }}>
          <span style={{ width: 7, height: 7, borderRadius: '50%', background: 'var(--clr-accent)', display: 'inline-block', animation: 'pulse-dot 2s ease infinite' }} />
          Oferta disponible ({available.length})
        </h2>
        {available.length === 0 ? (
          <div className="surface-flat" style={{ padding: '2.5rem', textAlign: 'center', color: 'var(--txt-muted)', marginBottom: '1.75rem', fontSize: '0.85rem' }}>
            No hay lotes disponibles con los filtros seleccionados.
          </div>
        ) : (
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(290px, 1fr))', gap: '1rem', marginBottom: '1.75rem' }}>
            {available.map(lot => <LotCard key={lot.id} lot={lot} onBuy={setSelected} />)}
          </div>
        )}

        {/* Sold History */}
        {sold.length > 0 && (
          <>
            <h2 style={{ fontSize: '1rem', marginBottom: '0.85rem', display: 'flex', alignItems: 'center', gap: '0.4rem' }}>
              <CheckCircle size={14} style={{ color: 'var(--clr-accent)' }} /> Transacciones completadas ({sold.length})
            </h2>
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(290px, 1fr))', gap: '1rem' }}>
              {sold.map(lot => {
                const tx = transactions.find(t => t.lotId === lot.id)
                return (
                  <div key={lot.id} className="surface-flat" style={{ padding: '1rem', opacity: 0.65 }}>
                    <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '0.4rem' }}>
                      <span className="badge badge-success"><CheckCircle size={9} /> Vendido</span>
                      <span style={{ fontFamily: 'var(--font-display)', fontWeight: 700, color: 'var(--clr-accent)', fontSize: '0.9rem' }}>S/ {(lot.kg * lot.price).toFixed(0)}</span>
                    </div>
                    <p style={{ fontWeight: 600, fontSize: '0.85rem' }}>{lot.generator}</p>
                    <p style={{ fontSize: '0.75rem', color: 'var(--txt-muted)' }}>{lot.type} · {lot.kg} kg · {lot.location}</p>
                    {tx && (
                      <button className="btn btn-sm btn-accent" style={{ marginTop: '0.6rem' }} onClick={() => openCertificate(lot, tx)}>
                        Certificado DL 1278
                      </button>
                    )}
                  </div>
                )
              })}
            </div>
          </>
        )}
      </div>

      {selectedLot && (
        <BuyModal lot={selectedLot} onClose={() => setSelected(null)} onConfirm={handleConfirmBuy} />
      )}
    </div>
  )
}
