import { useState, useEffect } from 'react';
import { Bitcoin, Apple, Diamond, Sun, Zap, Search, Bell, Wallet, Settings, Maximize2, TrendingUp, ExternalLink } from 'lucide-react';
import { cn } from '@/src/lib/utils';

declare global {
  interface Window {
    TradingView: any;
  }
}

const ASSETS = [
  { id: 'BTC', symbol: 'BINANCE:BTCUSDT', name: 'BTC/USDT', exchange: 'BINANCE', price: '$68,432', change: '+2.45%', icon: Bitcoin, color: 'text-primary' },
  { id: 'AAPL', symbol: 'NASDAQ:AAPL', name: 'AAPL', exchange: 'NASDAQ', price: '$189.43', change: '+1.20%', icon: Apple, color: 'text-secondary' },
  { id: 'ETH', symbol: 'BINANCE:ETHUSDT', name: 'ETH/USDT', exchange: 'BINANCE', price: '$3,842.50', change: '-0.82%', icon: Diamond, color: 'text-tertiary' },
  { id: 'SOL', symbol: 'BINANCE:SOLUSDT', name: 'SOL/USDT', exchange: 'BINANCE', price: '$145.22', change: '+5.12%', icon: Sun, color: 'text-primary' },
  { id: 'TSLA', symbol: 'NASDAQ:TSLA', name: 'TSLA', exchange: 'NASDAQ', price: '$175.60', change: '-2.31%', icon: Zap, color: 'text-error' },
];

export default function Dashboard() {
  const [currentSymbol, setCurrentSymbol] = useState('BINANCE:BTCUSDT');

  useEffect(() => {
    const script = document.createElement('script');
    script.src = 'https://s3.tradingview.com/tv.js';
    script.async = true;
    script.onload = () => {
      if (window.TradingView) {
        new window.TradingView.widget({
          "autosize": true,
          "symbol": currentSymbol,
          "interval": "D",
          "timezone": "Etc/UTC",
          "theme": "dark",
          "style": "1",
          "locale": "en",
          "toolbar_bg": "#10131b",
          "enable_publishing": false,
          "hide_top_toolbar": false,
          "allow_symbol_change": true,
          "save_image": false,
          "container_id": "tradingview_nova",
          "backgroundColor": "#10131b",
          "gridColor": "rgba(143, 245, 255, 0.03)",
          "studies": [
            "RSI@tv-basicstudies",
            "MACD@tv-basicstudies"
          ]
        });
      }
    };
    document.head.appendChild(script);
    return () => {
      const container = document.getElementById('tradingview_nova');
      if (container) container.innerHTML = '';
    };
  }, [currentSymbol]);

  return (
    <div className="flex h-[calc(100vh-80px)] bg-surface overflow-hidden">
      {/* Sidebar Navigation */}
      <aside className="w-16 md:w-64 bg-surface-container-low border-r border-outline-variant/10 flex flex-col transition-all duration-300">
        <div className="p-4 hidden md:block">
          <div className="flex flex-col gap-0.5 mb-6">
            <span className="text-[11px] font-bold uppercase tracking-[0.15em] text-secondary">Terminal</span>
            <span className="text-[10px] text-on-surface-variant">v2.4.0-neon</span>
          </div>
        </div>
        <nav className="flex-1 overflow-y-auto custom-scrollbar">
          <div className="flex flex-col">
            <button className="flex items-center gap-4 bg-surface-container-highest text-primary border-r-2 border-primary py-4 px-6 shadow-[inset_0_0_12px_rgba(143,245,255,0.1)]">
              <Settings className="w-5 h-5" />
              <span className="hidden md:inline text-[11px] font-medium uppercase tracking-[0.05em]">Dashboard</span>
            </button>
          </div>
        </nav>
        <div className="p-4 border-t border-outline-variant/10">
          <button className="w-full bg-gradient-to-r from-primary to-secondary text-on-secondary py-3 rounded-lg font-bold text-xs uppercase tracking-widest hidden md:block active:scale-95 transition-transform">
            Trade Now
          </button>
        </div>
      </aside>

      {/* Main Content Area */}
      <main className="flex-1 flex flex-col overflow-hidden">
        {/* Ticker */}
        <div className="h-8 bg-surface-container-low border-b border-outline-variant/10 flex items-center overflow-hidden">
          <div className="ticker-move text-[10px] font-bold uppercase tracking-widest">
            {ASSETS.map(asset => (
              <span key={asset.id} className="inline-flex items-center gap-2 mx-6 text-on-surface">
                <span className={cn("w-1.5 h-1.5 rounded-full", asset.change.startsWith('+') ? 'bg-primary animate-pulse' : 'bg-error')}></span>
                {asset.name} {asset.price} <span className={asset.change.startsWith('+') ? 'text-primary' : 'text-error'}>{asset.change}</span>
              </span>
            ))}
          </div>
        </div>

        <div className="flex-1 flex flex-col lg:flex-row p-6 gap-6 overflow-y-auto custom-scrollbar">
          {/* Watchlist */}
          <section className="w-full lg:w-80 flex flex-col gap-4">
            <div className="flex justify-between items-end mb-2">
              <h2 className="text-xl font-bold font-headline text-on-surface tracking-tight">Favorite Assets</h2>
              <span className="text-[10px] text-on-surface-variant uppercase font-bold tracking-widest">5 Active</span>
            </div>
            <div className="flex flex-col gap-3">
              {ASSETS.map((asset) => (
                <button 
                  key={asset.id}
                  onClick={() => setCurrentSymbol(asset.symbol)}
                  className={cn(
                    "group flex items-center justify-between p-4 bg-surface-container rounded-xl border transition-all duration-300 active:scale-95",
                    currentSymbol === asset.symbol ? "border-primary shadow-[0_0_12px_0_#00deec]" : "border-transparent hover:border-primary/30"
                  )}
                >
                  <div className="flex items-center gap-3">
                    <div className={cn("w-10 h-10 rounded-full bg-surface-container-highest flex items-center justify-center", asset.color)}>
                      <asset.icon className="w-5 h-5" />
                    </div>
                    <div className="text-left">
                      <div className="font-bold text-sm tracking-tight text-on-surface">{asset.name}</div>
                      <div className="text-[10px] text-on-surface-variant">{asset.exchange}</div>
                    </div>
                  </div>
                  <div className="text-right">
                    <div className="font-bold text-sm text-on-surface">{asset.price}</div>
                    <div className={cn("text-[10px]", asset.change.startsWith('+') ? 'text-primary' : 'text-error')}>{asset.change}</div>
                  </div>
                </button>
              ))}
            </div>
          </section>

          {/* Chart */}
          <section className="flex-1 flex flex-col bg-surface-container rounded-2xl overflow-hidden border border-outline-variant/10 shadow-2xl relative min-h-[500px]">
            <div className="flex items-center justify-between px-6 py-4 bg-surface-container-high/50 backdrop-blur-md">
              <div className="flex items-center gap-4">
                <span className="font-headline font-bold text-xl tracking-tight text-primary">{currentSymbol}</span>
                <div className="h-6 w-px bg-outline-variant/20 hidden md:block"></div>
                <div className="hidden md:flex gap-2">
                  {['1m', '5m', '1H', '1D'].map(t => (
                    <button key={t} className="px-3 py-1 rounded text-[10px] font-bold uppercase tracking-widest hover:bg-white/5 transition-colors text-on-surface-variant hover:text-primary">
                      {t}
                    </button>
                  ))}
                </div>
              </div>
              <div className="flex items-center gap-2">
                <button className="flex items-center gap-2 px-4 py-1.5 rounded-lg text-[10px] font-bold uppercase tracking-widest bg-surface-container-highest hover:bg-primary/20 transition-all border border-outline-variant/10">
                  <TrendingUp className="w-3 h-3" /> Indicators
                </button>
                <button className="p-2 text-on-surface-variant hover:text-primary">
                  <Maximize2 className="w-4 h-4" />
                </button>
              </div>
            </div>
            <div className="flex-1 w-full relative" id="tradingview_nova"></div>
          </section>

          {/* Trade Panel */}
          <section className="hidden 2xl:flex w-80 flex-col gap-6">
            <div className="bg-surface-container rounded-2xl p-6 border border-outline-variant/10 relative overflow-hidden group">
              <div className="absolute top-0 right-0 p-4 opacity-10 group-hover:opacity-20 transition-opacity">
                <Wallet className="w-16 h-16" />
              </div>
              <h3 className="text-[10px] font-bold uppercase tracking-[0.2em] text-on-surface-variant mb-2">Available Balance</h3>
              <div className="text-3xl font-headline font-bold text-on-surface mb-1">$42,904.55</div>
              <div className="flex items-center gap-2 text-[10px] text-primary">
                <TrendingUp className="w-3 h-3" /> +$1,204.00 (Today)
              </div>
              <div className="mt-6 flex gap-3">
                <button className="flex-1 py-2 rounded-lg bg-surface-container-highest border border-outline-variant/10 text-[10px] font-bold uppercase tracking-widest hover:bg-white/5 transition-colors">Deposit</button>
                <button className="flex-1 py-2 rounded-lg bg-surface-container-highest border border-outline-variant/10 text-[10px] font-bold uppercase tracking-widest hover:bg-white/5 transition-colors">Withdraw</button>
              </div>
            </div>

            <div className="bg-surface-container rounded-2xl p-6 border border-outline-variant/10 flex-1 flex flex-col gap-6">
              <div className="flex border-b border-outline-variant/10">
                <button className="flex-1 pb-3 text-[11px] font-bold uppercase tracking-widest border-b-2 border-primary text-primary">Market</button>
                <button className="flex-1 pb-3 text-[11px] font-bold uppercase tracking-widest text-on-surface-variant">Limit</button>
              </div>
              <div className="flex flex-col gap-4">
                <div className="flex flex-col gap-2">
                  <label className="text-[10px] font-bold uppercase tracking-widest text-on-surface-variant">Amount (USDT)</label>
                  <div className="relative">
                    <input className="w-full bg-surface-container-lowest border border-outline-variant/10 rounded-xl px-4 py-3 text-on-surface focus:outline-none focus:border-primary transition-colors font-mono" placeholder="0.00" type="text"/>
                    <span className="absolute right-4 top-1/2 -translate-y-1/2 text-[10px] font-bold text-on-surface-variant">MAX</span>
                  </div>
                </div>
                <div className="grid grid-cols-4 gap-2">
                  {['25%', '50%', '75%', '100%'].map(p => (
                    <button key={p} className="py-1.5 rounded bg-surface-container-highest text-[10px] font-bold hover:bg-primary/20 transition-colors">{p}</button>
                  ))}
                </div>
                <div className="mt-4 flex flex-col gap-3">
                  <button className="w-full py-4 rounded-xl bg-primary-container text-on-primary font-black uppercase tracking-widest shadow-[0_0_20px_rgba(0,238,252,0.3)] active:scale-95 transition-transform">Buy {currentSymbol.split(':').pop()?.replace('USDT', '')}</button>
                  <button className="w-full py-4 rounded-xl border-2 border-error text-error font-black uppercase tracking-widest hover:bg-error/10 active:scale-95 transition-transform">Sell {currentSymbol.split(':').pop()?.replace('USDT', '')}</button>
                </div>
              </div>
              <div className="mt-auto pt-6 border-t border-outline-variant/10">
                <div className="flex justify-between items-center mb-4">
                  <span className="text-[10px] font-bold uppercase tracking-widest text-on-surface-variant">Recent Trades</span>
                  <ExternalLink className="w-4 h-4 text-on-surface-variant" />
                </div>
                <div className="flex flex-col gap-3">
                  <div className="flex justify-between text-[10px]">
                    <span className="text-primary">Buy 0.04 BTC</span>
                    <span className="text-on-surface-variant">14:02:10</span>
                  </div>
                  <div className="flex justify-between text-[10px]">
                    <span className="text-error">Sell 0.12 BTC</span>
                    <span className="text-on-surface-variant">13:58:45</span>
                  </div>
                </div>
              </div>
            </div>
          </section>
        </div>
      </main>
    </div>
  );
}
