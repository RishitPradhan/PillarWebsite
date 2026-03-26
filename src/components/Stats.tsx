import HlsVideo from './HlsVideo'

const stats = [
  { value: '200+', label: 'Sites launched' },
  { value: '98%', label: 'Client satisfaction' },
  { value: '3.2x', label: 'More conversions' },
  { value: '5 days', label: 'Average delivery' },
]

export default function Stats() {
  return (
    <section style={{ position: 'relative', width: '100%', overflow: 'hidden', background: '#000', zIndex: 10 }}>
      {/* Background HLS Video — contained in wrapper */}
      <div style={{ position: 'absolute', inset: 0, overflow: 'hidden' }}>
        <HlsVideo
          src="https://stream.mux.com/NcU3HlHeF7CUL86azTTzpy3Tlb00d6iF3BmCdFslMJYM.m3u8"
          className=""
          style={{ position: 'absolute', inset: 0, width: '100%', height: '100%', objectFit: 'cover', filter: 'saturate(0.3) brightness(0.5)' }}
        />
      </div>

      {/* Top fade */}
      <div style={{ position: 'absolute', top: 0, left: 0, right: 0, height: '250px', background: 'linear-gradient(to bottom, black, transparent)', zIndex: 2 }} />

      {/* Bottom fade */}
      <div style={{ position: 'absolute', bottom: 0, left: 0, right: 0, height: '250px', background: 'linear-gradient(to top, black, transparent)', zIndex: 2 }} />

      {/* Left edge fade */}
      <div style={{ position: 'absolute', top: 0, bottom: 0, left: 0, width: '120px', background: 'linear-gradient(to right, black, transparent)', zIndex: 2 }} />

      {/* Right edge fade */}
      <div style={{ position: 'absolute', top: 0, bottom: 0, right: 0, width: '120px', background: 'linear-gradient(to left, black, transparent)', zIndex: 2 }} />

      {/* Content */}
      <div style={{ position: 'relative', zIndex: 10, maxWidth: '1000px', margin: '0 auto', padding: '120px 32px' }}>
        <div className="liquid-glass" style={{ borderRadius: '24px', padding: '64px 48px' }}>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(150px, 1fr))', gap: '48px', textAlign: 'center' }}>
            {stats.map((stat) => (
              <div key={stat.label}>
                <div style={{ fontSize: 'clamp(2rem, 4vw, 3.5rem)', fontFamily: 'var(--font-heading)', fontStyle: 'italic', color: '#fff' }}>
                  {stat.value}
                </div>
                <div style={{ color: 'rgba(255,255,255,0.6)', fontFamily: 'var(--font-body)', fontWeight: 300, fontSize: '13px', marginTop: '12px' }}>
                  {stat.label}
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
