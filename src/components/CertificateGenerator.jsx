import { useRef } from 'react'
import { ArrowLeft, Printer, CheckCircle, Recycle } from 'lucide-react'

// ── QR Code SVG (decorative) ──────────────────────────────────────────────────
function QRCode({ value }) {
  // Simple visual QR-like pattern using SVG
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
    <svg width={80} height={80} viewBox="0 0 10 10" style={{ imageRendering: 'pixelated' }}>
      {cells.map(({ r, c, filled }) => filled && (
        <rect key={`${r}-${c}`} x={c} y={r} width={1} height={1} fill="#1a1a2e" />
      ))}
      {/* Corner squares */}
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
      <div style={{ minHeight: '100vh', display: 'flex', alignItems: 'center', justifyContent: 'center', background: 'var(--bg-body)', flexDirection: 'column', gap: '1rem' }}>
        <p style={{ color: 'var(--txt-secondary)' }}>No hay datos de certificado disponibles.</p>
        <button className="btn btn-primary" onClick={() => setView('generator')}><ArrowLeft size={16} /> Volver al Dashboard</button>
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

  const certStyle = {
    background: 'white', color: '#1a1a2e',
    maxWidth: 720, margin: '0 auto', padding: '3.5rem 3rem',
    border: '2px solid #e2e8f0', borderRadius: 12,
    position: 'relative', overflow: 'hidden',
  }

  return (
    <div style={{ minHeight: '100vh', background: 'var(--bg-body)', padding: '2rem 1rem' }}>
      {/* Control Bar */}
      <div style={{
        background: 'var(--bg-glass)', backdropFilter: 'blur(20px)',
        borderBottom: '1px solid var(--border-glass)', padding: '0.85rem 0',
        position: 'sticky', top: 0, zIndex: 100, marginBottom: '2rem',
      }}>
        <div className="container" style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}>
            <button className="btn btn-ghost btn-sm" onClick={() => setView('generator')}><ArrowLeft size={16} /> Volver</button>
            <span style={{ fontFamily: 'var(--font-display)', fontWeight: 700 }}>
              <span className="gradient-text-primary">AL</span><span className="gradient-text-accent">CORE</span>
            </span>
            <span className="badge badge-accent">📄 Certificado DL 1278</span>
          </div>
          <button className="btn btn-primary" onClick={handlePrint}>
            <Printer size={16} /> Imprimir / Guardar PDF
          </button>
        </div>
      </div>

      {/* Certificate Document */}
      <div className="container" style={{ maxWidth: 760 }}>
        <div ref={printRef}>
          <div style={certStyle}>
            {/* Watermark */}
            <div style={{
              position: 'absolute', top: '50%', left: '50%',
              transform: 'translate(-50%, -50%) rotate(-30deg)',
              fontSize: '5rem', fontWeight: 900, color: 'rgba(0,153,70,0.04)',
              whiteSpace: 'nowrap', userSelect: 'none', pointerEvents: 'none',
              fontFamily: 'Space Grotesk, sans-serif',
            }}>VÁLIDO DL 1278</div>

            {/* Header band */}
            <div style={{ background: 'linear-gradient(135deg, #0066CC, #005BA3)', borderRadius: 8, padding: '1.5rem 2rem', marginBottom: '2rem', color: 'white', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
              <div>
                <div style={{ fontSize: '0.7rem', letterSpacing: '0.1em', opacity: 0.75, marginBottom: '0.2rem' }}>CERTIFICADO OFICIAL DE DISPOSICIÓN FINAL</div>
                <div style={{ fontFamily: 'Space Grotesk, sans-serif', fontSize: '1.6rem', fontWeight: 800, letterSpacing: '-0.02em' }}>ALCORE</div>
                <div style={{ fontSize: '0.75rem', opacity: 0.85, marginTop: '0.1rem' }}>Marketplace de Residuos de Aluminio — Perú</div>
              </div>
              <div style={{ textAlign: 'right' }}>
                <QRCode value={certId} />
                <div style={{ fontSize: '0.6rem', opacity: 0.7, marginTop: '0.25rem' }}>{certId}</div>
              </div>
            </div>

            {/* Compliance badge */}
            <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem', marginBottom: '2rem', padding: '0.75rem 1rem', background: '#f0fdf4', borderLeft: '4px solid #009946', borderRadius: '0 8px 8px 0' }}>
              <CheckCircle size={20} style={{ color: '#009946', flexShrink: 0 }} />
              <div>
                <div style={{ fontWeight: 700, fontSize: '0.9rem', color: '#1a1a2e' }}>Cumplimiento verificado — Ley N° 1278, DL Gestión Integral de Residuos Sólidos</div>
                <div style={{ fontSize: '0.78rem', color: '#4a5568' }}>Los residuos descritos en este documento fueron dispuestos conforme a la normativa ambiental peruana vigente.</div>
              </div>
            </div>

            {/* Main fields */}
            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1.25rem', marginBottom: '2rem' }}>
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
                <div key={label} style={{ borderBottom: '1px solid #e2e8f0', paddingBottom: '0.75rem' }}>
                  <div style={{ fontSize: '0.68rem', fontWeight: 700, textTransform: 'uppercase', letterSpacing: '0.07em', color: '#718096', marginBottom: '0.2rem' }}>{label}</div>
                  <div style={{ fontWeight: 600, color: '#1a1a2e', fontSize: '0.95rem' }}>{value}</div>
                </div>
              ))}
            </div>

            {/* ESG Impact */}
            <div style={{ background: '#f7fafc', borderRadius: 8, padding: '1.25rem', marginBottom: '2rem' }}>
              <div style={{ fontWeight: 700, fontSize: '0.85rem', color: '#2d3748', marginBottom: '0.9rem', display: 'flex', alignItems: 'center', gap: '0.4rem' }}>
                <Recycle size={14} style={{ color: '#009946' }} /> Impacto Ambiental ESG Generado
              </div>
              <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr 1fr', gap: '0.75rem' }}>
                {[
                  { icon: '🌿', label: 'CO₂ Evitado', value: `${co2} kg eq.` },
                  { icon: '⚡', label: 'Energía Ahorrada', value: `${Number(energy).toLocaleString()} kWh` },
                  { icon: '💧', label: 'Agua Conservada', value: `${water} m³` },
                ].map(({ icon, label, value }) => (
                  <div key={label} style={{ textAlign: 'center', background: 'white', borderRadius: 6, padding: '0.75rem', border: '1px solid #e2e8f0' }}>
                    <div style={{ fontSize: '1.25rem' }}>{icon}</div>
                    <div style={{ fontWeight: 800, fontSize: '0.95rem', color: '#009946' }}>{value}</div>
                    <div style={{ fontSize: '0.68rem', color: '#718096' }}>{label}</div>
                  </div>
                ))}
              </div>
            </div>

            {/* Signatures */}
            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr 1fr', gap: '1.5rem', marginBottom: '2rem' }}>
              {['Empresa Generadora', 'ALCORE Platform', 'Auditor DL 1278'].map(role => (
                <div key={role} style={{ textAlign: 'center' }}>
                  <div style={{ borderBottom: '2px solid #cbd5e0', marginBottom: '0.4rem', height: 40 }} />
                  <div style={{ fontSize: '0.72rem', color: '#718096', fontWeight: 600 }}>{role}</div>
                </div>
              ))}
            </div>

            {/* Footer */}
            <div style={{ textAlign: 'center', fontSize: '0.7rem', color: '#a0aec0', borderTop: '1px solid #e2e8f0', paddingTop: '1rem' }}>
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
