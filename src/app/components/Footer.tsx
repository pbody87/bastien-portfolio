import { motion } from 'motion/react';
import { Mail, Phone, Instagram, Linkedin, Twitter } from 'lucide-react';
import { Link } from 'react-router-dom';

export function Footer() {
  const navLinks = [
    { name: 'Home', path: '/home' },
    { name: 'Portfolio', path: '/portfolio' },
    { name: 'About', path: '/about' },
  ];

  const socialLinks = [
    { icon: Instagram, label: 'Instagram', href: '#' },
    { icon: Linkedin, label: 'LinkedIn', href: '#' },
    { icon: Twitter, label: 'Twitter', href: '#' },
  ];

  return (
    <footer className="border-t" style={{ backgroundColor: '#4A4038', borderColor: 'rgba(242, 233, 228, 0.15)' }}>
      <div className="max-w-[1400px] mx-auto px-6 lg:px-12 py-6">
        <div className="flex flex-col md:flex-row justify-between items-center gap-6">
          {/* Left Side - Navigation Links */}
          <div className="flex items-center gap-8">
            {navLinks.map((link) => (
              <Link key={link.path} to={link.path}>
                <motion.span
                  className="text-sm transition-colors"
                  style={{ color: 'rgba(242, 233, 228, 0.7)' }}
                  whileHover={{ y: -2, color: '#B66A3C' }}
                >
                  {link.name}
                </motion.span>
              </Link>
            ))}
          </div>

          {/* Right Side - Social Media & Contact */}
          <div className="flex items-center gap-6">
            {/* Social Media Icons */}
            <div className="flex items-center gap-4">
              {socialLinks.map((social) => (
                <motion.a
                  key={social.label}
                  href={social.href}
                  whileHover={{ y: -2, color: '#B66A3C' }}
                  className="transition-colors"
                  style={{ color: 'rgba(242, 233, 228, 0.7)' }}
                  aria-label={social.label}
                >
                  <social.icon size={16} />
                </motion.a>
              ))}
            </div>

            {/* Contact Details */}
            <div className="flex items-center gap-4 pl-4 border-l" style={{ borderColor: 'rgba(242, 233, 228, 0.2)' }}>
              <a
                href="mailto:hello@patriciasabrina.com"
                className="flex items-center gap-2 text-sm transition-colors hover:text-[#B66A3C]"
                style={{ color: 'rgba(242, 233, 228, 0.7)' }}
              >
                <Mail size={14} />
                <span className="hidden lg:inline">hello@patriciasabrina.com</span>
              </a>
              <a
                href="tel:+15551234567"
                className="flex items-center gap-2 text-sm transition-colors hover:text-[#B66A3C]"
                style={{ color: 'rgba(242, 233, 228, 0.7)' }}
              >
                <Phone size={14} />
                <span className="hidden lg:inline">+1 (555) 123-4567</span>
              </a>
            </div>
          </div>
        </div>

        {/* Copyright */}
        <div className="mt-6 pt-6 border-t text-center" style={{ borderColor: 'rgba(242, 233, 228, 0.15)' }}>
          <p className="text-xs" style={{ color: 'rgba(242, 233, 228, 0.5)' }}>
            © {new Date().getFullYear()} Patricia Sabrina. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  );
}
