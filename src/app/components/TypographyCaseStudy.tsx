import { motion, useScroll, useTransform } from 'motion/react';
import { useRef } from 'react';
import { ImageWithFallback } from './figma/ImageWithFallback';
import { ArrowRight } from 'lucide-react';

export function TypographyCaseStudy() {
  const heroRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: heroRef,
    offset: ["start start", "end start"],
    layoutEffect: false
  });

  const heroOpacity = useTransform(scrollYProgress, [0, 0.5], [1, 0]);
  const heroScale = useTransform(scrollYProgress, [0, 0.5], [1, 0.95]);

  const letterAnimation = {
    hidden: { opacity: 0, y: 50 },
    visible: (i: number) => ({
      opacity: 1,
      y: 0,
      transition: {
        delay: i * 0.05,
        duration: 0.5,
        ease: [0.33, 1, 0.68, 1]
      }
    })
  };

  const projectType = "Typography × Experimental Design";
  const title = "LETTERFORMS";

  return (
    <div className="pt-16 bg-[#0a0a0a] px-4 md:px-12 lg:px-[120px] relative">
      <motion.section
        ref={heroRef}
        className="relative h-screen flex items-center justify-center overflow-hidden bg-gradient-to-br from-[#1a1a1a] to-[#0a0a0a]"
        style={{ opacity: heroOpacity, scale: heroScale }}
      >
        <motion.div
          className="absolute top-[-200px] right-[-200px] w-[600px] h-[600px] rounded-full opacity-10"
          style={{
            background: 'radial-gradient(circle, rgba(236, 72, 153, 1) 0%, transparent 70%)'
          }}
          animate={{
            scale: [1, 1.2, 1],
            opacity: [0.1, 0.15, 0.1]
          }}
          transition={{
            duration: 8,
            repeat: Infinity,
            ease: "easeInOut"
          }}
        />

        <div className="relative z-10 text-center px-4">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="mb-6 tracking-[3px] uppercase text-[#EC4899]"
            style={{ fontSize: '14px', fontWeight: 500 }}
          >
            {projectType.split('').map((char, i) => (
              <motion.span
                key={i}
                custom={i}
                variants={letterAnimation}
                initial="hidden"
                animate="visible"
                className="inline-block"
              >
                {char === ' ' ? '\u00A0' : char}
              </motion.span>
            ))}
          </motion.div>

          <h1 className="mb-6 text-white" style={{ fontSize: 'clamp(60px, 8vw, 120px)', fontWeight: 700, letterSpacing: '-2px' }}>
            {title.split('').map((char, i) => (
              <motion.span
                key={i}
                custom={i + projectType.length}
                variants={letterAnimation}
                initial="hidden"
                animate="visible"
                className="inline-block"
              >
                {char}
              </motion.span>
            ))}
          </h1>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 1.2 }}
            className="text-[#999] italic"
            style={{ fontSize: 'clamp(20px, 3vw, 32px)', fontWeight: 300 }}
          >
            Breaking the rules to find new ones.
          </motion.p>
        </div>
      </motion.section>

      <section className="py-32 px-4 bg-[#0a0a0a] relative">
        <div className="max-w-[1400px] mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-16 mb-20"
          >
            <InfoItem title="Client" text="Personal Exploration" />
            <InfoItem title="Services" text="Type Design, Experimental Typography, Print Design" />
            <InfoItem title="Industry" text="Design, Print, Editorial" />
            <InfoItem title="Year" text="2024" />
          </motion.div>

          <motion.p
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="text-[#f5f5f5] max-w-[1000px]"
            style={{ fontSize: '28px', lineHeight: 1.6, fontWeight: 300 }}
          >
            An experimental typography project that pushes the boundaries of letterform construction. This exploration investigates the tension between legibility and abstraction, questioning what makes type readable and recognizable.
          </motion.p>
        </div>
      </section>

      <section className="py-24 px-4 relative">
        <div className="max-w-[1400px] mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="mb-8 tracking-[3px] uppercase text-[#EC4899]"
            style={{ fontSize: '14px' }}
          >
            01 — The Challenge
          </motion.div>

          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="mb-8 text-white"
            style={{ fontSize: 'clamp(32px, 5vw, 56px)', fontWeight: 600, letterSpacing: '-1px' }}
          >
            How far can you deconstruct before meaning collapses?
          </motion.h2>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2 }}
            className="text-[#ccc] max-w-[900px] mb-20"
            style={{ fontSize: '20px', lineHeight: 1.8 }}
          >
            Typography has rules for good reason—legibility, readability, hierarchy. But rules can also be constraints that prevent discovery. This project asks: what happens when we intentionally break the fundamentals?
          </motion.p>

          <div className="grid md:grid-cols-2 gap-20">
            <TwoColItem
              title="The Problem"
              text="Most typography work prioritizes function over form. While necessary for communication design, this leaves little room for exploration, experimentation, and pushing boundaries. Typography as art, not just utility."
            />
            <TwoColItem
              title="The Opportunity"
              text="Create letterforms that exist at the edge of recognition. Forms that challenge viewers to decode meaning, creating active participation rather than passive reading. Typography that makes you work for it."
              delay={0.2}
            />
          </div>
        </div>
      </section>

      <section className="py-24 px-4 bg-[#0f0f0f] relative">
        <div className="max-w-[1400px] mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="mb-8 tracking-[3px] uppercase text-[#EC4899]"
            style={{ fontSize: '14px' }}
          >
            02 — Conceptual Approach
          </motion.div>

          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="mb-8 text-white"
            style={{ fontSize: 'clamp(32px, 5vw, 56px)', fontWeight: 600, letterSpacing: '-1px' }}
          >
            Methodology over outcome
          </motion.h2>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2 }}
            className="text-[#ccc] max-w-[900px] mb-16"
            style={{ fontSize: '20px', lineHeight: 1.8 }}
          >
            The process involved systematic deconstruction. Start with classical letterforms, then apply constraints: geometric reduction, modular construction, negative space manipulation, rotational symmetry. See what survives.
          </motion.p>

          <div className="grid md:grid-cols-3 gap-10">
            <BrandItem
              title="Method 01: Reduction"
              text="Strip letterforms down to their essential geometric components. How few lines can define an 'A'? When does simplification become abstraction?"
            />
            <BrandItem
              title="Method 02: Modularity"
              text="Build an entire alphabet from 3-5 reusable shapes. Force consistency to reveal character personality through minimal variation."
              delay={0.15}
            />
            <BrandItem
              title="Method 03: Inversion"
              text="Design the negative space first, let the letters emerge from absence. What we don't see defines what we do."
              delay={0.3}
            />
          </div>
        </div>
      </section>

      <section className="py-24 px-4 relative">
        <div className="max-w-[1400px] mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="mb-8 tracking-[3px] uppercase text-[#EC4899]"
            style={{ fontSize: '14px' }}
          >
            03 — Explorations
          </motion.div>

          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="mb-8 text-white"
            style={{ fontSize: 'clamp(32px, 5vw, 56px)', fontWeight: 600, letterSpacing: '-1px' }}
          >
            Visual discoveries through iteration
          </motion.h2>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2 }}
            className="text-[#ccc] max-w-[900px] mb-16"
            style={{ fontSize: '20px', lineHeight: 1.8 }}
          >
            Each exploration series produced unexpected results. Some letterforms remained legible despite extreme distortion. Others became beautiful failures—unreadable but visually compelling.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.3 }}
            className="mb-5"
          >
            <ImageWithFallback
              src="https://images.unsplash.com/photo-1704918604737-6a42eacee2d2?w=1400&h=800&fit=crop"
              alt="Typography Exploration"
              className="w-full h-auto rounded-lg"
            />
            <p className="text-center text-[#666] mt-5" style={{ fontSize: '14px', letterSpacing: '1px' }}>
              Geometric reduction series showing progressive abstraction
            </p>
          </motion.div>
        </div>
      </section>

      <section className="py-24 px-4 bg-[#0f0f0f] relative">
        <div className="max-w-[1400px] mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="mb-8 tracking-[3px] uppercase text-[#EC4899]"
            style={{ fontSize: '14px' }}
          >
            04 — Final Forms
          </motion.div>

          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="mb-8 text-white"
            style={{ fontSize: 'clamp(32px, 5vw, 56px)', fontWeight: 600, letterSpacing: '-1px' }}
          >
            Finding balance in chaos
          </motion.h2>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2 }}
            className="text-[#ccc] max-w-[900px] mb-16"
            style={{ fontSize: '20px', lineHeight: 1.8 }}
          >
            The final typeface sits at the threshold of legibility. From a distance, it reads clearly. Up close, it reveals its constructed, modular nature. This tension creates visual interest and invites closer inspection.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.3 }}
            className="mb-16"
          >
            <ImageWithFallback
              src="https://images.unsplash.com/photo-1572044162444-ad60f128bdea?w=1400&h=700&fit=crop"
              alt="Final Typeface"
              className="w-full h-auto rounded-lg"
            />
            <p className="text-center text-[#666] mt-5" style={{ fontSize: '14px', letterSpacing: '1px' }}>
              Complete alphabet showing modular construction and geometric precision
            </p>
          </motion.div>

          <div className="grid grid-cols-2 md:grid-cols-4 gap-8 mb-16">
            <ColorSwatch
              color="#EC4899"
              name="Pink"
              hex="#EC4899"
              textColor="white"
            />
            <ColorSwatch
              color="#0A0A0A"
              name="Black"
              hex="#0A0A0A"
              textColor="white"
              delay={0.1}
            />
            <ColorSwatch
              color="#F5F5F5"
              name="White"
              hex="#F5F5F5"
              textColor="#0A0A0A"
              delay={0.2}
            />
            <ColorSwatch
              color="#8B5CF6"
              name="Purple"
              hex="#8B5CF6"
              textColor="white"
              delay={0.3}
            />
          </div>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-[#ccc] max-w-[900px]"
            style={{ fontSize: '20px', lineHeight: 1.8 }}
          >
            The color palette emphasizes the experimental nature—vibrant pinks and purples create energy and playfulness, contrasting with the rigid geometric structure of the letterforms.
          </motion.p>
        </div>
      </section>

      <section className="py-24 px-4 relative">
        <div className="max-w-[1400px] mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="mb-8 tracking-[3px] uppercase text-[#EC4899]"
            style={{ fontSize: '14px' }}
          >
            05 — Applications
          </motion.div>

          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="mb-16 text-white"
            style={{ fontSize: 'clamp(32px, 5vw, 56px)', fontWeight: 600, letterSpacing: '-1px' }}
          >
            From screen to print
          </motion.h2>

          <motion.div
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="mb-20"
          >
            <ImageWithFallback
              src="https://images.unsplash.com/photo-1524678606370-a47ad25cb82a?w=1400&h=800&fit=crop"
              alt="Print Applications"
              className="w-full h-auto rounded-lg"
            />
            <p className="text-center text-[#666] mt-5" style={{ fontSize: '14px', letterSpacing: '1px' }}>
              Poster series demonstrating typeface in large-scale applications
            </p>
          </motion.div>

          <div className="grid md:grid-cols-2 gap-20 mb-20">
            <TwoColItem
              title="Editorial Design"
              text="The typeface works best at display sizes where its geometric construction becomes a feature, not a bug. Magazine covers, posters, and headlines showcase its experimental nature."
            />
            <TwoColItem
              title="Exhibition Graphics"
              text="Large-scale environmental graphics let viewers experience the letterforms physically—walking around them, seeing how they change from different angles and distances."
              delay={0.2}
            />
          </div>

          <motion.div
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            <ImageWithFallback
              src="https://images.unsplash.com/photo-1542744173-05336fcc7ad4?w=1400&h=700&fit=crop"
              alt="Exhibition Graphics"
              className="w-full h-auto rounded-lg"
            />
            <p className="text-center text-[#666] mt-5" style={{ fontSize: '14px', letterSpacing: '1px' }}>
              Environmental typography installation showing scale and context
            </p>
          </motion.div>
        </div>
      </section>

      <section className="py-32 px-4 bg-[#1a1a1a] text-center relative">
        <div className="max-w-[1400px] mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="mb-8 tracking-[3px] uppercase text-[#EC4899]"
            style={{ fontSize: '14px' }}
          >
            06 — Learnings
          </motion.div>

          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="mb-16 text-white"
            style={{ fontSize: 'clamp(32px, 5vw, 56px)', fontWeight: 600, letterSpacing: '-1px' }}
          >
            Rules are meant to be understood, then broken
          </motion.h2>

          <div className="grid md:grid-cols-2 gap-16 mb-16 max-w-[1000px] mx-auto">
            <OutcomeItem
              stat="∞"
              label="Iterations"
              description="Experimental work requires abandoning preciousness. Most explorations fail beautifully. That's the point."
            />
            <OutcomeItem
              stat="100%"
              label="Creative Freedom"
              description="Personal projects allow pure exploration without client constraints or commercial viability concerns."
              delay={0.2}
            />
          </div>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-[#ccc] max-w-[800px] mx-auto"
            style={{ fontSize: '20px', lineHeight: 1.8 }}
          >
            This project reinforced that innovation happens at boundaries—not by ignoring fundamentals, but by deeply understanding them first, then intentionally pushing beyond. The failures teach as much as the successes.
          </motion.p>
        </div>
      </section>

      <section className="py-24 px-4 text-center relative">
        <motion.a
          href="/portfolio"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
          className="inline-flex items-center gap-3 px-10 py-5 border-2 border-[#EC4899] text-[#EC4899] rounded-full uppercase tracking-[2px] transition-colors hover:bg-[#EC4899] hover:text-[#0a0a0a]"
          style={{ fontSize: '16px' }}
        >
          View More Projects
          <ArrowRight size={20} />
        </motion.a>
      </section>
    </div>
  );
}

function InfoItem({ title, text }: { title: string; text: string }) {
  return (
    <div>
      <h3 className="mb-3 tracking-[2px] uppercase text-[#666]" style={{ fontSize: '12px' }}>
        {title}
      </h3>
      <p className="text-[#f5f5f5]" style={{ fontSize: '18px', lineHeight: 1.8 }}>
        {text}
      </p>
    </div>
  );
}

function TwoColItem({ title, text, delay = 0 }: { title: string; text: string; delay?: number }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ delay }}
    >
      <h3 className="mb-5 text-[#f5f5f5]" style={{ fontSize: '24px' }}>
        {title}
      </h3>
      <p className="text-[#ccc]" style={{ fontSize: '18px', lineHeight: 1.8 }}>
        {text}
      </p>
    </motion.div>
  );
}

function BrandItem({ title, text, delay = 0 }: { title: string; text: string; delay?: number }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ delay }}
      className="bg-[#1a1a1a] p-10 rounded-xl border border-[#2a2a2a]"
    >
      <h4 className="mb-4 text-[#EC4899]" style={{ fontSize: '18px' }}>
        {title}
      </h4>
      <p className="text-[#ccc]" style={{ fontSize: '16px', lineHeight: 1.7 }}>
        {text}
      </p>
    </motion.div>
  );
}

function ColorSwatch({ 
  color, 
  name, 
  hex, 
  textColor, 
  delay = 0 
}: { 
  color: string; 
  name: string; 
  hex: string; 
  textColor: string; 
  delay?: number;
}) {
  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.9 }}
      whileInView={{ opacity: 1, scale: 1 }}
      viewport={{ once: true }}
      transition={{ delay }}
      whileHover={{ scale: 1.05 }}
      className="aspect-square rounded-xl flex items-end p-5 relative"
      style={{ backgroundColor: color }}
    >
      <div style={{ color: textColor, textShadow: textColor === 'white' ? '0 2px 4px rgba(0,0,0,0.3)' : 'none' }}>
        <div style={{ fontSize: '16px', fontWeight: 600, marginBottom: '5px' }}>
          {name}
        </div>
        <div style={{ fontSize: '12px', opacity: 0.9 }}>
          {hex}
        </div>
      </div>
    </motion.div>
  );
}

function OutcomeItem({ 
  stat, 
  label, 
  description, 
  delay = 0 
}: { 
  stat: string; 
  label: string; 
  description: string; 
  delay?: number;
}) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ delay }}
    >
      <div className="text-[#EC4899] mb-2" style={{ fontSize: '72px', fontWeight: 700 }}>
        {stat}
      </div>
      <div className="text-[#999] uppercase tracking-[2px] mb-5" style={{ fontSize: '18px' }}>
        {label}
      </div>
      <p className="text-[#ccc]" style={{ fontSize: '16px', lineHeight: 1.7 }}>
        {description}
      </p>
    </motion.div>
  );
}