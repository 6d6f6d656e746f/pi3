import { useState } from 'react'
import { Moon, Sun, ArrowLeft, Search, Filter, ShoppingCart, CheckCircle, MapPin, Calendar, Recycle, X } from 'lucide-react'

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
    <div style={{
      position: 'fixed', inset: 0, zIndex: 1000, display: 'flex', alignItems: 'center', justifyContent: 'center',
      background: 'hsla(220,30%,5%,0.65)', backdropFilter: 'blur(6px)', padding: '1rem',
    }}>
      <div className="glass-card" style={{ width: '100%', maxWidth: 440, padding: '2rem', position: 'relative', animation: 'fadeInUp 0.3s ease' }}>
        <button onClick={onClose} style={{ position: 'absolute', top: '1rem', right: '1rem', background: 'none', border: 'none', cursor: 'pointer', color: 'var(--txt-muted)' }}>
          <X size={20} />
        </button>
        <h3 style={{ fontFamily: 'var(--font-display)', fontSize: '1.2rem', marginBottom: '0.4rem' }}>🛒 Confirmar compra</h3>
        <p style={{ color: 'var(--txt-secondary)', fontSize: '0.85rem', marginBottom: '1.5rem' }}>
          Estás a punto de adquirir este lote de aluminio certificado.
        </p>

        {/* Lot Summary */}
        <div style={{ background: 'var(--bg-surface-2)', borderRadius: 'var(--radius-md)', padding: '1rem', marginBottom: '1.25rem' }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'start', marginBottom: '0.5rem' }}>
            <div>
              <span className="badge badge-aluminium" style={{ marginBottom: '0.35rem' }}>{lot.type}</span>
              <p style={{ fontWeight: 600, fontSize: '0.95rem' }}>{lot.generator}</p>
            </div>
            <div style={{ textAlign: 'right' }}>
              <div style={{ fontFamily: 'var(--font-display)', fontWeight: 800, fontSize: '1.5rem', color: 'var(--clr-accent)' }}>S/ {revenue}</div>
              <div style={{ fontSize: '0.75rem', color: 'var(--txt-muted)' }}>S/ {lot.price}/kg × {lot.kg} kg</div>
            </div>
          </div>
          <div style={{ display: 'flex', gap: '1rem', fontSize: '0.8rem', color: 'var(--txt-muted)', marginTop: '0.5rem' }}>
            <span><MapPin size={12} style={{ verticalAlign: 'middle' }} /> {lot.location}</span>
            <span><Calendar size={12} style={{ verticalAlign: 'middle' }} /> {lot.date}</span>
          </div>
        </div>

        <form onSubmit={handleSubmit}>
          <div className="form-group">
            <label className="form-label">Tu empresa compradora</label>
            <input className="form-control" placeholder="ej. SCRAP CYCLE S.A.C." required
              value={buyerName} onChange={e => setBuyerName(e.target.value)} />
          </div>
          <div style={{ padding: '0.75rem', background: 'hsla(147,100%,30%,0.08)', borderRadius: 'var(--radius-md)', border: '1px solid hsla(147,100%,30%,0.2)', marginBottom: '1.25rem', fontSize: '0.82rem', color: 'var(--txt-secondary)' }}>
            <CheckCircle size={13} style={{ color: 'var(--clr-accent)', verticalAlign: 'middle', marginRight: '0.3rem' }} />
            Se generará automáticamente el certificado de cumplimiento DL 1278 tras la compra.
          </div>
          <button type="submit" className="btn btn-accent btn-lg" style={{ width: '100%', justifyContent: 'center' }}>
            <ShoppingCart size={16} /> Confirmar compra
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
    <div className="glass-card" style={{
      padding: '1.5rem', display: 'flex', flexDirection: 'column', gap: '0.75rem',
      opacity: isSold ? 0.65 : 1,
      transition: 'all var(--transition-base)',
    }}
      onMouseEnter={e => { if (!isSold) { e.currentTarget.style.transform = 'translateY(-4px)'; e.currentTarget.style.boxShadow = 'var(--shadow-lg)' } }}
      onMouseLeave={e => { e.currentTarget.style.transform = 'translateY(0)'; e.currentTarget.style.boxShadow = 'var(--shadow-md)' }}>

      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start' }}>
        <div>
          <span className="badge badge-aluminium" style={{ marginBottom: '0.4rem' }}>{lot.type}</span>
          <h4 style={{ fontFamily: 'var(--font-display)', fontSize: '1rem', fontWeight: 700 }}>{lot.generator}</h4>
        </div>
        {isSold
          ? <span className="badge badge-success"><CheckCircle size={10} /> Vendido</span>
          : <span className="badge badge-primary">Disponible</span>
        }
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr 1fr', gap: '0.5rem' }}>
        {[
          { label: 'Peso', value: `${lot.kg} kg` },
          { label: 'Precio/kg', value: `S/ ${lot.price}` },
          { label: 'Total', value: `S/ ${revenue}`, highlight: true },
        ].map(({ label, value, highlight }) => (
          <div key={label} style={{ background: 'var(--bg-surface-2)', borderRadius: 'var(--radius-sm)', padding: '0.6rem', textAlign: 'center' }}>
            <div style={{ fontSize: '0.7rem', color: 'var(--txt-muted)' }}>{label}</div>
            <div style={{ fontWeight: 700, fontSize: '0.95rem', color: highlight ? 'var(--clr-accent)' : 'var(--txt-primary)' }}>{value}</div>
          </div>
        ))}
      </div>

      {lot.description && <p style={{ fontSize: '0.82rem', color: 'var(--txt-secondary)', lineHeight: 1.6 }}>{lot.description}</p>}

      <div style={{ display: 'flex', gap: '1rem', fontSize: '0.78rem', color: 'var(--txt-muted)' }}>
        <span><MapPin size={11} style={{ verticalAlign: 'middle' }} /> {lot.location}</span>
        <span><Calendar size={11} style={{ verticalAlign: 'middle' }} /> {lot.date}</span>
        <span style={{ color: 'hsl(147,60%,40%)' }}>🌿 {co2} kg CO₂ evitado</span>
      </div>

      {!isSold && (
        <button className="btn btn-accent btn-lg" onClick={() => onBuy(lot)} style={{ justifyContent: 'center', marginTop: '0.25rem' }}>
          <ShoppingCart size={16} /> Comprar este lote
        </button>
      )}
    </div>
  )
}

// ── Dashboard ─────────────────────────────────────────────────────────────────
export default function BuyerDashboard({ theme, toggleTheme, lots, transactions, buyLot, setView, openCertificate }) {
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
    setSuccessMsg(`✅ ¡Compra exitosa! ${lot.kg} kg de ${lot.type} adquiridos por S/ ${(lot.kg * lot.price).toFixed(2)}`)
    setTimeout(() => setSuccessMsg(''), 5000)
    if (tx) openCertificate(lots.find(l => l.id === lotId), tx)
  }

  return (
    <div style={{ minHeight: '100vh', background: 'var(--bg-body)' }}>
      {/* Topbar */}
      <div style={{
        background: 'var(--bg-glass)', backdropFilter: 'blur(20px)', WebkitBackdropFilter: 'blur(20px)',
        borderBottom: '1px solid var(--border-glass)', padding: '0.85rem 0', position: 'sticky', top: 0, zIndex: 100,
      }}>
        <div className="container" style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}>
            <button className="btn btn-ghost btn-sm" onClick={() => setView('landing')}><ArrowLeft size={16} /> Volver</button>
            <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
              <Recycle size={18} style={{ color: 'var(--clr-accent)' }} />
              <span style={{ fontFamily: 'var(--font-display)', fontWeight: 800 }}>
                <span className="gradient-text-primary">AL</span><span className="gradient-text-accent">CORE</span>
              </span>
            </div>
            <span className="badge badge-accent">🏭 Panel Comprador</span>
          </div>
          <button className="btn btn-ghost btn-sm" onClick={toggleTheme}>
            {theme === 'dark' ? <Sun size={16} /> : <Moon size={16} />}
          </button>
        </div>
      </div>

      <div className="container" style={{ padding: '2rem 1.5rem' }}>
        <div style={{ marginBottom: '2rem' }}>
          <h1 style={{ fontFamily: 'var(--font-display)', fontSize: 'clamp(1.5rem, 3vw, 2rem)', marginBottom: '0.3rem' }}>
            Marketplace de <span className="gradient-text-primary">Aluminio Reciclado</span>
          </h1>
          <p style={{ color: 'var(--txt-secondary)', fontSize: '0.9rem' }}>Proveedores certificados DL 1278 — compra directo, sin intermediarios</p>
        </div>

        {/* Success Toast */}
        {successMsg && (
          <div style={{
            background: 'hsla(147,100%,30%,0.12)', border: '1px solid hsla(147,100%,30%,0.3)',
            borderRadius: 'var(--radius-md)', padding: '1rem 1.25rem', marginBottom: '1.5rem',
            color: 'hsl(147,60%,40%)', fontWeight: 600, fontSize: '0.9rem', animation: 'fadeInUp 0.3s ease',
          }}>
            {successMsg}
          </div>
        )}

        {/* Stats */}
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(160px, 1fr))', gap: '1rem', marginBottom: '2rem' }}>
          {[
            { label: 'Lotes disponibles', value: available.length, color: 'var(--clr-primary)' },
            { label: 'kg disponibles', value: `${totalAvailableKg.toLocaleString()} kg`, color: 'var(--clr-accent)' },
            { label: 'Proveedores activos', value: new Set(available.map(l => l.generator)).size, color: 'hsl(45,90%,48%)' },
            { label: 'Transacciones', value: transactions.length, color: 'hsl(280,70%,60%)' },
          ].map(({ label, value, color }) => (
            <div key={label} className="glass-card" style={{ padding: '1.25rem' }}>
              <div style={{ fontSize: '0.72rem', color: 'var(--txt-muted)', textTransform: 'uppercase', letterSpacing: '0.05em', marginBottom: '0.35rem' }}>{label}</div>
              <div style={{ fontFamily: 'var(--font-display)', fontWeight: 800, fontSize: '1.5rem', color }}>{value}</div>
            </div>
          ))}
        </div>

        {/* Search & Filters */}
        <div className="glass-card" style={{ padding: '1rem 1.25rem', marginBottom: '1.5rem', display: 'flex', gap: '0.75rem', flexWrap: 'wrap', alignItems: 'center' }}>
          <div style={{ flex: 1, minWidth: 200, position: 'relative' }}>
            <Search size={15} style={{ position: 'absolute', left: '0.75rem', top: '50%', transform: 'translateY(-50%)', color: 'var(--txt-muted)' }} />
            <input className="form-control" placeholder="Buscar por empresa, tipo o ubicación..." value={search}
              onChange={e => setSearch(e.target.value)}
              style={{ paddingLeft: '2.25rem' }} />
          </div>
          <div style={{ display: 'flex', gap: '0.5rem', flexWrap: 'wrap', alignItems: 'center' }}>
            <Filter size={14} style={{ color: 'var(--txt-muted)' }} />
            {types.map(t => (
              <button key={t} onClick={() => setFilter(t)}
                className={`btn btn-sm ${typeFilter === t ? 'btn-primary' : 'btn-ghost'}`}>
                {t}
              </button>
            ))}
          </div>
        </div>

        {/* Available Lots */}
        <h2 style={{ fontFamily: 'var(--font-display)', fontSize: '1.1rem', marginBottom: '1rem', display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
          <span style={{ width: 8, height: 8, borderRadius: '50%', background: 'var(--clr-accent)', display: 'inline-block' }} />
          Oferta disponible ({available.length})
        </h2>
        {available.length === 0 ? (
          <div className="glass-card" style={{ padding: '3rem', textAlign: 'center', color: 'var(--txt-muted)', marginBottom: '2rem' }}>
            No hay lotes disponibles con los filtros seleccionados.
          </div>
        ) : (
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(300px, 1fr))', gap: '1.25rem', marginBottom: '2rem' }}>
            {available.map(lot => <LotCard key={lot.id} lot={lot} onBuy={setSelected} />)}
          </div>
        )}

        {/* Sold History */}
        {sold.length > 0 && (
          <>
            <h2 style={{ fontFamily: 'var(--font-display)', fontSize: '1.1rem', marginBottom: '1rem', display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
              <CheckCircle size={16} style={{ color: 'var(--clr-accent)' }} /> Transacciones completadas ({sold.length})
            </h2>
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(300px, 1fr))', gap: '1.25rem' }}>
              {sold.map(lot => {
                const tx = transactions.find(t => t.lotId === lot.id)
                return (
                  <div key={lot.id} className="glass-card" style={{ padding: '1.25rem', opacity: 0.7 }}>
                    <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '0.5rem' }}>
                      <span className="badge badge-success"><CheckCircle size={10} /> Vendido</span>
                      <span style={{ fontFamily: 'var(--font-display)', fontWeight: 700, color: 'var(--clr-accent)' }}>S/ {(lot.kg * lot.price).toFixed(0)}</span>
                    </div>
                    <p style={{ fontWeight: 600, fontSize: '0.9rem' }}>{lot.generator}</p>
                    <p style={{ fontSize: '0.8rem', color: 'var(--txt-muted)' }}>{lot.type} · {lot.kg} kg · {lot.location}</p>
                    {tx && (
                      <button className="btn btn-sm btn-accent" style={{ marginTop: '0.75rem' }} onClick={() => openCertificate(lot, tx)}>
                        📄 Certificado DL 1278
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
