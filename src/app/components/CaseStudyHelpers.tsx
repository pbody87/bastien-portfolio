import { motion } from 'motion/react';

export function InfoItem({ title, text }: { title: string; text: string }) {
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

export function TwoColItem({ title, text, delay = 0 }: { title: string; text: string; delay?: number }) {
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

export function BrandItem({ title, text, accentColor, delay = 0 }: { title: string; text: string; accentColor: string; delay?: number }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ delay }}
      className="bg-[#1a1a1a] p-10 rounded-xl border border-[#2a2a2a]"
    >
      <h4 className="mb-4" style={{ fontSize: '18px', color: accentColor }}>
        {title}
      </h4>
      <p className="text-[#ccc]" style={{ fontSize: '16px', lineHeight: 1.7 }}>
        {text}
      </p>
    </motion.div>
  );
}

export function ColorSwatch({ 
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

export function OutcomeItem({ 
  stat, 
  label, 
  description,
  accentColor,
  delay = 0 
}: { 
  stat: string; 
  label: string; 
  description: string; 
  accentColor: string;
  delay?: number;
}) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ delay }}
    >
      <div className="mb-2" style={{ fontSize: '72px', fontWeight: 700, color: accentColor }}>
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

export const letterAnimation = {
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
