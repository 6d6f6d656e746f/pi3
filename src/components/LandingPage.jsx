import { useState } from 'react'
import { Moon, Sun, Zap, Shield, BarChart3, Leaf, ArrowRight, CheckCircle, ChevronDown, Globe, Recycle } from 'lucide-react'

// ── Navbar ────────────────────────────────────────────────────────────────────
function Navbar({ theme, toggleTheme, setView }) {
  return (
    <nav style={{
      position: 'sticky', top: 0, zIndex: 100,
      background: 'var(--bg-glass)',
      backdropFilter: 'blur(20px) saturate(2)',
      WebkitBackdropFilter: 'blur(20px) saturate(2)',
      borderBottom: '1px solid var(--border-glass)',
      padding: '0.85rem 0',
    }}>
      <div className="container" style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', cursor: 'pointer' }} onClick={() => setView('landing')}>
          <Recycle size={22} style={{ color: 'var(--clr-accent)' }} />
          <span style={{ fontFamily: 'var(--font-display)', fontWeight: 800, fontSize: '1.4rem', letterSpacing: '-0.03em' }}>
            <span className="gradient-text-primary">AL</span><span className="gradient-text-accent">CORE</span>
          </span>
        </div>

        <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
          <a href="#features" style={{ color: 'var(--txt-secondary)', textDecoration: 'none', fontSize: '0.9rem', fontWeight: 500 }}>Características</a>
          <a href="#como-funciona" style={{ color: 'var(--txt-secondary)', textDecoration: 'none', fontSize: '0.9rem', fontWeight: 500 }}>Cómo funciona</a>
          <button className="btn btn-ghost btn-sm" onClick={toggleTheme} aria-label="Toggle theme"
            style={{ width: 36, height: 36, padding: 0, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
            {theme === 'dark' ? <Sun size={16} /> : <Moon size={16} />}
          </button>
          <button className="btn btn-primary btn-sm" onClick={() => setView('generator')}>Soy Generador</button>
          <button className="btn btn-accent btn-sm" onClick={() => setView('buyer')}>Soy Comprador</button>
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
  const co2     = (kg * 9.5).toFixed(0)       // kg CO2 equivalent saved
  const energy  = (kg * 14).toFixed(0)         // kWh saved vs virgin aluminium
  const water   = (kg * 1040).toFixed(0)       // liters saved

  return (
    <div className="glass-card animate-fade-up animate-delay-4" style={{ padding: '2rem', maxWidth: 560, margin: '3rem auto 0' }}>
      <p style={{ textAlign: 'center', fontWeight: 700, fontSize: '1.05rem', marginBottom: '1.5rem', color: 'var(--txt-primary)' }}>
        🧮 Calculadora de impacto
      </p>
      <div className="form-group">
        <label className="form-label">Kilogramos de aluminio al mes</label>
        <input type="range" min="50" max="5000" step="50" value={kg}
          onChange={e => setKg(Number(e.target.value))}
          style={{ width: '100%', accentColor: 'var(--clr-primary)', marginBottom: '0.5rem' }} />
        <div style={{ textAlign: 'center', fontSize: '2rem', fontWeight: 800, color: 'var(--clr-primary)', fontFamily: 'var(--font-display)' }}>
          {kg.toLocaleString()} kg
        </div>
      </div>
      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '0.75rem', marginTop: '1rem' }}>
        {[
          { icon: '💰', label: 'Ingresos / mes', value: `S/ ${Number(revenue).toLocaleString()}`, color: 'var(--clr-accent)' },
          { icon: '🌿', label: 'CO₂ evitado', value: `${Number(co2).toLocaleString()} kg`, color: 'hsl(147,60%,40%)' },
          { icon: '⚡', label: 'Energía ahorrada', value: `${Number(energy).toLocaleString()} kWh`, color: 'hsl(45,90%,48%)' },
          { icon: '💧', label: 'Agua conservada', value: `${Number(water).toLocaleString()} L`, color: 'hsl(200,80%,45%)' },
        ].map(({ icon, label, value, color }) => (
          <div key={label} style={{ background: 'var(--bg-surface-2)', borderRadius: 'var(--radius-md)', padding: '1rem', textAlign: 'center' }}>
            <div style={{ fontSize: '1.4rem' }}>{icon}</div>
            <div style={{ fontSize: '1.2rem', fontWeight: 800, color, fontFamily: 'var(--font-display)' }}>{value}</div>
            <div style={{ fontSize: '0.75rem', color: 'var(--txt-muted)', marginTop: '0.2rem' }}>{label}</div>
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
      minHeight: '92vh', display: 'flex', alignItems: 'center',
      background: 'linear-gradient(135deg, hsl(211,80%,12%) 0%, hsl(222,50%,8%) 50%, hsl(147,40%,8%) 100%)',
      position: 'relative', overflow: 'hidden', padding: '4rem 0',
    }}>
      {/* Background orbs */}
      <div style={{
        position: 'absolute', top: '20%', left: '10%', width: 400, height: 400,
        borderRadius: '50%', background: 'radial-gradient(circle, hsla(211,100%,50%,0.12) 0%, transparent 70%)',
        filter: 'blur(40px)', animation: 'float 6s ease-in-out infinite',
      }} />
      <div style={{
        position: 'absolute', bottom: '15%', right: '8%', width: 300, height: 300,
        borderRadius: '50%', background: 'radial-gradient(circle, hsla(147,100%,40%,0.12) 0%, transparent 70%)',
        filter: 'blur(40px)', animation: 'float 8s ease-in-out infinite reverse',
      }} />
      {/* Aluminium texture dots */}
      <div style={{
        position: 'absolute', inset: 0, opacity: 0.03,
        backgroundImage: 'radial-gradient(hsl(210,15%,70%) 1px, transparent 1px)',
        backgroundSize: '32px 32px',
      }} />

      <div className="container" style={{ position: 'relative', textAlign: 'center' }}>
        <div className="animate-fade-up">
          <span className="badge badge-accent" style={{ marginBottom: '1.5rem' }}>
            <Globe size={12} /> Certificación DL 1278 automática
          </span>
        </div>
        <h1 className="animate-fade-up animate-delay-1" style={{
          fontSize: 'clamp(2.5rem, 6vw, 4.5rem)', fontWeight: 900,
          color: 'white', marginBottom: '1.25rem', letterSpacing: '-0.03em',
        }}>
          Monetiza tus{' '}
          <span style={{
            background: 'linear-gradient(135deg, hsl(147,80%,60%), hsl(211,100%,70%))',
            WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent', backgroundClip: 'text',
          }}>residuos de aluminio</span>
        </h1>
        <p className="animate-fade-up animate-delay-2" style={{
          fontSize: 'clamp(1rem, 2.5vw, 1.25rem)', color: 'hsla(220,30%,85%,0.9)',
          maxWidth: 620, margin: '0 auto 2.5rem', lineHeight: 1.7,
        }}>
          Conecta con compradores certificados. Genera reportes ESG automáticos.
          Sin intermediarios, sin complicaciones — solo resultados.
        </p>
        <div className="animate-fade-up animate-delay-3" style={{ display: 'flex', gap: '1rem', justifyContent: 'center', flexWrap: 'wrap' }}>
          <button className="btn btn-accent btn-lg" onClick={() => setView('generator')}
            style={{ gap: '0.6rem' }}>
            <Recycle size={18} /> Soy Generador <ArrowRight size={16} />
          </button>
          <button className="btn btn-glass btn-lg" onClick={() => setView('buyer')}>
            🏭 Soy Comprador
          </button>
        </div>
        <Calculator />
        <div className="animate-fade-up animate-delay-5" style={{ marginTop: '3rem' }}>
          <ChevronDown size={28} style={{ color: 'hsla(220,30%,70%,0.5)', animation: 'float 2s ease-in-out infinite' }} />
        </div>
      </div>
    </section>
  )
}

// ── Features Section ───────────────────────────────────────────────────────────
const FEATURES = [
  { icon: <Zap size={28} />, title: 'Rápido', desc: 'Encuentra compradores en minutos. Vende en días sin búsqueda manual.', color: 'hsl(45,90%,48%)' },
  { icon: <Shield size={28} />, title: 'Certificado DL 1278', desc: 'Certificación automática. Documentación lista para auditoría ambiental.', color: 'var(--clr-primary)' },
  { icon: <BarChart3 size={28} />, title: 'Dashboard en tiempo real', desc: 'Visualiza exactamente cuánto vendes, tu impacto ESG y tus métricas.', color: 'hsl(280,70%,60%)' },
  { icon: <Leaf size={28} />, title: 'Impacto ESG', desc: 'Reportes automáticos para cumplir regulaciones ambientales y DEI.', color: 'var(--clr-accent)' },
  { icon: '💰', title: 'S/ 5.00/kg directo', desc: 'Margen máximo para ti. Sin comisiones ocultas ni intermediarios.', color: 'hsl(147,60%,40%)' },
  { icon: <CheckCircle size={28} />, title: 'Compradores verificados', desc: 'Transacciones documentadas y pago garantizado en cada operación.', color: 'hsl(200,80%,45%)' },
]

function FeaturesSection() {
  return (
    <section className="section" id="features" style={{ background: 'var(--bg-body)' }}>
      <div className="container">
        <div style={{ textAlign: 'center', marginBottom: '3.5rem' }}>
          <span className="badge badge-primary" style={{ marginBottom: '0.75rem' }}>Plataforma</span>
          <h2 style={{ fontSize: 'clamp(1.8rem, 4vw, 2.6rem)' }}>
            ¿Por qué <span className="gradient-text-primary">ALCORE</span>?
          </h2>
          <p style={{ color: 'var(--txt-secondary)', maxWidth: 520, margin: '0.75rem auto 0' }}>
            Construida específicamente para la industria del aluminio reciclado en Perú.
          </p>
        </div>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: '1.25rem' }}>
          {FEATURES.map(({ icon, title, desc, color }, i) => (
            <div key={title} className="glass-card animate-fade-up"
              style={{ animationDelay: `${i * 0.08}s`, padding: '1.75rem', transition: 'all var(--transition-base)', cursor: 'default' }}
              onMouseEnter={e => { e.currentTarget.style.transform = 'translateY(-6px)'; e.currentTarget.style.boxShadow = 'var(--shadow-lg)' }}
              onMouseLeave={e => { e.currentTarget.style.transform = 'translateY(0)'; e.currentTarget.style.boxShadow = 'var(--shadow-md)' }}>
              <div style={{ color, marginBottom: '1rem', fontSize: typeof icon === 'string' ? '1.75rem' : undefined }}>{icon}</div>
              <h3 style={{ fontFamily: 'var(--font-display)', fontSize: '1.1rem', marginBottom: '0.5rem' }}>{title}</h3>
              <p style={{ color: 'var(--txt-secondary)', fontSize: '0.9rem', lineHeight: 1.7 }}>{desc}</p>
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
    <section className="section" id="como-funciona" style={{ background: 'var(--bg-surface)' }}>
      <div className="container">
        <div style={{ textAlign: 'center', marginBottom: '3.5rem' }}>
          <span className="badge badge-accent" style={{ marginBottom: '0.75rem' }}>Proceso</span>
          <h2 style={{ fontSize: 'clamp(1.8rem, 4vw, 2.6rem)' }}>Cómo funciona</h2>
        </div>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))', gap: '1.5rem' }}>
          {STEPS.map(({ n, title, desc }, i) => (
            <div key={n} className="animate-fade-up" style={{ animationDelay: `${i * 0.1}s`, textAlign: 'center' }}>
              <div style={{
                width: 64, height: 64, borderRadius: '50%', margin: '0 auto 1.25rem',
                background: 'linear-gradient(135deg, var(--clr-primary-light), var(--clr-primary-dark))',
                display: 'flex', alignItems: 'center', justifyContent: 'center',
                boxShadow: 'var(--shadow-glow-primary)',
              }}>
                <span style={{ fontFamily: 'var(--font-display)', fontWeight: 800, color: 'white', fontSize: '1.1rem' }}>{n}</span>
              </div>
              <h3 style={{ marginBottom: '0.5rem', fontSize: '1.1rem' }}>{title}</h3>
              <p style={{ color: 'var(--txt-secondary)', fontSize: '0.9rem', lineHeight: 1.7 }}>{desc}</p>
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
      padding: '4rem 0',
      background: 'linear-gradient(135deg, hsl(211,80%,12%) 0%, hsl(147,50%,10%) 100%)',
    }}>
      <div className="container">
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: '1.5rem' }}>
          {items.map(({ label, value }, i) => (
            <div key={label} className="animate-fade-up" style={{ animationDelay: `${i * 0.1}s`, textAlign: 'center' }}>
              <div style={{
                fontFamily: 'var(--font-display)', fontSize: 'clamp(1.8rem, 4vw, 2.5rem)',
                fontWeight: 900, color: 'hsl(147,80%,65%)', marginBottom: '0.4rem',
              }}>{value}</div>
              <p style={{ color: 'hsla(220,30%,80%,0.75)', fontSize: '0.85rem' }}>{label}</p>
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
        <div style={{ textAlign: 'center', marginBottom: '3rem' }}>
          <h2 style={{ fontSize: 'clamp(1.8rem, 4vw, 2.6rem)' }}>Para todos en el ecosistema</h2>
        </div>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(320px, 1fr))', gap: '1.5rem' }}>
          {[
            {
              icon: '👷', title: 'Para Generadores', subtitle: 'Convierte residuo en ingresos reales',
              items: ['Vende latas, perfiles, recortes y chatarra', 'Ingresos: S/ 3,000–5,000 / año', 'Certificación DL 1278 automática', 'Dashboard de ventas en tiempo real', 'Reportes ESG para tu empresa'],
              cta: 'Empezar como Generador', color: 'var(--clr-primary)', action: () => setView('generator'),
            },
            {
              icon: '🏭', title: 'Para Compradores', subtitle: 'Acceso a proveedores verificados',
              items: ['Catálogo centralizado de oferta', 'Proveedores verificados con DL 1278', 'Historial de volumen transparente', 'Precio competitivo directo al productor', 'Documentación lista para auditoría'],
              cta: 'Entrar al Marketplace', color: 'var(--clr-accent)', action: () => setView('buyer'),
            },
          ].map(({ icon, title, subtitle, items, cta, color, action }) => (
            <div key={title} className="glass-card" style={{ padding: '2rem', borderTop: `3px solid ${color}` }}>
              <div style={{ fontSize: '2.5rem', marginBottom: '0.75rem' }}>{icon}</div>
              <h3 style={{ fontFamily: 'var(--font-display)', fontSize: '1.3rem', marginBottom: '0.35rem', color }}>{title}</h3>
              <p style={{ color: 'var(--txt-secondary)', fontWeight: 600, marginBottom: '1.25rem', fontSize: '0.9rem' }}>{subtitle}</p>
              <ul style={{ listStyle: 'none', marginBottom: '1.75rem' }}>
                {items.map(item => (
                  <li key={item} style={{ padding: '0.4rem 0', paddingLeft: '1.5rem', position: 'relative', fontSize: '0.9rem', color: 'var(--txt-secondary)' }}>
                    <CheckCircle size={14} style={{ position: 'absolute', left: 0, top: '50%', transform: 'translateY(-50%)', color }} />
                    {item}
                  </li>
                ))}
              </ul>
              <button className="btn btn-lg" onClick={action}
                style={{ width: '100%', background: `linear-gradient(135deg, ${color}cc, ${color})`, color: 'white', justifyContent: 'center' }}>
                {cta} <ArrowRight size={16} />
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
    <footer style={{ background: 'var(--bg-surface)', borderTop: '1px solid var(--border-color)', padding: '2.5rem 0' }}>
      <div className="container" style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', flexWrap: 'wrap', gap: '1rem' }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
          <Recycle size={18} style={{ color: 'var(--clr-accent)' }} />
          <span style={{ fontFamily: 'var(--font-display)', fontWeight: 700 }}>ALCORE</span>
        </div>
        <p style={{ color: 'var(--txt-muted)', fontSize: '0.85rem' }}>© 2026 ALCORE — Residuos que valen | Ambiente que importa</p>
        <div className="badge badge-aluminium">DL 1278 Certified Platform</div>
      </div>
    </footer>
  )
}

// ── Page ───────────────────────────────────────────────────────────────────────
export default function LandingPage({ theme, toggleTheme, setView }) {
  return (
    <>
      <Navbar theme={theme} toggleTheme={toggleTheme} setView={setView} />
      <Hero setView={setView} />
      <FeaturesSection />
      <HowItWorks />
      <Stats />
      <ValueProp setView={setView} />
      <Footer />
    </>
  )
}
