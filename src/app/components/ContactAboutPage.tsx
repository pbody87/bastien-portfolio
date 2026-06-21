import { motion, useInView } from 'motion/react';
import { useEffect, useState, useRef } from 'react';

export function ContactAboutPage() {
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
          backgroundColor: isHovering ? '#7a2318' : '#0f0e0c',
          pointerEvents: 'none',
          left: cursorPosition.x,
          top: cursorPosition.y,
          transform: 'translate(-50%, -50%)',
          transition: 'width 0.15s ease, height 0.15s ease, background-color 0.2s',
          zIndex: 9999,
        }}
      />

      {/* HERO */}
      <section
        className="min-h-screen flex flex-col justify-end px-8 md:px-12 pb-16 relative"
        style={{ backgroundColor: '#faf8f5' }}
      >
        <div className="max-w-4xl pt-40">
          <RevealSection>
            <p
              style={{
                fontFamily: "'IBM Plex Mono', monospace",
                fontSize: '10px',
                letterSpacing: '0.18em',
                textTransform: 'uppercase',
                color: '#6b6560',
                marginBottom: '32px'
              }}
            >
              About — Patricia Germain
            </p>
          </RevealSection>

          <RevealSection>
            <h1
              style={{
                fontFamily: "'DM Serif Display', Georgia, serif",
                fontSize: 'clamp(52px, 8vw, 108px)',
                fontWeight: 400,
                lineHeight: 0.95,
                color: '#0f0e0c'
              }}
            >
              Graphic<br />designer.<br /><em style={{ fontStyle: 'italic', color: '#7a2318' }}>Brand strategist.</em>
            </h1>
          </RevealSection>

          <RevealSection>
            <p
              style={{
                fontSize: '20px',
                fontWeight: 300,
                lineHeight: 1.65,
                color: '#4a4642',
                maxWidth: '600px',
                marginTop: '32px'
              }}
            >
              A graphic designer and brand strategist who turns cultural insight into identity. Based in Brooklyn. Built in the world.
            </p>
          </RevealSection>

          <RevealSection>
            <div
              style={{
                display: 'flex',
                gap: '48px',
                borderTop: '1px solid rgba(15, 14, 12, 0.12)',
                paddingTop: '32px',
                marginTop: '64px',
                flexWrap: 'wrap'
              }}
            >
              {[
                { key: 'Studio', val: 'Bastien Design' },
                { key: 'Based', val: 'Brooklyn, New York' },
                { key: 'Background', val: 'Caribbean · Brooklyn · The World' },
                { key: 'Currently', val: 'BFA Communication Design' }
              ].map((item) => (
                <div key={item.key} style={{ display: 'flex', flexDirection: 'column', gap: '6px' }}>
                  <span
                    style={{
                      fontFamily: "'IBM Plex Mono', monospace",
                      fontSize: '9px',
                      letterSpacing: '0.14em',
                      textTransform: 'uppercase',
                      color: '#6b6560'
                    }}
                  >
                    {item.key}
                  </span>
                  <span style={{ fontSize: '13px', fontWeight: 300, color: '#0f0e0c' }}>
                    {item.val}
                  </span>
                </div>
              ))}
            </div>
          </RevealSection>
        </div>
      </section>

      {/* BIO */}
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
                01 — Who I Am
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
                Design shaped by<br /><em style={{ fontStyle: 'italic', color: '#7a2318' }}>everywhere.</em>
              </h2>
            </RevealSection>

            <RevealSection>
              <p style={{ fontSize: '18px', fontWeight: 300, lineHeight: 1.75, color: '#3a3632', marginBottom: '20px' }}>
                I am a graphic designer and brand strategist pursuing a BFA in communication design. My practice — Bastien Design — is built on the belief that the most powerful brands are culturally specific. Not broad. Not safe. Rooted in a place, a history, a community.
              </p>
              <p style={{ fontSize: '18px', fontWeight: 300, lineHeight: 1.75, color: '#3a3632', marginBottom: '20px' }}>
                I spent 17 years in specialty coffee and hospitality consulting across New York, Dubai, Abu Dhabi, and Saudi Arabia. I have visited over 70 countries, many of them multiple times. That depth of experience is the lens through which I read every brief. What does this place carry? What has been said about it that is not true? What is the design language it actually speaks?
              </p>
              <p style={{ fontSize: '18px', fontWeight: 300, lineHeight: 1.75, color: '#3a3632', marginBottom: '20px' }}>
                I am from Brooklyn, with Caribbean roots. I build brands for spaces and communities that the dominant design vocabulary was not built to serve.
              </p>
              <p style={{ fontSize: '18px', fontWeight: 300, lineHeight: 1.75, color: '#3a3632' }}>
                That's what I bring to every brand, every brief, every room.
              </p>
            </RevealSection>
          </div>

          <div className="lg:pt-16">
            <RevealSection>
              <div
                style={{
                  width: '100%',
                  aspectRatio: '3 / 4',
                  background: 'rgba(15, 14, 12, 0.05)',
                  border: '1px solid rgba(15, 14, 12, 0.12)',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center'
                }}
              >
                <span
                  style={{
                    fontFamily: "'IBM Plex Mono', monospace",
                    fontSize: '9px',
                    letterSpacing: '0.12em',
                    textTransform: 'uppercase',
                    color: '#6b6560'
                  }}
                >
                  Portrait photograph
                </span>
              </div>
            </RevealSection>
          </div>
        </div>
      </section>

      {/* TENSION STATEMENT */}
      <section
        className="py-20 md:py-24 px-8 md:px-12 relative"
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
                color: 'rgba(245, 241, 235, 0.3)',
                marginBottom: '32px'
              }}
            >
              The Premise
            </p>
          </RevealSection>

          <RevealSection>
            <p
              style={{
                fontFamily: "'DM Serif Display', Georgia, serif",
                fontSize: 'clamp(24px, 3.5vw, 42px)',
                fontWeight: 400,
                fontStyle: 'italic',
                lineHeight: 1.2,
                color: '#f5f1eb'
              }}
            >
              "The most powerful brands are culturally specific. Not broad. Not safe. Specific."
            </p>
          </RevealSection>
        </div>
      </section>

      {/* BACKGROUND / TIMELINE */}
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
              02 — Background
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
              Experience built<br />across <em style={{ fontStyle: 'italic', color: '#7a2318' }}>borders.</em>
            </h2>
          </RevealSection>

          <RevealSection>
            <div style={{ borderTop: '1px solid rgba(15, 14, 12, 0.12)' }}>
              {[
                {
                  year: 'Now',
                  title: 'Bastien Design',
                  titleEm: 'Design',
                  sub: 'Founder — Brooklyn, NY',
                  desc: 'Brand strategy and design practice focused on hospitality branding, cultural identity, and content design. Current clients and projects span the US, Caribbean, and East Asia.'
                },
                {
                  year: 'Now',
                  title: 'BFA Communication Design',
                  titleEm: 'Design',
                  sub: 'Graphic Design, Marketing & Branding',
                  desc: 'Pursuing a Bachelor of Fine Arts with a focus on graphic design, marketing, and branding. Work at the intersection of design history, cultural storytelling, and strategic identity.'
                },
                {
                  year: '17+ yrs',
                  title: 'Specialty Coffee & Hospitality',
                  titleEm: 'Hospitality',
                  sub: 'Consulting & Operations',
                  desc: 'Spent 17 years in specialty coffee consulting and operations — building, opening, and positioning high-end hospitality spaces across New York City, Dubai, Abu Dhabi, and Saudi Arabia.'
                },
                {
                  year: '70+',
                  title: 'Countries Visited',
                  titleEm: 'Visited',
                  sub: 'Brooklyn-born · Caribbean roots',
                  desc: 'Traveled to over 70 countries, many of them multiple times. Travel as a design education — the surface of a city, its typography, its materials, its patterns, what it chooses to preserve and what it lets go.'
                }
              ].map((item, i) => (
                <div
                  key={i}
                  style={{
                    display: 'grid',
                    gridTemplateColumns: '140px 1fr 1fr',
                    gap: '32px',
                    padding: '28px 0',
                    borderBottom: '1px solid rgba(15, 14, 12, 0.12)',
                    alignItems: 'start'
                  }}
                  className="timeline-item"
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
                    {item.year}
                  </span>
                  <div>
                    <p
                      style={{
                        fontSize: '17px',
                        fontWeight: 400,
                        color: '#0f0e0c',
                        lineHeight: 1.4,
                        marginBottom: '4px'
                      }}
                    >
                      {item.title.replace(item.titleEm, '')} <em style={{ fontStyle: 'italic' }}>{item.titleEm}</em>
                    </p>
                    <p style={{ fontSize: '13px', fontWeight: 300, color: '#6b6560' }}>
                      {item.sub}
                    </p>
                  </div>
                  <p
                    style={{
                      fontSize: '15px',
                      fontWeight: 300,
                      color: '#6b6560',
                      lineHeight: 1.6
                    }}
                    className="timeline-desc"
                  >
                    {item.desc}
                  </p>
                </div>
              ))}
            </div>
          </RevealSection>
        </div>
      </section>

      {/* PHILOSOPHY */}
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
              03 — How I Work
            </p>
          </RevealSection>

          <RevealSection>
            <h2
              style={{
                fontFamily: "'DM Serif Display', Georgia, serif",
                fontSize: 'clamp(34px, 4vw, 52px)',
                fontWeight: 400,
                lineHeight: 1.1,
                color: '#f5f1eb',
                marginBottom: '64px',
                maxWidth: '700px'
              }}
            >
              Three things<br />I believe about <em style={{ fontStyle: 'italic', color: '#d4a853' }}>design.</em>
            </h2>
          </RevealSection>

          <RevealSection>
            <div
              style={{
                display: 'grid',
                gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))',
                gap: '1px',
                background: 'rgba(255, 255, 255, 0.06)',
                border: '1px solid rgba(255, 255, 255, 0.06)'
              }}
            >
              {[
                {
                  num: '01 — Specificity',
                  title: 'The particular is more powerful than the universal.',
                  titleEm: 'more powerful',
                  body: 'A brand that could belong to anyone belongs to no one. The most memorable work is rooted in something deeply specific — a place, a people, a material, a history. Specificity is not a limitation. It is the source of credibility.'
                },
                {
                  num: '02 — Tension',
                  title: 'The gap is the brief.',
                  titleEm: 'the brief.',
                  body: 'The most interesting design work lives between what something is and what the dominant narrative says it is. That gap is not a problem to resolve. It is the brief. Every project begins by identifying it clearly.'
                },
                {
                  num: '03 — Recognition',
                  title: 'The goal is not persuasion.',
                  titleEm: 'persuasion.',
                  body: "The goal is never to convince someone of something they don't already know. The goal is to give them language for something they feel but cannot articulate. The best brand work does not announce. It confirms."
                }
              ].map((item, i) => (
                <div
                  key={i}
                  style={{
                    background: '#0f0e0c',
                    padding: '48px 36px'
                  }}
                >
                  <p
                    style={{
                      fontFamily: "'IBM Plex Mono', monospace",
                      fontSize: '10px',
                      letterSpacing: '0.14em',
                      textTransform: 'uppercase',
                      color: '#d4a853',
                      marginBottom: '24px'
                    }}
                  >
                    {item.num}
                  </p>
                  <h3
                    style={{
                      fontFamily: "'DM Serif Display', Georgia, serif",
                      fontSize: '24px',
                      fontWeight: 400,
                      color: '#f5f1eb',
                      marginBottom: '16px',
                      lineHeight: 1.15
                    }}
                  >
                    {item.title.replace(item.titleEm, '')} <em style={{ fontStyle: 'italic' }}>{item.titleEm}</em>
                  </h3>
                  <p
                    style={{
                      fontSize: '15px',
                      fontWeight: 300,
                      lineHeight: 1.75,
                      color: 'rgba(245, 241, 235, 0.55)'
                    }}
                  >
                    {item.body}
                  </p>
                </div>
              ))}
            </div>
          </RevealSection>
        </div>
      </section>

      {/* GEOGRAPHY */}
      <section
        className="py-24 md:py-32 px-8 md:px-12 relative"
        style={{ backgroundColor: '#f5f1eb' }}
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
                  color: '#0f0e0c',
                  marginBottom: '24px'
                }}
              >
                The world as<br />a design <em style={{ fontStyle: 'italic', color: '#7a2318' }}>education.</em>
              </h2>
            </RevealSection>

            <RevealSection>
              <p style={{ fontSize: '18px', fontWeight: 300, lineHeight: 1.75, color: '#3a3632', marginBottom: '20px' }}>
                Travel is not research. It is experience. I have been to over 70 countries, many of them more than once, which means I have seen how a place changes — how the tourist layer differs from the lived layer, how a city looks different the third visit than the first.
              </p>
              <p style={{ fontSize: '18px', fontWeight: 300, lineHeight: 1.75, color: '#3a3632' }}>
                That kind of depth informs every brand decision. It is one thing to read about a culture. It is another to have stood in it, eaten in it, watched how it moves.
              </p>
            </RevealSection>
          </div>

          <div className="lg:pt-4">
            <RevealSection>
              <div>
                {[
                  { key: 'Home', val: 'Brooklyn, New York · Caribbean roots' },
                  { key: 'Markets', val: 'New York · Dubai · Abu Dhabi · Saudi Arabia' },
                  { key: 'Regions', val: 'Caribbean · West Africa · East Asia · Middle East · Europe' },
                  { key: 'Languages', val: 'English · French · Korean (in progress)' },
                  { key: 'Countries', val: '70+ visited · many multiple times' }
                ].map((item, i) => (
                  <div
                    key={i}
                    style={{
                      display: 'grid',
                      gridTemplateColumns: '120px 1fr',
                      gap: '16px',
                      padding: '16px 0',
                      borderBottom: '1px solid rgba(15, 14, 12, 0.12)'
                    }}
                  >
                    <span
                      style={{
                        fontFamily: "'IBM Plex Mono', monospace",
                        fontSize: '9px',
                        letterSpacing: '0.1em',
                        textTransform: 'uppercase',
                        color: '#6b6560',
                        paddingTop: '2px'
                      }}
                    >
                      {item.key}
                    </span>
                    <span
                      style={{
                        fontSize: '15px',
                        fontWeight: 300,
                        color: '#0f0e0c',
                        lineHeight: 1.5
                      }}
                    >
                      {item.val}
                    </span>
                  </div>
                ))}
              </div>
            </RevealSection>
          </div>
        </div>
      </section>

      {/* STATS */}
      <section
        className="py-20 md:py-24 px-8 md:px-12 relative"
        style={{ backgroundColor: '#0f0e0c' }}
      >
        <div className="max-w-6xl mx-auto">
          <RevealSection>
            <div
              style={{
                display: 'grid',
                gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))',
                gap: '1px',
                background: 'rgba(245, 241, 235, 0.08)',
                border: '1px solid rgba(245, 241, 235, 0.08)'
              }}
            >
              {[
                { num: '17+', text: 'Years in specialty coffee and hospitality consulting.' },
                { num: '70+', text: 'Countries visited. Many more than once.' },
                { num: '4', text: 'Markets where hospitality spaces were opened and operated.' },
                { num: 'BFA', text: 'Communication design — currently in progress.' }
              ].map((stat, i) => (
                <div
                  key={i}
                  style={{
                    background: '#0f0e0c',
                    padding: '40px 32px'
                  }}
                >
                  <p
                    style={{
                      fontFamily: "'DM Serif Display', Georgia, serif",
                      fontSize: '52px',
                      fontWeight: 400,
                      color: '#d4a853',
                      lineHeight: 1,
                      marginBottom: '12px'
                    }}
                  >
                    {stat.num}
                  </p>
                  <p
                    style={{
                      fontSize: '14px',
                      fontWeight: 300,
                      lineHeight: 1.6,
                      color: 'rgba(245, 241, 235, 0.45)'
                    }}
                  >
                    {stat.text}
                  </p>
                </div>
              ))}
            </div>
          </RevealSection>
        </div>
      </section>

      {/* CURRENTLY */}
      <section
        className="py-24 md:py-32 px-8 md:px-12 relative"
        style={{ backgroundColor: '#faf8f5', borderTop: '1px solid rgba(15, 14, 12, 0.12)' }}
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
              04 — Currently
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
              Active work &amp;<br /><em style={{ fontStyle: 'italic', color: '#7a2318' }}>ongoing projects.</em>
            </h2>
          </RevealSection>

          <RevealSection>
            <div style={{ borderTop: '1px solid rgba(15, 14, 12, 0.12)' }}>
              {[
                {
                  num: '01',
                  title: 'Bastien Design Haus',
                  titleEm: 'Haus',
                  sub: 'Studio identity · Brand development',
                  desc: 'Building the studio identity — terracotta, sage, sand, oyster, truffle, and copper. Organic textures, minimal architecture influences. The visual world the practice lives in.'
                },
                {
                  num: '02',
                  title: 'The Cultural Brief',
                  titleEm: 'Brief',
                  sub: 'TikTok · YouTube · Substack',
                  desc: 'Design and travel channel built on the premise that every city is a brief a designer reads. Next episode visits a silversmith in Seoul.'
                },
                {
                  num: '03',
                  title: 'Korean Language Study',
                  titleEm: 'Study',
                  sub: 'Active study · 10 grammar rules weekly',
                  desc: 'Structured language learning in support of ongoing Korean design research — Anju, SURI, The Cultural Brief Seoul episodes, and the typography of old shop fronts.'
                },
                {
                  num: '04',
                  title: 'Active Client Projects',
                  titleEm: 'Projects',
                  sub: 'Anju · SURI · Raa Sabr · Hydrox',
                  desc: 'Korean bar and lounge identity, soju cocktail packaging, Somali-Ethiopian coffee brand, and a year-long Gen Z marketing campaign for Hydrox.'
                }
              ].map((item, i) => (
                <div
                  key={i}
                  style={{
                    display: 'grid',
                    gridTemplateColumns: '60px 1fr 1fr',
                    gap: '32px',
                    padding: '28px 0',
                    borderBottom: '1px solid rgba(15, 14, 12, 0.12)',
                    alignItems: 'start'
                  }}
                  className="current-item"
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
                  <div>
                    <p
                      style={{
                        fontSize: '17px',
                        fontWeight: 400,
                        color: '#0f0e0c',
                        lineHeight: 1.4,
                        marginBottom: '4px'
                      }}
                    >
                      {item.title.replace(item.titleEm, '')} <em style={{ fontStyle: 'italic' }}>{item.titleEm}</em>
                    </p>
                    <p style={{ fontSize: '13px', fontWeight: 300, color: '#6b6560' }}>
                      {item.sub}
                    </p>
                  </div>
                  <p
                    style={{
                      fontSize: '15px',
                      fontWeight: 300,
                      color: '#6b6560',
                      lineHeight: 1.6
                    }}
                    className="current-desc"
                  >
                    {item.desc}
                  </p>
                </div>
              ))}
            </div>
          </RevealSection>
        </div>
      </section>

      {/* CLOSING STATEMENT */}
      <section
        className="py-24 md:py-32 px-8 md:px-12 relative"
        style={{ backgroundColor: '#7a2318' }}
      >
        <div className="max-w-4xl mx-auto text-center">
          <RevealSection>
            <p
              style={{
                fontFamily: "'IBM Plex Mono', monospace",
                fontSize: '9px',
                letterSpacing: '0.18em',
                textTransform: 'uppercase',
                color: 'rgba(245, 241, 235, 0.4)',
                marginBottom: '48px'
              }}
            >
              Bastien Design
            </p>
          </RevealSection>

          <RevealSection>
            <h2
              style={{
                fontFamily: "'DM Serif Display', Georgia, serif",
                fontSize: 'clamp(28px, 4vw, 52px)',
                fontWeight: 400,
                lineHeight: 1.1,
                color: '#f5f1eb',
                marginBottom: '20px'
              }}
            >
              Every brand.<br />Every brief.<br /><em style={{ fontStyle: 'italic' }}>Every room.</em>
            </h2>
          </RevealSection>

          <RevealSection>
            <p
              style={{
                fontSize: '18px',
                fontWeight: 300,
                lineHeight: 1.7,
                color: 'rgba(245, 241, 235, 0.65)',
                maxWidth: '560px',
                margin: '0 auto 48px'
              }}
            >
              Hospitality branding, cultural identity, and campaign strategy for brands that carry stories the dominant vocabulary was not built to tell.
            </p>
          </RevealSection>

          <RevealSection>
            <a
              href="/portfolio"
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
                borderBottom: '1px solid rgba(245, 241, 235, 0.4)',
                paddingBottom: '4px',
                transition: 'border-color 0.2s',
                cursor: 'none'
              }}
              onMouseOver={(e) => {
                e.currentTarget.style.borderColor = '#f5f1eb';
              }}
              onMouseOut={(e) => {
                e.currentTarget.style.borderColor = 'rgba(245, 241, 235, 0.4)';
              }}
            >
              View the work →
            </a>
          </RevealSection>
        </div>
      </section>

      {/* TAG CLOUD */}
      <section
        className="py-24 md:py-32 px-8 md:px-12 relative"
        style={{ backgroundColor: '#faf8f5', borderTop: '1px solid rgba(15, 14, 12, 0.12)' }}
      >
        <div className="max-w-6xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-20">
          <div>
            <RevealSection>
              <h2
                style={{
                  fontFamily: "'DM Serif Display', Georgia, serif",
                  fontSize: 'clamp(28px, 3vw, 40px)',
                  fontWeight: 400,
                  lineHeight: 1.15,
                  color: '#0f0e0c',
                  marginBottom: '24px'
                }}
              >
                Disciplines &amp;<br /><em style={{ fontStyle: 'italic', color: '#7a2318' }}>capabilities.</em>
              </h2>
            </RevealSection>

            <RevealSection>
              <p style={{ fontSize: '17px', fontWeight: 300, lineHeight: 1.75, color: '#4a4642' }}>
                The work spans strategy, identity, campaign, and content — held together by a consistent method: read the place, name the tension, build the reframe.
              </p>
            </RevealSection>
          </div>

          <div className="lg:pt-2">
            <RevealSection>
              <div style={{ display: 'flex', flexWrap: 'wrap', gap: '10px' }}>
                {[
                  'Brand Identity',
                  'Brand Strategy',
                  'Visual Identity Systems',
                  'Hospitality Branding',
                  'Campaign Strategy',
                  'Naming Architecture',
                  'OOH Design',
                  'Packaging Design',
                  'Typography',
                  'Color Strategy',
                  'Cultural Identity',
                  'Content Strategy',
                  'Art Direction',
                  'Copywriting',
                  'Brand Manifestos',
                  'Specialty Coffee',
                  'Environmental Design',
                  'Diaspora Audiences'
                ].map((tag, i) => (
                  <span
                    key={i}
                    style={{
                      fontFamily: "'IBM Plex Mono', monospace",
                      fontSize: '10px',
                      letterSpacing: '0.1em',
                      textTransform: 'uppercase',
                      color: '#6b6560',
                      border: '1px solid rgba(15, 14, 12, 0.12)',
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

      <style>{`
        @media (max-width: 768px) {
          .timeline-item {
            grid-template-columns: 80px 1fr !important;
          }
          .timeline-desc {
            display: none;
          }
          .current-item {
            grid-template-columns: 40px 1fr !important;
          }
          .current-desc {
            display: none;
          }
        }
      `}</style>
    </div>
  );
}
