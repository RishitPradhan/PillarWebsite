import HlsVideo from './HlsVideo'

export default function CtaFooter() {
  return (
    <section style={{ position: 'relative', width: '100%', overflow: 'hidden', background: '#000', zIndex: 10 }}>
      {/* Background HLS Video — contained */}
      <div style={{ position: 'absolute', inset: 0, overflow: 'hidden' }}>
        <HlsVideo
          src="https://stream.mux.com/8wrHPCX2dC3msyYU9ObwqNdm00u3ViXvOSHUMRYSEe5Q.m3u8"
          className=""
          style={{ position: 'absolute', inset: 0, width: '100%', height: '100%', objectFit: 'cover', opacity: 0.55 }}
        />
      </div>

      {/* Top fade */}
      <div style={{ position: 'absolute', top: 0, left: 0, right: 0, height: '250px', background: 'linear-gradient(to bottom, black, transparent)', zIndex: 2 }} />

      {/* Bottom fade */}
      <div style={{ position: 'absolute', bottom: 0, left: 0, right: 0, height: '200px', background: 'linear-gradient(to top, black, transparent)', zIndex: 2 }} />

      {/* Left edge fade */}
      <div style={{ position: 'absolute', top: 0, bottom: 0, left: 0, width: '120px', background: 'linear-gradient(to right, black, transparent)', zIndex: 2 }} />

      {/* Right edge fade */}
      <div style={{ position: 'absolute', top: 0, bottom: 0, right: 0, width: '120px', background: 'linear-gradient(to left, black, transparent)', zIndex: 2 }} />

      {/* Content */}
      <div style={{ position: 'relative', zIndex: 10, display: 'flex', flexDirection: 'column', alignItems: 'center', textAlign: 'center', maxWidth: '800px', margin: '0 auto', padding: '140px 32px 80px' }}>
        <h2 style={{ fontSize: 'clamp(2.5rem, 5vw, 4.2rem)', fontFamily: 'var(--font-heading)', fontStyle: 'italic', color: '#fff', letterSpacing: '-1px', lineHeight: 0.9 }}>
          Your next website starts here.
        </h2>
        <p style={{ marginTop: '32px', color: 'rgba(255,255,255,0.6)', fontFamily: 'var(--font-body)', fontWeight: 300, fontSize: '15px', maxWidth: '440px', lineHeight: 1.7 }}>
          Book a free strategy call. See what AI‑powered design can do.
        </p>
        <div style={{ display: 'flex', alignItems: 'center', gap: '20px', marginTop: '48px' }}>
          <button className="liquid-glass-strong" style={{ borderRadius: '9999px', padding: '14px 28px', fontSize: '14px', fontWeight: 500, color: '#fff', fontFamily: 'var(--font-body)', cursor: 'pointer', border: 'none' }}>
            Book a Call
          </button>
          <button style={{ background: '#fff', color: '#000', borderRadius: '9999px', padding: '14px 28px', fontSize: '14px', fontWeight: 500, fontFamily: 'var(--font-body)', cursor: 'pointer', border: 'none' }}>
            View Pricing
          </button>
        </div>

        {/* Footer */}
        <footer style={{ marginTop: '100px', paddingTop: '32px', borderTop: '1px solid rgba(255,255,255,0.1)', width: '100%', display: 'flex', flexWrap: 'wrap', alignItems: 'center', justifyContent: 'space-between', gap: '16px' }}>
          <p style={{ color: 'rgba(255,255,255,0.4)', fontSize: '12px', fontFamily: 'var(--font-body)' }}>
            © 2026 Studio
          </p>
          <div style={{ display: 'flex', alignItems: 'center', gap: '32px' }}>
            {['Privacy', 'Terms', 'Contact'].map((link) => (
              <a key={link} href="#" style={{ color: 'rgba(255,255,255,0.4)', fontSize: '12px', fontFamily: 'var(--font-body)', textDecoration: 'none' }}>
                {link}
              </a>
            ))}
          </div>
        </footer>
      </div>
    </section>
  )
}
