import { motion, useInView } from 'motion/react';
import { useNavigate } from 'react-router-dom';
import { useEffect, useState, useRef } from 'react';

export function HomePage() {
  const navigate = useNavigate();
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
        className="min-h-screen flex flex-col justify-end px-8 md:px-12 pb-20 relative"
        style={{ backgroundColor: '#0f0e0c' }}
      >
        <div className="max-w-4xl pt-40">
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
              Brand Identity — Creative Direction — Hospitality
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
                marginBottom: 0
              }}
            >
              Culture<br />is the<br /><em style={{ fontStyle: 'italic', color: '#c9a96e' }}>brief.</em>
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
                marginTop: '32px'
              }}
            >
              Bastien Design builds hospitality brands, cultural identities, and content strategies for the spaces where design and place converge.
            </p>
          </RevealSection>

          <RevealSection delay={0.3}>
            <div
              style={{
                display: 'flex',
                gap: '48px',
                borderTop: '1px solid rgba(255, 255, 255, 0.1)',
                paddingTop: '32px',
                marginTop: '72px',
                flexWrap: 'wrap'
              }}
            >
              {[
                { key: 'Studio', val: 'Bastien Design' },
                { key: 'Based', val: 'Brooklyn, New York' },
                { key: 'Focus', val: 'Hospitality — Cultural Identity — Brand Strategy' },
                { key: 'Designer', val: 'Patricia Germain' }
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

      {/* Selected Work Section - Light */}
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
                marginBottom: '64px'
              }}
            >
              Selected Work
            </p>
          </RevealSection>

          <RevealSection>
            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '2px' }}>
              {/* Le Caye Bastien - Featured (full width) */}
              <WorkItem
                featured
                category="Hospitality Branding — Speculative — 2025"
                title="Le Caye Bastien"
                titleEmphasis="Bastien"
                description="A luxury boutique hotel concept rooted in Haitian cultural identity. Designed as a narrative intervention — repositioning Jacmel within the global luxury conversation."
                onClick={() => navigate('/case-study/le-caye-bastien')}
                onMouseEnter={() => setIsHovering(true)}
                onMouseLeave={() => setIsHovering(false)}
              />

              {/* Anju */}
              <WorkItem
                category="Hospitality Branding — Speculative — 2025"
                title="Anju"
                titleEmphasis="Anju"
                description="A modern Korean bar and lounge brand built on traditional pattern systems, hanok architecture, and the specific energy of a late-night neighborhood space."
                onClick={() => navigate('/case-study/anju')}
                onMouseEnter={() => setIsHovering(true)}
                onMouseLeave={() => setIsHovering(false)}
              />

              {/* The Cultural Brief */}
              <WorkItem
                category="Content Strategy — Personal — 2025"
                title="The Cultural Brief"
                titleEmphasis="Brief"
                description="A TikTok-primary design and travel channel built on a single premise: every city is a brief a designer reads. Content strategy, episode development, and channel identity."
                onClick={() => navigate('/case-study/cultural-brief')}
                onMouseEnter={() => setIsHovering(true)}
                onMouseLeave={() => setIsHovering(false)}
              />
            </div>
          </RevealSection>
        </div>
      </section>

      {/* Discipline Section */}
      <section
        className="py-24 md:py-32 px-8 md:px-12 relative"
        style={{ backgroundColor: '#f5f1eb' }}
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
                What We Do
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
                Identity built<br />around <em style={{ fontStyle: 'italic', color: '#8c4a2f' }}>culture,</em><br />place, and intention.
              </h2>
            </RevealSection>

            <RevealSection>
              <p style={{ fontSize: '18px', fontWeight: 300, lineHeight: 1.75, color: '#3a3632', marginBottom: '20px' }}>
                Bastien Design specializes in hospitality brands and culturally driven identities — the kind of work where atmosphere, strategy, and visual language have to operate as one. Every project begins with understanding the culture a brand is trying to speak to.
              </p>
              <p style={{ fontSize: '18px', fontWeight: 300, lineHeight: 1.75, color: '#3a3632' }}>
                The studio works across brand identity, creative direction, and marketing strategy, with a particular focus on spaces that carry meaning: hotels, bars, lounge concepts, cultural platforms, and destination campaigns.
              </p>
            </RevealSection>
          </div>

          <div className="lg:pt-16">
            <RevealSection>
              <div style={{ borderTop: '1px solid rgba(15, 14, 12, 0.12)' }}>
                {[
                  { num: '01', name: 'Brand Identity & Visual Systems' },
                  { num: '02', name: 'Hospitality Branding' },
                  { num: '03', name: 'Cultural Identity & Place-Based Branding' },
                  { num: '04', name: 'Brand Strategy & Positioning' },
                  { num: '05', name: 'Campaign Design & Art Direction' },
                  { num: '06', name: 'Content Strategy & Creative Direction' }
                ].map((service) => (
                  <div
                    key={service.num}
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
                      {service.num}
                    </span>
                    <span style={{ fontSize: '15px', fontWeight: 400, color: '#0f0e0c' }}>
                      {service.name}
                    </span>
                  </div>
                ))}
              </div>
            </RevealSection>
          </div>
        </div>
      </section>

      {/* Statement Section */}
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
              The Studio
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
                marginBottom: '48px'
              }}
            >
              Every city has a<br />design language.<br /><em style={{ fontStyle: 'italic', color: '#c9a96e' }}>We know how to read it.</em>
            </p>
          </RevealSection>

          <RevealSection>
            <a
              href="/about"
              onClick={(e) => {
                e.preventDefault();
                navigate('/about');
              }}
              onMouseEnter={() => setIsHovering(true)}
              onMouseLeave={() => setIsHovering(false)}
              style={{
                display: 'inline-block',
                fontFamily: "'IBM Plex Mono', monospace",
                fontSize: '10px',
                letterSpacing: '0.14em',
                textTransform: 'uppercase',
                color: '#f5f1eb',
                textDecoration: 'none',
                borderBottom: '1px solid rgba(255, 255, 255, 0.3)',
                paddingBottom: '4px',
                transition: 'border-color 0.2s, color 0.2s',
                cursor: 'none'
              }}
              onMouseOver={(e) => {
                e.currentTarget.style.color = '#c9a96e';
                e.currentTarget.style.borderColor = '#c9a96e';
              }}
              onMouseOut={(e) => {
                e.currentTarget.style.color = '#f5f1eb';
                e.currentTarget.style.borderColor = 'rgba(255, 255, 255, 0.3)';
              }}
            >
              About the Studio →
            </a>
          </RevealSection>
        </div>
      </section>
    </div>
  );
}

// Work Item Component
function WorkItem({
  featured = false,
  category,
  title,
  titleEmphasis,
  description,
  onClick,
  onMouseEnter,
  onMouseLeave
}: {
  featured?: boolean;
  category: string;
  title: string;
  titleEmphasis?: string;
  description: string;
  onClick: () => void;
  onMouseEnter: () => void;
  onMouseLeave: () => void;
}) {
  const [isHovered, setIsHovered] = useState(false);

  return (
    <div
      onClick={onClick}
      onMouseEnter={() => {
        setIsHovered(true);
        onMouseEnter();
      }}
      onMouseLeave={() => {
        setIsHovered(false);
        onMouseLeave();
      }}
      style={{
        position: 'relative',
        overflow: 'hidden',
        background: isHovered ? 'rgba(0, 0, 0, 0.06)' : 'rgba(0, 0, 0, 0.03)',
        border: '1px solid rgba(15, 14, 12, 0.12)',
        display: 'flex',
        flexDirection: 'column',
        justifyContent: 'flex-end',
        minHeight: featured ? '520px' : '420px',
        padding: '36px',
        textDecoration: 'none',
        transition: 'background 0.3s',
        cursor: 'none',
        gridColumn: featured ? 'span 2' : 'span 1'
      }}
    >
      {/* Placeholder Thumbnail */}
      <div
        style={{
          position: 'absolute',
          inset: 0,
          background: 'rgba(0, 0, 0, 0.04)',
          border: '1px dashed rgba(0, 0, 0, 0.1)',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center'
        }}
      >
        <span
          style={{
            fontFamily: "'IBM Plex Mono', monospace",
            fontSize: '9px',
            letterSpacing: '0.14em',
            textTransform: 'uppercase',
            color: 'rgba(0, 0, 0, 0.2)'
          }}
        >
          Project Thumbnail
        </span>
      </div>

      {/* Meta */}
      <div style={{ position: 'relative', zIndex: 2 }}>
        <p
          style={{
            fontFamily: "'IBM Plex Mono', monospace",
            fontSize: '9px',
            letterSpacing: '0.14em',
            textTransform: 'uppercase',
            color: '#6b6560',
            marginBottom: '10px'
          }}
        >
          {category}
        </p>
        <h2
          style={{
            fontFamily: "'DM Serif Display', Georgia, serif",
            fontSize: 'clamp(24px, 3vw, 36px)',
            fontWeight: 400,
            lineHeight: 1.1,
            color: '#0f0e0c',
            marginBottom: '10px'
          }}
        >
          {titleEmphasis === title || titleEmphasis === title.split(' ').pop() ? (
            <em style={{ fontStyle: 'italic', color: '#8c4a2f' }}>{title}</em>
          ) : (
            <>
              {title.replace(titleEmphasis || '', '')} <em style={{ fontStyle: 'italic', color: '#8c4a2f' }}>{titleEmphasis}</em>
            </>
          )}
        </h2>
        <p
          style={{
            fontSize: '15px',
            fontWeight: 300,
            lineHeight: 1.6,
            color: '#6b6560',
            maxWidth: '520px'
          }}
        >
          {description}
        </p>
      </div>
    </div>
  );
}
