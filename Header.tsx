import React, { useState, useEffect } from 'react';
import { Menu, X, ShieldCheck } from 'lucide-react';
import { siteConfig } from '../../config/siteConfig';
import { Button } from '../ui/Button';
import { motion, AnimatePresence } from 'framer-motion';

interface HeaderProps {
  onBookClick: () => void;
  onAdminClick: () => void;
  isAdmin: boolean;
}

export const Header: React.FC<HeaderProps> = ({ onBookClick, onAdminClick, isAdmin }) => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <>
      <motion.header
        initial={{ y: -100 }}
        animate={{ y: 0 }}
        transition={{ duration: 0.5 }}
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
          isScrolled 
            ? 'bg-white/80 backdrop-blur-md shadow-sm border-b border-slate-200/50 py-3' 
            : 'bg-transparent py-5'
        }`}
      >
        <div className="max-w-screen-2xl mx-auto px-4 md:px-8 flex items-center justify-between">
          {/* Brand */}
          <div className="flex items-center gap-2">
            <span className={`text-2xl font-serif font-bold tracking-tight ${isScrolled ? 'text-primary' : 'text-primary md:text-white'}`}>
              {siteConfig.brand.logoText}
            </span>
          </div>

          {/* Desktop Nav */}
          <nav className="hidden md:flex items-center gap-8">
            {siteConfig.navigation.map((item) => (
              <a 
                key={item.label} 
                href={item.href}
                className={`text-sm font-medium transition-colors hover:text-accent ${
                  isScrolled ? 'text-slate-600' : 'text-slate-200'
                }`}
              >
                {item.label}
              </a>
            ))}
            
            {isAdmin && (
              <button 
                onClick={onAdminClick}
                className={`flex items-center gap-2 text-sm font-medium ${isScrolled ? 'text-slate-600' : 'text-slate-200 hover:text-white'}`}
              >
                <ShieldCheck size={16} />
                Admin
              </button>
            )}

            <Button 
              variant="secondary" 
              size="sm"
              onClick={onBookClick}
              className="ml-4"
            >
              {siteConfig.hero.ctaText}
            </Button>
          </nav>

          {/* Mobile Toggle */}
          <button 
            className="md:hidden text-slate-800 p-2"
            onClick={() => setMobileMenuOpen(true)}
          >
            <Menu className={isScrolled ? 'text-primary' : 'text-primary md:text-white'} />
          </button>
        </div>
      </motion.header>

      {/* Mobile Menu Overlay */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, x: '100%' }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: '100%' }}
            transition={{ type: "spring", bounce: 0, duration: 0.4 }}
            className="fixed inset-0 z-[60] bg-white flex flex-col p-6 md:hidden"
          >
            <div className="flex justify-between items-center mb-10">
              <span className="text-2xl font-serif font-bold text-primary">{siteConfig.brand.logoText}</span>
              <button onClick={() => setMobileMenuOpen(false)} className="p-2 bg-slate-100 rounded-full">
                <X className="text-slate-800" />
              </button>
            </div>
            <nav className="flex flex-col gap-6 text-lg font-medium">
              {siteConfig.navigation.map((item) => (
                <a 
                  key={item.label} 
                  href={item.href}
                  onClick={() => setMobileMenuOpen(false)}
                  className="text-slate-800 hover:text-accent"
                >
                  {item.label}
                </a>
              ))}
              <hr className="border-slate-100 my-2" />
              {isAdmin && (
                 <button onClick={() => { onAdminClick(); setMobileMenuOpen(false); }} className="text-left flex items-center gap-2">
                   <ShieldCheck size={18} /> Dashboard
                 </button>
              )}
              <Button onClick={() => { onBookClick(); setMobileMenuOpen(false); }} variant="secondary" className="w-full mt-4">
                {siteConfig.hero.ctaText}
              </Button>
            </nav>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
};