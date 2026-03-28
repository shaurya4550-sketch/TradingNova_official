import { Link } from 'react-router-dom';
import { Globe, Youtube, Podcast, Send } from 'lucide-react';

export default function Footer() {
  return (
    <footer className="bg-background w-full py-16 px-8 border-t border-outline-variant/15 relative">
      <div className="grid grid-cols-1 md:grid-cols-4 gap-12 max-w-7xl mx-auto relative z-10">
        <div className="space-y-6">
          <div className="text-primary font-bold text-2xl font-headline tracking-tighter text-glow">TradingNova</div>
          <p className="text-on-surface/50 text-sm">
            The Kinetic Observatory for algorithmic and manual traders. Experience financial data as high-art.
          </p>
          <div className="flex gap-4">
            <a href="#" className="text-on-surface/50 hover:text-primary transition-colors"><Globe className="w-5 h-5" /></a>
            <a href="#" className="text-on-surface/50 hover:text-primary transition-colors"><Youtube className="w-5 h-5" /></a>
            <a href="#" className="text-on-surface/50 hover:text-primary transition-colors"><Podcast className="w-5 h-5" /></a>
          </div>
        </div>

        <div className="space-y-6">
          <h4 className="font-headline font-bold text-on-surface uppercase tracking-widest text-xs">Platform</h4>
          <ul className="space-y-4">
            <li><Link to="/dashboard" className="text-sm tracking-widest text-on-surface/50 hover:text-primary transition-colors uppercase">Live Charts</Link></li>
            <li><Link to="/brokers" className="text-sm tracking-widest text-on-surface/50 hover:text-primary transition-colors uppercase">Brokers</Link></li>
            <li><Link to="/learn" className="text-sm tracking-widest text-on-surface/50 hover:text-primary transition-colors uppercase">Learn</Link></li>
          </ul>
        </div>

        <div className="space-y-6">
          <h4 className="font-headline font-bold text-on-surface uppercase tracking-widest text-xs">Legal</h4>
          <ul className="space-y-4">
            <li><Link to="/privacy" className="text-sm tracking-widest text-on-surface/50 hover:text-primary transition-colors uppercase">Privacy Policy</Link></li>
            <li><Link to="/terms" className="text-sm tracking-widest text-on-surface/50 hover:text-primary transition-colors uppercase">Terms of Service</Link></li>
          </ul>
        </div>

        <div className="space-y-6">
          <h4 className="font-headline font-bold text-on-surface uppercase tracking-widest text-xs">Join the Pulse</h4>
          <div className="relative">
            <input 
              className="w-full bg-surface-container-lowest border border-outline-variant/15 rounded-xl px-4 py-3 focus:border-primary outline-none text-sm transition-all" 
              placeholder="Email Address" 
              type="email"
            />
            <button className="absolute right-2 top-2 bottom-2 bg-primary text-on-primary px-4 rounded-lg">
              <Send className="w-4 h-4" />
            </button>
          </div>
          <p className="text-[10px] text-on-surface-variant uppercase tracking-widest leading-relaxed">
            By subscribing, you agree to our terms of service and market volatility alerts.
          </p>
        </div>
      </div>
      <div className="max-w-7xl mx-auto mt-20 pt-8 border-t border-outline-variant/15 text-center">
        <p className="text-xs uppercase tracking-widest text-on-surface/50">
          © 2026 TradingNova. The Kinetic Observatory.
        </p>
      </div>
    </footer>
  );
}
