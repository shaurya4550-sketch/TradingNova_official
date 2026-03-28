import { Search, Landmark, Bitcoin, TrendingUp, Star, ArrowRight } from 'lucide-react';
import { cn } from '@/src/lib/utils';

const BROKERS = [
  { name: 'Zerodha', description: "India's largest stock broker offering the lowest brokerage for all types of investments.", users: '12M+', since: 'Est. 2010', url: 'https://zerodha.com/', icon: Landmark, color: 'text-primary' },
  { name: 'Binance', description: "The world's largest crypto exchange by volume, providing institutional-grade liquidity.", volume: '$76B+', trusted: 'Top Tier', url: 'https://www.binance.com', icon: Bitcoin, color: 'text-primary' },
  { name: 'Upstox', description: "Fast, reliable, and user-friendly platform for stocks, mutual funds, and IPOs.", users: '10M+', rating: '4.8 / 5.0', url: 'https://upstox.com', icon: TrendingUp, color: 'text-primary' },
  { name: 'Coinbase', description: "The most trusted place for people and businesses to buy, sell, and manage crypto assets. Publicly traded on NASDAQ.", countries: '100+', aum: '$128B+', fee: '0.0% - 0.60%', url: 'https://www.coinbase.com', icon: Star, color: 'text-secondary', premium: true },
  { name: 'Angel One', description: "Trusted for over 30 years. AI-driven recommendations and zero brokerage on delivery trades.", experience: '35+ Years', tools: 'Included', url: 'https://www.angelone.in', icon: TrendingUp, color: 'text-primary' },
];

export default function Brokers() {
  return (
    <div className="pt-32 pb-24 px-8 max-w-7xl mx-auto">
      <header className="mb-20 relative">
        <div className="absolute -top-24 -left-24 w-96 h-96 bg-primary/10 rounded-full blur-[120px]"></div>
        <div className="absolute top-0 -right-24 w-64 h-64 bg-secondary/10 rounded-full blur-[100px]"></div>
        <h1 className="font-headline text-6xl md:text-7xl font-bold tracking-tighter text-on-surface mb-6 max-w-3xl leading-none">
          Verified <span className="text-transparent bg-clip-text liquid-gradient">Brokers</span> Portal.
        </h1>
        <p className="text-on-surface-variant text-lg max-w-xl font-light leading-relaxed">
          Connect with the world's most trusted trading infrastructures. Curated for the Kinetic Observatory, optimized for high-frequency execution.
        </p>
      </header>

      {/* Filter Bar */}
      <section className="mb-16">
        <div className="flex flex-wrap gap-4 items-center">
          <span className="text-xs uppercase tracking-[0.2em] text-on-surface-variant mr-4">Filter By</span>
          <button className="px-6 py-2 rounded-full border border-primary/40 text-primary bg-primary/5 text-xs uppercase tracking-widest hover:bg-primary/10 transition-colors">All Types</button>
          <button className="px-6 py-2 rounded-full border border-outline-variant/15 text-on-surface-variant text-xs uppercase tracking-widest hover:border-secondary/40 hover:text-secondary transition-all">Crypto</button>
          <button className="px-6 py-2 rounded-full border border-outline-variant/15 text-on-surface-variant text-xs uppercase tracking-widest hover:border-secondary/40 hover:text-secondary transition-all">Stocks</button>
          <button className="px-6 py-2 rounded-full border border-outline-variant/15 text-on-surface-variant text-xs uppercase tracking-widest hover:border-secondary/40 hover:text-secondary transition-all">Forex</button>
        </div>
      </section>

      {/* Broker Grid */}
      <section className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
        {BROKERS.map((broker) => (
          <div 
            key={broker.name}
            className={cn(
              "group relative bg-surface-container p-8 rounded-xl border border-outline-variant/15 hover:border-primary-dim transition-all duration-500 overflow-hidden shadow-[0_0_64px_rgba(172,137,255,0.06)] flex flex-col",
              broker.premium && "lg:col-span-2 md:flex-row gap-8 items-center border-secondary/40"
            )}
          >
            <div className="absolute top-0 right-0 p-4 opacity-10 group-hover:opacity-20 transition-opacity">
              <broker.icon className={cn("w-16 h-16", broker.color)} />
            </div>
            
            <div className="flex-1">
              {broker.premium && (
                <div className="flex items-center gap-3 mb-4">
                  <span className="px-3 py-1 bg-secondary/20 text-secondary text-[10px] font-bold uppercase tracking-widest rounded">Premium Partner</span>
                </div>
              )}
              <h3 className={cn("font-headline font-bold text-primary mb-2", broker.premium ? "text-4xl" : "text-3xl")}>{broker.name}</h3>
              <p className="text-on-surface-variant text-sm mb-8 leading-relaxed max-w-md">{broker.description}</p>
              
              <div className="grid grid-cols-2 gap-4 mb-8">
                {Object.entries(broker).filter(([key]) => !['name', 'description', 'url', 'icon', 'color', 'premium', 'fee'].includes(key)).map(([key, val]) => (
                  <div key={key}>
                    <span className="block text-[10px] uppercase tracking-widest text-on-surface-variant">{key.replace(/([A-Z])/g, ' $1')}</span>
                    <span className="text-on-surface font-headline font-medium">{val as string}</span>
                  </div>
                ))}
              </div>
            </div>

            <div className={cn("w-full", broker.premium ? "md:w-64" : "")}>
              {broker.premium && (
                <div className="p-6 bg-surface-container-highest rounded-xl border border-outline-variant/15 mb-4 text-center">
                  <span className="text-xs text-on-surface-variant block mb-1">Trading Fee</span>
                  <span className="text-2xl font-headline font-bold text-on-surface">{broker.fee}</span>
                </div>
              )}
              <button 
                onClick={() => window.open(broker.url, '_blank')}
                className={cn(
                  "w-full py-4 rounded-xl font-headline font-bold tracking-tight transition-all active:scale-95 duration-200 flex items-center justify-center gap-2",
                  broker.premium ? "liquid-gradient text-on-primary shadow-lg shadow-primary/20" : "border border-primary-dim text-primary hover:bg-primary hover:text-on-primary"
                )}
              >
                Open Account <ArrowRight className="w-4 h-4" />
              </button>
            </div>
          </div>
        ))}
      </section>

      {/* Informational Banner */}
      <section className="mt-32 p-12 rounded-[2rem] bg-surface-container-low border border-outline-variant/10 relative overflow-hidden text-center">
        <div className="absolute inset-0 opacity-5 pointer-events-none" style={{ backgroundImage: 'radial-gradient(#8ff5ff 1px, transparent 1px)', backgroundSize: '24px 24px' }}></div>
        <h2 className="font-headline text-4xl font-bold mb-4">Trade with the Elite</h2>
        <p className="text-on-surface-variant max-w-2xl mx-auto mb-10">We prioritize security and speed. All listed brokers are vetted by the TradingNova Compliance Team and integrated with our Kinetic data streams.</p>
        <div className="flex justify-center gap-12 grayscale opacity-40 flex-wrap">
          <span className="font-headline font-black text-2xl tracking-tighter">SECURED</span>
          <span className="font-headline font-black text-2xl tracking-tighter">FCA REGULATED</span>
          <span className="font-headline font-black text-2xl tracking-tighter">SIPC</span>
        </div>
      </section>
    </div>
  );
}
