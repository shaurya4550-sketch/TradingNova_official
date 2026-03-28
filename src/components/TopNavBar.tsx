import { Link, useLocation } from 'react-router-dom';
import { Search, Bell, Wallet, Settings, Menu, X } from 'lucide-react';
import { useState } from 'react';
import { cn } from '@/src/lib/utils';
import { motion, AnimatePresence } from 'motion/react';

export default function TopNavBar() {
  const location = useLocation();
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  const navLinks = [
    { name: 'Home', path: '/' },
    { name: 'Live Charts', path: '/dashboard' },
    { name: 'Brokers', path: '/brokers' },
    { name: 'Learn', path: '/learn' },
  ];

  return (
    <nav className="fixed top-0 w-full z-50 bg-background/40 backdrop-blur-xl shadow-[0_0_64px_rgba(172,137,255,0.06)] border-b border-outline-variant/10">
      <div className="flex justify-between items-center px-8 h-20 w-full max-w-[1920px] mx-auto">
        <Link to="/" className="text-2xl font-black tracking-tighter text-primary drop-shadow-[0_0_8px_rgba(143,245,255,0.8)] font-headline">
          TradingNova
        </Link>

        {/* Desktop Nav */}
        <div className="hidden md:flex items-center space-x-12 font-headline font-bold tracking-tight">
          {navLinks.map((link) => (
            <Link
              key={link.path}
              to={link.path}
              className={cn(
                "transition-all duration-300 hover:scale-105",
                location.pathname === link.path 
                  ? "text-primary border-b-2 border-primary pb-1" 
                  : "text-on-surface/70 hover:text-primary"
              )}
            >
              {link.name}
            </Link>
          ))}
        </div>

        <div className="flex items-center gap-6">
          <div className="hidden lg:flex items-center gap-4">
             <button className="text-on-surface/70 hover:text-primary transition-colors">
              <Search className="w-5 h-5" />
            </button>
            <button className="text-on-surface/70 hover:text-primary transition-colors">
              <Bell className="w-5 h-5" />
            </button>
            <button className="text-on-surface/70 hover:text-primary transition-colors">
              <Wallet className="w-5 h-5" />
            </button>
          </div>
          
          <button className="bg-gradient-to-r from-primary to-secondary text-on-secondary font-bold px-6 py-2 rounded-full hover:scale-105 transition-transform duration-300 active:scale-95">
            Get Started
          </button>

          {/* Mobile Menu Toggle */}
          <button 
            className="md:hidden text-on-surface"
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
          >
            {isMobileMenuOpen ? <X /> : <Menu />}
          </button>
        </div>
      </div>

      {/* Mobile Menu */}
      <AnimatePresence>
        {isMobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            className="md:hidden bg-background/95 backdrop-blur-xl border-b border-outline-variant/10 px-8 py-6 space-y-4"
          >
            {navLinks.map((link) => (
              <Link
                key={link.path}
                to={link.path}
                onClick={() => setIsMobileMenuOpen(false)}
                className={cn(
                  "block text-lg font-headline font-bold",
                  location.pathname === link.path ? "text-primary" : "text-on-surface/70"
                )}
              >
                {link.name}
              </Link>
            ))}
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
}
