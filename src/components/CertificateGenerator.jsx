import { useRef } from 'react'
import { ArrowLeft, Printer, CheckCircle, Recycle, Leaf, Zap, Droplets } from 'lucide-react'

// ── QR Code SVG (decorative) ──────────────────────────────────────────────────
function QRCode({ value }) {
  const cells = []
  const seed  = value.split('').reduce((s, c) => s + c.charCodeAt(0), 0)
  const rand  = (i) => ((seed * (i + 1) * 2654435761) >>> 0) % 2 === 0

  for (let r = 0; r < 10; r++) {
    for (let c = 0; c < 10; c++) {
      const isCorner = (r < 3 && c < 3) || (r < 3 && c > 6) || (r > 6 && c < 3)
      const filled = isCorner || rand(r * 10 + c)
      cells.push({ r, c, filled })
    }
  }
  return (
    <svg width={72} height={72} viewBox="0 0 10 10" style={{ imageRendering: 'pixelated' }}>
      {cells.map(({ r, c, filled }) => filled && (
        <rect key={`${r}-${c}`} x={c} y={r} width={1} height={1} fill="#1a1a2e" />
      ))}
      <rect x={0} y={0} width={3} height={3} fill="none" stroke="#1a1a2e" strokeWidth={0.25} />
      <rect x={0.5} y={0.5} width={2} height={2} fill="none" stroke="#1a1a2e" strokeWidth={0.25} />
      <rect x={7} y={0} width={3} height={3} fill="none" stroke="#1a1a2e" strokeWidth={0.25} />
      <rect x={7.5} y={0.5} width={2} height={2} fill="none" stroke="#1a1a2e" strokeWidth={0.25} />
      <rect x={0} y={7} width={3} height={3} fill="none" stroke="#1a1a2e" strokeWidth={0.25} />
      <rect x={0.5} y={7.5} width={2} height={2} fill="none" stroke="#1a1a2e" strokeWidth={0.25} />
    </svg>
  )
}

// ── Certificate ───────────────────────────────────────────────────────────────
export default function CertificateGenerator({ setView, certData }) {
  const printRef = useRef(null)

  const handlePrint = () => {
    const content = printRef.current
    const win = window.open('', '_blank', 'width=900,height=700')
    win.document.write(`
      <html>
        <head>
          <title>Certificado DL 1278 – ALCORE</title>
          <link href="https://fonts.googleapis.com/css2?family=Inter:wght@300;400;500;600;700;800;900&family=Space+Grotesk:wght@400;500;600;700&display=swap" rel="stylesheet" />
          <style>
            body { margin: 0; font-family: 'Inter', sans-serif; background: white; color: #1a1a2e; }
            @media print { @page { margin: 0.5in; } }
          </style>
        </head>
        <body onload="window.print()">
          ${content.innerHTML}
        </body>
      </html>
    `)
    win.document.close()
  }

  if (!certData) {
    return (
      <div style={{ minHeight: '100vh', display: 'flex', alignItems: 'center', justifyContent: 'center', background: 'var(--bg-body)', flexDirection: 'column', gap: '0.85rem' }}>
        <p style={{ color: 'var(--txt-secondary)', fontSize: '0.9rem' }}>No hay datos de certificado disponibles.</p>
        <button className="btn btn-primary" onClick={() => setView('generator')}><ArrowLeft size={15} /> Volver al Dashboard</button>
      </div>
    )
  }

  const { lot, tx } = certData
  const certId    = `ALCORE-${String(lot.id).padStart(6, '0')}-${new Date().getFullYear()}`
  const issueDate = tx?.date || new Date().toISOString().slice(0, 10)
  const weight    = lot.kg
  const totalVal  = tx?.total || (lot.kg * (lot.price || 5)).toFixed(2)
  const co2       = (weight * 9.5).toFixed(1)
  const energy    = (weight * 14).toFixed(0)
  const water     = ((weight * 1040) / 1000).toFixed(1)

  return (
    <div style={{ minHeight: '100vh', background: 'var(--bg-body)', padding: '1.5rem 1rem' }}>
      {/* Control Bar */}
      <div className="topbar" style={{ marginBottom: '1.75rem' }}>
        <div className="container topbar-inner">
          <div style={{ display: 'flex', alignItems: 'center', gap: '0.85rem' }}>
            <button className="btn btn-ghost btn-sm" onClick={() => setView('generator')}><ArrowLeft size={15} /> Volver</button>
            <div className="logo">
              <div className="logo-icon">
                <Recycle size={13} color="white" />
              </div>
              <span className="logo-text">AL<span>CORE</span></span>
            </div>
            <span className="badge badge-accent">Certificado DL 1278</span>
          </div>
          <button className="btn btn-primary btn-sm" onClick={handlePrint}>
            <Printer size={14} /> Imprimir / PDF
          </button>
        </div>
      </div>

      {/* Certificate Document */}
      <div className="container" style={{ maxWidth: 720 }}>
        <div ref={printRef}>
          <div style={{
            background: 'white', color: '#1a1a2e',
            maxWidth: 680, margin: '0 auto', padding: '3rem 2.5rem',
            border: '1px solid #e2e8f0', borderRadius: 'var(--radius-lg)',
            position: 'relative', overflow: 'hidden',
          }}>
            {/* Watermark */}
            <div style={{
              position: 'absolute', top: '50%', left: '50%',
              transform: 'translate(-50%, -50%) rotate(-30deg)',
              fontSize: '4.5rem', fontWeight: 800, color: 'rgba(0,153,70,0.03)',
              whiteSpace: 'nowrap', userSelect: 'none', pointerEvents: 'none',
              fontFamily: 'Space Grotesk, sans-serif',
            }}>VÁLIDO DL 1278</div>

            {/* Header band */}
            <div style={{ background: 'linear-gradient(135deg, hsl(220, 72%, 40%), hsl(220, 72%, 33%))', borderRadius: 'var(--radius-md)', padding: '1.25rem 1.5rem', marginBottom: '1.75rem', color: 'white', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
              <div>
                <div style={{ fontSize: '0.65rem', letterSpacing: '0.08em', opacity: 0.7, marginBottom: '0.15rem', textTransform: 'uppercase' }}>Certificado oficial de disposición final</div>
                <div style={{ fontFamily: 'Space Grotesk, sans-serif', fontSize: '1.4rem', fontWeight: 700, letterSpacing: '-0.02em' }}>ALCORE</div>
                <div style={{ fontSize: '0.7rem', opacity: 0.8, marginTop: '0.1rem' }}>Marketplace de Residuos de Aluminio — Perú</div>
              </div>
              <div style={{ textAlign: 'right' }}>
                <QRCode value={certId} />
                <div style={{ fontSize: '0.55rem', opacity: 0.65, marginTop: '0.2rem' }}>{certId}</div>
              </div>
            </div>

            {/* Compliance badge */}
            <div style={{ display: 'flex', alignItems: 'center', gap: '0.65rem', marginBottom: '1.75rem', padding: '0.65rem 0.85rem', background: '#f0fdf4', borderLeft: '3px solid #009946', borderRadius: '0 var(--radius-sm) var(--radius-sm) 0' }}>
              <CheckCircle size={18} style={{ color: '#009946', flexShrink: 0 }} />
              <div>
                <div style={{ fontWeight: 700, fontSize: '0.82rem', color: '#1a1a2e' }}>Cumplimiento verificado — Ley N° 1278, DL Gestión Integral de Residuos Sólidos</div>
                <div style={{ fontSize: '0.72rem', color: '#4a5568', lineHeight: 1.5 }}>Los residuos descritos en este documento fueron dispuestos conforme a la normativa ambiental peruana vigente.</div>
              </div>
            </div>

            {/* Main fields */}
            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1rem', marginBottom: '1.75rem' }}>
              {[
                { label: 'N° Certificado', value: certId },
                { label: 'Fecha de Emisión', value: issueDate },
                { label: 'Empresa Generadora', value: lot.generator },
                { label: 'Empresa Compradora', value: tx?.buyer || '—' },
                { label: 'Tipo de Residuo', value: lot.type },
                { label: 'Ubicación', value: lot.location || '—' },
                { label: 'Peso Neto', value: `${weight.toLocaleString()} kg` },
                { label: 'Valor de Transacción', value: `S/ ${Number(totalVal).toLocaleString('es-PE', { minimumFractionDigits: 2 })}` },
              ].map(({ label, value }) => (
                <div key={label} style={{ borderBottom: '1px solid #e2e8f0', paddingBottom: '0.65rem' }}>
                  <div style={{ fontSize: '0.63rem', fontWeight: 700, textTransform: 'uppercase', letterSpacing: '0.06em', color: '#718096', marginBottom: '0.15rem' }}>{label}</div>
                  <div style={{ fontWeight: 600, color: '#1a1a2e', fontSize: '0.88rem' }}>{value}</div>
                </div>
              ))}
            </div>

            {/* ESG Impact */}
            <div style={{ background: '#f7fafc', borderRadius: 'var(--radius-md)', padding: '1.1rem', marginBottom: '1.75rem' }}>
              <div style={{ fontWeight: 700, fontSize: '0.8rem', color: '#2d3748', marginBottom: '0.75rem', display: 'flex', alignItems: 'center', gap: '0.35rem' }}>
                <Recycle size={13} style={{ color: '#009946' }} /> Impacto Ambiental ESG Generado
              </div>
              <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr 1fr', gap: '0.6rem' }}>
                {[
                  { Icon: Leaf, label: 'CO₂ Evitado', value: `${co2} kg eq.`, color: '#009946' },
                  { Icon: Zap, label: 'Energía Ahorrada', value: `${Number(energy).toLocaleString()} kWh`, color: '#d69e2e' },
                  { Icon: Droplets, label: 'Agua Conservada', value: `${water} m³`, color: '#3182ce' },
                ].map(({ Icon, label, value, color }) => (
                  <div key={label} style={{ textAlign: 'center', background: 'white', borderRadius: 'var(--radius-sm)', padding: '0.65rem', border: '1px solid #e2e8f0' }}>
                    <Icon size={18} style={{ color, marginBottom: '0.25rem' }} />
                    <div style={{ fontWeight: 700, fontSize: '0.88rem', color }}>{value}</div>
                    <div style={{ fontSize: '0.63rem', color: '#718096', marginTop: '0.1rem' }}>{label}</div>
                  </div>
                ))}
              </div>
            </div>

            {/* Signatures */}
            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr 1fr', gap: '1.25rem', marginBottom: '1.75rem' }}>
              {['Empresa Generadora', 'ALCORE Platform', 'Auditor DL 1278'].map(role => (
                <div key={role} style={{ textAlign: 'center' }}>
                  <div style={{ borderBottom: '2px solid #cbd5e0', marginBottom: '0.35rem', height: 36 }} />
                  <div style={{ fontSize: '0.68rem', color: '#718096', fontWeight: 600 }}>{role}</div>
                </div>
              ))}
            </div>

            {/* Footer */}
            <div style={{ textAlign: 'center', fontSize: '0.65rem', color: '#a0aec0', borderTop: '1px solid #e2e8f0', paddingTop: '0.85rem', lineHeight: 1.7 }}>
              Este certificado fue generado digitalmente por la plataforma ALCORE.<br />
              Válido conforme al Decreto Legislativo N° 1278 — Ley de Gestión Integral de Residuos Sólidos del Perú.<br />
              Para verificar autenticidad: <strong>alcore.pe/verificar/{certId}</strong>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
