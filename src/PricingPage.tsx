import { useState, useRef } from 'react'
import { motion, useMotionValue, useSpring, useTransform } from 'framer-motion'
import { Check, Zap, Star, Shield, ArrowLeft, ArrowRight, Send, Sparkles } from 'lucide-react'
import { Link } from 'react-router-dom'

/* ═══════════════════ DATA ═══════════════════ */
const PLANS = [
  {
    tier: 'Starter',
    tagline: 'Perfect for launching your first digital presence.',
    price: { monthly: 299, yearly: 249 },
    icon: Zap,
    features: [
      'Single-page landing site',
      'AI-driven design system',
      'Mobile-first optimization',
      'Basic SEO setup',
      '1 revision round',
    ],
  },
  {
    tier: 'Growth',
    tagline: 'Scale your brand with a complete digital platform.',
    price: { monthly: 799, yearly: 649 },
    icon: Star,
    popular: true,
    features: [
      'Up to 5 custom pages',
      'HLS video integration',
      'CMS & blog support',
      'Advanced SEO & analytics',
      'Priority support',
      '3 revision rounds',
    ],
  },
  {
    tier: 'Enterprise',
    tagline: 'Full-stack digital power for established brands.',
    price: { monthly: 1499, yearly: 1249 },
    icon: Shield,
    features: [
      'Unlimited pages',
      'E-commerce integration',
      'Custom backend & API',
      'Dedicated project manager',
      '24/7 VIP support',
      'Unlimited revisions',
    ],
  },
]

/* ═══════════════════ PAGE ═══════════════════ */
export default function PricingPage() {
  const [freq, setFreq] = useState<'monthly' | 'yearly'>('monthly')
  const [quoteOpen, setQuoteOpen] = useState(false)

  return (
    <div style={{ position: 'relative', minHeight: '100vh', width: '100%', background: '#000', color: '#fff', overflow: 'hidden' }}>
      {/* Ambient background */}
      <div style={{ position: 'absolute', top: '-15%', left: '50%', transform: 'translateX(-50%)', width: 900, height: 900, background: 'rgba(255,255,255,0.02)', filter: 'blur(200px)', borderRadius: '50%', pointerEvents: 'none' }} />
      <div style={{ position: 'absolute', bottom: '-10%', right: '-5%', width: 600, height: 600, background: 'rgba(255,255,255,0.015)', filter: 'blur(160px)', borderRadius: '50%', pointerEvents: 'none' }} />

      <div style={{ position: 'relative', zIndex: 10, maxWidth: 1200, margin: '0 auto', padding: '200px 24px 100px' }}>
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7 }}
          style={{ textAlign: 'center', marginBottom: 72 }}
        >
          <Link
            to="/"
            style={{
              display: 'inline-flex', alignItems: 'center', gap: 8,
              color: 'rgba(255,255,255,0.3)', fontSize: 13, fontFamily: 'var(--font-body)',
              textDecoration: 'none', marginBottom: 48, transition: 'color 0.3s',
            }}
            onMouseEnter={e => (e.currentTarget.style.color = 'rgba(255,255,255,0.7)')}
            onMouseLeave={e => (e.currentTarget.style.color = 'rgba(255,255,255,0.3)')}
          >
            <ArrowLeft style={{ width: 14, height: 14 }} />
            Back to Home
          </Link>

          <div style={{
            display: 'inline-flex', alignItems: 'center', gap: 8,
            background: 'rgba(255,255,255,0.06)', border: '1px solid rgba(255,255,255,0.1)',
            borderRadius: 9999, padding: '6px 16px', marginBottom: 28,
            fontSize: 11, color: 'rgba(255,255,255,0.5)', fontFamily: 'var(--font-body)',
            letterSpacing: '2px', textTransform: 'uppercase' as const,
          }}>
            <Sparkles style={{ width: 12, height: 12 }} />
            Simple, Honest Pricing
          </div>

          <h1 style={{
            fontSize: 'clamp(2.8rem, 7vw, 5.5rem)',
            fontFamily: 'var(--font-heading)', fontStyle: 'italic',
            color: '#fff', lineHeight: 0.88, letterSpacing: '-2px', marginBottom: 20,
          }}>
            Invest in<br />
            <span style={{ color: 'rgba(255,255,255,0.35)' }}>Excellence.</span>
          </h1>
          <p style={{
            color: 'rgba(255,255,255,0.35)', fontFamily: 'var(--font-body)',
            fontSize: 16, maxWidth: 500, margin: '0 auto', lineHeight: 1.7, fontWeight: 300,
          }}>
            Transparent pricing. Zero hidden fees. Choose a plan that matches your ambition, or request a custom quote.
          </p>

          {/* Toggle */}
          <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', marginTop: 48, gap: 12 }}>
            <div style={{
              position: 'relative', display: 'flex', alignItems: 'center',
              background: 'rgba(255,255,255,0.04)', border: '1px solid rgba(255,255,255,0.08)',
              borderRadius: 9999, padding: 4,
            }}>
              {(['monthly', 'yearly'] as const).map(t => (
                <button
                  key={t}
                  onClick={() => setFreq(t)}
                  style={{
                    position: 'relative', zIndex: 10, padding: '10px 28px',
                    fontSize: 14, fontFamily: 'var(--font-body)',
                    textTransform: 'capitalize' as const, borderRadius: 9999,
                    border: 'none', cursor: 'pointer', transition: 'color 0.2s',
                    background: freq === t ? '#fff' : 'transparent',
                    color: freq === t ? '#000' : 'rgba(255,255,255,0.4)',
                    fontWeight: freq === t ? 600 : 400,
                  }}
                >
                  {t}
                </button>
              ))}
            </div>
            {freq === 'yearly' && (
              <motion.span
                initial={{ opacity: 0, x: -8 }}
                animate={{ opacity: 1, x: 0 }}
                style={{
                  fontSize: 11, textTransform: 'uppercase' as const, letterSpacing: '1.5px',
                  color: '#4ade80', fontFamily: 'var(--font-body)', fontWeight: 600,
                }}
              >
                Save 15–20%
              </motion.span>
            )}
          </div>
        </motion.div>

        {/* Cards Grid */}
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: 24 }}>
          {PLANS.map((plan, i) => (
            <PricingCard key={plan.tier} plan={plan} freq={freq} index={i} />
          ))}
        </div>

        {/* Custom Quote */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7, delay: 0.3 }}
          style={{ marginTop: 80 }}
        >
          {!quoteOpen ? (
            <div
              style={{
                position: 'relative', borderRadius: 28, overflow: 'hidden', cursor: 'pointer',
                border: '1px solid rgba(255,255,255,0.06)', transition: 'border-color 0.4s',
              }}
              onMouseEnter={e => (e.currentTarget.style.borderColor = 'rgba(255,255,255,0.12)')}
              onMouseLeave={e => (e.currentTarget.style.borderColor = 'rgba(255,255,255,0.06)')}
            >
              {/* Gradient shimmer on hover */}
              <div style={{
                position: 'absolute', inset: 0,
                background: 'linear-gradient(135deg, rgba(255,255,255,0.02) 0%, rgba(255,255,255,0.04) 50%, rgba(255,255,255,0.02) 100%)',
                pointerEvents: 'none',
              }} />
              <div style={{
                position: 'relative', zIndex: 10, padding: 'clamp(40px, 6vw, 72px)',
                textAlign: 'center', background: 'rgba(255,255,255,0.015)', backdropFilter: 'blur(20px)',
              }}>
                <p style={{
                  fontSize: 11, textTransform: 'uppercase' as const, letterSpacing: '3px',
                  color: 'rgba(255,255,255,0.3)', fontFamily: 'var(--font-body)', marginBottom: 16,
                }}>Need something unique?</p>
                <h2 style={{
                  fontSize: 'clamp(1.8rem, 4vw, 3rem)',
                  fontFamily: 'var(--font-heading)', fontStyle: 'italic',
                  color: '#fff', marginBottom: 16,
                }}>Request a Custom Quote</h2>
                <p style={{
                  color: 'rgba(255,255,255,0.3)', fontFamily: 'var(--font-body)',
                  fontSize: 15, maxWidth: 480, margin: '0 auto 36px', lineHeight: 1.7, fontWeight: 300,
                }}>
                  Whether it's a full-stack platform, a mobile app, or an enterprise solution — we'll tailor a proposal to your exact requirements.
                </p>
                <button
                  onClick={() => setQuoteOpen(true)}
                  style={{
                    display: 'inline-flex', alignItems: 'center', gap: 10,
                    background: 'linear-gradient(135deg, #fff 0%, #e0e0e0 100%)',
                    color: '#000', border: 'none', borderRadius: 9999,
                    padding: '16px 36px', fontSize: 14, fontWeight: 600,
                    fontFamily: 'var(--font-body)', cursor: 'pointer',
                    boxShadow: '0 4px 20px rgba(255,255,255,0.1)',
                    transition: 'transform 0.2s, box-shadow 0.3s',
                  }}
                  onMouseEnter={e => {
                    e.currentTarget.style.transform = 'scale(1.02)'
                    e.currentTarget.style.boxShadow = '0 8px 40px rgba(255,255,255,0.15)'
                  }}
                  onMouseLeave={e => {
                    e.currentTarget.style.transform = 'scale(1)'
                    e.currentTarget.style.boxShadow = '0 4px 20px rgba(255,255,255,0.1)'
                  }}
                >
                  Get Started <ArrowRight style={{ width: 14, height: 14 }} />
                </button>
              </div>
            </div>
          ) : (
            <QuoteForm onClose={() => setQuoteOpen(false)} />
          )}
        </motion.div>
      </div>
    </div>
  )
}

/* ═══════════════════ PRICING CARD ═══════════════════ */
function PricingCard({ plan, freq, index }: { plan: any; freq: string; index: number }) {
  const cardRef = useRef<HTMLDivElement>(null)
  const mouseX = useMotionValue(0)
  const mouseY = useMotionValue(0)
  const smoothX = useSpring(mouseX, { stiffness: 200, damping: 35 })
  const smoothY = useSpring(mouseY, { stiffness: 200, damping: 35 })
  const rotateX = useSpring(useMotionValue(0), { stiffness: 120, damping: 20 })
  const rotateY = useSpring(useMotionValue(0), { stiffness: 120, damping: 20 })
  const [hovered, setHovered] = useState(false)

  function onMove(e: React.MouseEvent) {
    if (!cardRef.current) return
    const { left, top, width, height } = cardRef.current.getBoundingClientRect()
    const x = e.clientX - left
    const y = e.clientY - top
    mouseX.set(x)
    mouseY.set(y)
    rotateX.set(((y - height / 2) / height) * -5)
    rotateY.set(((x - width / 2) / width) * 5)
  }

  function onLeave() {
    rotateX.set(0)
    rotateY.set(0)
    setHovered(false)
  }

  return (
    <motion.div
      ref={cardRef}
      onMouseMove={onMove}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={onLeave}
      initial={{ opacity: 0, y: 30 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6, delay: 0.12 * index }}
      style={{
        position: 'relative',
        display: 'flex',
        flexDirection: 'column' as const,
        borderRadius: 28,
        overflow: 'hidden',
        transformStyle: 'preserve-3d' as const,
        perspective: 800,
        ...(plan.popular ? { transform: 'scale(1.03)' } : {}),
      }}
    >
      {/* Gradient border */}
      <div style={{
        position: 'absolute', inset: 0, borderRadius: 28, padding: 1, zIndex: 0,
        background: plan.popular
          ? 'linear-gradient(135deg, rgba(255,255,255,0.2) 0%, rgba(255,255,255,0.05) 50%, rgba(255,255,255,0.12) 100%)'
          : 'linear-gradient(135deg, rgba(255,255,255,0.1) 0%, rgba(255,255,255,0.03) 50%, rgba(255,255,255,0.06) 100%)',
      }}>
        <div style={{ width: '100%', height: '100%', borderRadius: 27, background: 'rgba(8,8,8,0.9)' }} />
      </div>

      {/* Mouse glow */}
      <motion.div style={{
        position: 'absolute', inset: 0, borderRadius: 28, zIndex: 1, pointerEvents: 'none',
        opacity: hovered ? 1 : 0, transition: 'opacity 0.5s',
        background: useTransform(
          [smoothX, smoothY],
          ([x, y]) => `radial-gradient(400px circle at ${x}px ${y}px, rgba(255,255,255,0.07), transparent 65%)`
        ),
      }} />

      {/* Popular accent bar */}
      {plan.popular && (
        <div style={{
          position: 'absolute', top: 0, left: '50%', transform: 'translateX(-50%)',
          width: '60%', height: 1, zIndex: 5,
          background: 'linear-gradient(90deg, transparent, rgba(255,255,255,0.4), transparent)',
        }} />
      )}

      {/* Card content */}
      <motion.div
        style={{
          position: 'relative', zIndex: 2,
          padding: 'clamp(28px, 3.5vw, 40px)',
          display: 'flex', flexDirection: 'column' as const, flex: 1,
          background: 'rgba(255,255,255,0.02)',
          backdropFilter: 'blur(30px)',
          borderRadius: 28,
          rotateX, rotateY,
        }}
      >
        {/* Header */}
        <div style={{ display: 'flex', alignItems: 'flex-start', justifyContent: 'space-between', marginBottom: 32 }}>
          <div style={{
            padding: 12, background: 'rgba(255,255,255,0.05)', borderRadius: 16,
            border: '1px solid rgba(255,255,255,0.08)',
            transition: 'background 0.3s',
            ...(hovered ? { background: 'rgba(255,255,255,0.1)' } : {}),
          }}>
            <plan.icon style={{ width: 20, height: 20, color: 'rgba(255,255,255,0.7)' }} />
          </div>
          {plan.popular && (
            <span style={{
              background: '#fff', color: '#000', padding: '6px 14px', borderRadius: 9999,
              fontSize: 10, fontWeight: 700, textTransform: 'uppercase' as const,
              letterSpacing: '1.5px', fontFamily: 'var(--font-body)',
              boxShadow: '0 4px 12px rgba(255,255,255,0.15)',
            }}>Popular</span>
          )}
        </div>

        {/* Info */}
        <h3 style={{ fontSize: 'clamp(1.5rem, 2.5vw, 1.8rem)', fontFamily: 'var(--font-heading)', fontStyle: 'italic', color: '#fff', marginBottom: 6 }}>
          {plan.tier}
        </h3>
        <p style={{ color: 'rgba(255,255,255,0.3)', fontSize: 13, fontFamily: 'var(--font-body)', marginBottom: 28, fontWeight: 300 }}>
          {plan.tagline}
        </p>

        {/* Price */}
        <div style={{ display: 'flex', alignItems: 'baseline', gap: 6, marginBottom: 32 }}>
          <motion.span
            key={freq}
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.3 }}
            style={{ fontSize: 'clamp(2.5rem, 4vw, 3rem)', fontFamily: 'var(--font-heading)', fontStyle: 'italic', color: '#fff', letterSpacing: '-2px' }}
          >
            ${plan.price[freq]}
          </motion.span>
          <span style={{ color: 'rgba(255,255,255,0.3)', fontFamily: 'var(--font-body)', fontSize: 13 }}>
            / {freq === 'monthly' ? 'mo' : 'yr'}
          </span>
        </div>

        {/* Features */}
        <ul style={{ listStyle: 'none', padding: 0, margin: 0, borderTop: '1px solid rgba(255,255,255,0.06)', paddingTop: 28, marginBottom: 32, flex: 1 }}>
          {plan.features.map((f: string, i: number) => (
            <li key={i} style={{ display: 'flex', alignItems: 'center', gap: 12, marginBottom: 16, fontSize: 14, fontFamily: 'var(--font-body)', color: 'rgba(255,255,255,0.65)' }}>
              <div style={{
                width: 20, height: 20, borderRadius: '50%',
                background: 'rgba(255,255,255,0.05)', border: '1px solid rgba(255,255,255,0.1)',
                display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0,
              }}>
                <Check style={{ width: 11, height: 11, color: 'rgba(255,255,255,0.6)' }} />
              </div>
              {f}
            </li>
          ))}
        </ul>

        {/* CTA */}
        <Link
          to="/book"
          style={{
            width: '100%', display: 'block', textAlign: 'center' as const,
            padding: '16px 0', borderRadius: 9999, fontSize: 14, fontWeight: 600,
            fontFamily: 'var(--font-body)', textDecoration: 'none',
            transition: 'transform 0.2s, box-shadow 0.3s',
            ...(plan.popular
              ? { background: 'linear-gradient(135deg, #fff, #e0e0e0)', color: '#000', boxShadow: '0 6px 24px rgba(255,255,255,0.12)' }
              : { background: 'rgba(255,255,255,0.05)', color: '#fff', border: '1px solid rgba(255,255,255,0.1)' }),
          }}
          onMouseEnter={e => {
            e.currentTarget.style.transform = 'scale(1.02)'
            if (plan.popular) e.currentTarget.style.boxShadow = '0 10px 40px rgba(255,255,255,0.18)'
          }}
          onMouseLeave={e => {
            e.currentTarget.style.transform = 'scale(1)'
            if (plan.popular) e.currentTarget.style.boxShadow = '0 6px 24px rgba(255,255,255,0.12)'
          }}
        >
          Get Started
        </Link>
      </motion.div>
    </motion.div>
  )
}

/* ═══════════════════ CUSTOM QUOTE FORM ═══════════════════ */
function QuoteForm({ onClose }: { onClose: () => void }) {
  const [sent, setSent] = useState(false)

  if (sent) {
    return (
      <motion.div
        initial={{ opacity: 0, scale: 0.95 }}
        animate={{ opacity: 1, scale: 1 }}
        style={{
          borderRadius: 28, padding: 72, textAlign: 'center' as const,
          background: 'rgba(255,255,255,0.02)', backdropFilter: 'blur(30px)',
          border: '1px solid rgba(255,255,255,0.08)',
        }}
      >
        <motion.div initial={{ scale: 0 }} animate={{ scale: 1 }} transition={{ delay: 0.15, type: 'spring', stiffness: 200 }}>
          <Check style={{ width: 48, height: 48, color: 'rgba(255,255,255,0.5)', margin: '0 auto 24px' }} />
        </motion.div>
        <h3 style={{ fontSize: '1.8rem', fontFamily: 'var(--font-heading)', fontStyle: 'italic', color: '#fff', marginBottom: 12 }}>
          Quote Request Received
        </h3>
        <p style={{ color: 'rgba(255,255,255,0.4)', fontFamily: 'var(--font-body)', fontSize: 15, marginBottom: 28 }}>
          We'll review your requirements and respond within 48 hours with a tailored proposal.
        </p>
        <button onClick={onClose} style={{
          background: 'none', border: 'none', color: 'rgba(255,255,255,0.4)',
          fontFamily: 'var(--font-body)', fontSize: 14, cursor: 'pointer',
          textDecoration: 'underline', textUnderlineOffset: '4px',
        }}>Close</button>
      </motion.div>
    )
  }

  return (
    <motion.div
      initial={{ opacity: 0, y: 16 }}
      animate={{ opacity: 1, y: 0 }}
      style={{
        borderRadius: 28, overflow: 'hidden',
        border: '1px solid rgba(255,255,255,0.08)',
        background: 'rgba(255,255,255,0.02)', backdropFilter: 'blur(30px)',
        padding: 'clamp(32px, 5vw, 56px)',
      }}
    >
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 40 }}>
        <h3 style={{ fontSize: 'clamp(1.5rem, 3vw, 2rem)', fontFamily: 'var(--font-heading)', fontStyle: 'italic', color: '#fff' }}>
          Custom Quote
        </h3>
        <button onClick={onClose} style={{
          background: 'none', border: 'none', color: 'rgba(255,255,255,0.3)',
          fontFamily: 'var(--font-body)', fontSize: 14, cursor: 'pointer',
        }}>Cancel</button>
      </div>

      <form onSubmit={e => { e.preventDefault(); setSent(true) }}>
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 24, marginBottom: 24 }}>
          <QField label="Full Name" placeholder="James Pillar" />
          <QField label="Email" placeholder="james@company.com" type="email" />
        </div>
        <div style={{ marginBottom: 24 }}>
          <QField label="Company" placeholder="Acme Studio" />
        </div>
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 24, marginBottom: 24 }}>
          <div>
            <label style={{ display: 'block', fontSize: 11, textTransform: 'uppercase' as const, letterSpacing: '2.5px', color: 'rgba(255,255,255,0.45)', fontFamily: 'var(--font-body)', marginBottom: 10, fontWeight: 500 }}>Project Type</label>
            <select required style={{ width: '100%', background: 'rgba(255,255,255,0.04)', border: '1px solid rgba(255,255,255,0.08)', borderRadius: 12, padding: '14px 16px', color: 'rgba(255,255,255,0.6)', fontFamily: 'var(--font-body)', fontSize: 14, outline: 'none', appearance: 'none' as const, cursor: 'pointer' }}>
              <option value="" disabled selected style={{ background: '#111' }}>Select…</option>
              {['Website Redesign', 'Full-Stack Platform', 'E-Commerce Store', 'Mobile Application', 'Other'].map(o => (
                <option key={o} style={{ background: '#111', color: '#fff' }}>{o}</option>
              ))}
            </select>
          </div>
          <div>
            <label style={{ display: 'block', fontSize: 11, textTransform: 'uppercase' as const, letterSpacing: '2.5px', color: 'rgba(255,255,255,0.45)', fontFamily: 'var(--font-body)', marginBottom: 10, fontWeight: 500 }}>Budget</label>
            <select required style={{ width: '100%', background: 'rgba(255,255,255,0.04)', border: '1px solid rgba(255,255,255,0.08)', borderRadius: 12, padding: '14px 16px', color: 'rgba(255,255,255,0.6)', fontFamily: 'var(--font-body)', fontSize: 14, outline: 'none', appearance: 'none' as const, cursor: 'pointer' }}>
              <option value="" disabled selected style={{ background: '#111' }}>Select…</option>
              {['$5k – $15k', '$15k – $50k', '$50k – $100k', '$100k+'].map(o => (
                <option key={o} style={{ background: '#111', color: '#fff' }}>{o}</option>
              ))}
            </select>
          </div>
        </div>
        <div style={{ marginBottom: 32 }}>
          <label style={{ display: 'block', fontSize: 11, textTransform: 'uppercase' as const, letterSpacing: '2.5px', color: 'rgba(255,255,255,0.45)', fontFamily: 'var(--font-body)', marginBottom: 10, fontWeight: 500 }}>Project Details</label>
          <textarea required rows={4} placeholder="Describe your project, audience, and requirements…" style={{ width: '100%', background: 'rgba(255,255,255,0.04)', border: '1px solid rgba(255,255,255,0.08)', borderRadius: 12, padding: '14px 16px', color: '#fff', fontFamily: 'var(--font-body)', fontSize: 14, outline: 'none', resize: 'none' as const }} />
        </div>
        <button type="submit" style={{
          display: 'inline-flex', alignItems: 'center', gap: 10,
          background: 'linear-gradient(135deg, #fff, #e0e0e0)', color: '#000',
          border: 'none', borderRadius: 9999, padding: '16px 36px',
          fontSize: 14, fontWeight: 600, fontFamily: 'var(--font-body)', cursor: 'pointer',
          boxShadow: '0 4px 20px rgba(255,255,255,0.1)',
        }}>
          Submit Request <Send style={{ width: 14, height: 14 }} />
        </button>
      </form>
    </motion.div>
  )
}

function QField({ label, placeholder, type = 'text' }: { label: string; placeholder: string; type?: string }) {
  return (
    <div>
      <label style={{ display: 'block', fontSize: 11, textTransform: 'uppercase' as const, letterSpacing: '2.5px', color: 'rgba(255,255,255,0.45)', fontFamily: 'var(--font-body)', marginBottom: 10, fontWeight: 500 }}>{label}</label>
      <input type={type} required placeholder={placeholder} style={{
        width: '100%', background: 'rgba(255,255,255,0.04)', border: '1px solid rgba(255,255,255,0.08)',
        borderRadius: 12, padding: '14px 16px', color: '#fff', fontFamily: 'var(--font-body)',
        fontSize: 14, outline: 'none',
      }} />
    </div>
  )
}
