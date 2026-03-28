import { motion } from 'motion/react';
import { ArrowRight, TrendingUp, Shield, BarChart3, School, Code } from 'lucide-react';
import { useEffect, useState } from 'react';

export default function Home() {
  const [floatNums, setFloatNums] = useState<{ id: number; val: string; x: number; y: number; color: string }[]>([]);

  useEffect(() => {
    const interval = setInterval(() => {
      const id = Date.now();
      const isPositive = Math.random() > 0.4;
      const val = `${isPositive ? '+' : '-'}${(Math.random() * 5).toFixed(1)}%`;
      const x = 15 + Math.random() * 30;
      const y = 30 + Math.random() * 30;
      const color = isPositive ? '#4ade80' : '#f87171';
      
      setFloatNums(prev => [...prev, { id, val, x, y, color }]);
      setTimeout(() => {
        setFloatNums(prev => prev.filter(n => n.id !== id));
      }, 3000);
    }, 800);
    return () => clearInterval(interval);
  }, []);

  return (
    <div className="overflow-x-hidden">
      {/* Hero Section */}
      <section className="relative min-h-screen flex items-center overflow-hidden bg-background">
        <div className="absolute inset-0 z-0 overflow-hidden">
          <div className="absolute inset-0 scale-110 opacity-40">
             <img 
              alt="Kinetic Terminal Background" 
              className="w-full h-full object-cover" 
              src="https://lh3.googleusercontent.com/aida-public/AB6AXuACx6hzbdu4IN_llrPlDKAMj1OtrJhAMKVhGpWo-c9kelcmwp2r6Lf4b4dZ9YoExlBQEoFObjyaL5k94UoryQYsfcoesu5VVxoSGDNJj_9YmCivWphVnlofMQ0XLWkBXk0o8SzniBlBnX1Uc27JmQocwOi839NKyDTRCnvmysWis7QEOYKQYB2gnk5k7qocRjpgvJr6fe8oyxFiUtjbrvzr6rCzrKgBGBjz3MeWU0rwkcaKlzR9l58ZYwU83_OXk4mUA767IWF_2AiV"
              referrerPolicy="no-referrer"
            />
          </div>
          
          {/* Scanner Lines */}
          <div className="scanner-line" style={{ top: '10%', animationDelay: '0s' }}></div>
          <div className="scanner-line" style={{ top: '70%', animationDelay: '4s' }}></div>
          
          {/* Floating Numbers */}
          {floatNums.map(n => (
            <motion.div
              key={n.id}
              initial={{ opacity: 0, y: 0 }}
              animate={{ opacity: 0.8, y: -30 }}
              exit={{ opacity: 0 }}
              className="absolute font-mono font-bold text-xs pointer-events-none z-10"
              style={{ left: `${n.x}%`, top: `${n.y}%`, color: n.color }}
            >
              {n.val}
            </motion.div>
          ))}

          <div className="absolute inset-0 bg-gradient-to-b from-background/20 via-background/80 to-background z-20"></div>
        </div>

        <div className="relative z-30 w-full max-w-7xl mx-auto px-8 flex flex-col items-center text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="max-w-2xl"
          >
            <h2 className="font-headline font-light tracking-widest text-secondary uppercase mb-4 animate-pulse">Powering Every Trader</h2>
            <h1 className="font-headline font-black text-6xl md:text-8xl text-on-surface tracking-tighter leading-none mb-8">
              TRADING<span className="text-primary text-glow">NOVA</span>
            </h1>
            <p className="font-body text-xl text-on-surface-variant mb-12 leading-relaxed backdrop-blur-sm p-4 bg-background/20 rounded-xl">
              The Kinetic Observatory for the modern age. Real-time intelligence, editorial data visualization, and institutional-grade tools at your fingertips.
            </p>
            <div className="flex flex-col md:flex-row items-center justify-center gap-6">
              <button className="w-full md:w-auto px-10 py-4 border border-primary text-primary font-bold rounded-xl hover:bg-primary hover:text-on-primary transition-all duration-300 shadow-[0_0_20px_rgba(143,245,255,0.3)]">
                Explore Markets
              </button>
              <button className="w-full md:w-auto px-10 py-4 text-on-surface/70 font-bold hover:text-secondary transition-colors group flex items-center gap-2">
                View Methodology 
                <ArrowRight className="w-5 h-5 transition-transform group-hover:translate-x-2" />
              </button>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="relative py-20 bg-surface-container-low border-y border-outline-variant/10">
        <div className="max-w-7xl mx-auto px-8 grid grid-cols-2 md:grid-cols-4 gap-12 text-center">
          <div className="space-y-2">
            <div className="font-headline font-black text-4xl text-primary text-glow">$4.2B+</div>
            <div className="text-[10px] uppercase tracking-[0.2em] text-on-surface-variant">Daily Volume</div>
          </div>
          <div className="space-y-2">
            <div className="font-headline font-black text-4xl text-secondary">850K+</div>
            <div className="text-[10px] uppercase tracking-[0.2em] text-on-surface-variant">Active Traders</div>
          </div>
          <div className="space-y-2">
            <div className="font-headline font-black text-4xl text-tertiary">24/7</div>
            <div className="text-[10px] uppercase tracking-[0.2em] text-on-surface-variant">Market Uptime</div>
          </div>
          <div className="space-y-2">
            <div className="font-headline font-black text-4xl text-primary-container">0.01s</div>
            <div className="text-[10px] uppercase tracking-[0.2em] text-on-surface-variant">Avg Execution</div>
          </div>
        </div>
      </section>

      {/* Manifesto Section */}
      <section className="py-32 bg-surface relative overflow-hidden">
        <div className="max-w-7xl mx-auto px-8 relative z-10">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-20 items-center">
            <div className="relative aspect-square rounded-full border border-outline-variant/10 p-12 flex items-center justify-center">
              <div className="absolute inset-0 bg-primary/5 blur-[120px] rounded-full"></div>
              <motion.div 
                whileHover={{ rotate: 0, scale: 1.05 }}
                className="relative glass-card p-8 rounded-3xl w-full rotate-3 transition-all duration-700 shadow-[0_0_30px_rgba(143,245,255,0.1)]"
              >
                <div className="flex justify-between items-center mb-8">
                  <div>
                    <h4 className="font-headline font-bold text-primary text-xl">$SOL</h4>
                    <p className="text-on-surface-variant text-sm">Real-time Performance</p>
                  </div>
                  <span className="text-primary-container font-bold animate-pulse">+12.4%</span>
                </div>
                <div className="h-48 flex items-end gap-2">
                  <div className="flex-1 bg-primary-container/20 border-t-2 border-primary-container h-[40%]"></div>
                  <div className="flex-1 bg-primary-container/20 border-t-2 border-primary-container h-[60%]"></div>
                  <div className="flex-1 bg-error/20 border-t-2 border-error h-[35%]"></div>
                  <div className="flex-1 bg-primary-container/20 border-t-2 border-primary-container h-[80%]"></div>
                  <div className="flex-1 bg-primary-container/20 border-t-2 border-primary-container h-[95%]"></div>
                </div>
              </motion.div>
            </div>
            <div>
              <h2 className="font-headline font-black text-5xl mb-8 leading-tight">Trading is <span className="italic text-secondary">NOT</span> Gambling.</h2>
              <p className="text-on-surface-variant text-lg leading-relaxed mb-12">
                We reject the lottery mindset. TradingNova is built on the philosophy of systematic edge, risk mitigation, and emotional discipline. Our platform doesn't just show you price; it reveals market structure through institutional-grade kinetic data modeling.
              </p>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                <div className="space-y-4">
                  <TrendingUp className="text-primary w-8 h-8" />
                  <h5 className="font-headline font-bold text-xl">Data-First Strategy</h5>
                  <p className="text-sm text-on-surface-variant">Quant-level insights for retail portfolios. No noise, just signals.</p>
                </div>
                <div className="space-y-4">
                  <Shield className="text-secondary w-8 h-8" />
                  <h5 className="font-headline font-bold text-xl">Risk Sovereignty</h5>
                  <p className="text-sm text-on-surface-variant">Calculated position sizing tools to protect your capital at all costs.</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Bento Grid Features */}
      <section className="py-32 bg-surface-container-low border-t border-outline-variant/5">
        <div className="max-w-7xl mx-auto px-8">
          <div className="mb-20 text-center">
            <h2 className="font-headline font-black text-4xl mb-4">Precision Engineering</h2>
            <div className="h-1 w-24 bg-primary mx-auto"></div>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-12 gap-6">
            {/* Live Charts */}
            <div className="md:col-span-8 glass-card rounded-3xl p-10 flex flex-col justify-between group hover:border-primary/40 transition-all duration-500 overflow-hidden relative min-h-[300px]">
              <div className="absolute -right-20 -bottom-20 w-96 h-96 bg-primary/5 blur-3xl rounded-full"></div>
              <div>
                <div className="flex items-center gap-4 mb-6">
                  <BarChart3 className="text-primary w-6 h-6" />
                  <h3 className="font-headline font-bold text-2xl">Live Charts</h3>
                </div>
                <p className="text-on-surface-variant max-w-md">Ultra-low latency streaming data across 500+ assets with built-in kinetic indicators.</p>
              </div>
              <button className="mt-8 flex items-center gap-2 text-primary font-bold group-hover:gap-4 transition-all z-10">
                Explore Markets <TrendingUp className="w-5 h-5" />
              </button>
              <img 
                alt="Trading UI" 
                className="absolute right-0 bottom-0 w-1/2 opacity-30 pointer-events-none translate-y-10 group-hover:translate-y-0 group-hover:scale-110 transition-transform duration-700" 
                src="https://lh3.googleusercontent.com/aida-public/AB6AXuCG5B7dCM_WYJYHJ0eK8qfUCwS4yZYT4WghaM2PhWb3rtDhgWAVonnAtVNgjKUGFbzcyGCImBGPfu0sNdoiD4zC2YSIODLowz6fluWAfjtd-uCpajOy3dQPUUgmLdz69MXr2mnKbt3fNAGDy897FEZA-abpBJS7WkaTC6txARrwRs8-4Cg-fu44JuTETKkuOhmyuZYvbQ0IB__xpM-of0ylJ8EYrvCm-jvDMJcfRwGbLJ8GYOOjfNxzwH2z1DqZPhfQRzWTR6R3Z0xY"
                referrerPolicy="no-referrer"
              />
            </div>
            {/* Best Brokers */}
            <div className="md:col-span-4 glass-card rounded-3xl p-10 flex flex-col justify-between group hover:border-secondary/40 transition-all duration-500 relative min-h-[300px]">
              <div>
                <div className="flex items-center gap-4 mb-6">
                  <Shield className="text-secondary w-6 h-6" />
                  <h3 className="font-headline font-bold text-2xl">Best Brokers</h3>
                </div>
                <p className="text-on-surface-variant">Vetted liquidity providers with the tightest spreads and zero-fee entry points.</p>
              </div>
              <button className="mt-8 flex items-center gap-2 text-secondary font-bold group-hover:gap-4 transition-all">
                View Brokers <ArrowRight className="w-5 h-5" />
              </button>
            </div>
            {/* Learn Trading */}
            <div className="md:col-span-4 glass-card rounded-3xl p-10 flex flex-col justify-between group hover:border-tertiary/40 transition-all duration-500 relative min-h-[300px]">
              <div>
                <div className="flex items-center gap-4 mb-6">
                  <School className="text-tertiary w-6 h-6" />
                  <h3 className="font-headline font-bold text-2xl">Learn</h3>
                </div>
                <p className="text-on-surface-variant">From order flow basics to advanced fractal analysis. Master the art.</p>
              </div>
              <button className="mt-8 flex items-center gap-2 text-tertiary font-bold group-hover:gap-4 transition-all">
                Start Learning <ArrowRight className="w-5 h-5" />
              </button>
            </div>
            {/* API Connectivity */}
            <div className="md:col-span-8 glass-card rounded-3xl p-10 flex flex-col justify-between group hover:border-primary-container/40 transition-all duration-500 relative overflow-hidden min-h-[300px]">
              <div className="absolute inset-0 bg-gradient-to-br from-primary-container/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity"></div>
              <div>
                <div className="flex items-center gap-4 mb-6">
                  <Code className="text-primary-container w-6 h-6" />
                  <h3 className="font-headline font-bold text-2xl">Institutional API</h3>
                </div>
                <p className="text-on-surface-variant">Connect your algorithms directly to our execution engine with 1ms latency WebSocket support.</p>
              </div>
              <div className="flex gap-4 mt-8">
                <div className="px-4 py-2 rounded-lg bg-surface-container-highest text-[10px] font-bold uppercase tracking-widest text-on-surface-variant">Websockets</div>
                <div className="px-4 py-2 rounded-lg bg-surface-container-highest text-[10px] font-bold uppercase tracking-widest text-on-surface-variant">REST v3</div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
