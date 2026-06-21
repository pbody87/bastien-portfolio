import { motion, useInView } from 'motion/react';
import { useRef, useEffect, useState } from 'react';
import { ArrowRight, ArrowLeft } from 'lucide-react';

export function MinimalistBrandCaseStudy() {
  const [mousePosition, setMousePosition] = useState({ x: 0, y: 0 });
  const [isHovering, setIsHovering] = useState(false);

  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      setMousePosition({ x: e.clientX, y: e.clientY });
    };
    window.addEventListener('mousemove', handleMouseMove);
    return () => window.removeEventListener('mousemove', handleMouseMove);
  }, []);

  return (
    <div className="bg-[#F2EDE4] text-[#1C1915] overflow-x-hidden relative">
      {/* Custom Cursor */}
      <div
        className="fixed pointer-events-none z-[9999] rounded-full transition-all duration-100 mix-blend-multiply"
        style={{
          width: isHovering ? '36px' : '10px',
          height: isHovering ? '36px' : '10px',
          background: isHovering ? 'rgba(45, 74, 62, 0.3)' : '#1C1915',
          left: `${mousePosition.x}px`,
          top: `${mousePosition.y}px`,
          transform: 'translate(-50%, -50%)',
        }}
      />

      {/* Hero Section */}
      <HeroSection setIsHovering={setIsHovering} />

      {/* Problem Section */}
      <ProblemSection setIsHovering={setIsHovering} />

      {/* Strategy Section */}
      <StrategySection setIsHovering={setIsHovering} />

      {/* Visual Identity Section */}
      <VisualIdentitySection setIsHovering={setIsHovering} />

      {/* Applications Section */}
      <ApplicationsSection setIsHovering={setIsHovering} />

      {/* Impact Section */}
      <ImpactSection setIsHovering={setIsHovering} />

      {/* Navigation */}
      <NavigationSection setIsHovering={setIsHovering} />
    </div>
  );
}

function HeroSection({ setIsHovering }: { setIsHovering: (val: boolean) => void }) {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, amount: 0.3 });

  return (
    <section 
      ref={ref}
      className="min-h-screen px-4 md:px-12 lg:px-[120px] pt-36 pb-20 grid md:grid-cols-2 gap-0 items-end relative overflow-hidden"
    >
      {/* Background gradient */}
      <div 
        className="absolute top-0 left-0 right-0 bottom-0 pointer-events-none"
        style={{
          background: 'radial-gradient(ellipse 60% 80% at 70% 30%, rgba(42,74,62,0.04) 0%, transparent 70%)'
        }}
      />

      {/* Left - Meta */}
      <motion.div 
        className="flex flex-col gap-8 pb-2 relative z-10"
        initial={{ opacity: 0, y: 40 }}
        animate={isInView ? { opacity: 1, y: 0 } : {}}
        transition={{ duration: 0.8 }}
      >
        <span className="font-mono text-[11px] tracking-[0.12em] uppercase text-[#1C1915]/60">
          Case Study · 2024
        </span>
        
        <h1 className="font-serif text-[clamp(52px,6vw,88px)] leading-[1.0] tracking-[-0.02em]">
          Crime Victims<br />
          Treatment<br />
          <em className="italic text-[#2D4A3E]">Center</em>
        </h1>

        <div className="flex flex-wrap gap-2 mt-2">
          <span className="tag">Brand Identity</span>
          <span className="tag">Visual System</span>
          <span className="tag">Nonprofit</span>
          <span className="tag">Trauma-Informed Design</span>
        </div>
      </motion.div>

      {/* Right - Description & Stats */}
      <motion.div
        className="md:pl-20 pb-2 flex flex-col gap-12 justify-end mt-12 md:mt-0 relative z-10"
        initial={{ opacity: 0, y: 40 }}
        animate={isInView ? { opacity: 1, y: 0 } : {}}
        transition={{ duration: 0.8, delay: 0.2 }}
      >
        <p className="font-serif text-[22px] font-light leading-[1.55] text-[#1C1915] max-w-[480px]">
          A complete visual identity redesign for a New York City organization providing trauma-informed care, advocacy, and support for survivors of violence. The brief wasn't about looking better — it was about feeling safer.
        </p>

        <div className="grid grid-cols-3 gap-6 border-t border-[#1C1915]/8 pt-8">
          <div>
            <span className="font-mono text-[10px] tracking-[0.1em] uppercase text-[#1C1915]/60 block mb-1.5">
              Sector
            </span>
            <span className="font-serif text-[16px] text-[#1C1915]">
              Healthcare / Advocacy
            </span>
          </div>
          <div>
            <span className="font-mono text-[10px] tracking-[0.1em] uppercase text-[#1C1915]/60 block mb-1.5">
              Deliverable
            </span>
            <span className="font-serif text-[16px] text-[#1C1915]">
              Full Identity System
            </span>
          </div>
          <div>
            <span className="font-mono text-[10px] tracking-[0.1em] uppercase text-[#1C1915]/60 block mb-1.5">
              Disciplines
            </span>
            <span className="font-serif text-[16px] text-[#1C1915]">
              Branding, Strategy, Art Direction
            </span>
          </div>
        </div>
      </motion.div>

      {/* Scroll Hint */}
      <div className="absolute bottom-12 left-4 md:left-12 lg:left-[120px] font-mono text-[10px] tracking-[0.12em] uppercase text-[#1C1915]/30 flex items-center gap-4">
        Scroll
        <motion.div
          className="w-12 h-px bg-[#1C1915]/30"
          animate={{
            scaleX: [1, 0.4, 1],
            opacity: [0.5, 1, 0.5]
          }}
          transition={{
            duration: 2,
            repeat: Infinity,
            ease: "easeInOut"
          }}
        />
      </div>
    </section>
  );
}

function ProblemSection({ setIsHovering }: { setIsHovering: (val: boolean) => void }) {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, amount: 0.2 });

  return (
    <section
      ref={ref}
      className="px-4 md:px-12 lg:px-[120px] py-32 relative"
    >
      <motion.div
        initial={{ opacity: 0, y: 40 }}
        animate={isInView ? { opacity: 1, y: 0 } : {}}
        transition={{ duration: 0.8 }}
      >
        <span className="font-mono text-[10px] tracking-[0.12em] uppercase text-[#1C1915]/40 block mb-8">
          01 — Context
        </span>

        <h2 className="font-serif text-[clamp(36px,4.5vw,64px)] leading-[1.1] tracking-[-0.02em] mb-12 max-w-[900px]">
          How design shapes feelings<br />
          <em className="italic text-[#2D4A3E]">before words do</em>
        </h2>

        <div className="grid md:grid-cols-[1.2fr_1fr] gap-x-20 gap-y-12">
          <div>
            <p className="body-text mb-6">
              When someone in crisis arrives at the Crime Victims Treatment Center, design is already working. Before they speak to anyone, before they read anything, the space — and the brand — is sending signals.
            </p>
            <p className="body-text mb-6">
              Old healthcare branding in this sector defaults to either institutional sterility (white walls, sans-serif bureaucracy) or overly soothing pastels that patronize. Both extremes fail the people they claim to serve.
            </p>
            <p className="body-text">
              CVTC's existing identity felt more like city infrastructure than a place of care. Cold blues, detached typography, and zero visual warmth. Survivors don't need clinical distance. They need human connection, without overpromising comfort.
            </p>
          </div>

          <div className="md:pt-16">
            <div className="bg-[#2D4A3E]/5 rounded-sm p-8 border border-[#1C1915]/8">
              <h3 className="font-serif text-[18px] mb-4 italic">The Brief</h3>
              <p className="body-text text-[16px]">
                Create a visual identity that feels grounded, trustworthy, and warm — without infantilizing survivors or sanitizing their experiences. The system needed to work across clinical settings, advocacy materials, and digital platforms.
              </p>
            </div>
          </div>
        </div>
      </motion.div>
    </section>
  );
}

function StrategySection({ setIsHovering }: { setIsHovering: (val: boolean) => void }) {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, amount: 0.2 });

  return (
    <section
      ref={ref}
      className="px-4 md:px-12 lg:px-[120px] py-32 bg-[#FDFBF7]"
    >
      <motion.div
        initial={{ opacity: 0, y: 40 }}
        animate={isInView ? { opacity: 1, y: 0 } : {}}
        transition={{ duration: 0.8 }}
      >
        <span className="font-mono text-[10px] tracking-[0.12em] uppercase text-[#1C1915]/40 block mb-8">
          02 — Approach
        </span>

        <h2 className="font-serif text-[clamp(36px,4.5vw,64px)] leading-[1.1] tracking-[-0.02em] mb-16 max-w-[900px]">
          Trauma-informed design<br />
          <em className="italic text-[#2D4A3E]">isn't a style, it's a framework</em>
        </h2>

        <div className="grid md:grid-cols-3 gap-12">
          <div>
            <h3 className="font-serif text-[20px] mb-4">Safety First</h3>
            <p className="body-text text-[16px]">
              Every visual choice was evaluated through a trauma-informed lens. Avoid red (associations with danger, blood). Limit high contrast (can trigger hypervigilance). Use soft, natural tones that don't demand attention.
            </p>
          </div>

          <div>
            <h3 className="font-serif text-[20px] mb-4">Quiet Strength</h3>
            <p className="body-text text-[16px]">
              The identity needed to project competence without corporate coldness. Serif typography for warmth and credibility. Generous whitespace to reduce cognitive load. A palette that feels grounded, not performatively "caring."
            </p>
          </div>

          <div>
            <h3 className="font-serif text-[20px] mb-4">Human-Centered</h3>
            <p className="body-text text-[16px]">
              We workshopped the visual system with staff and survivors. Not just "what looks nice" but "what feels safe." Their input shaped everything from color intensity to the rhythm of text layouts.
            </p>
          </div>
        </div>
      </motion.div>
    </section>
  );
}

function VisualIdentitySection({ setIsHovering }: { setIsHovering: (val: boolean) => void }) {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, amount: 0.2 });

  return (
    <section
      ref={ref}
      className="px-4 md:px-12 lg:px-[120px] py-32 relative"
    >
      <motion.div
        initial={{ opacity: 0, y: 40 }}
        animate={isInView ? { opacity: 1, y: 0 } : {}}
        transition={{ duration: 0.8 }}
      >
        <span className="font-mono text-[10px] tracking-[0.12em] uppercase text-[#1C1915]/40 block mb-8">
          03 — Visual System
        </span>

        <h2 className="font-serif text-[clamp(36px,4.5vw,64px)] leading-[1.1] tracking-[-0.02em] mb-12">
          Typography, color, form
        </h2>

        <div className="mb-20">
          <h3 className="font-serif text-[24px] mb-6 italic">Type System</h3>
          <p className="body-text max-w-[700px] mb-12">
            DM Serif Display for headlines: elegant, grounded, human. IBM Plex Mono for metadata and labels: functional without being cold. Crimson Pro for body copy: highly legible, warm, editorially refined. No geometric sans-serifs screaming "tech startup."
          </p>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            <div className="bg-white rounded-sm p-12 border border-[#1C1915]/8">
              <h1 className="font-serif text-[56px] leading-[1.0] tracking-[-0.02em] text-[#1C1915]">
                Aa
              </h1>
              <p className="font-mono text-[10px] tracking-[0.12em] uppercase text-[#1C1915]/60 mt-6">
                DM Serif Display — Headlines
              </p>
            </div>

            <div className="bg-white rounded-sm p-12 border border-[#1C1915]/8">
              <p className="font-serif text-[22px] leading-[1.55] text-[#1C1915]">
                The quick brown fox jumps over the lazy dog. Pack my box with five dozen liquor jugs.
              </p>
              <p className="font-mono text-[10px] tracking-[0.12em] uppercase text-[#1C1915]/60 mt-6">
                Crimson Pro — Body Text
              </p>
            </div>
          </div>
        </div>

        <div>
          <h3 className="font-serif text-[24px] mb-6 italic">Color Palette</h3>
          <p className="body-text max-w-[700px] mb-12">
            Forest green as the primary: trustworthy, organic, calm. Cream as the dominant background: softer than white, easier on the eyes, creates visual breathing room. Charcoal for text: high contrast without harshness. Muted sage as an accent: nature-derived, non-triggering.
          </p>

          <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
            <div>
              <div className="aspect-square rounded-sm mb-4" style={{ backgroundColor: '#2D4A3E' }} />
              <p className="font-mono text-[10px] tracking-[0.1em] uppercase text-[#1C1915]/60">
                Forest Green
              </p>
              <p className="font-mono text-[12px] text-[#1C1915]">#2D4A3E</p>
            </div>

            <div>
              <div className="aspect-square rounded-sm mb-4 border border-[#1C1915]/8" style={{ backgroundColor: '#F2EDE4' }} />
              <p className="font-mono text-[10px] tracking-[0.1em] uppercase text-[#1C1915]/60">
                Cream
              </p>
              <p className="font-mono text-[12px] text-[#1C1915]">#F2EDE4</p>
            </div>

            <div>
              <div className="aspect-square rounded-sm mb-4" style={{ backgroundColor: '#1C1915' }} />
              <p className="font-mono text-[10px] tracking-[0.1em] uppercase text-[#1C1915]/60">
                Charcoal
              </p>
              <p className="font-mono text-[12px] text-[#1C1915]">#1C1915</p>
            </div>

            <div>
              <div className="aspect-square rounded-sm mb-4" style={{ backgroundColor: '#A5B5A0' }} />
              <p className="font-mono text-[10px] tracking-[0.1em] uppercase text-[#1C1915]/60">
                Sage
              </p>
              <p className="font-mono text-[12px] text-[#1C1915]">#A5B5A0</p>
            </div>
          </div>
        </div>
      </motion.div>
    </section>
  );
}

function ApplicationsSection({ setIsHovering }: { setIsHovering: (val: boolean) => void }) {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, amount: 0.2 });

  return (
    <section
      ref={ref}
      className="px-4 md:px-12 lg:px-[120px] py-32 bg-[#FDFBF7]"
    >
      <motion.div
        initial={{ opacity: 0, y: 40 }}
        animate={isInView ? { opacity: 1, y: 0 } : {}}
        transition={{ duration: 0.8 }}
      >
        <span className="font-mono text-[10px] tracking-[0.12em] uppercase text-[#1C1915]/40 block mb-8">
          04 — In Practice
        </span>

        <h2 className="font-serif text-[clamp(36px,4.5vw,64px)] leading-[1.1] tracking-[-0.02em] mb-16">
          Where the system lives
        </h2>

        <div className="grid md:grid-cols-2 gap-16">
          <div>
            <h3 className="font-serif text-[22px] mb-4 italic">Print Collateral</h3>
            <p className="body-text">
              Intake forms, informational brochures, and resource guides now feel approachable rather than bureaucratic. Layouts prioritize legibility and whitespace. Imagery (when used) is abstract and calming — no stock photography of diverse hands holding each other.
            </p>
          </div>

          <div>
            <h3 className="font-serif text-[22px] mb-4 italic">Digital Presence</h3>
            <p className="body-text">
              The website redesign emphasized clear navigation and plain language. No auto-playing videos, no aggressive CTAs. Information architecture designed around what someone in crisis actually needs to find quickly: locations, hours, services.
            </p>
          </div>

          <div>
            <h3 className="font-serif text-[22px] mb-4 italic">Environmental Graphics</h3>
            <p className="body-text">
              Wayfinding signage in clinical spaces uses the soft color palette and clear typography. Waiting rooms feature subtle branded elements that reinforce the organization's identity without feeling like advertising.
            </p>
          </div>

          <div>
            <h3 className="font-serif text-[22px] mb-4 italic">Staff Materials</h3>
            <p className="body-text">
              Business cards, email signatures, and presentation templates all carry the system forward. Internal documents now feel cohesive with public-facing materials, reinforcing organizational professionalism and care.
            </p>
          </div>
        </div>
      </motion.div>
    </section>
  );
}

function ImpactSection({ setIsHovering }: { setIsHovering: (val: boolean) => void }) {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, amount: 0.2 });

  return (
    <section
      ref={ref}
      className="px-4 md:px-12 lg:px-[120px] py-40"
    >
      <motion.div
        initial={{ opacity: 0, y: 40 }}
        animate={isInView ? { opacity: 1, y: 0 } : {}}
        transition={{ duration: 0.8 }}
        className="text-center max-w-[900px] mx-auto"
      >
        <span className="font-mono text-[10px] tracking-[0.12em] uppercase text-[#1C1915]/40 block mb-8">
          05 — Outcome
        </span>

        <h2 className="font-serif text-[clamp(36px,4.5vw,64px)] leading-[1.1] tracking-[-0.02em] mb-12">
          A system that serves,<br />
          <em className="italic text-[#2D4A3E]">not just represents</em>
        </h2>

        <p className="body-text text-[20px] mb-12">
          The new identity launched in early 2024. Staff feedback has been overwhelmingly positive — they report feeling the brand "finally matches the work we do." More importantly, the visual system has helped CVTC differentiate itself in a crowded nonprofit landscape, making it easier to secure funding and partnerships.
        </p>

        <p className="body-text text-[18px] text-[#1C1915]/60">
          Design isn't therapy, but it can create the conditions for healing. This project was a lesson in restraint — knowing when less is more, when to hold back, when to let the work speak for itself.
        </p>
      </motion.div>
    </section>
  );
}

function NavigationSection({ setIsHovering }: { setIsHovering: (val: boolean) => void }) {
  return (
    <section className="px-4 md:px-12 lg:px-[120px] py-24 border-t border-[#1C1915]/8 relative">
      <div className="flex flex-col md:flex-row justify-between items-center gap-8">
        <motion.a
          href="/portfolio"
          className="flex items-center gap-3 font-mono text-[11px] tracking-[0.12em] uppercase text-[#1C1915] hover:text-[#2D4A3E] transition-colors"
          whileHover={{ x: -4 }}
          onMouseEnter={() => setIsHovering(true)}
          onMouseLeave={() => setIsHovering(false)}
        >
          <ArrowLeft size={16} />
          Back to Portfolio
        </motion.a>

        <motion.a
          href="/case-study/anju"
          className="flex items-center gap-3 font-mono text-[11px] tracking-[0.12em] uppercase text-[#1C1915] hover:text-[#2D4A3E] transition-colors"
          whileHover={{ x: 4 }}
          onMouseEnter={() => setIsHovering(true)}
          onMouseLeave={() => setIsHovering(false)}
        >
          Next Case Study
          <ArrowRight size={16} />
        </motion.a>
      </div>
    </section>
  );
}

// CSS for tags
const style = document.createElement('style');
style.textContent = `
  .tag {
    font-family: 'IBM Plex Mono', monospace;
    font-size: 10px;
    font-weight: 500;
    letter-spacing: 0.1em;
    text-transform: uppercase;
    padding: 5px 12px;
    border: 1px solid rgba(28, 25, 21, 0.3);
    border-radius: 100px;
    color: rgba(28, 25, 21, 0.6);
    display: inline-block;
  }

  .body-text {
    font-family: 'Crimson Pro', Georgia, serif;
    font-size: 19px;
    font-weight: 300;
    line-height: 1.65;
    color: #1C1915;
  }

  .font-serif {
    font-family: 'DM Serif Display', Georgia, serif;
  }

  .font-mono {
    font-family: 'IBM Plex Mono', 'Courier New', monospace;
  }
`;
document.head.appendChild(style);