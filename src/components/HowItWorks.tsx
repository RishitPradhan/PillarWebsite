import { ArrowUpRight } from 'lucide-react'
import HlsVideo from './HlsVideo'

export default function HowItWorks() {
  return (
    <section
      id="process"
      style={{ position: 'relative', width: '100%', overflow: 'hidden', background: '#000', minHeight: '550px' }}
    >
      {/* Background HLS Video — contained */}
      <div style={{ position: 'absolute', inset: 0, overflow: 'hidden' }}>
        <HlsVideo
          src="https://stream.mux.com/9JXDljEVWYwWu01PUkAemafDugK89o01BR6zqJ3aS9u00A.m3u8"
          className=""
          style={{ position: 'absolute', inset: 0, width: '100%', height: '100%', objectFit: 'cover', opacity: 0.6 }}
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
      <div style={{ position: 'relative', zIndex: 10, display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', textAlign: 'center', padding: '120px 32px', minHeight: '600px' }}>
        <div className="liquid-glass" style={{ borderRadius: '9999px', padding: '6px 16px', fontSize: '12px', fontWeight: 500, color: '#fff', fontFamily: 'var(--font-body)', marginBottom: '32px' }}>
          How It Works
        </div>
        <h2 style={{ fontSize: 'clamp(2.2rem, 5vw, 3.8rem)', fontFamily: 'var(--font-heading)', fontStyle: 'italic', color: '#fff', letterSpacing: '-1px', lineHeight: 0.9 }}>
          You dream it. We ship it.
        </h2>
        <p style={{ marginTop: '32px', color: 'rgba(255,255,255,0.6)', fontFamily: 'var(--font-body)', fontWeight: 300, fontSize: '15px', maxWidth: '460px', lineHeight: 1.7 }}>
          Share your vision. Our AI handles the rest—wireframes, design, code, launch. All in days, not quarters.
        </p>
        <button className="liquid-glass-strong" style={{ borderRadius: '9999px', padding: '14px 28px', marginTop: '40px', fontSize: '14px', fontWeight: 500, color: '#fff', fontFamily: 'var(--font-body)', display: 'flex', alignItems: 'center', gap: '8px', cursor: 'pointer', border: 'none' }}>
          Get Started
          <ArrowUpRight style={{ width: '16px', height: '16px' }} />
        </button>
      </div>
    </section>
  )
}
