import { Zap, Palette, BarChart3, Shield } from 'lucide-react'

const features = [
  {
    icon: Zap,
    title: 'Days, Not Months',
    description: 'Concept to launch at a pace that redefines fast.',
  },
  {
    icon: Palette,
    title: 'Obsessively Crafted',
    description: 'Every detail considered. Every element refined.',
  },
  {
    icon: BarChart3,
    title: 'Built to Convert',
    description: 'Layouts informed by data. Decisions backed by performance.',
  },
  {
    icon: Shield,
    title: 'Secure by Default',
    description: 'Enterprise-grade protection comes standard.',
  },
]

export default function FeaturesGrid() {
  return (
    <section style={{ padding: '100px 32px', background: '#000', position: 'relative', zIndex: 10 }}>
      {/* Header */}
      <div style={{ textAlign: 'center', marginBottom: '48px' }}>
        <div className="liquid-glass" style={{ display: 'inline-block', borderRadius: '9999px', padding: '6px 16px', fontSize: '12px', fontWeight: 500, color: '#fff', fontFamily: 'var(--font-body)', marginBottom: '24px' }}>
          Why Us
        </div>
        <h2 style={{ fontSize: 'clamp(2.2rem, 5vw, 3.8rem)', fontFamily: 'var(--font-heading)', fontStyle: 'italic', color: '#fff', letterSpacing: '-1px', lineHeight: 0.9 }}>
          The difference is everything.
        </h2>
      </div>

      {/* Grid */}
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(240px, 1fr))', gap: '24px', maxWidth: '1100px', margin: '0 auto' }}>
        {features.map((feature) => (
          <div key={feature.title} className="liquid-glass" style={{ borderRadius: '16px', padding: '32px' }}>
            <div className="liquid-glass-strong" style={{ borderRadius: '9999px', width: '48px', height: '48px', display: 'flex', alignItems: 'center', justifyContent: 'center', marginBottom: '20px' }}>
              <feature.icon style={{ width: '20px', height: '20px', color: '#fff' }} />
            </div>
            <h3 style={{ fontSize: '18px', fontFamily: 'var(--font-heading)', fontStyle: 'italic', color: '#fff', marginBottom: '12px' }}>
              {feature.title}
            </h3>
            <p style={{ color: 'rgba(255,255,255,0.6)', fontFamily: 'var(--font-body)', fontWeight: 300, fontSize: '14px', lineHeight: 1.6 }}>
              {feature.description}
            </p>
          </div>
        ))}
      </div>
    </section>
  )
}
