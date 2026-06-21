import { motion, useInView } from 'motion/react';
import { useEffect, useState, useRef } from 'react';

export function LeCayeBastienCaseStudy() {
  const [cursorPosition, setCursorPosition] = useState({ x: 0, y: 0 });
  const [isHovering, setIsHovering] = useState(false);

  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      setCursorPosition({ x: e.clientX, y: e.clientY });
    };
    window.addEventListener('mousemove', handleMouseMove);
    return () => window.removeEventListener('mousemove', handleMouseMove);
  }, []);

  const RevealSection = ({ children }: { children: React.ReactNode; delay?: number }) => {
    return <div>{children}</div>;
  };

  return (
    <div
      className="min-h-screen relative"
      style={{
        cursor: 'none',
        backgroundColor: '#f5f1eb',
        fontFamily: "'Crimson Pro', Georgia, serif"
      }}
      onMouseEnter={() => setIsHovering(false)}
    >
      {/* Custom Cursor */}
      <div
        style={{
          position: 'fixed',
          width: isHovering ? '35px' : '10px',
          height: isHovering ? '35px' : '10px',
          borderRadius: '50%',
          backgroundColor: isHovering ? '#8c4a2f' : '#0f0e0c',
          pointerEvents: 'none',
          left: cursorPosition.x,
          top: cursorPosition.y,
          transform: 'translate(-50%, -50%)',
          transition: 'width 0.15s ease, height 0.15s ease, background-color 0.2s',
          zIndex: 9999,
        }}
      />

      {/* Hero Section */}
      <section
        className="min-h-screen flex flex-col justify-end px-8 md:px-12 pb-16 pt-40 relative"
        style={{ backgroundColor: '#0f0e0c' }}
      >
        <div className="max-w-4xl">
          <RevealSection>
            <p
              style={{
                fontFamily: "'IBM Plex Mono', monospace",
                fontSize: '10px',
                letterSpacing: '0.18em',
                textTransform: 'uppercase',
                color: '#c9a96e',
                marginBottom: '32px'
              }}
            >
              Brand Identity — Hospitality — 2024–2025
            </p>
          </RevealSection>

          <RevealSection delay={0.1}>
            <h1
              style={{
                fontFamily: "'DM Serif Display', Georgia, serif",
                fontSize: 'clamp(52px, 8vw, 108px)',
                fontWeight: 400,
                lineHeight: 0.95,
                color: '#f5f1eb',
                marginBottom: '16px'
              }}
            >
              Le Caye<br /><em style={{ fontStyle: 'italic', color: '#c9a96e' }}>Bastien.</em>
            </h1>
          </RevealSection>

          <RevealSection delay={0.2}>
            <p
              style={{
                fontSize: '20px',
                fontWeight: 300,
                lineHeight: 1.6,
                color: 'rgba(245, 241, 235, 0.65)',
                maxWidth: '540px',
                marginTop: '28px'
              }}
            >
              A luxury boutique hotel concept rooted in Haitian cultural identity. Designed as a narrative intervention — repositioning Jacmel as a destination of design, artistry, and depth within the global luxury conversation.
            </p>
          </RevealSection>

          <RevealSection delay={0.3}>
            <div
              style={{
                display: 'flex',
                gap: '48px',
                borderTop: '1px solid rgba(255, 255, 255, 0.1)',
                paddingTop: '32px',
                marginTop: '64px',
                flexWrap: 'wrap'
              }}
            >
              {[
                { key: 'Studio', val: 'Bastien Design' },
                { key: 'Category', val: 'Hospitality Branding' },
                { key: 'Location', val: 'Jacmel, Haiti' },
                { key: 'Status', val: 'Concept — 2025' }
              ].map((item) => (
                <div key={item.key} style={{ display: 'flex', flexDirection: 'column', gap: '6px' }}>
                  <span
                    style={{
                      fontFamily: "'IBM Plex Mono', monospace",
                      fontSize: '9px',
                      letterSpacing: '0.14em',
                      textTransform: 'uppercase',
                      color: 'rgba(245, 241, 235, 0.4)'
                    }}
                  >
                    {item.key}
                  </span>
                  <span style={{ fontSize: '13px', fontWeight: 300, color: 'rgba(245, 241, 235, 0.8)' }}>
                    {item.val}
                  </span>
                </div>
              ))}
            </div>
          </RevealSection>
        </div>
      </section>

      {/* Overview Section */}
      <section
        className="py-24 md:py-32 px-8 md:px-12 relative"
        style={{ backgroundColor: '#faf8f5' }}
      >
        <div className="max-w-6xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-20">
          <div>
            <RevealSection>
              <p
                style={{
                  fontFamily: "'IBM Plex Mono', monospace",
                  fontSize: '9px',
                  letterSpacing: '0.18em',
                  textTransform: 'uppercase',
                  color: '#6b6560',
                  marginBottom: '40px'
                }}
              >
                01 — The Brief
              </p>
            </RevealSection>

            <RevealSection>
              <h2
                style={{
                  fontFamily: "'DM Serif Display', Georgia, serif",
                  fontSize: 'clamp(34px, 4vw, 52px)',
                  fontWeight: 400,
                  lineHeight: 1.1,
                  color: '#0f0e0c',
                  marginBottom: '28px'
                }}
              >
                The problem is not<br />a lack of culture.<br /><em style={{ fontStyle: 'italic', color: '#8c4a2f' }}>It is a lack of representation.</em>
              </h2>
            </RevealSection>

            <RevealSection>
              <p style={{ fontSize: '18px', fontWeight: 300, lineHeight: 1.75, color: '#3a3632', marginBottom: '20px' }}>
                Haiti holds one of the richest cultural and architectural histories in the Caribbean. Jacmel's gingerbread structures, its carnival tradition, its craft lineage in ceramics, papier-mache, and ironwork — none of it is obscure. What is absent is a hospitality framework capable of holding that richness at the level it deserves.
              </p>
              <p style={{ fontSize: '18px', fontWeight: 300, lineHeight: 1.75, color: '#3a3632' }}>
                The existing landscape offers two unsatisfying options: generic tropical minimalism that erases local identity, or colonial nostalgia that misreads it entirely. Neither reflects what Jacmel actually is. Le Caye Bastien was conceived to fill that gap — a luxury property that does not import an aesthetic from elsewhere, but builds one directly from the city it occupies.
              </p>
            </RevealSection>
          </div>

          <div className="lg:pt-16">
            <RevealSection>
              <div style={{ borderTop: '1px solid rgba(15, 14, 12, 0.12)' }}>
                {[
                  { key: 'Property Type', val: 'Luxury boutique hotel — cultural identity property' },
                  { key: 'Setting', val: 'Bord de Mer — Jacmel waterfront' },
                  { key: 'Sub-brand', val: 'Bar Noua — cocktail bar and lounge' },
                  { key: 'Scope', val: 'Brand identity, naming, visual language, environmental direction' },
                  { key: 'Designer', val: 'Patricia Germain — Bastien Design' }
                ].map((item) => (
                  <div
                    key={item.key}
                    style={{
                      display: 'grid',
                      gridTemplateColumns: '140px 1fr',
                      gap: '24px',
                      padding: '20px 0',
                      borderBottom: '1px solid rgba(15, 14, 12, 0.12)'
                    }}
                  >
                    <span
                      style={{
                        fontFamily: "'IBM Plex Mono', monospace",
                        fontSize: '9px',
                        letterSpacing: '0.12em',
                        textTransform: 'uppercase',
                        color: '#6b6560',
                        paddingTop: '3px'
                      }}
                    >
                      {item.key}
                    </span>
                    <span style={{ fontSize: '15px', fontWeight: 300, lineHeight: 1.5, color: '#0f0e0c' }}>
                      {item.val}
                    </span>
                  </div>
                ))}
              </div>
            </RevealSection>
          </div>
        </div>
      </section>

      {/* Identity System Placeholders */}
      <section
        className="py-24 md:py-32 px-8 md:px-12 relative"
        style={{ backgroundColor: '#0f0e0c' }}
      >
        <div className="max-w-6xl mx-auto">
          <RevealSection>
            <p
              style={{
                fontFamily: "'IBM Plex Mono', monospace",
                fontSize: '9px',
                letterSpacing: '0.18em',
                textTransform: 'uppercase',
                color: 'rgba(245, 241, 235, 0.35)',
                marginBottom: '40px'
              }}
            >
              02 — Identity System
            </p>
          </RevealSection>

          <RevealSection>
            <p
              style={{
                fontFamily: "'DM Serif Display', Georgia, serif",
                fontSize: 'clamp(28px, 3vw, 40px)',
                fontWeight: 400,
                lineHeight: 1.2,
                color: '#f5f1eb',
                marginBottom: '64px',
                maxWidth: '600px'
              }}
            >
              The mark.<br /><em style={{ fontStyle: 'italic', color: '#c9a96e' }}>The full suite.</em>
            </p>
          </RevealSection>

          <RevealSection>
            <div style={{ display: 'grid', gridTemplateColumns: '2fr 1fr', gap: '2px', marginBottom: '2px' }}>
              <div
                style={{
                  background: 'rgba(255, 255, 255, 0.04)',
                  border: '1px dashed rgba(255, 255, 255, 0.12)',
                  display: 'flex',
                  flexDirection: 'column',
                  alignItems: 'center',
                  justifyContent: 'center',
                  textAlign: 'center',
                  padding: '40px 24px',
                  minHeight: '380px',
                  gap: '12px'
                }}
              >
                <span
                  style={{
                    fontFamily: "'IBM Plex Mono', monospace",
                    fontSize: '9px',
                    letterSpacing: '0.16em',
                    textTransform: 'uppercase',
                    color: 'rgba(255, 255, 255, 0.25)'
                  }}
                >
                  Primary Logo
                </span>
                <span style={{ fontSize: '13px', fontWeight: 300, color: 'rgba(255, 255, 255, 0.15)', lineHeight: 1.5 }}>
                  Le Caye Bastien wordmark — primary lockup
                </span>
              </div>
              <div
                style={{
                  background: 'rgba(255, 255, 255, 0.04)',
                  border: '1px dashed rgba(255, 255, 255, 0.12)',
                  display: 'flex',
                  flexDirection: 'column',
                  alignItems: 'center',
                  justifyContent: 'center',
                  textAlign: 'center',
                  padding: '40px 24px',
                  minHeight: '380px',
                  gap: '12px'
                }}
              >
                <span
                  style={{
                    fontFamily: "'IBM Plex Mono', monospace",
                    fontSize: '9px',
                    letterSpacing: '0.16em',
                    textTransform: 'uppercase',
                    color: 'rgba(255, 255, 255, 0.25)'
                  }}
                >
                  Icon Mark
                </span>
                <span style={{ fontSize: '13px', fontWeight: 300, color: 'rgba(255, 255, 255, 0.15)', lineHeight: 1.5 }}>
                  Symbol / monogram
                </span>
              </div>
            </div>
          </RevealSection>

          <RevealSection>
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: '2px' }}>
              {[
                { label: 'Color Palette', desc: 'Brand color system' },
                { label: 'Typography', desc: 'Display and body typefaces' },
                { label: 'Reversed / Light Variant', desc: 'Logo on dark ground' }
              ].map((item) => (
                <div
                  key={item.label}
                  style={{
                    background: 'rgba(255, 255, 255, 0.04)',
                    border: '1px dashed rgba(255, 255, 255, 0.12)',
                    display: 'flex',
                    flexDirection: 'column',
                    alignItems: 'center',
                    justifyContent: 'center',
                    textAlign: 'center',
                    padding: '40px 24px',
                    minHeight: '160px',
                    gap: '12px'
                  }}
                >
                  <span
                    style={{
                      fontFamily: "'IBM Plex Mono', monospace",
                      fontSize: '9px',
                      letterSpacing: '0.16em',
                      textTransform: 'uppercase',
                      color: 'rgba(255, 255, 255, 0.25)'
                    }}
                  >
                    {item.label}
                  </span>
                  <span style={{ fontSize: '13px', fontWeight: 300, color: 'rgba(255, 255, 255, 0.15)', lineHeight: 1.5 }}>
                    {item.desc}
                  </span>
                </div>
              ))}
            </div>
          </RevealSection>
        </div>
      </section>

      {/* Strategy Section */}
      <section
        className="py-24 md:py-32 px-8 md:px-12 relative"
        style={{ backgroundColor: '#faf8f5' }}
      >
        <div className="max-w-6xl mx-auto">
          <RevealSection>
            <p
              style={{
                fontFamily: "'IBM Plex Mono', monospace",
                fontSize: '9px',
                letterSpacing: '0.18em',
                textTransform: 'uppercase',
                color: '#6b6560',
                marginBottom: '40px'
              }}
            >
              03 — Strategic Foundation
            </p>
          </RevealSection>

          <RevealSection>
            <h2
              style={{
                fontFamily: "'DM Serif Display', Georgia, serif",
                fontSize: 'clamp(34px, 4vw, 52px)',
                fontWeight: 400,
                lineHeight: 1.1,
                color: '#0f0e0c',
                marginBottom: '64px',
                maxWidth: '700px'
              }}
            >
              The thinking<br />behind the<br /><em style={{ fontStyle: 'italic', color: '#8c4a2f' }}>identity.</em>
            </h2>
          </RevealSection>

          <RevealSection>
            <div
              style={{
                display: 'grid',
                gridTemplateColumns: 'repeat(2, 1fr)',
                gap: '1px',
                background: 'rgba(15, 14, 12, 0.12)',
                border: '1px solid rgba(15, 14, 12, 0.12)'
              }}
            >
              {[
                {
                  num: '01',
                  title: 'Architectural Reference',
                  desc: "Jacmel's gingerbread structures are one of the Caribbean's most distinctive built traditions. The identity draws from their proportion, ornamentation, and materiality — translated into a visual language that is modern in restraint but specific in origin. Wrought iron, natural wood, and handcrafted texture are not decorative choices. They are the source material."
                },
                {
                  num: '02',
                  title: 'Narrative Intervention',
                  desc: "Haiti's representation in global hospitality has been shaped by disaster imagery and poverty-centered storytelling. Le Caye Bastien is a direct counter-argument. Every design decision — from the name to the color system to the spatial language — is an act of reframing. The brand does not ignore context. It redirects it."
                },
                {
                  num: '03',
                  title: 'Culinary as Identity',
                  desc: "The hotel's culinary programming is part of the brand system, not an afterthought to it. Traditional Haitian dishes are reinterpreted through a fine dining lens that respects heritage while elevating presentation and technique. Indigenous ingredients anchor the cocktail program. Food and drink become a form of cultural storytelling at every service."
                },
                {
                  num: '04',
                  title: 'Diaspora as Audience',
                  desc: 'Le Caye Bastien serves two audiences simultaneously. For the international traveler, it introduces Haiti as a destination of design excellence and artistic depth. For the Haitian diaspora, it provides something more specific: a space of pride and reconnection — a place that reflects identity through luxury rather than through struggle.'
                }
              ].map((pillar) => (
                <div
                  key={pillar.num}
                  style={{
                    background: '#faf8f5',
                    padding: '40px 36px'
                  }}
                >
                  <p
                    style={{
                      fontFamily: "'IBM Plex Mono', monospace",
                      fontSize: '9px',
                      letterSpacing: '0.14em',
                      textTransform: 'uppercase',
                      color: '#6b6560',
                      marginBottom: '16px'
                    }}
                  >
                    {pillar.num}
                  </p>
                  <h3
                    style={{
                      fontFamily: "'DM Serif Display', Georgia, serif",
                      fontSize: '22px',
                      fontWeight: 400,
                      lineHeight: 1.2,
                      color: '#0f0e0c',
                      marginBottom: '14px'
                    }}
                  >
                    {pillar.title}
                  </h3>
                  <p style={{ fontSize: '16px', fontWeight: 300, lineHeight: 1.7, color: '#4a4642' }}>
                    {pillar.desc}
                  </p>
                </div>
              ))}
            </div>
          </RevealSection>
        </div>
      </section>

      {/* Brand in Context */}
      <section
        className="py-24 md:py-32 px-8 md:px-12 relative"
        style={{ backgroundColor: '#f2e9e4' }}
      >
        <div className="max-w-6xl mx-auto">
          <RevealSection>
            <p
              style={{
                fontFamily: "'IBM Plex Mono', monospace",
                fontSize: '9px',
                letterSpacing: '0.18em',
                textTransform: 'uppercase',
                color: '#6b6560',
                marginBottom: '40px'
              }}
            >
              04 — Brand in Context
            </p>
          </RevealSection>

          <RevealSection>
            <p
              style={{
                fontFamily: "'DM Serif Display', Georgia, serif",
                fontSize: 'clamp(28px, 3vw, 40px)',
                fontWeight: 400,
                lineHeight: 1.2,
                color: '#0f0e0c',
                marginBottom: '64px',
                maxWidth: '600px'
              }}
            >
              The identity<br />at <em style={{ fontStyle: 'italic', color: '#8c4a2f' }}>full scale.</em>
            </p>
          </RevealSection>

          <RevealSection>
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(2, 1fr)', gap: '2px', marginBottom: '2px' }}>
              {[
                { label: 'Environmental Mockup', desc: 'Signage / facade application' },
                { label: 'Print Collateral', desc: 'Key card, welcome card, stationery' }
              ].map((item) => (
                <div
                  key={item.label}
                  style={{
                    background: 'rgba(0, 0, 0, 0.03)',
                    border: '1px dashed rgba(0, 0, 0, 0.14)',
                    display: 'flex',
                    flexDirection: 'column',
                    alignItems: 'center',
                    justifyContent: 'center',
                    textAlign: 'center',
                    padding: '40px 24px',
                    minHeight: '380px',
                    gap: '12px'
                  }}
                >
                  <span
                    style={{
                      fontFamily: "'IBM Plex Mono', monospace",
                      fontSize: '9px',
                      letterSpacing: '0.16em',
                      textTransform: 'uppercase',
                      color: 'rgba(0, 0, 0, 0.22)'
                    }}
                  >
                    {item.label}
                  </span>
                  <span style={{ fontSize: '13px', fontWeight: 300, color: 'rgba(0, 0, 0, 0.18)', lineHeight: 1.5 }}>
                    {item.desc}
                  </span>
                </div>
              ))}
            </div>
          </RevealSection>

          <RevealSection>
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: '2px' }}>
              {[
                { label: 'Menu System', desc: 'Restaurant / room service menu' },
                { label: 'Digital Touchpoint', desc: 'App or booking screen' },
                { label: 'Brand Pattern', desc: 'Textile / surface application' }
              ].map((item) => (
                <div
                  key={item.label}
                  style={{
                    background: 'rgba(0, 0, 0, 0.03)',
                    border: '1px dashed rgba(0, 0, 0, 0.14)',
                    display: 'flex',
                    flexDirection: 'column',
                    alignItems: 'center',
                    justifyContent: 'center',
                    textAlign: 'center',
                    padding: '40px 24px',
                    minHeight: '160px',
                    gap: '12px'
                  }}
                >
                  <span
                    style={{
                      fontFamily: "'IBM Plex Mono', monospace",
                      fontSize: '9px',
                      letterSpacing: '0.16em',
                      textTransform: 'uppercase',
                      color: 'rgba(0, 0, 0, 0.22)'
                    }}
                  >
                    {item.label}
                  </span>
                  <span style={{ fontSize: '13px', fontWeight: 300, color: 'rgba(0, 0, 0, 0.18)', lineHeight: 1.5 }}>
                    {item.desc}
                  </span>
                </div>
              ))}
            </div>
          </RevealSection>
        </div>
      </section>

      {/* Bar Noua Section */}
      <section
        className="py-24 md:py-32 px-8 md:px-12 relative"
        style={{ backgroundColor: '#0f0e0c' }}
      >
        <div className="max-w-6xl mx-auto">
          <RevealSection>
            <p
              style={{
                fontFamily: "'IBM Plex Mono', monospace",
                fontSize: '9px',
                letterSpacing: '0.18em',
                textTransform: 'uppercase',
                color: 'rgba(245, 241, 235, 0.35)',
                marginBottom: '40px'
              }}
            >
              05 — Bar Noua
            </p>
          </RevealSection>

          <RevealSection>
            <p
              style={{
                fontFamily: "'DM Serif Display', Georgia, serif",
                fontSize: 'clamp(28px, 3vw, 40px)',
                fontWeight: 400,
                lineHeight: 1.2,
                color: '#f5f1eb',
                marginBottom: '64px',
                maxWidth: '600px'
              }}
            >
              The cocktail bar.<br /><em style={{ fontStyle: 'italic', color: '#c9a96e' }}>Its own world.</em>
            </p>
          </RevealSection>

          <RevealSection>
            <p
              style={{
                fontSize: '18px',
                fontWeight: 300,
                lineHeight: 1.75,
                color: 'rgba(245, 241, 235, 0.62)',
                maxWidth: '600px',
                marginBottom: '64px'
              }}
            >
              Bar Noua carries the Le Caye Bastien identity into a different register. Where the hotel operates through architectural restraint and cultural precision, the bar leans into warmth, intimacy, and the specific energy of a Jacmel evening. Indigenous ingredients drive the cocktail program — the same commitment to Haitian flavor profiles that runs through the hotel's culinary programming, now expressed through contemporary mixology. The visual identity shares the parent brand's DNA while claiming its own tone: darker, more nocturnal, calibrated for a different hour.
            </p>
          </RevealSection>

          <RevealSection>
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(2, 1fr)', gap: '2px', marginBottom: '2px' }}>
              {[
                { label: 'Bar Noua Logo', desc: 'Sub-brand wordmark — primary and reversed' },
                { label: 'Menu / Cocktail Card', desc: 'Bar Noua branded collateral' }
              ].map((item) => (
                <div
                  key={item.label}
                  style={{
                    background: 'rgba(255, 255, 255, 0.04)',
                    border: '1px dashed rgba(255, 255, 255, 0.12)',
                    display: 'flex',
                    flexDirection: 'column',
                    alignItems: 'center',
                    justifyContent: 'center',
                    textAlign: 'center',
                    padding: '40px 24px',
                    minHeight: '380px',
                    gap: '12px'
                  }}
                >
                  <span
                    style={{
                      fontFamily: "'IBM Plex Mono', monospace",
                      fontSize: '9px',
                      letterSpacing: '0.16em',
                      textTransform: 'uppercase',
                      color: 'rgba(255, 255, 255, 0.25)'
                    }}
                  >
                    {item.label}
                  </span>
                  <span style={{ fontSize: '13px', fontWeight: 300, color: 'rgba(255, 255, 255, 0.15)', lineHeight: 1.5 }}>
                    {item.desc}
                  </span>
                </div>
              ))}
            </div>
          </RevealSection>

          <RevealSection>
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(2, 1fr)', gap: '2px' }}>
              {[
                { label: 'Glassware / Coaster Mockup', desc: 'Brand on bar surfaces' },
                { label: 'Atmosphere / Environmental', desc: 'Interior application' }
              ].map((item) => (
                <div
                  key={item.label}
                  style={{
                    background: 'rgba(255, 255, 255, 0.04)',
                    border: '1px dashed rgba(255, 255, 255, 0.12)',
                    display: 'flex',
                    flexDirection: 'column',
                    alignItems: 'center',
                    justifyContent: 'center',
                    textAlign: 'center',
                    padding: '40px 24px',
                    minHeight: '160px',
                    gap: '12px'
                  }}
                >
                  <span
                    style={{
                      fontFamily: "'IBM Plex Mono', monospace",
                      fontSize: '9px',
                      letterSpacing: '0.16em',
                      textTransform: 'uppercase',
                      color: 'rgba(255, 255, 255, 0.25)'
                    }}
                  >
                    {item.label}
                  </span>
                  <span style={{ fontSize: '13px', fontWeight: 300, color: 'rgba(255, 255, 255, 0.15)', lineHeight: 1.5 }}>
                    {item.desc}
                  </span>
                </div>
              ))}
            </div>
          </RevealSection>
        </div>
      </section>

      {/* Reframe Section */}
      <section
        className="py-24 md:py-32 px-8 md:px-12 relative"
        style={{ backgroundColor: '#0f0e0c' }}
      >
        <div className="max-w-4xl mx-auto text-center">
          <RevealSection>
            <p
              style={{
                fontFamily: "'IBM Plex Mono', monospace",
                fontSize: '9px',
                letterSpacing: '0.18em',
                textTransform: 'uppercase',
                color: '#c9a96e',
                marginBottom: '40px'
              }}
            >
              The Reframe
            </p>
          </RevealSection>

          <RevealSection>
            <p
              style={{
                fontFamily: "'DM Serif Display', Georgia, serif",
                fontSize: 'clamp(28px, 4vw, 52px)',
                fontWeight: 400,
                lineHeight: 1.2,
                color: '#f5f1eb',
                marginBottom: '32px'
              }}
            >
              Haiti's richness exists.<br />What was missing was a<br /><em style={{ fontStyle: 'italic', color: '#c9a96e' }}>framework to hold it.</em>
            </p>
          </RevealSection>

          <RevealSection>
            <p
              style={{
                fontSize: '18px',
                fontWeight: 300,
                lineHeight: 1.75,
                color: 'rgba(245, 241, 235, 0.62)',
                maxWidth: '600px',
                margin: '0 auto'
              }}
            >
              Le Caye Bastien does not ask international audiences to reconsider Haiti by explaining its history. It demonstrates it — through every material choice, every spatial decision, every dish and drink. The brand is the argument. Jacmel has always had something extraordinary to offer. This is what it looks like when that offer is made at full confidence.
            </p>
          </RevealSection>
        </div>
      </section>

      {/* Deliverables Section */}
      <section
        className="py-24 md:py-32 px-8 md:px-12 relative"
        style={{ backgroundColor: '#f2e9e4' }}
      >
        <div className="max-w-6xl mx-auto">
          <RevealSection>
            <p
              style={{
                fontFamily: "'IBM Plex Mono', monospace",
                fontSize: '9px',
                letterSpacing: '0.18em',
                textTransform: 'uppercase',
                color: '#6b6560',
                marginBottom: '40px'
              }}
            >
              06 — Deliverables
            </p>
          </RevealSection>

          <RevealSection>
            <h2
              style={{
                fontFamily: "'DM Serif Display', Georgia, serif",
                fontSize: 'clamp(34px, 4vw, 52px)',
                fontWeight: 400,
                lineHeight: 1.1,
                color: '#0f0e0c',
                marginBottom: '64px'
              }}
            >
              What was<br /><em style={{ fontStyle: 'italic', color: '#8c4a2f' }}>produced.</em>
            </h2>
          </RevealSection>

          <RevealSection>
            <div style={{ display: 'flex', flexDirection: 'column', gap: 0, borderTop: '1px solid rgba(15, 14, 12, 0.12)' }}>
              {[
                { num: '01', title: 'Brand Strategy & Positioning', desc: 'Property positioning, cultural research, competitive analysis, audience definition' },
                { num: '02', title: 'Primary Identity System', desc: 'Wordmark, icon mark, logo suite, color system, typography guidelines' },
                { num: '03', title: 'Environmental Brand Direction', desc: 'Signage, facade, interior application guidelines' },
                { num: '04', title: 'Print Collateral System', desc: 'Key card, stationery, welcome card, menu system' },
                { num: '05', title: 'Bar Noua Sub-brand Identity', desc: 'Logo, color variant, cocktail menu, bar collateral' },
                { num: '06', title: 'Brand Guidelines Document', desc: 'Usage rules, color values, type hierarchy, do and don\'t reference' }
              ].map((item) => (
                <div
                  key={item.num}
                  style={{
                    display: 'grid',
                    gridTemplateColumns: '60px 1fr 1fr',
                    gap: '32px',
                    padding: '28px 0',
                    borderBottom: '1px solid rgba(15, 14, 12, 0.12)',
                    alignItems: 'start'
                  }}
                >
                  <span
                    style={{
                      fontFamily: "'IBM Plex Mono', monospace",
                      fontSize: '10px',
                      letterSpacing: '0.1em',
                      color: '#6b6560',
                      paddingTop: '3px'
                    }}
                  >
                    {item.num}
                  </span>
                  <span style={{ fontSize: '17px', fontWeight: 400, color: '#0f0e0c', lineHeight: 1.4 }}>
                    {item.title}
                  </span>
                  <span style={{ fontSize: '15px', fontWeight: 300, color: '#6b6560', lineHeight: 1.6 }}>
                    {item.desc}
                  </span>
                </div>
              ))}
            </div>
          </RevealSection>
        </div>
      </section>

      {/* Reflection Section */}
      <section
        className="py-24 md:py-32 px-8 md:px-12 relative"
        style={{ backgroundColor: '#0f0e0c' }}
      >
        <div className="max-w-6xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-20">
          <div>
            <RevealSection>
              <h2
                style={{
                  fontFamily: "'DM Serif Display', Georgia, serif",
                  fontSize: 'clamp(28px, 3.5vw, 46px)',
                  fontWeight: 400,
                  lineHeight: 1.15,
                  color: '#f5f1eb',
                  marginBottom: '28px'
                }}
              >
                Design as<br /><em style={{ fontStyle: 'italic', color: '#c9a96e' }}>reclamation.</em>
              </h2>
            </RevealSection>

            <RevealSection>
              <p style={{ fontSize: '18px', fontWeight: 300, lineHeight: 1.75, color: 'rgba(245, 241, 235, 0.62)', marginBottom: '20px' }}>
                Designing an identity for a Haitian luxury property means engaging directly with a representational problem. Haiti is one of the most culturally layered nations in the Western hemisphere. It is also one of the most consistently misrepresented in the contexts that shape international perception — travel media, hospitality design, tourism infrastructure. That imbalance does not resolve itself. Someone has to design against it.
              </p>
              <p style={{ fontSize: '18px', fontWeight: 300, lineHeight: 1.75, color: 'rgba(245, 241, 235, 0.62)' }}>
                Le Caye Bastien was built on the premise that Haitian identity belongs confidently within the global luxury conversation — not as an exotic reference, not as a redemption narrative, but as a fully realized design position. The Haitian diaspora deserves a space that reflects its culture through excellence. That is what this project was built to be.
              </p>
            </RevealSection>
          </div>

          <div className="lg:pt-5">
            <RevealSection>
              <div style={{ display: 'flex', flexWrap: 'wrap', gap: '10px' }}>
                {[
                  'Hospitality Branding',
                  'Cultural Identity',
                  'Logo Design',
                  'Environmental Branding',
                  'Brand Strategy',
                  'Sub-brand Architecture',
                  'Print Collateral',
                  'Caribbean Heritage',
                  'Haitian Design',
                  'Quiet Luxury',
                  'Jacmel',
                  'Place-Based Branding'
                ].map((tag) => (
                  <span
                    key={tag}
                    style={{
                      fontFamily: "'IBM Plex Mono', monospace",
                      fontSize: '10px',
                      letterSpacing: '0.1em',
                      textTransform: 'uppercase',
                      color: 'rgba(245, 241, 235, 0.5)',
                      border: '1px solid rgba(255, 255, 255, 0.1)',
                      padding: '8px 14px'
                    }}
                  >
                    {tag}
                  </span>
                ))}
              </div>
            </RevealSection>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer
        style={{
          backgroundColor: '#0f0e0c',
          borderTop: '1px solid rgba(255, 255, 255, 0.08)',
          padding: '40px 48px',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          flexWrap: 'wrap',
          gap: '20px'
        }}
        onMouseEnter={() => setIsHovering(true)}
        onMouseLeave={() => setIsHovering(false)}
      >
        <span
          style={{
            fontFamily: "'IBM Plex Mono', monospace",
            fontSize: '10px',
            letterSpacing: '0.1em',
            textTransform: 'uppercase',
            color: 'rgba(245, 241, 235, 0.3)'
          }}
        >
          Bastien Design · Le Caye Bastien + Bar Noua · Concept 2025
        </span>
      </footer>
    </div>
  );
}
