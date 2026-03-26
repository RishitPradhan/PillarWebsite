const testimonials = [
  {
    quote:
      'A complete rebuild in five days. We were stunned. The design was more polished than anything our in-house team had produced in months.',
    name: 'Sarah Chen',
    role: 'CEO, Luminary',
  },
  {
    quote:
      'Conversions up 4x in the first month. The AI didn\'t just make it look better—it made it work better. Period.',
    name: 'Marcus Webb',
    role: 'Head of Growth, Arcline',
  },
  {
    quote:
      'They didn\'t just design our site—they understood our brand at a level that felt almost uncanny. Every interaction, every transition, perfect.',
    name: 'Elena Voss',
    role: 'Brand Director, Helix',
  },
]

export default function Testimonials() {
  return (
    <section style={{ padding: '100px 32px', background: '#000', position: 'relative', zIndex: 10 }}>
      {/* Header */}
      <div style={{ textAlign: 'center', marginBottom: '56px' }}>
        <div className="liquid-glass" style={{ display: 'inline-block', borderRadius: '9999px', padding: '6px 16px', fontSize: '12px', fontWeight: 500, color: '#fff', fontFamily: 'var(--font-body)', marginBottom: '24px' }}>
          What They Say
        </div>
        <h2 style={{ fontSize: 'clamp(2.2rem, 5vw, 3.8rem)', fontFamily: 'var(--font-heading)', fontStyle: 'italic', color: '#fff', letterSpacing: '-1px', lineHeight: 0.9 }}>
          Don't take our word for it.
        </h2>
      </div>

      {/* Grid */}
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))', gap: '24px', maxWidth: '1100px', margin: '0 auto' }}>
        {testimonials.map((t) => (
          <div key={t.name} className="liquid-glass" style={{ borderRadius: '16px', padding: '40px', display: 'flex', flexDirection: 'column' }}>
            <p style={{ color: 'rgba(255,255,255,0.8)', fontFamily: 'var(--font-body)', fontWeight: 300, fontSize: '15px', fontStyle: 'italic', lineHeight: 1.7, marginBottom: '32px', flex: 1 }}>
              &ldquo;{t.quote}&rdquo;
            </p>
            <div>
              <p style={{ color: '#fff', fontFamily: 'var(--font-body)', fontWeight: 500, fontSize: '14px' }}>
                {t.name}
              </p>
              <p style={{ color: 'rgba(255,255,255,0.5)', fontFamily: 'var(--font-body)', fontWeight: 300, fontSize: '12px', marginTop: '4px' }}>
                {t.role}
              </p>
            </div>
          </div>
        ))}
      </div>
    </section>
  )
}
