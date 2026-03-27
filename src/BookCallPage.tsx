import { useState, useRef, useEffect } from 'react'
import { motion, useMotionValue, useSpring, useTransform } from 'framer-motion'
import { ArrowLeft, Send, CheckCircle, Sparkles } from 'lucide-react'
import { Link } from 'react-router-dom'
import HlsVideo from '@/components/HlsVideo'

const fadeUp = {
  hidden: { opacity: 0, y: 30 },
  visible: (i: number) => ({
    opacity: 1,
    y: 0,
    transition: { duration: 0.8, delay: i * 0.15, ease: [0.22, 1, 0.36, 1] as any },
  }),
}

export default function BookCallPage() {
  const [submitted, setSubmitted] = useState(false)
  const formRef = useRef<HTMLDivElement>(null)
  const mouseX = useMotionValue(0)
  const mouseY = useMotionValue(0)
  const smoothX = useSpring(mouseX, { stiffness: 150, damping: 30 })
  const smoothY = useSpring(mouseY, { stiffness: 150, damping: 30 })

  function handleMouseMove(e: React.MouseEvent) {
    if (!formRef.current) return
    const { left, top } = formRef.current.getBoundingClientRect()
    mouseX.set(e.clientX - left)
    mouseY.set(e.clientY - top)
  }

  useEffect(() => {
    window.scrollTo(0, 0)
  }, [])

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault()
    setSubmitted(true)
  }

  return (
    <div style={{
      position: 'relative',
      minHeight: '100vh',
      width: '100%',
      background: '#000',
      overflow: 'hidden',
    }}>
      {/* ── Cinematic Video BG ── */}
      <div style={{ position: 'absolute', inset: 0, zIndex: 0 }}>
        <HlsVideo
          src="https://stream.mux.com/8wrHPCX2dC3msyYU9ObwqNdm00u3ViXvOSHUMRYSEe5Q.m3u8"
          style={{
            position: 'absolute',
            inset: 0,
            width: '100%',
            height: '100%',
            objectFit: 'cover',
            opacity: 0.45,
            filter: 'blur(0.5px) saturate(0.8)',
            transform: 'scale(1.08)',
          }}
        />
        {/* Multi-layer gradient for depth */}
        <div style={{
          position: 'absolute', inset: 0,
          background: 'linear-gradient(to bottom, rgba(0,0,0,0.95) 0%, rgba(0,0,0,0.4) 30%, rgba(0,0,0,0.3) 60%, rgba(0,0,0,0.95) 100%)',
        }} />
        <div style={{
          position: 'absolute', inset: 0,
          background: 'radial-gradient(ellipse at 50% 30%, rgba(255,255,255,0.03) 0%, transparent 60%)',
        }} />
      </div>

      {/* ── Content ── */}
      <div style={{
        position: 'relative',
        zIndex: 10,
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        padding: '100px 24px 60px',
        maxWidth: '640px',
        margin: '0 auto',
      }}>
        {/* Back Link */}
        <motion.div initial="hidden" animate="visible" custom={0} variants={fadeUp}>
          <Link
            to="/"
            style={{
              display: 'inline-flex', alignItems: 'center', gap: '8px',
              color: 'rgba(255,255,255,0.3)', fontSize: '11px', fontFamily: 'var(--font-body)',
              textDecoration: 'none', marginBottom: '12px', transition: 'color 0.3s',
            }}
            onMouseEnter={e => (e.currentTarget.style.color = 'rgba(255,255,255,0.7)')}
            onMouseLeave={e => (e.currentTarget.style.color = 'rgba(255,255,255,0.3)')}
          >
            <ArrowLeft style={{ width: 14, height: 14 }} />
            Back to Home
          </Link>
        </motion.div>

        {/* Heading */}
        <motion.div initial="hidden" animate="visible" custom={1} variants={fadeUp} style={{ textAlign: 'center', marginBottom: '24px' }}>
          <div style={{
            display: 'inline-flex', alignItems: 'center', gap: '6px',
            background: 'rgba(255,255,255,0.06)', border: '1px solid rgba(255,255,255,0.1)',
            borderRadius: '9999px', padding: '4px 12px', marginBottom: '12px',
            fontSize: '9px', color: 'rgba(255,255,255,0.5)', fontFamily: 'var(--font-body)',
            letterSpacing: '2px', textTransform: 'uppercase',
          }}>
            <Sparkles style={{ width: 12, height: 12 }} />
            Free Strategy Session
          </div>
          <h1 style={{
            fontSize: 'clamp(1.8rem, 4vw, 2.8rem)',
            fontFamily: 'var(--font-heading)',
            fontStyle: 'italic',
            color: '#fff',
            lineHeight: 1.0,
            letterSpacing: '-1px',
            marginBottom: '12px',
          }}>
            Let's Build<br />
            <span style={{ color: 'rgba(255,255,255,0.35)' }}>Together.</span>
          </h1>
          <p style={{
            color: 'rgba(255,255,255,0.3)',
            fontFamily: 'var(--font-body)',
            fontSize: '13px',
            maxWidth: '400px',
            margin: '0 auto',
            lineHeight: 1.6,
            fontWeight: 300,
          }}>
            Tell us about your vision and we'll craft a strategy that transforms your brand.
          </p>
        </motion.div>

        {/* ── Glass Form Card ── */}
        {!submitted ? (
          <motion.div
            ref={formRef}
            onMouseMove={handleMouseMove}
            initial="hidden"
            animate="visible"
            custom={2}
            variants={fadeUp}
            style={{ width: '100%', position: 'relative' }}
          >
            {/* Outer glow ring */}
            <div style={{
              position: 'absolute', inset: '-1px', borderRadius: '20px',
              background: 'linear-gradient(135deg, rgba(255,255,255,0.15) 0%, rgba(255,255,255,0.03) 40%, rgba(255,255,255,0.08) 100%)',
              padding: '1px', zIndex: 0,
            }}>
              <div style={{
                width: '100%', height: '100%', borderRadius: '19px',
                background: 'rgba(10,10,10,0.85)',
              }} />
            </div>

            {/* Mouse glow */}
            <motion.div
              style={{
                position: 'absolute', inset: 0, borderRadius: '20px', zIndex: 1,
                opacity: 0, transition: 'opacity 0.4s',
                background: useTransform(
                  [smoothX, smoothY],
                  ([x, y]) => `radial-gradient(500px circle at ${x}px ${y}px, rgba(255,255,255,0.06), transparent 60%)`
                ),
                pointerEvents: 'none',
              }}
              whileHover={{ opacity: 1 }}
            />

            {/* Card body */}
            <div style={{
              position: 'relative', zIndex: 2,
              background: 'rgba(255,255,255,0.03)',
              backdropFilter: 'blur(40px)',
              WebkitBackdropFilter: 'blur(40px)',
              borderRadius: '20px',
              padding: '24px',
              boxShadow: 'inset 0 1px 0 rgba(255,255,255,0.06), 0 40px 100px rgba(0,0,0,0.5)',
            }}>
              <form onSubmit={handleSubmit}>
                {/* Name Row */}
                <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '24px', marginBottom: '16px' }}>
                  <InputField label="First Name" placeholder="James" />
                  <InputField label="Last Name" placeholder="Pillar" />
                </div>

                {/* Contact & Brand Row */}
                <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '24px', marginBottom: '16px' }}>
                  <InputField label="Email Address" placeholder="james@company.com" type="email" />
                  <InputField label="Company / Brand" placeholder="Acme Studio" />
                </div>

                {/* Budget & Timeline */}
                <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '24px', marginBottom: '16px' }}>
                  <SelectField label="Budget Range" options={['$1k – $5k', '$5k – $15k', '$15k – $50k', '$50k+']} />
                  <SelectField label="Timeline" options={['ASAP', '1 – 3 months', '3 – 6 months', 'Flexible']} />
                </div>

                <div style={{ marginBottom: '20px' }}>
                  <TextareaField label="Your Vision" placeholder="Tell us about your project, goals, and any inspiration…" />
                </div>

                {/* Submit */}
                <button
                  type="submit"
                  style={{
                    width: '100%',
                    background: 'linear-gradient(135deg, #fff 0%, #e0e0e0 100%)',
                    color: '#000',
                    border: 'none',
                    borderRadius: '9999px',
                    padding: '12px 24px',
                    fontSize: '13px',
                    fontWeight: 600,
                    fontFamily: 'var(--font-body)',
                    cursor: 'pointer',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    gap: '8px',
                    transition: 'transform 0.2s, box-shadow 0.3s',
                    boxShadow: '0 4px 20px rgba(255,255,255,0.1)',
                  }}
                  onMouseEnter={e => {
                    e.currentTarget.style.transform = 'scale(1.01)'
                    e.currentTarget.style.boxShadow = '0 8px 40px rgba(255,255,255,0.2)'
                  }}
                  onMouseLeave={e => {
                    e.currentTarget.style.transform = 'scale(1)'
                    e.currentTarget.style.boxShadow = '0 4px 20px rgba(255,255,255,0.1)'
                  }}
                >
                  Book Your Strategy Call
                  <Send style={{ width: 16, height: 16 }} />
                </button>
              </form>
            </div>
          </motion.div>
        ) : (
          <motion.div
            initial={{ opacity: 0, scale: 0.92 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.6 }}
            style={{
              width: '100%',
              background: 'rgba(255,255,255,0.03)',
              backdropFilter: 'blur(40px)',
              border: '1px solid rgba(255,255,255,0.1)',
              borderRadius: '28px',
              padding: '80px 40px',
              textAlign: 'center',
            }}
          >
            <motion.div
              initial={{ scale: 0 }}
              animate={{ scale: 1 }}
              transition={{ delay: 0.2, type: 'spring', stiffness: 200 }}
            >
              <CheckCircle style={{ width: 56, height: 56, color: 'rgba(255,255,255,0.5)', margin: '0 auto 24px' }} />
            </motion.div>
            <h2 style={{ fontSize: '2rem', fontFamily: 'var(--font-heading)', fontStyle: 'italic', color: '#fff', marginBottom: '12px' }}>
              We'll be in touch.
            </h2>
            <p style={{ color: 'rgba(255,255,255,0.4)', fontFamily: 'var(--font-body)', fontSize: '15px', marginBottom: '32px' }}>
              Our team will review your submission and reach out within 24 hours.
            </p>
            <Link to="/" style={{ color: 'rgba(255,255,255,0.4)', fontFamily: 'var(--font-body)', fontSize: '14px', textDecoration: 'underline', textUnderlineOffset: '4px' }}>
              Return to Home
            </Link>
          </motion.div>
        )}
      </div>

      {/* ── Ambient Orbs ── */}
      <div style={{ position: 'absolute', top: '-10%', left: '-5%', width: '40%', height: '40%', background: 'rgba(255,255,255,0.015)', filter: 'blur(120px)', borderRadius: '50%', pointerEvents: 'none' }} />
      <div style={{ position: 'absolute', bottom: '-10%', right: '-5%', width: '40%', height: '40%', background: 'rgba(255,255,255,0.015)', filter: 'blur(120px)', borderRadius: '50%', pointerEvents: 'none' }} />
    </div>
  )
}

/* ─── Form Sub-Components with strong styling ─── */

function InputField({ label, placeholder, type = 'text' }: { label: string; placeholder: string; type?: string }) {
  return (
    <div>
      <label style={{
        display: 'block', fontSize: '11px', textTransform: 'uppercase',
        letterSpacing: '2.5px', color: 'rgba(255,255,255,0.45)',
        fontFamily: 'var(--font-body)', marginBottom: '10px', fontWeight: 500,
      }}>{label}</label>
      <input
        type={type}
        required
        placeholder={placeholder}
        style={{
          width: '100%',
          background: 'rgba(255,255,255,0.04)',
          border: '1px solid rgba(255,255,255,0.08)',
          borderRadius: '8px',
          padding: '10px 14px',
          color: '#fff',
          fontFamily: 'var(--font-body)',
          fontSize: '13px',
          outline: 'none',
          transition: 'border-color 0.3s, background 0.3s',
        }}
        onFocus={e => {
          e.target.style.borderColor = 'rgba(255,255,255,0.25)'
          e.target.style.background = 'rgba(255,255,255,0.06)'
        }}
        onBlur={e => {
          e.target.style.borderColor = 'rgba(255,255,255,0.08)'
          e.target.style.background = 'rgba(255,255,255,0.04)'
        }}
      />
    </div>
  )
}

function SelectField({ label, options }: { label: string; options: string[] }) {
  return (
    <div>
      <label style={{
        display: 'block', fontSize: '11px', textTransform: 'uppercase',
        letterSpacing: '2.5px', color: 'rgba(255,255,255,0.45)',
        fontFamily: 'var(--font-body)', marginBottom: '10px', fontWeight: 500,
      }}>{label}</label>
      <select
        required
        style={{
          width: '100%',
          background: 'rgba(255,255,255,0.04)',
          border: '1px solid rgba(255,255,255,0.08)',
          borderRadius: '8px',
          padding: '10px 14px',
          color: 'rgba(255,255,255,0.6)',
          fontFamily: 'var(--font-body)',
          fontSize: '13px',
          outline: 'none',
          appearance: 'none' as const,
          cursor: 'pointer',
          transition: 'border-color 0.3s',
        }}
        onFocus={e => e.target.style.borderColor = 'rgba(255,255,255,0.25)'}
        onBlur={e => e.target.style.borderColor = 'rgba(255,255,255,0.08)'}
      >
        <option value="" disabled selected style={{ background: '#111', color: 'rgba(255,255,255,0.4)' }}>Select…</option>
        {options.map(opt => <option key={opt} value={opt} style={{ background: '#111', color: '#fff' }}>{opt}</option>)}
      </select>
    </div>
  )
}

function TextareaField({ label, placeholder }: { label: string; placeholder: string }) {
  return (
    <div>
      <label style={{
        display: 'block', fontSize: '11px', textTransform: 'uppercase',
        letterSpacing: '2.5px', color: 'rgba(255,255,255,0.45)',
        fontFamily: 'var(--font-body)', marginBottom: '10px', fontWeight: 500,
      }}>{label}</label>
      <textarea
        required
        rows={2}
        placeholder={placeholder}
        style={{
          width: '100%',
          background: 'rgba(255,255,255,0.04)',
          border: '1px solid rgba(255,255,255,0.08)',
          borderRadius: '8px',
          padding: '10px 14px',
          color: '#fff',
          fontFamily: 'var(--font-body)',
          fontSize: '13px',
          outline: 'none',
          resize: 'none' as const,
          transition: 'border-color 0.3s, background 0.3s',
        }}
        onFocus={e => {
          e.target.style.borderColor = 'rgba(255,255,255,0.25)'
          e.target.style.background = 'rgba(255,255,255,0.06)'
        }}
        onBlur={e => {
          e.target.style.borderColor = 'rgba(255,255,255,0.08)'
          e.target.style.background = 'rgba(255,255,255,0.04)'
        }}
      />
    </div>
  )
}
