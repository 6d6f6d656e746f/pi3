import { useState } from 'react'
import { Zap, Shield, BarChart3, Leaf, ArrowRight, CheckCircle, Globe, Recycle, Users } from 'lucide-react'

// ── Navbar ────────────────────────────────────────────────────────────────────
function Navbar({ setView }) {
  return (
    <nav className="topbar">
      <div className="container topbar-inner">
        <div className="logo" onClick={() => setView('landing')}>
          <div className="logo-icon">
            <Recycle size={15} color="white" />
          </div>
          <span className="logo-text">AL<span>CORE</span></span>
        </div>

        <div style={{ display: 'flex', alignItems: 'center', gap: '1.75rem' }}>
          <a href="#features" className="nav-link">Características</a>
          <a href="#como-funciona" className="nav-link">Cómo funciona</a>
          <div style={{ width: 1, height: 18, background: 'var(--border-color)' }} />
          <button className="btn btn-outline-primary btn-sm" onClick={() => setView('generator')}>Soy Generador</button>
          <button className="btn btn-primary btn-sm" onClick={() => setView('buyer')}>Soy Comprador</button>
        </div>
      </div>
    </nav>
  )
}

// ── Calculator ─────────────────────────────────────────────────────────────────
function Calculator() {
  const [kg, setKg] = useState(500)
  const PRICE_PER_KG = 5.0
  const revenue = (kg * PRICE_PER_KG).toFixed(2)
  const co2     = (kg * 9.5).toFixed(0)
  const energy  = (kg * 14).toFixed(0)
  const water   = (kg * 1040).toFixed(0)

  return (
    <div className="animate-fade-up animate-delay-4" style={{
      background: 'hsla(0,0%,100%,0.06)',
      border: '1px solid hsla(0,0%,100%,0.1)',
      borderRadius: 'var(--radius-lg)',
      padding: '1.75rem',
      maxWidth: 500,
      margin: '3rem auto 0',
      backdropFilter: 'blur(8px)',
    }}>
      <p style={{ fontFamily: 'var(--font-display)', fontWeight: 700, fontSize: '0.85rem', marginBottom: '1.25rem', color: 'hsla(0,0%,100%,0.9)', letterSpacing: '-0.01em' }}>
        Calculadora de impacto
      </p>
      <div className="form-group" style={{ marginBottom: '0.75rem' }}>
        <label style={{ display: 'block', fontSize: '0.7rem', fontWeight: 500, color: 'hsla(0,0%,100%,0.55)', marginBottom: '0.3rem', textTransform: 'uppercase', letterSpacing: '0.05em' }}>
          Kilogramos de aluminio al mes
        </label>
        <input type="range" min="50" max="5000" step="50" value={kg}
          onChange={e => setKg(Number(e.target.value))}
          style={{ width: '100%', accentColor: 'hsl(162, 55%, 45%)', marginBottom: '0.4rem' }} />
        <div style={{ textAlign: 'center', fontSize: '1.5rem', fontWeight: 700, color: 'white', fontFamily: 'var(--font-display)' }}>
          {kg.toLocaleString()} kg
        </div>
      </div>
      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '0.5rem', marginTop: '0.75rem' }}>
        {[
          { label: 'Ingresos / mes', value: `S/ ${Number(revenue).toLocaleString()}`, color: 'hsl(162, 55%, 60%)' },
          { label: 'CO₂ evitado', value: `${Number(co2).toLocaleString()} kg`, color: 'hsl(162, 45%, 55%)' },
          { label: 'Energía ahorrada', value: `${Number(energy).toLocaleString()} kWh`, color: 'hsl(38, 65%, 55%)' },
          { label: 'Agua conservada', value: `${Number(water).toLocaleString()} L`, color: 'hsl(205, 60%, 55%)' },
        ].map(({ label, value, color }) => (
          <div key={label} style={{
            background: 'hsla(0,0%,100%,0.05)',
            border: '1px solid hsla(0,0%,100%,0.08)',
            borderRadius: 'var(--radius-md)',
            padding: '0.7rem',
            textAlign: 'center',
          }}>
            <div style={{ fontSize: '1rem', fontWeight: 700, color, fontFamily: 'var(--font-display)' }}>{value}</div>
            <div style={{ fontSize: '0.65rem', color: 'hsla(0,0%,100%,0.45)', marginTop: '0.15rem', fontWeight: 500, textTransform: 'uppercase', letterSpacing: '0.03em' }}>{label}</div>
          </div>
        ))}
      </div>
    </div>
  )
}

// ── Hero Section ───────────────────────────────────────────────────────────────
function Hero({ setView }) {
  return (
    <section style={{
      minHeight: '88vh',
      display: 'flex',
      alignItems: 'center',
      background: 'linear-gradient(165deg, hsl(222, 42%, 12%) 0%, hsl(222, 48%, 17%) 50%, hsl(200, 35%, 14%) 100%)',
      position: 'relative',
      overflow: 'hidden',
      padding: '4.5rem 0 3.5rem',
    }}>
      {/* Grid pattern */}
      <div style={{
        position: 'absolute', inset: 0,
        backgroundImage: 'linear-gradient(hsla(0,0%,100%,0.02) 1px, transparent 1px), linear-gradient(90deg, hsla(0,0%,100%,0.02) 1px, transparent 1px)',
        backgroundSize: '56px 56px',
      }} />
      {/* Ambient glow */}
      <div style={{
        position: 'absolute', top: '-15%', right: '-8%', width: 500, height: 500,
        borderRadius: '50%',
        background: 'radial-gradient(circle, hsla(162, 50%, 35%, 0.06) 0%, transparent 60%)',
        filter: 'blur(80px)',
      }} />

      <div className="container" style={{ position: 'relative', textAlign: 'center' }}>
        {/* Badge */}
        <div className="animate-fade-up" style={{ marginBottom: '1.5rem' }}>
          <span style={{
            display: 'inline-flex', alignItems: 'center', gap: '0.35rem',
            background: 'hsla(0,0%,100%,0.06)',
            border: '1px solid hsla(0,0%,100%,0.1)',
            borderRadius: 'var(--radius-full)',
            padding: '0.25rem 0.75rem',
            fontSize: '0.68rem', fontWeight: 600, letterSpacing: '0.04em', textTransform: 'uppercase',
            color: 'hsla(0,0%,100%,0.6)',
          }}>
            <Globe size={10} />
            Certificación DL 1278 automática
          </span>
        </div>

        <h1 className="animate-fade-up animate-delay-1" style={{
          fontSize: 'clamp(2.2rem, 5vw, 3.5rem)',
          fontWeight: 700,
          color: 'white',
          marginBottom: '1.1rem',
          letterSpacing: '-0.03em',
          lineHeight: 1.1,
        }}>
          Monetiza tus{' '}
          <span style={{
            background: 'linear-gradient(130deg, hsl(162, 55%, 60%), hsl(200, 60%, 65%))',
            WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent', backgroundClip: 'text',
          }}>residuos de aluminio</span>
        </h1>

        <p className="animate-fade-up animate-delay-2" style={{
          fontSize: 'clamp(0.9rem, 1.8vw, 1.05rem)',
          color: 'hsla(210, 30%, 78%, 0.75)',
          maxWidth: 540,
          margin: '0 auto 2.25rem',
          lineHeight: 1.7,
          fontWeight: 400,
        }}>
          Conecta con compradores certificados. Genera reportes ESG automáticos.
          Sin intermediarios, sin complicaciones — solo resultados.
        </p>

        <div className="animate-fade-up animate-delay-3" style={{ display: 'flex', gap: '0.75rem', justifyContent: 'center', flexWrap: 'wrap' }}>
          <button className="btn btn-lg" onClick={() => setView('generator')}
            style={{
              background: 'white', color: 'var(--clr-primary)',
              fontWeight: 700, boxShadow: '0 2px 12px hsla(0,0%,0%,0.15)',
            }}>
            <Recycle size={16} /> Soy Generador <ArrowRight size={14} />
          </button>
          <button className="btn btn-lg" onClick={() => setView('buyer')}
            style={{
              background: 'hsla(0,0%,100%,0.08)',
              border: '1px solid hsla(0,0%,100%,0.15)',
              color: 'white',
            }}>
            Soy Comprador
          </button>
        </div>

        <Calculator />
      </div>
    </section>
  )
}

// ── Features Section ───────────────────────────────────────────────────────────
const FEATURES = [
  { icon: <Zap size={20} />, title: 'Rápido', desc: 'Encuentra compradores en minutos. Vende en días sin búsqueda manual.', color: 'hsl(38, 70%, 42%)' },
  { icon: <Shield size={20} />, title: 'Certificado DL 1278', desc: 'Certificación automática. Documentación lista para auditoría ambiental.', color: 'var(--clr-primary)' },
  { icon: <BarChart3 size={20} />, title: 'Dashboard en tiempo real', desc: 'Visualiza exactamente cuánto vendes, tu impacto ESG y tus métricas.', color: 'hsl(270, 50%, 48%)' },
  { icon: <Leaf size={20} />, title: 'Impacto ESG', desc: 'Reportes automáticos para cumplir regulaciones ambientales y DEI.', color: 'var(--clr-accent)' },
  { icon: <CheckCircle size={20} />, title: 'S/ 5.00/kg directo', desc: 'Margen máximo para ti. Sin comisiones ocultas ni intermediarios.', color: 'hsl(160, 50%, 32%)' },
  { icon: <Users size={20} />, title: 'Compradores verificados', desc: 'Transacciones documentadas y pago garantizado en cada operación.', color: 'hsl(205, 60%, 40%)' },
]

function FeaturesSection() {
  return (
    <section className="section" id="features" style={{ background: 'var(--bg-body)' }}>
      <div className="container">
        <div className="section-header">
          <span className="badge badge-primary" style={{ marginBottom: '0.6rem' }}>Plataforma</span>
          <h2>
            ¿Por qué <span style={{ color: 'var(--clr-primary)' }}>ALCORE</span>?
          </h2>
          <p>
            Construida específicamente para la industria del aluminio reciclado en Perú.
          </p>
        </div>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))', gap: '0.85rem' }}>
          {FEATURES.map(({ icon, title, desc, color }, i) => (
            <div key={title} className="feature-card animate-fade-up"
              style={{ animationDelay: `${i * 0.06}s` }}>
              <div style={{
                width: 36, height: 36, borderRadius: '50%',
                background: `${color}10`,
                display: 'flex', alignItems: 'center', justifyContent: 'center',
                color, marginBottom: '0.85rem',
              }}>
                {icon}
              </div>
              <h3 style={{ fontSize: '0.95rem', marginBottom: '0.35rem' }}>{title}</h3>
              <p style={{ color: 'var(--txt-secondary)', fontSize: '0.84rem', lineHeight: 1.6 }}>{desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

// ── How it works ───────────────────────────────────────────────────────────────
const STEPS = [
  { n: '01', title: 'Regístrate', desc: 'Crea tu cuenta en 2 minutos como Generador o Comprador.' },
  { n: '02', title: 'Publica tu lote', desc: 'Ingresa el peso en kg, tipo de aluminio y precio esperado.' },
  { n: '03', title: 'Cotización al instante', desc: 'El sistema calcula tu valor económico e impacto ambiental.' },
  { n: '04', title: 'Cierra la venta', desc: 'Conecta con compradores verificados y genera tu certificado DL 1278.' },
]

function HowItWorks() {
  return (
    <section className="section" id="como-funciona" style={{ background: 'var(--bg-surface)', borderTop: '1px solid var(--border-color)', borderBottom: '1px solid var(--border-color)' }}>
      <div className="container">
        <div className="section-header">
          <span className="badge badge-accent" style={{ marginBottom: '0.6rem' }}>Proceso</span>
          <h2>Cómo funciona</h2>
        </div>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))', gap: '1.25rem', position: 'relative' }}>
          {STEPS.map(({ n, title, desc }, i) => (
            <div key={n} className="animate-fade-up" style={{ animationDelay: `${i * 0.08}s`, textAlign: 'center' }}>
              <div style={{
                width: 48, height: 48, borderRadius: '50%',
                margin: '0 auto 1rem',
                background: 'hsla(220, 72%, 40%, 0.06)',
                border: '1px solid hsla(220, 72%, 40%, 0.12)',
                display: 'flex', alignItems: 'center', justifyContent: 'center',
              }}>
                <span style={{ fontFamily: 'var(--font-display)', fontWeight: 700, color: 'var(--clr-primary)', fontSize: '0.85rem' }}>{n}</span>
              </div>
              <h3 style={{ marginBottom: '0.4rem', fontSize: '0.95rem' }}>{title}</h3>
              <p style={{ color: 'var(--txt-secondary)', fontSize: '0.84rem', lineHeight: 1.6 }}>{desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

// ── Stats ─────────────────────────────────────────────────────────────────────
function Stats() {
  const items = [
    { label: 'Generadores potenciales en Lima', value: '100+' },
    { label: 'Precio por kg sin intermediarios', value: 'S/ 5.00' },
    { label: 'Ingresos potenciales / mes', value: 'S/ 1,450' },
    { label: 'CO₂ ahorrado / tonelada', value: '9.5 t' },
  ]
  return (
    <section style={{
      padding: '3.5rem 0',
      background: 'linear-gradient(140deg, hsl(222, 42%, 12%) 0%, hsl(200, 35%, 14%) 100%)',
    }}>
      <div className="container">
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(190px, 1fr))', gap: '1.25rem' }}>
          {items.map(({ label, value }, i) => (
            <div key={label} className="animate-fade-up" style={{ animationDelay: `${i * 0.08}s`, textAlign: 'center' }}>
              <div style={{
                fontFamily: 'var(--font-display)',
                fontSize: 'clamp(1.6rem, 3.5vw, 2rem)',
                fontWeight: 700, color: 'hsl(162, 50%, 58%)', marginBottom: '0.3rem',
                letterSpacing: '-0.02em',
              }}>{value}</div>
              <p style={{ color: 'hsla(210, 25%, 75%, 0.6)', fontSize: '0.78rem', fontWeight: 500 }}>{label}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

// ── Value Proposition ─────────────────────────────────────────────────────────
function ValueProp({ setView }) {
  return (
    <section className="section" style={{ background: 'var(--bg-body)' }}>
      <div className="container">
        <div className="section-header">
          <h2>Para todos en el ecosistema</h2>
        </div>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(320px, 1fr))', gap: '1rem' }}>
          {[
            {
              title: 'Para Generadores',
              subtitle: 'Convierte residuo en ingresos reales',
              items: ['Vende latas, perfiles, recortes y chatarra', 'Ingresos: S/ 3,000–5,000 / año', 'Certificación DL 1278 automática', 'Dashboard de ventas en tiempo real', 'Reportes ESG para tu empresa'],
              cta: 'Empezar como Generador',
              color: 'var(--clr-primary)',
              action: () => setView('generator'),
              btnClass: 'btn-primary',
            },
            {
              title: 'Para Compradores',
              subtitle: 'Acceso a proveedores verificados',
              items: ['Catálogo centralizado de oferta', 'Proveedores verificados con DL 1278', 'Historial de volumen transparente', 'Precio competitivo directo al productor', 'Documentación lista para auditoría'],
              cta: 'Entrar al Marketplace',
              color: 'var(--clr-accent)',
              action: () => setView('buyer'),
              btnClass: 'btn-accent',
            },
          ].map(({ title, subtitle, items, cta, color, action, btnClass }) => (
            <div key={title} style={{
              background: 'var(--bg-surface)',
              border: '1px solid var(--border-color)',
              borderRadius: 'var(--radius-lg)',
              padding: '1.75rem',
              display: 'flex',
              flexDirection: 'column',
            }}>
              <div style={{
                width: 4,
                height: 32,
                borderRadius: 2,
                background: color,
                marginBottom: '1rem',
              }} />
              <h3 style={{ fontSize: '1.1rem', marginBottom: '0.25rem', color }}>{title}</h3>
              <p style={{ color: 'var(--txt-secondary)', fontWeight: 500, marginBottom: '1.25rem', fontSize: '0.84rem' }}>{subtitle}</p>
              <ul style={{ listStyle: 'none', marginBottom: '1.5rem', flex: 1 }}>
                {items.map(item => (
                  <li key={item} style={{ padding: '0.3rem 0', paddingLeft: '1.35rem', position: 'relative', fontSize: '0.84rem', color: 'var(--txt-secondary)' }}>
                    <CheckCircle size={12} style={{ position: 'absolute', left: 0, top: '50%', transform: 'translateY(-50%)', color }} />
                    {item}
                  </li>
                ))}
              </ul>
              <button className={`btn btn-lg ${btnClass}`} onClick={action}
                style={{ width: '100%', justifyContent: 'center' }}>
                {cta} <ArrowRight size={14} />
              </button>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

// ── Footer ─────────────────────────────────────────────────────────────────────
function Footer() {
  return (
    <footer style={{ background: 'var(--bg-surface)', borderTop: '1px solid var(--border-color)', padding: '1.5rem 0' }}>
      <div className="container" style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', flexWrap: 'wrap', gap: '0.75rem' }}>
        <div className="logo" style={{ cursor: 'default' }}>
          <div className="logo-icon" style={{ width: 22, height: 22 }}>
            <Recycle size={12} color="white" />
          </div>
          <span className="logo-text" style={{ fontSize: '0.9rem' }}>ALCORE</span>
        </div>
        <p style={{ color: 'var(--txt-muted)', fontSize: '0.78rem' }}>© 2026 ALCORE — Residuos que valen</p>
        <span className="badge badge-aluminium">DL 1278 Certified</span>
      </div>
    </footer>
  )
}

// ── Page ───────────────────────────────────────────────────────────────────────
export default function LandingPage({ setView }) {
  return (
    <>
      <Navbar setView={setView} />
      <Hero setView={setView} />
      <FeaturesSection />
      <HowItWorks />
      <Stats />
      <ValueProp setView={setView} />
      <Footer />
    </>
  )
}
