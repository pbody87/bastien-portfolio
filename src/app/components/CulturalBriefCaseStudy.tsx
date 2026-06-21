import { motion, useInView } from 'motion/react';
import { useRef, useEffect, useState } from 'react';
import { ArrowLeft } from 'lucide-react';
import tcbLogo01 from '../../imports/Theculturalbrieflogo-01.PNG';
import tcbLogo02 from '../../imports/Theculturalbrieflogo-02.PNG';
import tcbLogo03 from '../../imports/Theculturalbrieflogo-03.PNG';
import tcbLogo04 from '../../imports/Theculturalbrieflogo-04.PNG';
import tcbLogo05 from '../../imports/Theculturalbrieflogo-05.PNG';
import tcbLogo06 from '../../imports/Theculturalbrieflogo-06.PNG';

export function CulturalBriefCaseStudy() {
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
    <div className="bg-[#F5F4F0] text-[#0E0E0E] overflow-x-hidden relative">
      {/* Custom Cursor */}
      <div
        className="fixed pointer-events-none z-[9999] rounded-full transition-all duration-150"
        style={{
          width: isHovering ? '36px' : '10px',
          height: isHovering ? '36px' : '10px',
          background: isHovering ? 'rgba(226, 168, 32, 0.5)' : '#0E0E0E',
          left: `${mousePosition.x}px`,
          top: `${mousePosition.y}px`,
          transform: 'translate(-50%, -50%)',
        }}
      />

      {/* Hero Section */}
      <HeroSection setIsHovering={setIsHovering} />

      {/* Overview Section */}
      <OverviewSection setIsHovering={setIsHovering} />

      {/* Format Section */}
      <FormatSection setIsHovering={setIsHovering} />

      {/* Brand Identity Section */}
      <BrandIdentitySection setIsHovering={setIsHovering} />

      {/* Production Section */}
      <ProductionSection setIsHovering={setIsHovering} />

      {/* Reframe Section */}
      <ReframeSection setIsHovering={setIsHovering} />

      {/* Deliverables Section */}
      <DeliverablesSection setIsHovering={setIsHovering} />

      {/* Reflection Section */}
      <ReflectionSection setIsHovering={setIsHovering} />

      {/* Footer */}
      <FooterSection setIsHovering={setIsHovering} />
    </div>
  );
}

function HeroSection({ setIsHovering }: { setIsHovering: (val: boolean) => void }) {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, amount: 0.3 });

  return (
    <section
      ref={ref}
      className="relative min-h-screen bg-[#0E0E0E] px-4 md:px-12 pt-40 pb-16 flex flex-col justify-end overflow-hidden"
    >
      {/* Decorative circle */}
      <div className="absolute top-[40%] right-[-10%] w-[500px] h-[500px] border border-white/5 rounded-full transform -translate-y-1/2 pointer-events-none" />

      <motion.div
        initial={{ opacity: 0, y: 40 }}
        animate={isInView ? { opacity: 1, y: 0 } : {}}
        transition={{ duration: 0.8 }}
        className="max-w-[900px]"
      >
        <p className="font-mono text-[10px] tracking-[0.18em] uppercase text-[#E2A820] mb-8">
          Content Channel — Brand Identity — 2025
        </p>

        <h1 className="font-serif text-[clamp(48px,7.5vw,96px)] leading-[0.95] text-[#F5F4F0] mb-7">
          The Cultural
          <br />
          <em className="italic text-[#E2A820]">Brief.</em>
        </h1>

        <p className="text-[20px] font-light leading-[1.6] text-[#F5F4F0]/65 max-w-[540px] mb-16">
          Every city is a brief a designer reads. A TikTok-primary, YouTube-secondary content channel that decodes cities through the lens of design — the architecture, hospitality, signage, and history that shape how a place looks and feels.
        </p>

        <div className="flex flex-wrap gap-12 border-t border-white/10 pt-8">
          <MetaItem label="Studio" value="Bastien Design" />
          <MetaItem label="Category" value="Content Channel / Brand Identity" />
          <MetaItem label="Platforms" value="TikTok — YouTube" />
          <MetaItem label="Handle" value="@bastiendesign" />
        </div>
      </motion.div>
    </section>
  );
}

function MetaItem({ label, value }: { label: string; value: string }) {
  return (
    <div className="flex flex-col gap-1.5">
      <span className="font-mono text-[9px] tracking-[0.14em] uppercase text-[#F5F4F0]/38">
        {label}
      </span>
      <span className="text-[13px] font-light text-[#F5F4F0]/80">{value}</span>
    </div>
  );
}

function OverviewSection({ setIsHovering }: { setIsHovering: (val: boolean) => void }) {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, amount: 0.2 });

  return (
    <section ref={ref} className="bg-[#faf9f6] px-4 md:px-12 py-32 relative">
      <motion.div
        initial={{ opacity: 0, y: 40 }}
        animate={isInView ? { opacity: 1, y: 0 } : {}}
        transition={{ duration: 0.8 }}
        className="max-w-[1100px] mx-auto grid md:grid-cols-2 gap-20"
      >
        <div>
          <p className="font-mono text-[9px] tracking-[0.18em] uppercase text-[#6b6560] mb-10">
            01 — The Premise
          </p>
          <h2 className="font-serif text-[clamp(34px,4vw,52px)] leading-[1.1] text-[#0E0E0E] mb-7">
            Every city is
            <br />a brief a designer
            <br />
            <em className="italic text-[#E2A820]">reads.</em>
          </h2>
          <p className="text-[18px] font-light leading-[1.75] text-[#3a3632] mb-5">
            Most design content explains what something looks like. The Cultural Brief explains why. It takes the designer's way of reading a place — the way 70 countries of travel and 18 years in hospitality trains your eye — and makes that analysis visible to an audience that wants to understand how culture becomes form.
          </p>
          <p className="text-[18px] font-light leading-[1.75] text-[#3a3632]">
            The channel opens on a place, names a tension, builds cultural and historical context, and lands on a reframe. That structure is consistent across every episode, whether the subject is Korean shop-front typography, a silversmith's studio on Eulji-ro, or the way a city decides what its streets should sound like.
          </p>
        </div>

        <div className="pt-16">
          <div className="border-t border-[#0E0E0E]/12">
            <StatItem
              label="Format"
              value="Open on place — name tension — build analysis — land on reframe"
            />
            <StatItem
              label="Primary Platform"
              value="TikTok — 75 to 90 second short-form essays in motion"
            />
            <StatItem
              label="Secondary Platform"
              value="YouTube — long-form 8 to 20 minute documentary format"
            />
            <StatItem
              label="Episodes in Development"
              value="Korean typography, Eulji-ro silversmith (AEPICE), Seoul craft series"
            />
          </div>
        </div>
      </motion.div>
    </section>
  );
}

function StatItem({ label, value }: { label: string; value: string }) {
  return (
    <div className="grid grid-cols-[140px_1fr] gap-6 py-5 border-b border-[#0E0E0E]/12">
      <span className="font-mono text-[9px] tracking-[0.12em] uppercase text-[#6b6560] pt-1">
        {label}
      </span>
      <span className="text-[15px] font-light leading-[1.5] text-[#0E0E0E]">{value}</span>
    </div>
  );
}

function FormatSection({ setIsHovering }: { setIsHovering: (val: boolean) => void }) {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, amount: 0.2 });

  const beats = [
    {
      num: '01',
      name: 'Open on Place',
      desc: 'Every episode begins in location. No introduction, no context. Just the place filling the frame. The viewer is somewhere before they know why. The visual does the work that a title card cannot.',
    },
    {
      num: '02',
      name: 'Name the Tension',
      desc: 'The hook identifies a contradiction or friction — something that doesn\'t immediately make sense about how this place looks. The 1970s shop signs surviving in modern Seoul. The silversmith working wax on the street where neon signs used to be hand-painted. The tension is what keeps the viewer through.',
    },
    {
      num: '03',
      name: 'Build the Analysis',
      desc: 'Cultural and historical context builds in layers. What was here before. What changed. Why this specific visual language emerged. Who made these decisions and what they were responding to. The analysis is always grounded in something specific — a person, a craft, a date, a material.',
    },
    {
      num: '04',
      name: 'The Reframe',
      desc: 'Every episode lands on a reframe — a new way of seeing the original image that the viewer could not have arrived at without the analysis. The sign isn\'t just old. The smith isn\'t just traditional. Something is being held that the city has not yet let go of, and the episode names what that is.',
    },
  ];

  return (
    <section ref={ref} className="bg-[#0E0E0E] px-4 md:px-12 py-32 relative">
      <motion.div
        initial={{ opacity: 0, y: 40 }}
        animate={isInView ? { opacity: 1, y: 0 } : {}}
        transition={{ duration: 0.8 }}
        className="max-w-[1100px] mx-auto"
      >
        <p className="font-mono text-[9px] tracking-[0.18em] uppercase text-[#F5F4F0]/35 mb-10">
          02 — Episode Architecture
        </p>
        <h2 className="font-serif text-[clamp(34px,4vw,52px)] leading-[1.1] text-[#F5F4F0] mb-16 max-w-[700px]">
          The structure
          <br />
          that makes every
          <br />
          <em className="italic text-[#E2A820]">episode work.</em>
        </h2>

        <div className="border-t border-white/8">
          {beats.map((beat) => (
            <div
              key={beat.num}
              className="grid md:grid-cols-[80px_1fr_1fr] gap-8 py-8 border-b border-white/8"
            >
              <span className="font-mono text-[9px] tracking-[0.14em] uppercase text-[#F5F4F0]/30 pt-1">
                {beat.num}
              </span>
              <span className="font-serif text-[20px] text-[#F5F4F0]">{beat.name}</span>
              <span className="text-[16px] font-light leading-[1.7] text-[#F5F4F0]/56">
                {beat.desc}
              </span>
            </div>
          ))}
        </div>
      </motion.div>
    </section>
  );
}

function BrandIdentitySection({ setIsHovering }: { setIsHovering: (val: boolean) => void }) {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, amount: 0.2 });

  return (
    <section ref={ref} className="bg-[#F5F4F0] px-4 md:px-12 py-32 relative">
      <motion.div
        initial={{ opacity: 0, y: 40 }}
        animate={isInView ? { opacity: 1, y: 0 } : {}}
        transition={{ duration: 0.8 }}
        className="max-w-[1100px] mx-auto"
      >
        <p className="font-mono text-[9px] tracking-[0.18em] uppercase text-[#6b6560] mb-10">
          03 — Channel Brand Identity
        </p>
        <h2 className="font-serif text-[clamp(34px,4vw,52px)] leading-[1.1] text-[#0E0E0E] mb-16">
          The visual
          <br />
          language of
          <br />
          <em className="italic text-[#E2A820]">the channel.</em>
        </h2>

        {/* Primary Logo - Full Width */}
        <div className="mb-0.5">
          <div className="bg-[#0E0E0E] flex items-center justify-center relative overflow-hidden" style={{ minHeight: '400px' }}>
            <img
              src={tcbLogo02}
              alt="The Cultural Brief primary logo"
              className="w-full h-full object-contain"
            />
            <span className="absolute bottom-3 left-4 font-mono text-[8px] tracking-[0.14em] uppercase text-white/30">
              Primary Lockup — Dark Ground
            </span>
          </div>
        </div>

        {/* Alternate Lockups Grid */}
        <div className="grid md:grid-cols-2 gap-0.5 mb-0.5">
          <div className="bg-[#0E0E0E] flex items-center justify-center relative overflow-hidden" style={{ minHeight: '320px' }}>
            <img
              src={tcbLogo04}
              alt="The Cultural Brief alternate lockup"
              className="w-full h-full object-contain"
            />
            <span className="absolute bottom-3 left-4 font-mono text-[8px] tracking-[0.14em] uppercase text-white/30">
              Alternate Position — Left Aligned
            </span>
          </div>
          <div className="grid grid-rows-2 gap-0.5">
            <div className="bg-white flex items-center justify-center relative overflow-hidden">
              <img
                src={tcbLogo01}
                alt="BRIEF wordmark centered"
                className="w-full h-full object-contain"
              />
              <span className="absolute bottom-3 left-4 font-mono text-[8px] tracking-[0.14em] uppercase text-black/30">
                BRIEF — Centered
              </span>
            </div>
            <div className="bg-white flex items-center justify-center relative overflow-hidden">
              <img
                src={tcbLogo03}
                alt="BRIEF wordmark right aligned"
                className="w-full h-full object-contain"
              />
              <span className="absolute bottom-3 left-4 font-mono text-[8px] tracking-[0.14em] uppercase text-black/30">
                BRIEF — Right Aligned
              </span>
            </div>
          </div>
        </div>

        {/* Designers Studio Sub-brand */}
        <div className="grid md:grid-cols-2 gap-0.5 mb-12">
          <div className="bg-[#0E0E0E] flex items-center justify-center relative overflow-hidden" style={{ minHeight: '320px' }}>
            <img
              src={tcbLogo05}
              alt="Designers Studio sub-brand white"
              className="w-full h-full object-contain"
            />
            <span className="absolute bottom-3 left-4 font-mono text-[8px] tracking-[0.14em] uppercase text-white/30">
              Designers Studio Sub-brand — White
            </span>
          </div>
          <div className="bg-white flex items-center justify-center relative overflow-hidden" style={{ minHeight: '320px' }}>
            <img
              src={tcbLogo06}
              alt="Designers Studio sub-brand gold"
              className="w-full h-full object-contain"
            />
            <span className="absolute bottom-3 left-4 font-mono text-[8px] tracking-[0.14em] uppercase text-black/30">
              Designers Studio Sub-brand — Gold
            </span>
          </div>
        </div>

        {/* Color & Type System */}
        <div className="grid md:grid-cols-3 gap-px bg-[#0E0E0E]/12 border border-[#0E0E0E]/12 mb-8">
          <div className="bg-[#F5F4F0] p-8">
            <p className="font-mono text-[9px] tracking-[0.14em] uppercase text-[#6b6560] mb-4">
              Color System
            </p>
            <div className="flex gap-1.5 mb-4">
              <div className="flex-1 h-12 bg-[#0E0E0E]" />
              <div className="flex-1 h-12 bg-[#F5F4F0] border border-[#0E0E0E]/10" />
              <div className="flex-1 h-12 bg-[#E2A820]" />
            </div>
            <p className="font-mono text-[9px] text-[#6b6560] leading-[1.9]">
              Ink #0E0E0E
              <br />
              Paper #F5F4F0
              <br />
              Kodak Gold #E2A820
            </p>
          </div>

          <div className="bg-[#F5F4F0] p-8">
            <p className="font-mono text-[9px] tracking-[0.14em] uppercase text-[#6b6560] mb-4">
              Type System
            </p>
            <p className="text-[22px] tracking-[0.02em] text-[#0E0E0E] mb-1" style={{ fontFamily: 'sans-serif', fontWeight: 700 }}>
              BEBAS NEUE
            </p>
            <p className="text-[13px] tracking-[0.55em] uppercase text-[#0E0E0E] mb-4" style={{ fontWeight: 500 }}>
              THE
            </p>
            <p className="font-mono text-[9px] text-[#6b6560] leading-[1.8]">
              Bebas Neue Regular<br />
              DM Sans Medium<br />
              Gold rule accent
            </p>
          </div>

          <div className="bg-[#F5F4F0] p-8">
            <p className="font-mono text-[9px] tracking-[0.14em] uppercase text-[#6b6560] mb-4">
              Lockup Variants
            </p>
            <p className="font-mono text-[9px] text-[#6b6560] leading-[1.8]">
              01 — Full name, centered
              <br />
              02 — Full name, left-aligned
              <br />
              03 — BRIEF isolated
              <br />
              04 — Sub-brand variants
            </p>
          </div>
        </div>
      </motion.div>
    </section>
  );
}

function ProductionSection({ setIsHovering }: { setIsHovering: (val: boolean) => void }) {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, amount: 0.2 });

  return (
    <section ref={ref} className="bg-[#0E0E0E] px-4 md:px-12 py-32 relative">
      <motion.div
        initial={{ opacity: 0, y: 40 }}
        animate={isInView ? { opacity: 1, y: 0 } : {}}
        transition={{ duration: 0.8 }}
        className="max-w-[1100px] mx-auto"
      >
        <p className="font-mono text-[9px] tracking-[0.18em] uppercase text-[#F5F4F0]/35 mb-10">
          04 — Production Work
        </p>
        <h2 className="font-serif text-[clamp(28px,3vw,40px)] leading-[1.2] text-[#F5F4F0] mb-16 max-w-[600px]">
          The episode.
          <br />
          <em className="italic text-[#E2A820]">In the room.</em>
        </h2>

        {/* Video Embed */}
        <div className="relative w-full pb-[56.25%] h-0 overflow-hidden mb-2">
          <iframe
            className="absolute top-0 left-0 w-full h-full"
            src="https://www.youtube.com/embed/HxFpR7bxvOc"
            title="The Cultural Brief — Channel Launch Teaser"
            allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
            allowFullScreen
          />
        </div>
        <div className="flex justify-between items-center py-4 pb-8">
          <span className="font-mono text-[9px] tracking-[0.14em] uppercase text-[#F5F4F0]/35">
            Channel Launch Teaser — Episode 001 — Seoul, South Korea
          </span>
          <span className="font-mono text-[9px] tracking-[0.14em] uppercase text-[#F5F4F0]/35">
            Designers Studio — 2026
          </span>
        </div>
      </motion.div>
    </section>
  );
}

function ReframeSection({ setIsHovering }: { setIsHovering: (val: boolean) => void }) {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, amount: 0.2 });

  return (
    <section ref={ref} className="bg-[#1a3a52] px-4 md:px-12 py-32">
      <motion.div
        initial={{ opacity: 0, y: 40 }}
        animate={isInView ? { opacity: 1, y: 0 } : {}}
        transition={{ duration: 0.8 }}
        className="max-w-[800px] mx-auto text-center"
      >
        <p className="font-mono text-[9px] tracking-[0.18em] uppercase text-[#E2A820] mb-10">
          The Channel Premise
        </p>
        <h2 className="font-serif text-[clamp(28px,4vw,52px)] leading-[1.2] text-[#F5F4F0] mb-8">
          Most people visit places.
          <br />
          <em className="italic text-[#E2A820]">I read them.</em>
        </h2>
        <p className="text-[18px] font-light leading-[1.75] text-[#F5F4F0]/62 max-w-[600px] mx-auto">
          The Cultural Brief is built on the premise that every city communicates — in its signage, its materials, its spatial decisions, its persistence or erasure of what came before. A designer who has moved through 70 countries has developed an eye for that language. This channel is where that eye does its work in public.
        </p>
      </motion.div>
    </section>
  );
}

function DeliverablesSection({ setIsHovering }: { setIsHovering: (val: boolean) => void }) {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, amount: 0.2 });

  const deliverables = [
    {
      num: '01',
      title: 'Content Strategy & Channel Brief',
      desc: 'Platform strategy, episode architecture, audience definition, content pillars, posting cadence',
    },
    {
      num: '02',
      title: 'Channel Brand Identity',
      desc: 'Wordmark, icon mark, color system, typography, episode card template, brand principles',
    },
    {
      num: '03',
      title: 'Channel Launch Teaser Script',
      desc: '30-second channel-level teaser for the full series, distinct from episode content',
    },
    {
      num: '04',
      title: 'AEPICE Silversmith — Episode Script PDF',
      desc: 'Episode 02 production script for designer Ji-ae Kim\'s studio on Eulji-ro, Seoul',
    },
    {
      num: '05',
      title: 'Designers Studio YouTube Cover — Episode 001',
      desc: 'Seoul edition cover — Bebas Neue and Kodak Gold type system applied to original photography',
    },
    {
      num: '06',
      title: 'TikTok Phone Mockup',
      desc: 'Interactive channel preview using AEPICE studio imagery — production asset for pitch and portfolio',
    },
  ];

  return (
    <section ref={ref} className="bg-[#faf9f6] px-4 md:px-12 py-32 relative">
      <motion.div
        initial={{ opacity: 0, y: 40 }}
        animate={isInView ? { opacity: 1, y: 0 } : {}}
        transition={{ duration: 0.8 }}
        className="max-w-[1100px] mx-auto"
      >
        <p className="font-mono text-[9px] tracking-[0.18em] uppercase text-[#6b6560] mb-10">
          05 — Deliverables
        </p>
        <h2 className="font-serif text-[clamp(34px,4vw,52px)] leading-[1.1] text-[#0E0E0E] mb-16">
          What was
          <br />
          <em className="italic text-[#E2A820]">produced.</em>
        </h2>

        <div className="border-t border-[#0E0E0E]/12">
          {deliverables.map((item) => (
            <div
              key={item.num}
              className="grid md:grid-cols-[60px_1fr_1fr] gap-8 py-7 border-b border-[#0E0E0E]/12"
            >
              <span className="font-mono text-[10px] tracking-[0.1em] text-[#6b6560] pt-1">
                {item.num}
              </span>
              <span className="text-[17px] leading-[1.4] text-[#0E0E0E]">{item.title}</span>
              <span className="text-[15px] font-light leading-[1.6] text-[#6b6560]">
                {item.desc}
              </span>
            </div>
          ))}
        </div>
      </motion.div>
    </section>
  );
}

function ReflectionSection({ setIsHovering }: { setIsHovering: (val: boolean) => void }) {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, amount: 0.2 });

  const tags = [
    'Content Strategy',
    'Channel Brand Identity',
    'Script Writing',
    'Storyboarding',
    'TikTok',
    'YouTube',
    'Design Criticism',
    'Cultural Analysis',
    'Seoul',
    'Typography',
    'Place-Based Storytelling',
    'Craft',
  ];

  return (
    <section ref={ref} className="bg-[#0E0E0E] px-4 md:px-12 py-32 relative">
      <motion.div
        initial={{ opacity: 0, y: 40 }}
        animate={isInView ? { opacity: 1, y: 0 } : {}}
        transition={{ duration: 0.8 }}
        className="max-w-[1100px] mx-auto grid md:grid-cols-2 gap-20"
      >
        <div>
          <h2 className="font-serif text-[clamp(28px,3.5vw,46px)] leading-[1.15] text-[#F5F4F0] mb-7">
            Design as
            <br />
            <em className="italic text-[#E2A820]">a way of seeing.</em>
          </h2>
          <p className="text-[18px] font-light leading-[1.75] text-[#F5F4F0]/62 mb-5">
            The Cultural Brief is not a content strategy layered on top of a creative practice. It is the creative practice. The research that goes into each episode — the cultural history, the material references, the specific human beings whose work anchors every story — is the same research that informs brand identity work at the studio level.
          </p>
          <p className="text-[18px] font-light leading-[1.75] text-[#F5F4F0]/62">
            The channel is where that thinking becomes public. Every episode makes a case for the same argument: that design is not decorative. It is a record of decisions made by people in specific circumstances, and reading those decisions carefully tells you something true about the place that made them.
          </p>
        </div>

        <div className="pt-5">
          <div className="flex flex-wrap gap-2.5">
            {tags.map((tag) => (
              <span
                key={tag}
                className="font-mono text-[10px] tracking-[0.1em] uppercase text-[#F5F4F0]/50 border border-white/10 px-3.5 py-2"
              >
                {tag}
              </span>
            ))}
          </div>
        </div>
      </motion.div>
    </section>
  );
}

function FooterSection({ setIsHovering }: { setIsHovering: (val: boolean) => void }) {
  return (
    <footer className="bg-[#0E0E0E] border-t border-white/8 px-4 md:px-12 py-10 flex flex-col md:flex-row justify-between items-center gap-4">
      <span className="font-mono text-[10px] tracking-[0.1em] uppercase text-[#F5F4F0]/30">
        Bastien Design · The Cultural Brief · 2025
      </span>
      <a
        href="/portfolio"
        className="font-mono text-[10px] tracking-[0.1em] uppercase text-[#F5F4F0]/40 border-b border-transparent hover:text-[#F5F4F0] hover:border-[#F5F4F0] transition-all flex items-center gap-2"
        onMouseEnter={() => setIsHovering(true)}
        onMouseLeave={() => setIsHovering(false)}
      >
        <ArrowLeft size={12} />
        Back to Portfolio
      </a>
    </footer>
  );
}

// Add custom fonts via style injection
const style = document.createElement('style');
style.textContent = `
  @import url('https://fonts.googleapis.com/css2?family=Bebas+Neue&family=DM+Sans:wght@400;500&family=DM+Serif+Display:ital@0;1&family=Crimson+Pro:ital,wght@0,300;0,400;1,300;1,400&family=IBM+Plex+Mono:wght@400;500&display=swap');

  .font-serif {
    font-family: 'DM Serif Display', Georgia, serif;
  }

  .font-mono {
    font-family: 'IBM Plex Mono', 'Courier New', monospace;
  }
`;
document.head.appendChild(style);
