import { motion } from 'motion/react';
import { ArrowRight } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import backgroundImg from '../../imports/pexels-anthonyshkraba-production-8374466.jpg';

export function LandingPage() {
  const navigate = useNavigate();

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.2,
        delayChildren: 0.3,
      },
    },
  };

  const itemVariants = {
    hidden: { y: 20, opacity: 0 },
    visible: {
      y: 0,
      opacity: 1,
      transition: {
        duration: 0.8,
        ease: [0.6, -0.05, 0.01, 0.99],
      },
    },
  };

  const letterVariants = {
    hidden: { y: 50, opacity: 0 },
    visible: (i: number) => ({
      y: 0,
      opacity: 1,
      transition: {
        delay: i * 0.05,
        duration: 0.8,
        ease: [0.6, -0.05, 0.01, 0.99],
      },
    }),
  };

  const title = "PATRICIA SABRINA";
  const subtitle = "PORTFOLIO";

  return (
    <div className="min-h-screen text-white flex items-center justify-center relative">
      {/* Background Image */}
      <div
        className="absolute inset-0 bg-cover bg-center bg-no-repeat"
        style={{ backgroundImage: `url(${backgroundImg})` }}
      />

      {/* Dark Overlay */}
      <div className="absolute inset-0 bg-black/50" />

      <motion.div
        className="text-center px-4 relative z-10"
        variants={containerVariants}
        initial="hidden"
        animate="visible"
      >
        {/* Main Title with Letter Animation */}
        <div className="overflow-hidden mb-4">
          <div className="flex justify-center flex-wrap gap-2">
            {title.split('').map((letter, i) => (
              <motion.span
                key={i}
                custom={i}
                variants={letterVariants}
                className="inline-block"
                style={{
                  fontSize: 'clamp(3rem, 10vw, 8rem)',
                  lineHeight: '1',
                }}
              >
                {letter === ' ' ? '\u00A0' : letter}
              </motion.span>
            ))}
          </div>
        </div>

        {/* Subtitle */}
        <div className="overflow-hidden mb-12">
          <motion.div
            variants={itemVariants}
            className="tracking-widest"
            style={{ fontSize: 'clamp(1rem, 3vw, 2rem)' }}
          >
            {subtitle}
          </motion.div>
        </div>

        {/* Description */}
        <motion.p
          variants={itemVariants}
          className="max-w-2xl mx-auto mb-12 text-gray-400"
        >
          Transforming ideas into stunning visual experiences.
          Explore a collection of creative works that push boundaries.
        </motion.p>

        {/* CTA Button */}
        <motion.button
          variants={itemVariants}
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
          onClick={() => navigate('/home')}
          className="bg-white text-black px-8 py-4 rounded-full inline-flex items-center gap-2 group"
        >
          <span>Enter Portfolio</span>
          <motion.div
            animate={{ x: [0, 5, 0] }}
            transition={{ duration: 1.5, repeat: Infinity }}
          >
            <ArrowRight size={20} />
          </motion.div>
        </motion.button>
      </motion.div>
    </div>
  );
}
