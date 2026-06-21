import { motion } from 'motion/react';
import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';

export function PortfolioPage() {
  const [cursorPosition, setCursorPosition] = useState({ x: 0, y: 0 });
  const [isHovering, setIsHovering] = useState(false);
  const navigate = useNavigate();

  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      setCursorPosition({ x: e.clientX, y: e.clientY });
    };
    window.addEventListener('mousemove', handleMouseMove);
    return () => window.removeEventListener('mousemove', handleMouseMove);
  }, []);

  const projects = [
    {
      num: '01',
      cat: 'Campaign · Tourism',
      name: 'Fann Men — Ayiti Kanpe.',
      nameEm: 'Ayiti Kanpe.',
      desc: "Speculative rebrand of Haiti's tourism identity, anchored in Jacmel. A campaign built for the diaspora who already belong.",
      tags: ['Brand Platform', 'OOH', 'Speculative'],
      featured: true,
      span: 2,
      tall: true,
      link: '/case-study/le-caye-bastien'
    },
    {
      num: '02',
      cat: 'Hospitality',
      name: 'Le Caye Bastien',
      nameEm: 'Bastien',
      desc: 'Luxury boutique hotel concept rooted in Haitian cultural identity.',
      tags: ['Hotel Brand', 'Speculative'],
      link: '/case-study/le-caye-bastien'
    },
    {
      num: '03',
      cat: 'Brand Identity',
      name: 'Anju',
      nameEm: 'Anju',
      desc: 'Korean bar and lounge brand. Visual identity referencing traditional Minhwa patterns and hanok architecture.',
      tags: ['Korean Culture', 'Hospitality'],
      special: true,
      link: '/case-study/anju'
    },
    {
      num: '04',
      cat: 'Content · Channel',
      name: 'The Cultural Brief',
      nameEm: 'Brief',
      desc: 'TikTok-primary design and travel channel. Every city is a brief a designer reads. Next episode: a silversmith in Seoul.',
      tags: ['TikTok', 'YouTube', 'Substack'],
      span: 3,
      link: '/case-study/cultural-brief'
    },
    {
      num: '05',
      cat: 'Nonprofit',
      name: 'Crime Victims Treatment Center',
      nameEm: 'Treatment Center',
      desc: 'Nonprofit visual identity redesign. Strategic reframe and complete visual identity system.',
      tags: ['Identity', 'Strategy', 'Nonprofit'],
      span: 2,
      link: '/case-study/cvtc'
    }
  ];

  const services = [
    { num: '01', name: 'Brand Identity', nameEm: 'Identity', desc: 'Visual systems, naming, color strategy, typography, pattern, and icon development — from concept through production.', pill: 'Core Service' },
    { num: '02', name: 'Hospitality Branding', nameEm: 'Branding', desc: 'Hotels, restaurants, bars, coffee concepts — the full guest experience from first impression to final detail.', pill: 'Specialty' },
    { num: '03', name: 'Campaign Strategy', nameEm: 'Strategy', desc: 'OOH, digital, and print campaigns built around cultural tension and community-first positioning.', pill: 'Core Service' },
    { num: '04', name: 'Content & Channel Design', nameEm: 'Design', desc: 'Visual storytelling for TikTok, YouTube, and Substack — design as editorial medium.', pill: 'Emerging' },
    { num: '05', name: 'Consulting & Advisory', nameEm: 'Advisory', desc: 'Specialty coffee, hospitality operations, and brand positioning for spaces entering new markets.', pill: 'Advisory' }
  ];

  const processSteps = [
    { num: '01', title: 'Read the place.', titleEm: 'place.', body: "History, neighborhood, community, material culture. What does this place carry? What has been said about it that isn't true?" },
    { num: '02', title: 'Name the tension.', titleEm: 'tension.', body: 'The gap between what a place is and what the dominant narrative says. The tension is not a problem to resolve — it is the brief.' },
    { num: '03', title: 'Build the language.', titleEm: 'language.', body: 'Color, type, pattern, copy. A visual system that speaks the culture it belongs to — not a translation, a voice.' },
    { num: '04', title: 'Land the reframe.', titleEm: 'reframe.', body: 'The goal is never persuasion. The goal is recognition — giving someone language for something they already know to be true.' }
  ];

  const stats = [
    { num: '17+', body: 'Years in specialty coffee and hospitality consulting across four countries.' },
    { num: '70+', body: 'Countries visited. Many more than once. The world as design education.' },
    { num: '4', body: 'Markets: New York, Dubai, Abu Dhabi, Riyadh.' },
    { num: 'BFA', body: 'Communication design — graphic design, marketing, and branding. In progress.' }
  ];

  return (
    <div
      style={{
        cursor: 'none',
        backgroundColor: '#faf8f5',
        fontFamily: "'Crimson Pro', Georgia, serif",
        color: '#0f0e0c'
      }}
    >
      {/* Custom Cursor */}
      <div
        style={{
          position: 'fixed',
          width: isHovering ? '36px' : '9px',
          height: isHovering ? '36px' : '9px',
          borderRadius: '50%',
          backgroundColor: isHovering ? '#7a2318' : '#0f0e0c',
          pointerEvents: 'none',
          left: cursorPosition.x,
          top: cursorPosition.y,
          transform: 'translate(-50%, -50%)',
          transition: 'width 0.18s ease, height 0.18s ease, background-color 0.25s',
          zIndex: 9999,
        }}
      />

      {/* HERO */}
      <section
        style={{
          minHeight: '100vh',
          padding: '0 52px 72px',
          display: 'grid',
          gridTemplateRows: '1fr auto',
          background: '#faf8f5',
          position: 'relative',
          overflow: 'hidden'
        }}
        className="hero-section"
      >
        {/* Decorative background */}
        <div
          style={{
            content: '',
            position: 'absolute',
            top: 0,
            right: 0,
            width: '38vw',
            height: '100%',
            background: '#f0e4c4',
            zIndex: 0,
            clipPath: 'polygon(12% 0, 100% 0, 100% 100%, 0% 100%)'
          }}
        />

        {/* Background text */}
        <p
          style={{
            position: 'absolute',
            zIndex: 0,
            right: '-20px',
            bottom: '80px',
            fontFamily: "'DM Serif Display', Georgia, serif",
            fontSize: 'clamp(120px, 18vw, 240px)',
            fontWeight: 400,
            fontStyle: 'italic',
            color: 'rgba(212,168,83,0.18)',
            letterSpacing: '-0.02em',
            lineHeight: 1,
            whiteSpace: 'nowrap',
            userSelect: 'none',
            transform: 'rotate(-4deg) translateX(8%)'
          }}
        >
          Bastien.
        </p>

        <div
          style={{
            position: 'relative',
            zIndex: 1,
            display: 'flex',
            flexDirection: 'column',
            justifyContent: 'flex-end',
            paddingTop: '160px',
            maxWidth: '800px'
          }}
        >
          <p
            style={{
              fontFamily: "'IBM Plex Mono', monospace",
              fontSize: '10px',
              letterSpacing: '0.2em',
              textTransform: 'uppercase',
              color: '#6b6560',
              marginBottom: '28px'
            }}
          >
            Graphic Design · Brand Strategy · Cultural Identity · Brooklyn, NY
          </p>

          <h1
            style={{
              fontFamily: "'DM Serif Display', Georgia, serif",
              fontSize: 'clamp(72px, 10vw, 136px)',
              fontWeight: 400,
              lineHeight: 0.9,
              color: '#0f0e0c',
              letterSpacing: '-0.01em'
            }}
          >
            Patricia<br /><em style={{ fontStyle: 'italic', color: '#7a2318' }}>Germain.</em>
          </h1>

          <div style={{ width: '48px', height: '1px', background: '#7a2318', margin: '32px 0' }} />

          <p
            style={{
              fontSize: '20px',
              fontWeight: 300,
              lineHeight: 1.6,
              color: '#6b6560',
              marginTop: '28px',
              maxWidth: '480px'
            }}
          >
            A graphic designer and brand strategist who turns cultural insight into identity — designing for culture, place, and experience.
          </p>

          <div
            style={{
              display: 'flex',
              gap: 0,
              borderTop: '1px solid rgba(15,14,12,0.10)',
              paddingTop: '28px',
              marginTop: '48px',
              flexWrap: 'wrap'
            }}
          >
            {[
              { key: 'Studio', val: 'Bastien Design' },
              { key: 'Based', val: 'Brooklyn, NY' },
              { key: 'Experience', val: '17+ years hospitality' },
              { key: 'Countries', val: '70+ traveled' }
            ].map((item, i) => (
              <div
                key={i}
                style={{
                  display: 'flex',
                  flexDirection: 'column',
                  gap: '6px',
                  paddingRight: '48px',
                  borderRight: i < 3 ? '1px solid rgba(15,14,12,0.10)' : 'none',
                  marginRight: i < 3 ? '48px' : 0
                }}
              >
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
        </div>
      </section>

      {/* MARQUEE STRIP */}
      <div
        style={{
          background: '#7a2318',
          padding: '14px 0',
          overflow: 'hidden',
          whiteSpace: 'nowrap'
        }}
      >
        <div
          style={{
            display: 'inline-flex',
            gap: 0,
            animation: 'marquee 22s linear infinite'
          }}
        >
          {['Brand Identity', 'Hospitality Design', 'Campaign Strategy', 'Cultural Branding', 'Naming Architecture', 'Visual Identity', 'Content Design', 'OOH Design', 'Brand Strategy'].concat(['Brand Identity', 'Hospitality Design', 'Campaign Strategy', 'Cultural Branding', 'Naming Architecture', 'Visual Identity', 'Content Design', 'OOH Design', 'Brand Strategy']).map((item, i) => (
            <span key={i}>
              <span
                style={{
                  fontFamily: "'IBM Plex Mono', monospace",
                  fontSize: '10px',
                  letterSpacing: '0.18em',
                  textTransform: 'uppercase',
                  color: 'rgba(245,241,235,0.7)',
                  padding: '0 36px'
                }}
              >
                {item}
              </span>
              <span
                style={{
                  fontFamily: "'DM Serif Display', Georgia, serif",
                  fontSize: '14px',
                  fontStyle: 'italic',
                  color: 'rgba(212,168,83,0.7)',
                  padding: '0 4px'
                }}
              >
                ·
              </span>
            </span>
          ))}
        </div>
      </div>

      {/* ABOUT INTRO */}
      <section style={{ background: '#faf8f5', padding: '120px 52px' }}>
        <div
          style={{
            display: 'grid',
            gridTemplateColumns: '320px 1fr',
            gap: '96px',
            alignItems: 'start',
            maxWidth: '1200px',
            margin: '0 auto'
          }}
          className="about-intro-grid"
        >
          <div>
            <span
              style={{
                fontFamily: "'DM Serif Display', Georgia, serif",
                fontSize: '120px',
                lineHeight: 1,
                fontWeight: 400,
                fontStyle: 'italic',
                color: '#f0e4c4',
                display: 'block',
                marginBottom: 0,
                marginLeft: '-6px'
              }}
            >
              B.
            </span>
            <h2
              style={{
                fontFamily: "'DM Serif Display', Georgia, serif",
                fontSize: 'clamp(32px, 3.5vw, 48px)',
                fontWeight: 400,
                lineHeight: 1.1,
                color: '#0f0e0c',
                marginTop: '-32px',
                position: 'relative'
              }}
            >
              Built on cultural<br /><em style={{ fontStyle: 'italic', color: '#7a2318' }}>fluency.</em>
            </h2>
          </div>
          <div style={{ paddingTop: '8px' }}>
            <p style={{ fontSize: '19px', fontWeight: 300, lineHeight: 1.8, color: '#3a3632', marginBottom: '24px' }}>
              Bastien Design is a brand strategy and design practice rooted in hospitality, cultural identity, and the lived experience of being from everywhere. The practice was built over seventeen years of specialty coffee consulting across New York, Dubai, Abu Dhabi, and Saudi Arabia — and over seventy countries visited, many more than once.
            </p>
            <p style={{ fontSize: '19px', fontWeight: 300, lineHeight: 1.8, color: '#3a3632', marginBottom: '24px' }}>
              Every project begins with the same question: what is this place actually saying, and whose language is it speaking? The work is the translation.
            </p>
            <p
              style={{
                fontFamily: "'DM Serif Display', Georgia, serif",
                fontSize: '22px',
                fontWeight: 400,
                fontStyle: 'italic',
                color: '#7a2318',
                marginTop: '32px',
                borderTop: '1px solid rgba(15,14,12,0.10)',
                paddingTop: '24px'
              }}
            >
              That's what I bring to every brand, every brief, every room.
            </p>
          </div>
        </div>
      </section>

      {/* WORK GRID */}
      <section style={{ background: '#f5f1eb', padding: '120px 52px' }}>
        <div style={{ maxWidth: '1200px', margin: '0 auto 72px', display: 'flex', alignItems: 'baseline', justifyContent: 'space-between' }}>
          <h2
            style={{
              fontFamily: "'DM Serif Display', Georgia, serif",
              fontSize: 'clamp(40px, 5vw, 64px)',
              fontWeight: 400,
              lineHeight: 1.05,
              color: '#0f0e0c'
            }}
          >
            Selected<br /><em style={{ fontStyle: 'italic', color: '#7a2318' }}>work.</em>
          </h2>
          <a
            href="#"
            onMouseEnter={() => setIsHovering(true)}
            onMouseLeave={() => setIsHovering(false)}
            style={{
              fontFamily: "'IBM Plex Mono', monospace",
              fontSize: '10px',
              letterSpacing: '0.12em',
              textTransform: 'uppercase',
              color: '#6b6560',
              textDecoration: 'none',
              borderBottom: '1px solid transparent',
              transition: 'color 0.2s, border-color 0.2s',
              cursor: 'none'
            }}
            onMouseOver={(e) => {
              e.currentTarget.style.color = '#0f0e0c';
              e.currentTarget.style.borderColor = '#0f0e0c';
            }}
            onMouseOut={(e) => {
              e.currentTarget.style.color = '#6b6560';
              e.currentTarget.style.borderColor = 'transparent';
            }}
          >
            All projects →
          </a>
        </div>

        <div
          style={{
            maxWidth: '1200px',
            margin: '0 auto',
            display: 'grid',
            gridTemplateColumns: '1fr 1fr 1fr',
            gap: '2px'
          }}
          className="project-bento"
        >
          {projects.map((proj, i) => (
            <a
              key={i}
              href={proj.link}
              onClick={(e) => {
                e.preventDefault();
                navigate(proj.link);
              }}
              onMouseEnter={() => setIsHovering(true)}
              onMouseLeave={() => setIsHovering(false)}
              style={{
                background: proj.featured ? '#0f0e0c' : proj.special ? '#6B3D2A' : '#faf8f5',
                border: '1px solid rgba(15,14,12,0.10)',
                padding: proj.span === 3 ? '36px 40px' : '44px 40px',
                display: 'flex',
                flexDirection: 'column',
                justifyContent: 'space-between',
                textDecoration: 'none',
                color: 'inherit',
                cursor: 'none',
                transition: 'background 0.25s ease',
                minHeight: proj.tall ? '440px' : proj.span === 3 ? 'auto' : '320px',
                gridColumn: proj.span ? `span ${proj.span}` : 'span 1'
              }}
              className="p-card"
              onMouseOver={(e) => {
                if (proj.featured) {
                  e.currentTarget.style.background = '#1a1815';
                } else if (proj.special) {
                  e.currentTarget.style.background = '#5a3323';
                } else {
                  e.currentTarget.style.background = '#ede8e0';
                }
              }}
              onMouseOut={(e) => {
                if (proj.featured) {
                  e.currentTarget.style.background = '#0f0e0c';
                } else if (proj.special) {
                  e.currentTarget.style.background = '#6B3D2A';
                } else {
                  e.currentTarget.style.background = '#faf8f5';
                }
              }}
            >
              <div>
                <div style={{ display: 'flex', alignItems: 'flex-start', justifyContent: 'space-between', marginBottom: '36px' }}>
                  <span
                    style={{
                      fontFamily: "'IBM Plex Mono', monospace",
                      fontSize: '10px',
                      letterSpacing: '0.1em',
                      color: proj.featured ? 'rgba(245,241,235,0.3)' : proj.special ? 'rgba(232,221,200,0.4)' : '#6b6560'
                    }}
                  >
                    {proj.num}
                  </span>
                  <span
                    style={{
                      fontFamily: "'IBM Plex Mono', monospace",
                      fontSize: '9px',
                      letterSpacing: '0.1em',
                      textTransform: 'uppercase',
                      color: proj.featured ? '#d4a853' : proj.special ? '#d4a853' : '#7a2318',
                      border: proj.featured ? '1px solid rgba(212,168,83,0.25)' : proj.special ? '1px solid rgba(212,168,83,0.3)' : '1px solid rgba(122,35,24,0.18)',
                      padding: '4px 10px'
                    }}
                  >
                    {proj.cat}
                  </span>
                </div>
                <div
                  style={{
                    background: proj.featured ? 'rgba(255,255,255,0.04)' : proj.special ? 'rgba(255,255,255,0.06)' : '#ede8e0',
                    border: proj.featured ? '1px solid rgba(255,255,255,0.08)' : proj.special ? '1px solid rgba(232,221,200,0.1)' : '1px solid rgba(15,14,12,0.10)',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    marginBottom: '28px',
                    height: proj.tall ? '220px' : '140px'
                  }}
                >
                  <span
                    style={{
                      fontFamily: "'IBM Plex Mono', monospace",
                      fontSize: '9px',
                      letterSpacing: '0.12em',
                      textTransform: 'uppercase',
                      color: proj.featured ? 'rgba(245,241,235,0.2)' : proj.special ? 'rgba(232,221,200,0.2)' : 'rgba(15,14,12,0.25)'
                    }}
                  >
                    Project visual
                  </span>
                </div>
                <div style={{ flex: 1 }}>
                  <p
                    style={{
                      fontFamily: "'DM Serif Display', Georgia, serif",
                      fontSize: 'clamp(24px, 2.8vw, 36px)',
                      fontWeight: 400,
                      lineHeight: 1.1,
                      color: proj.featured ? '#f5f1eb' : proj.special ? '#E8DDC8' : '#0f0e0c',
                      marginBottom: '16px'
                    }}
                  >
                    {proj.name.replace(proj.nameEm, '')} <em style={{ fontStyle: 'italic', color: proj.featured ? '#d4a853' : proj.special ? '#E8DDC8' : '#7a2318' }}>{proj.nameEm}</em>
                  </p>
                  <p
                    style={{
                      fontSize: '15px',
                      fontWeight: 300,
                      lineHeight: 1.7,
                      color: proj.featured ? 'rgba(245,241,235,0.5)' : proj.special ? 'rgba(232,221,200,0.6)' : '#6b6560',
                      maxWidth: '380px'
                    }}
                  >
                    {proj.desc}
                  </p>
                </div>
              </div>
              <div style={{ marginTop: '28px', display: 'flex', alignItems: 'flex-end', justifyContent: 'space-between' }}>
                <div style={{ display: 'flex', gap: '8px', flexWrap: 'wrap' }}>
                  {proj.tags.map((tag, ti) => (
                    <span
                      key={ti}
                      style={{
                        fontFamily: "'IBM Plex Mono', monospace",
                        fontSize: '9px',
                        letterSpacing: '0.08em',
                        textTransform: 'uppercase',
                        color: proj.featured ? 'rgba(245,241,235,0.45)' : proj.special ? 'rgba(232,221,200,0.5)' : '#6b6560',
                        border: proj.featured ? '1px solid rgba(255,255,255,0.12)' : proj.special ? '1px solid rgba(232,221,200,0.15)' : '1px solid rgba(15,14,12,0.10)',
                        padding: '4px 8px'
                      }}
                    >
                      {tag}
                    </span>
                  ))}
                </div>
                <span
                  style={{
                    fontSize: '18px',
                    color: proj.featured ? '#d4a853' : proj.special ? '#d4a853' : '#7a2318',
                    lineHeight: 1
                  }}
                >
                  ↗
                </span>
              </div>
            </a>
          ))}
        </div>
      </section>

      {/* PULL QUOTE */}
      <section style={{ background: '#f5f1eb', padding: '100px 52px' }}>
        <div
          style={{
            maxWidth: '1200px',
            margin: '0 auto',
            display: 'grid',
            gridTemplateColumns: '1fr 2fr',
            gap: '80px',
            alignItems: 'center'
          }}
          className="pull-quote-grid"
        >
          <div>
            <p
              style={{
                fontFamily: "'IBM Plex Mono', monospace",
                fontSize: '9px',
                letterSpacing: '0.18em',
                textTransform: 'uppercase',
                color: '#6b6560'
              }}
            >
              The premise
            </p>
          </div>
          <p
            style={{
              fontFamily: "'DM Serif Display', Georgia, serif",
              fontSize: 'clamp(26px, 3.5vw, 44px)',
              fontWeight: 400,
              fontStyle: 'italic',
              color: '#0f0e0c',
              lineHeight: 1.2
            }}
          >
            "The most powerful brands are <strong style={{ color: '#7a2318', fontStyle: 'normal' }}>culturally specific</strong> — not broad, not safe. Rooted in a place, a history, a community."
          </p>
        </div>
      </section>

      {/* SERVICES */}
      <section style={{ background: '#faf8f5', padding: '120px 52px' }}>
        <div style={{ maxWidth: '1200px', margin: '0 auto' }}>
          <div
            style={{
              display: 'grid',
              gridTemplateColumns: '1fr 1fr',
              gap: '96px',
              alignItems: 'end',
              marginBottom: '72px'
            }}
            className="services-top-grid"
          >
            <h2
              style={{
                fontFamily: "'DM Serif Display', Georgia, serif",
                fontSize: 'clamp(34px, 4vw, 52px)',
                fontWeight: 400,
                lineHeight: 1.1,
                color: '#0f0e0c'
              }}
            >
              What<br /><em style={{ fontStyle: 'italic', color: '#7a2318' }}>I do.</em>
            </h2>
            <p style={{ fontSize: '18px', fontWeight: 300, lineHeight: 1.75, color: '#4a4642' }}>
              The practice spans brand identity, campaign strategy, and content design. Every engagement is built around a single method — read the place, name the tension, build the reframe.
            </p>
          </div>
          <div style={{ display: 'flex', flexDirection: 'column' }}>
            {services.map((svc, i) => (
              <div
                key={i}
                style={{
                  display: 'grid',
                  gridTemplateColumns: '48px 1fr 1fr 120px',
                  gap: '32px',
                  padding: '24px 0',
                  borderTop: '1px solid rgba(15,14,12,0.10)',
                  borderBottom: i === services.length - 1 ? '1px solid rgba(15,14,12,0.10)' : 'none',
                  alignItems: 'center'
                }}
                className="svc-row"
              >
                <span
                  style={{
                    fontFamily: "'IBM Plex Mono', monospace",
                    fontSize: '10px',
                    letterSpacing: '0.1em',
                    color: '#6b6560'
                  }}
                >
                  {svc.num}
                </span>
                <p
                  style={{
                    fontFamily: "'DM Serif Display', Georgia, serif",
                    fontSize: '24px',
                    fontWeight: 400,
                    color: '#0f0e0c'
                  }}
                >
                  {svc.name.replace(svc.nameEm, '')} <em style={{ fontStyle: 'italic' }}>{svc.nameEm}</em>
                </p>
                <p style={{ fontSize: '15px', fontWeight: 300, lineHeight: 1.6, color: '#6b6560' }} className="svc-desc">
                  {svc.desc}
                </p>
                <span
                  style={{
                    fontFamily: "'IBM Plex Mono', monospace",
                    fontSize: '9px',
                    letterSpacing: '0.1em',
                    textTransform: 'uppercase',
                    color: '#7a2318',
                    border: '1px solid rgba(122,35,24,0.2)',
                    padding: '6px 12px',
                    textAlign: 'center',
                    justifySelf: 'end'
                  }}
                  className="svc-pill"
                >
                  {svc.pill}
                </span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* PROCESS */}
      <section style={{ background: '#faf8f5', padding: '120px 52px' }}>
        <div style={{ maxWidth: '1200px', margin: '0 auto' }}>
          <p
            style={{
              fontFamily: "'IBM Plex Mono', monospace",
              fontSize: '9px',
              letterSpacing: '0.2em',
              textTransform: 'uppercase',
              color: '#6b6560',
              marginBottom: '40px'
            }}
          >
            How the work gets made
          </p>
          <h2
            style={{
              fontFamily: "'DM Serif Display', Georgia, serif",
              fontSize: 'clamp(34px, 4vw, 52px)',
              fontWeight: 400,
              lineHeight: 1.1,
              color: '#0f0e0c',
              marginBottom: '72px'
            }}
          >
            A method built on<br /><em style={{ fontStyle: 'italic', color: '#7a2318' }}>close reading.</em>
          </h2>
          <div
            style={{
              display: 'grid',
              gridTemplateColumns: 'repeat(auto-fit, minmax(240px, 1fr))',
              gap: '1px',
              background: 'rgba(15,14,12,0.10)',
              border: '1px solid rgba(15,14,12,0.10)'
            }}
          >
            {processSteps.map((step, i) => (
              <div
                key={i}
                style={{
                  background: '#faf8f5',
                  padding: '44px 36px'
                }}
              >
                <span
                  style={{
                    fontFamily: "'DM Serif Display', Georgia, serif",
                    fontSize: '64px',
                    fontWeight: 400,
                    fontStyle: 'italic',
                    color: '#f0e4c4',
                    lineHeight: 1,
                    marginBottom: '24px',
                    display: 'block'
                  }}
                >
                  {step.num}
                </span>
                <h3
                  style={{
                    fontFamily: "'DM Serif Display', Georgia, serif",
                    fontSize: '22px',
                    fontWeight: 400,
                    color: '#0f0e0c',
                    marginBottom: '12px',
                    lineHeight: 1.15
                  }}
                >
                  {step.title.replace(step.titleEm, '')} <em style={{ fontStyle: 'italic', color: '#7a2318' }}>{step.titleEm}</em>
                </h3>
                <p style={{ fontSize: '15px', fontWeight: 300, lineHeight: 1.7, color: '#6b6560' }}>
                  {step.body}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* STATS */}
      <section style={{ background: '#0f0e0c', padding: '72px 52px' }}>
        <div
          style={{
            maxWidth: '1200px',
            margin: '0 auto',
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))',
            gap: '1px',
            background: 'rgba(245,241,235,0.07)',
            border: '1px solid rgba(245,241,235,0.07)'
          }}
        >
          {stats.map((stat, i) => (
            <div
              key={i}
              style={{
                background: '#0f0e0c',
                padding: '44px 36px'
              }}
            >
              <p
                style={{
                  fontFamily: "'DM Serif Display', Georgia, serif",
                  fontSize: '56px',
                  fontWeight: 400,
                  color: '#d4a853',
                  lineHeight: 1,
                  marginBottom: '12px'
                }}
              >
                {stat.num}
              </p>
              <p style={{ fontSize: '14px', fontWeight: 300, lineHeight: 1.6, color: 'rgba(245,241,235,0.42)' }}>
                {stat.body}
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* CONTACT CTA */}
      <section style={{ background: '#f5f1eb', padding: '120px 52px', borderTop: '1px solid rgba(15,14,12,0.10)' }}>
        <div
          style={{
            maxWidth: '1200px',
            margin: '0 auto',
            display: 'grid',
            gridTemplateColumns: '1fr 1fr',
            gap: '96px',
            alignItems: 'start'
          }}
          className="contact-grid"
        >
          <div>
            <h2
              style={{
                fontFamily: "'DM Serif Display', Georgia, serif",
                fontSize: 'clamp(36px, 5vw, 64px)',
                fontWeight: 400,
                lineHeight: 1.05,
                color: '#0f0e0c',
                marginBottom: '24px'
              }}
            >
              Let's build something<br /><em style={{ fontStyle: 'italic', color: '#7a2318' }}>specific.</em>
            </h2>
            <p style={{ fontSize: '18px', fontWeight: 300, lineHeight: 1.75, color: '#4a4642' }}>
              Available for brand identity, hospitality branding, and campaign strategy. Projects that require cultural fluency, lived experience, and design that does not flatten.
            </p>
          </div>
          <div style={{ paddingTop: '8px' }}>
            {[
              { key: 'Email', val: 'hello@bastiendesign.com', link: true },
              { key: 'Instagram', val: '@bastiendesign', link: true },
              { key: 'TikTok', val: '@theculturalbrief', link: true },
              { key: 'Based', val: 'Brooklyn, New York', link: false },
              { key: 'Available', val: 'New clients — 2026', link: false }
            ].map((item, i) => (
              <div
                key={i}
                style={{
                  display: 'grid',
                  gridTemplateColumns: '100px 1fr',
                  gap: '16px',
                  padding: '18px 0',
                  borderBottom: '1px solid rgba(15,14,12,0.10)'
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
                {item.link ? (
                  <a
                    href={item.key === 'Email' ? `mailto:${item.val}` : '#'}
                    onMouseEnter={() => setIsHovering(true)}
                    onMouseLeave={() => setIsHovering(false)}
                    style={{
                      fontSize: '15px',
                      fontWeight: 300,
                      color: '#0f0e0c',
                      textDecoration: 'none',
                      borderBottom: '1px solid transparent',
                      transition: 'border-color 0.2s',
                      cursor: 'none'
                    }}
                    onMouseOver={(e) => {
                      e.currentTarget.style.borderColor = '#0f0e0c';
                    }}
                    onMouseOut={(e) => {
                      e.currentTarget.style.borderColor = 'transparent';
                    }}
                  >
                    {item.val}
                  </a>
                ) : (
                  <span style={{ fontSize: '15px', fontWeight: 300, color: '#0f0e0c' }}>
                    {item.val}
                  </span>
                )}
              </div>
            ))}
          </div>
        </div>
      </section>

      <style>{`
        @keyframes marquee {
          from { transform: translateX(0); }
          to { transform: translateX(-50%); }
        }
        @media (max-width: 900px) {
          .hero-section {
            padding: 0 24px 56px !important;
          }
          .about-intro-grid,
          .services-top-grid,
          .pull-quote-grid,
          .contact-grid {
            grid-template-columns: 1fr !important;
            gap: 40px !important;
          }
          .project-bento {
            grid-template-columns: 1fr !important;
          }
          .p-card {
            grid-column: 1 !important;
          }
          .svc-row {
            grid-template-columns: 32px 1fr !important;
          }
          .svc-desc,
          .svc-pill {
            display: none !important;
          }
        }
      `}</style>
    </div>
  );
}
