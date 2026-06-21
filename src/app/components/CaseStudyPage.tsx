import { motion, useInView } from 'motion/react';
import { useEffect, useState, useRef } from 'react';

export function CaseStudyPage() {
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
        backgroundColor: '#faf7f2',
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
          backgroundColor: isHovering ? '#B4602B' : '#3C3A36',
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
        style={{ backgroundColor: '#3C3A36' }}
      >
        <div className="max-w-4xl">
          <RevealSection>
            <p
              style={{
                fontFamily: "'IBM Plex Mono', monospace",
                fontSize: '10px',
                letterSpacing: '0.18em',
                textTransform: 'uppercase',
                color: '#C47E42',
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
                fontSize: 'clamp(72px, 12vw, 140px)',
                fontWeight: 400,
                lineHeight: 0.9,
                color: '#DCC6A2',
                marginBottom: '16px'
              }}
            >
              Anju<br /><em style={{ fontStyle: 'italic', color: '#C47E42', display: 'block' }}>안주</em>
            </h1>
          </RevealSection>

          <RevealSection delay={0.2}>
            <p
              style={{
                fontSize: '20px',
                fontWeight: 300,
                lineHeight: 1.6,
                color: 'rgba(220, 198, 162, 0.7)',
                maxWidth: '540px',
                marginTop: '28px'
              }}
            >
              A Korean bar and lounge rooted in tradition and reinterpreted through a modern New York lens. Not just a place to drink. A place to gather, to share, and to linger.
            </p>
          </RevealSection>

          <RevealSection delay={0.3}>
            <div
              style={{
                display: 'flex',
                gap: '48px',
                borderTop: '1px solid rgba(220, 198, 162, 0.15)',
                paddingTop: '32px',
                marginTop: '64px',
                flexWrap: 'wrap'
              }}
            >
              {[
                { key: 'Studio', val: 'Bastien Design' },
                { key: 'Category', val: 'F&B Brand Identity' },
                { key: 'Tagline', val: 'What makes the night last longer' },
                { key: 'Status', val: 'Concept — 2025' }
              ].map((item) => (
                <div key={item.key} style={{ display: 'flex', flexDirection: 'column', gap: '6px' }}>
                  <span
                    style={{
                      fontFamily: "'IBM Plex Mono', monospace",
                      fontSize: '9px',
                      letterSpacing: '0.14em',
                      textTransform: 'uppercase',
                      color: 'rgba(220, 198, 162, 0.38)'
                    }}
                  >
                    {item.key}
                  </span>
                  <span style={{ fontSize: '13px', fontWeight: 300, color: 'rgba(220, 198, 162, 0.82)' }}>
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
        style={{ backgroundColor: '#f5ede0' }}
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
                  color: '#3C3A36',
                  marginBottom: '28px'
                }}
              >
                The Korean table<br /><em style={{ fontStyle: 'italic', color: '#98A882' }}>in New York.</em>
              </h2>
            </RevealSection>

            <RevealSection>
              <p style={{ fontSize: '18px', fontWeight: 300, lineHeight: 1.75, color: '#3a3632', marginBottom: '20px' }}>
                Anju is the Korean word for food traditionally eaten alongside drinks. Not an afterthought, not bar snacks. Shared dishes, small plates, the culture of sitting with people for a long time, ordering more, drinking well, talking. The name is not a concept. It is the thing itself.
              </p>
              <p style={{ fontSize: '18px', fontWeight: 300, lineHeight: 1.75, color: '#3a3632' }}>
                Founded by a Korean American owner seeking to reconnect with cultural roots, ANJU brings elevated Korean bar food, thoughtful cocktails, and design-forward hospitality to New York City. The brief was to build a brand that could hold all of that without explaining it.
              </p>
            </RevealSection>
          </div>

          <div className="lg:pt-16">
            <RevealSection>
              <div style={{ borderTop: '1px solid rgba(60, 58, 54, 0.14)' }}>
                {[
                  { key: 'Concept', val: 'Modern Korean bar and lounge — Brooklyn, NY' },
                  { key: 'Primary Audience', val: 'Korean American millennials and Gen Z, ages 23–40' },
                  { key: 'Scope', val: 'Brand strategy, identity system, Instagram and email campaign, SURI soju sub-brand and packaging' },
                  { key: 'Sub-brand', val: 'SURI — house soju cocktail brand with Minhwa art integration' },
                  { key: 'Designer', val: 'Patricia Germain — Bastien Design' }
                ].map((item) => (
                  <div
                    key={item.key}
                    style={{
                      display: 'grid',
                      gridTemplateColumns: '140px 1fr',
                      gap: '24px',
                      padding: '20px 0',
                      borderBottom: '1px solid rgba(60, 58, 54, 0.14)'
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
                    <span style={{ fontSize: '15px', fontWeight: 300, lineHeight: 1.5, color: '#3C3A36' }}>
                      {item.val}
                    </span>
                  </div>
                ))}
              </div>
            </RevealSection>
          </div>
        </div>
      </section>

      {/* Problem and Solution Section */}
      <section
        className="py-24 md:py-32 px-8 md:px-12 relative"
        style={{ backgroundColor: '#3C3A36' }}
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
              02 — Problem and Solution
            </p>
          </RevealSection>

          <RevealSection>
            <h2
              style={{
                fontFamily: "'DM Serif Display', Georgia, serif",
                fontSize: 'clamp(34px, 4vw, 52px)',
                fontWeight: 400,
                lineHeight: 1.1,
                color: '#DCC6A2',
                marginBottom: '64px',
                maxWidth: '700px'
              }}
            >
              The gap this<br />brand exists<br /><em style={{ fontStyle: 'italic', color: '#C47E42' }}>to fill.</em>
            </h2>
          </RevealSection>

          <RevealSection>
            <div
              style={{
                display: 'grid',
                gridTemplateColumns: 'repeat(2, 1fr)',
                gap: '1px',
                background: 'rgba(255, 255, 255, 0.08)',
                border: '1px solid rgba(255, 255, 255, 0.08)'
              }}
            >
              {[
                {
                  num: 'The Problem',
                  title: 'No space that holds both identities at once.',
                  desc: 'In New York City, Korean American millennials and Gen Z lack a modern nightlife space that reflects both their cultural identity and their present lives. Traditional Korean venues feel dated. Mainstream bars feel disconnected. And the ritual of anju — shared dishes eaten alongside drink as an act of connection — has been reduced to an afterthought. There is nowhere that holds both worlds without flattening either.'
                },
                {
                  num: 'The Solution',
                  title: 'ANJU restores the ritual.',
                  desc: 'A Korean bar and lounge where elevated anju, soju, and craft cocktails exist alongside design rooted in hanok architecture and Korean material culture. A space that feels Korean without being themed, modern without erasing heritage, and intentional from every detail forward. Korean at heart. New York in spirit. Not explained. Felt.'
                },
                {
                  num: 'Cultural Context',
                  title: 'Anju culture.',
                  desc: 'In Korea, you do not drink without eating. Anju is not a side dish — it is the equal counterpart to the drink. The social ritual of ordering, sharing, refilling, and staying is the whole experience. The brand carries that ethic in its visual register, not just its name.'
                },
                {
                  num: 'Design Reference',
                  title: 'Hanok and Korean material culture.',
                  desc: 'Korean traditional patterns, hanok architectural elements — rooflines, joinery, lattice work — and ceramic and stoneware textures are the visual source material. Abstracted and modernized, never literal. The palette itself is pulled from the materials: ceramics, wood, copper, soju bottle glass.'
                }
              ].map((cell) => (
                <div
                  key={cell.num}
                  style={{
                    background: '#3C3A36',
                    padding: '40px 36px'
                  }}
                >
                  <p
                    style={{
                      fontFamily: "'IBM Plex Mono', monospace",
                      fontSize: '9px',
                      letterSpacing: '0.14em',
                      textTransform: 'uppercase',
                      color: 'rgba(245, 241, 235, 0.3)',
                      marginBottom: '16px'
                    }}
                  >
                    {cell.num}
                  </p>
                  <p
                    style={{
                      fontFamily: "'DM Serif Display', Georgia, serif",
                      fontSize: '22px',
                      fontWeight: 400,
                      color: '#DCC6A2',
                      marginBottom: '14px'
                    }}
                  >
                    {cell.title}
                  </p>
                  <p style={{ fontSize: '16px', fontWeight: 300, lineHeight: 1.7, color: 'rgba(245, 241, 235, 0.58)' }}>
                    {cell.desc}
                  </p>
                </div>
              ))}
            </div>
          </RevealSection>
        </div>
      </section>

      {/* Color Palette Section */}
      <section
        className="py-24 md:py-32 px-8 md:px-12 relative"
        style={{ backgroundColor: '#f5ede0' }}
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
              03 — Brand Color Palette
            </p>
          </RevealSection>

          <RevealSection>
            <h2
              style={{
                fontFamily: "'DM Serif Display', Georgia, serif",
                fontSize: 'clamp(28px, 3vw, 42px)',
                fontWeight: 400,
                lineHeight: 1.1,
                color: '#3C3A36',
                marginBottom: '48px'
              }}
            >
              Sourced from<br /><em style={{ fontStyle: 'italic', color: '#B4602B' }}>the materials.</em>
            </h2>
          </RevealSection>

          <RevealSection>
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(5, 1fr)', gap: '2px', marginBottom: '32px' }}>
              {[
                { bg: '#B4602B', name: 'Burnt Ochre', hex: '#B4602B' },
                { bg: '#3C3A36', name: 'Warm Charcoal', hex: '#3C3A36' },
                { bg: '#98A882', name: 'Jade Bottle Green', hex: '#98A882' },
                { bg: '#DCC6A2', name: 'Toasted Sesame Beige', hex: '#DCC6A2' },
                { bg: '#C47E42', name: 'Copper Accent', hex: '#C47E42' }
              ].map((color) => (
                <div key={color.hex} style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
                  <div
                    style={{
                      background: color.bg,
                      height: '140px',
                      border: color.bg === '#DCC6A2' ? '1px solid rgba(60, 58, 54, 0.1)' : 'none'
                    }}
                  />
                  <span
                    style={{
                      fontFamily: "'IBM Plex Mono', monospace",
                      fontSize: '9px',
                      letterSpacing: '0.12em',
                      textTransform: 'uppercase',
                      color: '#6b6560'
                    }}
                  >
                    {color.name}
                  </span>
                  <span
                    style={{
                      fontFamily: "'IBM Plex Mono', monospace",
                      fontSize: '10px',
                      color: '#3C3A36'
                    }}
                  >
                    {color.hex}
                  </span>
                </div>
              ))}
            </div>
          </RevealSection>

          <RevealSection>
            <p
              style={{
                fontSize: '16px',
                fontWeight: 300,
                lineHeight: 1.75,
                color: '#6b6560',
                maxWidth: '680px'
              }}
            >
              The palette reflects warmth, earth, and night. Inspired by ceramics, wood, metal, and soju bottles. No cool tones. Every color is tactile — something you could find on a surface in the space.
            </p>
          </RevealSection>
        </div>
      </section>

      {/* Identity System Placeholders */}
      <section
        className="py-24 md:py-32 px-8 md:px-12 relative"
        style={{ backgroundColor: '#3C3A36' }}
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
              04 — Identity System
            </p>
          </RevealSection>

          <RevealSection>
            <p
              style={{
                fontFamily: "'DM Serif Display', Georgia, serif",
                fontSize: 'clamp(28px, 3vw, 40px)',
                fontWeight: 400,
                lineHeight: 1.2,
                color: '#DCC6A2',
                marginBottom: '64px',
                maxWidth: '600px'
              }}
            >
              The mark.<br /><em style={{ fontStyle: 'italic', color: '#C47E42' }}>The full suite.</em>
            </p>
          </RevealSection>

          <RevealSection>
            <div style={{ display: 'grid', gridTemplateColumns: '2fr 1fr', gap: '2px', marginBottom: '2px' }}>
              <Placeholder label="Anju Primary Logo" desc="Hanok-inspired beam crest + bold Hangul wordmark (안주) + clean English logotype — architectural, symmetrical" tall />
              <Placeholder label="Icon / Symbol" desc="Standalone hanok crest mark" tall />
            </div>
          </RevealSection>

          <RevealSection>
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: '2px' }}>
              <Placeholder label="Typography Specimen" desc="Rounded sans-serif (primary) + light serif (menus, editorial)" />
              <Placeholder label="Pattern / Texture System" desc="Minhwa-derived decorative elements — abstracted, not literal" />
              <Placeholder label="Logo on Material" desc="Mark on ceramic, copper, dark ground" />
            </div>
          </RevealSection>
        </div>
      </section>

      {/* SURI Soju Section */}
      <section
        className="py-24 md:py-32 px-8 md:px-12 relative"
        style={{ backgroundColor: '#DCC6A2' }}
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
              05 — SURI Soju
            </p>
          </RevealSection>

          <RevealSection>
            <p
              style={{
                fontFamily: "'DM Serif Display', Georgia, serif",
                fontSize: 'clamp(28px, 3vw, 40px)',
                fontWeight: 400,
                lineHeight: 1.2,
                color: '#3C3A36',
                marginBottom: '64px',
                maxWidth: '600px'
              }}
            >
              The product<br />within the<br /><em style={{ fontStyle: 'italic', color: '#98A882' }}>brand.</em>
            </p>
          </RevealSection>

          <RevealSection>
            <p
              style={{
                fontSize: '18px',
                fontWeight: 300,
                lineHeight: 1.75,
                color: '#4a4642',
                maxWidth: '640px',
                marginBottom: '64px'
              }}
            >
              SURI is Anju's house soju cocktail brand — a complete product identity nested inside the larger system. The bottle label incorporates Korean Minhwa folk painting: symbolic animals, botanical forms, hand-rendered pattern. Vibrant, flattened, made by and for ordinary people. Tigers, magpies, fish, flowers — each form carries meaning. Each label in the series carries its own Minhwa illustration while remaining coherent as a family. The system is locked for consistency across the full product line.
            </p>
          </RevealSection>

          <RevealSection>
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(2, 1fr)', gap: '2px', marginBottom: '2px' }}>
              <PlaceholderLight label="SURI Bottle Label — Front" desc="Primary label with Minhwa illustration — locked system" tall />
              <PlaceholderLight label="SURI Full Label Line" desc="All SKUs — illustration series" tall />
            </div>
          </RevealSection>

          <RevealSection>
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: '2px' }}>
              <PlaceholderLight label="Minhwa Illustration Detail" desc="Source artwork — closeup of motif" />
              <PlaceholderLight label="Bottle Mockup — Full Product" desc="Label on bottle in context" />
              <PlaceholderLight label="SURI Sub-brand Logo" desc="Wordmark — primary and reversed" />
            </div>
          </RevealSection>
        </div>
      </section>

      {/* Environmental Section */}
      <section
        className="py-24 md:py-32 px-8 md:px-12 relative"
        style={{ backgroundColor: '#3C3A36' }}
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
              06 — Brand in Context
            </p>
          </RevealSection>

          <RevealSection>
            <p
              style={{
                fontFamily: "'DM Serif Display', Georgia, serif",
                fontSize: 'clamp(28px, 3vw, 40px)',
                fontWeight: 400,
                lineHeight: 1.2,
                color: '#DCC6A2',
                marginBottom: '64px',
                maxWidth: '600px'
              }}
            >
              The identity<br />in the <em style={{ fontStyle: 'italic', color: '#C47E42' }}>space.</em>
            </p>
          </RevealSection>

          <RevealSection>
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(2, 1fr)', gap: '2px', marginBottom: '2px' }}>
              <Placeholder label="Menu System" desc="Food and cocktail menu — branded" tall />
              <Placeholder label="Environmental Signage" desc="Storefront / interior application" tall />
            </div>
          </RevealSection>

          <RevealSection>
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: '2px' }}>
              <Placeholder label="Glassware / Tableware" desc="Brand on service ware — ceramic, copper" />
              <Placeholder label="Coaster / Napkin" desc="Pattern and mark on table surface" />
              <Placeholder label="Digital — Social" desc="Brand expression across platforms" />
            </div>
          </RevealSection>
        </div>
      </section>

      {/* Campaign Section */}
      <section
        className="py-24 md:py-32 px-8 md:px-12 relative"
        style={{ backgroundColor: '#f5ede0' }}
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
              07 — Instagram and Email Campaign
            </p>
          </RevealSection>

          <RevealSection>
            <h2
              style={{
                fontFamily: "'DM Serif Display', Georgia, serif",
                fontSize: 'clamp(28px, 3.5vw, 48px)',
                fontWeight: 400,
                lineHeight: 1.1,
                color: '#3C3A36',
                marginBottom: '32px'
              }}
            >
              Korean roots.<br /><em style={{ fontStyle: 'italic', color: '#B4602B' }}>New York soul.</em>
            </h2>
          </RevealSection>

          <RevealSection>
            <p
              style={{
                fontSize: '18px',
                fontWeight: 300,
                lineHeight: 1.75,
                color: '#4a4642',
                maxWidth: '680px',
                marginBottom: '64px'
              }}
            >
              The campaign runs across Instagram Stories and posts paired with a structured email strategy. Instagram builds desire through mood-driven visuals — warm lighting, intimate food and drink imagery, the ong-gi ceramic mark — before a guest ever steps inside. Email provides the structure: hours, location, brand story. Together they move interest into action. Instagram captures spontaneous nightlife decision-making. Email nurtures the more invested audience who returns and brings others. The campaign establishes ANJU as both a destination and a neighborhood staple from day one.
            </p>
          </RevealSection>

          <RevealSection>
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: '2px', marginBottom: '2px' }}>
              <PlaceholderLight label="Execution 01 — Venue Story" desc='"Korean roots. New York soul." — Brooklyn, NY location tag — vertical Story format — hanok interior photography' tall style={{ minHeight: '480px' }} />
              <PlaceholderLight label="Execution 02 — Grand Opening" desc='"We are OPEN" — hours Thur–Sun 6pm–2am — brand descriptor — ong-gi mark — anjubar.com' tall style={{ minHeight: '480px' }} />
              <PlaceholderLight label="Execution 03 — Happy Hour" desc="Typographic-led story — stacked HAPPY HOUR in Burnt Ochre and white — shared hands and ceramic bowls photography" tall style={{ minHeight: '480px' }} />
            </div>
          </RevealSection>

          <RevealSection>
            <div
              style={{
                display: 'grid',
                gridTemplateColumns: '1fr 1fr',
                gap: '1px',
                background: 'rgba(60, 58, 54, 0.14)',
                border: '1px solid rgba(60, 58, 54, 0.14)',
                marginTop: '2px'
              }}
            >
              <div style={{ background: '#faf7f2', padding: '36px' }}>
                <p
                  style={{
                    fontFamily: "'IBM Plex Mono', monospace",
                    fontSize: '9px',
                    letterSpacing: '0.14em',
                    textTransform: 'uppercase',
                    color: '#6b6560',
                    marginBottom: '14px'
                  }}
                >
                  Instagram — Immediate Impact
                </p>
                <p style={{ fontSize: '16px', fontWeight: 300, lineHeight: 1.75, color: '#4a4642' }}>
                  Vertical scroll-friendly layouts optimized for discovery, shares, and saves. Warm lighting, intimate imagery, culturally rooted design communicate ANJU's atmosphere before the first visit. Visual motifs repeat to strengthen brand recall across the feed.
                </p>
              </div>
              <div style={{ background: '#faf7f2', padding: '36px' }}>
                <p
                  style={{
                    fontFamily: "'IBM Plex Mono', monospace",
                    fontSize: '9px',
                    letterSpacing: '0.14em',
                    textTransform: 'uppercase',
                    color: '#6b6560',
                    marginBottom: '14px'
                  }}
                >
                  Email — Sustained Relationship
                </p>
                <p style={{ fontSize: '16px', fontWeight: 300, lineHeight: 1.75, color: '#4a4642' }}>
                  Structured information: hours, location, brand story. The email channel nurtures a more invested audience — guests who visit, return, and bring others. Where Instagram creates desire, email converts it into a lasting relationship with the space.
                </p>
              </div>
            </div>
          </RevealSection>
        </div>
      </section>

      {/* Reframe Section */}
      <section
        className="py-24 md:py-32 px-8 md:px-12 relative"
        style={{ backgroundColor: '#98A882' }}
      >
        <div className="max-w-4xl mx-auto text-center">
          <RevealSection>
            <p
              style={{
                fontFamily: "'IBM Plex Mono', monospace",
                fontSize: '9px',
                letterSpacing: '0.18em',
                textTransform: 'uppercase',
                color: '#C47E42',
                marginBottom: '40px'
              }}
            >
              08 — The Reframe
            </p>
          </RevealSection>

          <RevealSection>
            <p
              style={{
                fontFamily: "'DM Serif Display', Georgia, serif",
                fontSize: 'clamp(28px, 4vw, 52px)',
                fontWeight: 400,
                lineHeight: 1.2,
                color: '#DCC6A2',
                marginBottom: '32px'
              }}
            >
              Not a Korean restaurant<br />for New Yorkers.<br /><em style={{ fontStyle: 'italic', color: '#C47E42' }}>A Korean bar that happens<br />to be in New York.</em>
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
              The distinction shapes everything from the menu structure to the hour the space gets interesting. Anju is designed around the drinking ritual first. The food is inseparable from it. The brand communicates that hierarchy before anyone opens a menu.
            </p>
          </RevealSection>
        </div>
      </section>

      {/* Deliverables Section */}
      <section
        className="py-24 md:py-32 px-8 md:px-12 relative"
        style={{ backgroundColor: '#f5ede0' }}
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
              09 — Deliverables
            </p>
          </RevealSection>

          <RevealSection>
            <h2
              style={{
                fontFamily: "'DM Serif Display', Georgia, serif",
                fontSize: 'clamp(34px, 4vw, 52px)',
                fontWeight: 400,
                lineHeight: 1.1,
                color: '#3C3A36',
                marginBottom: '64px'
              }}
            >
              What was<br /><em style={{ fontStyle: 'italic', color: '#98A882' }}>produced.</em>
            </h2>
          </RevealSection>

          <RevealSection>
            <div style={{ display: 'flex', flexDirection: 'column', borderTop: '1px solid rgba(60, 58, 54, 0.14)' }}>
              {[
                { num: '01', title: 'Brand Strategy & Cultural Research', desc: 'Problem and solution framing, anju culture documentation, hanok design research, NYC market gap analysis' },
                { num: '02', title: 'Brand Color System', desc: 'Five-color palette sourced from Anju\'s material world: Burnt Ochre, Warm Charcoal, Jade Bottle Green, Toasted Sesame Beige, Copper Accent' },
                { num: '03', title: 'Primary Identity System', desc: 'Hanok-inspired beam crest, Hangul wordmark (안주), English logotype, icon mark, typography system' },
                { num: '04', title: 'Minhwa Pattern and Illustration System', desc: 'Minhwa-derived decorative elements — abstracted folk painting motifs for use across brand touchpoints' },
                { num: '05', title: 'SURI Soju Brand and Packaging', desc: 'Sub-brand logo, bottle label design (full line, locked), Minhwa illustration integration per SKU' },
                { num: '06', title: 'Menu and Collateral System', desc: 'Food and cocktail menus, coasters, service ware application' },
                { num: '07', title: 'Instagram and Email Campaign', desc: 'Three Instagram Story executions (venue launch, grand opening, happy hour), campaign rationale, email strategy — platform logic built around the dual function of desire and conversion' },
                { num: '08', title: 'Environmental Brand Direction', desc: 'Signage, interior application, surface and service ware guidelines' }
              ].map((item) => (
                <div
                  key={item.num}
                  style={{
                    display: 'grid',
                    gridTemplateColumns: '60px 1fr 1fr',
                    gap: '32px',
                    padding: '28px 0',
                    borderBottom: '1px solid rgba(60, 58, 54, 0.14)',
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
                  <span style={{ fontSize: '17px', fontWeight: 400, color: '#3C3A36', lineHeight: 1.4 }}>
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
        style={{ backgroundColor: '#3C3A36' }}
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
                  color: '#DCC6A2',
                  marginBottom: '28px'
                }}
              >
                Design as<br /><em style={{ fontStyle: 'italic', color: '#C47E42' }}>translation.</em>
              </h2>
            </RevealSection>

            <RevealSection>
              <p style={{ fontSize: '18px', fontWeight: 300, lineHeight: 1.75, color: 'rgba(245, 241, 235, 0.62)', marginBottom: '20px' }}>
                The central challenge across every ANJU deliverable was the same: carry a cultural reference without explaining it. The tagline "Korean roots. New York soul." does this in six words. It names both identities without subordinating either. It does not say "Korean-inspired" or "Asian fusion." It says roots and soul — two words that carry weight inside the culture without requiring translation outside it.
              </p>
              <p style={{ fontSize: '18px', fontWeight: 300, lineHeight: 1.75, color: 'rgba(245, 241, 235, 0.62)' }}>
                The ong-gi jar mark — the ceramic vessel that appears as the brand's icon — came from the same logic. A Korean ceramic form abstracted into a circle that frames the J in the vertical lettermark. Functional and symbolic at once. The Minhwa research applied to SURI followed the same discipline: creatures and botanical forms studied closely before any label was drawn, so the illustration carries real tradition rather than borrowed aesthetics.
              </p>
            </RevealSection>
          </div>

          <div className="lg:pt-5">
            <RevealSection>
              <div style={{ display: 'flex', flexWrap: 'wrap', gap: '10px', paddingTop: '20px' }}>
                {[
                  'F&B Branding',
                  'Korean Design',
                  'Minhwa',
                  'Packaging Design',
                  'Logo Design',
                  'Sub-brand Architecture',
                  'Instagram Campaign',
                  'Email Strategy',
                  'Menu System',
                  'Cultural Research',
                  'Brooklyn Hospitality',
                  'SURI Soju',
                  'Ong-gi Ceramic',
                  'Hanok Architecture'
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
          backgroundColor: '#3C3A36',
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
          Bastien Design · Anju + SURI · Concept 2025
        </span>
      </footer>
    </div>
  );
}

// Helper Components
function Placeholder({ label, desc, tall }: { label: string; desc: string; tall?: boolean }) {
  return (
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
        minHeight: tall ? '380px' : '160px',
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
        {label}
      </span>
      <span style={{ fontSize: '13px', fontWeight: 300, color: 'rgba(255, 255, 255, 0.15)', lineHeight: 1.5 }}>
        {desc}
      </span>
    </div>
  );
}

function PlaceholderLight({ label, desc, tall, style }: { label: string; desc: string; tall?: boolean; style?: React.CSSProperties }) {
  return (
    <div
      style={{
        background: 'rgba(0, 0, 0, 0.03)',
        border: '1px dashed rgba(0, 0, 0, 0.14)',
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        justifyContent: 'center',
        textAlign: 'center',
        padding: '40px 24px',
        minHeight: tall ? '380px' : '160px',
        gap: '12px',
        ...style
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
        {label}
      </span>
      <span style={{ fontSize: '13px', fontWeight: 300, color: 'rgba(0, 0, 0, 0.18)', lineHeight: 1.5 }}>
        {desc}
      </span>
    </div>
  );
}
