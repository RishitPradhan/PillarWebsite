export default function FeaturesChess() {
  return (
    <section id="services" style={{ padding: '100px 32px', background: '#000', position: 'relative', zIndex: 10 }}>
      {/* Header */}
      <div style={{ textAlign: 'center', marginBottom: '64px' }}>
        <div className="liquid-glass" style={{ display: 'inline-block', borderRadius: '9999px', padding: '6px 16px', fontSize: '12px', fontWeight: 500, color: '#fff', fontFamily: 'var(--font-body)', marginBottom: '24px' }}>
          Capabilities
        </div>
        <h2 style={{ fontSize: 'clamp(2.2rem, 5vw, 3.8rem)', fontFamily: 'var(--font-heading)', fontStyle: 'italic', color: '#fff', letterSpacing: '-1px', lineHeight: 0.9 }}>
          Pro features. Zero complexity.
        </h2>
      </div>

      {/* Row 1: Text Left, Image Right */}
      <div style={{ display: 'flex', flexWrap: 'wrap', alignItems: 'center', gap: '48px', marginBottom: '80px', maxWidth: '1100px', marginLeft: 'auto', marginRight: 'auto' }}>
        <div style={{ flex: '1 1 380px', display: 'flex', flexDirection: 'column', gap: '24px' }}>
          <h3 style={{ fontSize: 'clamp(1.5rem, 3vw, 2.2rem)', fontFamily: 'var(--font-heading)', fontStyle: 'italic', color: '#fff', letterSpacing: '-0.5px', lineHeight: 0.95 }}>
            Designed to convert. Built to perform.
          </h3>
          <p style={{ color: 'rgba(255,255,255,0.6)', fontFamily: 'var(--font-body)', fontWeight: 300, fontSize: '15px', lineHeight: 1.7, maxWidth: '420px' }}>
            Every pixel is intentional. Our AI studies what works across thousands of top sites—then builds yours to outperform them all.
          </p>
          <button className="liquid-glass-strong" style={{ borderRadius: '9999px', padding: '12px 24px', fontSize: '14px', fontWeight: 500, color: '#fff', fontFamily: 'var(--font-body)', cursor: 'pointer', border: 'none', alignSelf: 'flex-start' }}>
            Learn more
          </button>
        </div>
        <div style={{ flex: '1 1 380px' }}>
          <div className="liquid-glass" style={{ borderRadius: '16px', overflow: 'hidden', aspectRatio: '16/9' }}>
            <img src="/images/ai_design_engine.png" alt="AI Design Engine" style={{ width: '100%', height: '100%', objectFit: 'cover', display: 'block' }} />
          </div>
        </div>
      </div>

      {/* Row 2: Image Left, Text Right */}
      <div style={{ display: 'flex', flexWrap: 'wrap-reverse', alignItems: 'center', gap: '64px', maxWidth: '1100px', marginLeft: 'auto', marginRight: 'auto' }}>
        <div style={{ flex: '1 1 380px' }}>
          <div className="liquid-glass" style={{ borderRadius: '16px', overflow: 'hidden', aspectRatio: '16/9' }}>
            <img src="/images/auto_optimize.png" alt="Auto-Optimize" style={{ width: '100%', height: '100%', objectFit: 'cover', display: 'block' }} />
          </div>
        </div>
        <div style={{ flex: '1 1 380px', display: 'flex', flexDirection: 'column', gap: '24px' }}>
          <h3 style={{ fontSize: 'clamp(1.5rem, 3vw, 2.2rem)', fontFamily: 'var(--font-heading)', fontStyle: 'italic', color: '#fff', letterSpacing: '-0.5px', lineHeight: 0.95 }}>
            It gets smarter. Automatically.
          </h3>
          <p style={{ color: 'rgba(255,255,255,0.6)', fontFamily: 'var(--font-body)', fontWeight: 300, fontSize: '15px', lineHeight: 1.7, maxWidth: '420px' }}>
            Your site evolves on its own. AI monitors every click, scroll, and conversion—then optimizes in real time. No manual updates. Ever.
          </p>
          <button className="liquid-glass-strong" style={{ borderRadius: '9999px', padding: '12px 24px', fontSize: '14px', fontWeight: 500, color: '#fff', fontFamily: 'var(--font-body)', cursor: 'pointer', border: 'none', alignSelf: 'flex-start' }}>
            See how it works
          </button>
        </div>
      </div>
    </section>
  )
}
