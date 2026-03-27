import { motion } from 'motion/react'
import { ArrowUpRight, Play } from 'lucide-react'
import { Link } from 'react-router-dom'
import BlurText from './BlurText'

export default function Hero() {
  return (
    <section
      id="home"
      style={{ height: '100vh', minHeight: '850px', maxHeight: '1100px', position: 'relative', overflow: 'hidden', background: 'transparent' }}
    >
      {/* Background Video — fully contained */}
      <video
        style={{
          position: 'absolute', top: '-120px', left: 0, right: 0, 
          height: 'calc(100% + 240px)', width: '100%',
          objectFit: 'cover', objectPosition: 'center', zIndex: 0,
          transform: 'scale(1.3)', filter: 'brightness(1.1) contrast(1.1)',
        }}
        autoPlay
        loop
        muted
        playsInline
        poster="/images/hero_bg.jpeg"
        src="https://d8j0ntlcm91z4.cloudfront.net/user_38xzZboKViGWJOttwIXH07lWA1P/hf_20260307_083826_e938b29f-a43a-41ec-a153-3d4730578ab8.mp4"
      />

      {/* Overlay Removal — let the video bleed through */}

      {/* Minimal bottom anchor for landing page feel */}
      <div style={{ position: 'absolute', bottom: 0, left: 0, right: 0, height: '150px', background: 'linear-gradient(to bottom, transparent, black)', zIndex: 2 }} />

      {/* Content */}
      <div style={{
        position: 'relative', zIndex: 10, display: 'flex', flexDirection: 'column',
        alignItems: 'center', textAlign: 'center', height: '100%',
        paddingLeft: '24px', paddingRight: '24px',
      }}>
        {/* Transparent gap for navbar */}
        <div style={{ height: '140px' }} />
        {/* Badge */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="liquid-glass"
          style={{ borderRadius: '9999px', padding: '6px 6px 6px 6px', display: 'flex', alignItems: 'center', gap: '10px', marginBottom: '40px' }}
        >
          <span style={{ background: '#fff', color: '#000', borderRadius: '9999px', padding: '2px 12px', fontSize: '12px', fontWeight: 500, fontFamily: 'var(--font-body)' }}>
            New
          </span>
          <span style={{ fontSize: '12px', fontWeight: 500, color: '#fff', fontFamily: 'var(--font-body)', paddingRight: '14px' }}>
            Introducing AI‑powered web design.
          </span>
        </motion.div>

        {/* Heading with BlurText */}
        <BlurText
          text="The Website Your Brand Deserves"
          className="font-heading italic text-white"
          style={{ fontSize: 'clamp(2.5rem, 6vw, 5.5rem)', lineHeight: 0.85, letterSpacing: '-3px', maxWidth: '900px' }}
          delay={0.1}
        />

        {/* Subtext */}
        <motion.p
          initial={{ opacity: 0, filter: 'blur(10px)' }}
          animate={{ opacity: 1, filter: 'blur(0px)' }}
          transition={{ duration: 0.6, delay: 0.8 }}
          style={{ marginTop: '40px', color: 'rgba(255,255,255,0.6)', fontFamily: 'var(--font-body)', fontWeight: 300, fontSize: '15px', maxWidth: '480px', lineHeight: 1.7 }}
        >
          Stunning design. Blazing performance. Built by AI, refined by experts.
          This is web design, wildly reimagined.
        </motion.p>

        {/* CTA Buttons */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 1.1 }}
          style={{ display: 'flex', alignItems: 'center', gap: '20px', marginTop: '40px' }}
        >
          <Link to="/book" className="liquid-glass-strong" style={{ borderRadius: '9999px', padding: '14px 28px', fontSize: '14px', fontWeight: 500, color: '#fff', fontFamily: 'var(--font-body)', display: 'flex', alignItems: 'center', gap: '8px', cursor: 'pointer', border: 'none', textDecoration: 'none' }}>
            Get Started
            <ArrowUpRight style={{ width: '16px', height: '16px' }} />
          </Link>
          <button style={{ display: 'flex', alignItems: 'center', gap: '10px', fontSize: '14px', fontWeight: 500, color: 'rgba(255,255,255,0.8)', fontFamily: 'var(--font-body)', cursor: 'pointer', background: 'none', border: 'none' }}>
            <Play style={{ width: '16px', height: '16px' }} />
            Watch the Film
          </button>
        </motion.div>

        {/* Partners Bar */}
        <div style={{ marginTop: 'auto', paddingBottom: '48px', paddingTop: '80px' }}>
          <Partners />
        </div>
      </div>
    </section>
  )
}

function Partners() {
  const partners = ['Stripe', 'Vercel', 'Linear', 'Notion', 'Figma']
  return (
    <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '28px' }}>
      <div className="liquid-glass" style={{ borderRadius: '9999px', padding: '6px 16px', fontSize: '12px', fontWeight: 500, color: '#fff', fontFamily: 'var(--font-body)' }}>
        Trusted by the teams behind
      </div>
      <div style={{ display: 'flex', alignItems: 'center', gap: '48px', flexWrap: 'wrap', justifyContent: 'center' }}>
        {partners.map((name) => (
          <span
            key={name}
            style={{ fontSize: 'clamp(1.2rem, 2vw, 1.8rem)', fontFamily: 'var(--font-heading)', fontStyle: 'italic', color: 'rgba(255,255,255,0.7)' }}
          >
            {name}
          </span>
        ))}
      </div>
    </div>
  )
}
