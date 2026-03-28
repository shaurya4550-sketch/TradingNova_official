import { ShieldCheck, Database, BarChart, Lock, RefreshCw, Mail } from 'lucide-react';

export default function Privacy() {
  return (
    <div className="pt-32 pb-24 px-8 max-w-7xl mx-auto flex flex-col md:flex-row gap-16">
      <aside className="w-full md:w-72 shrink-0">
        <div className="sticky top-32 glass-card p-6 rounded-xl border border-outline-variant/10">
          <h3 className="font-headline text-lg font-bold text-primary mb-6 tracking-tight uppercase">Contents</h3>
          <nav className="space-y-1">
            {[
              { id: 'intro', label: 'Introduction', icon: ShieldCheck },
              { id: 'data', label: 'Data We Collect', icon: Database },
              { id: 'usage', label: 'How We Use Data', icon: BarChart },
              { id: 'security', label: 'Security Protocols', icon: Lock },
              { id: 'contact', label: 'Contact Us', icon: Mail },
            ].map((item, i) => (
              <a key={item.id} href={`#${item.id}`} className="group flex items-center gap-3 py-2 text-on-surface-variant hover:text-primary transition-colors">
                <span className="text-[10px] font-bold text-primary opacity-0 group-hover:opacity-100 transition-opacity">0{i+1}</span>
                <span className="text-sm font-medium">{item.label}</span>
              </a>
            ))}
          </nav>
        </div>
      </aside>

      <article className="flex-1 space-y-24">
        <header className="space-y-4">
          <h1 className="text-6xl font-headline font-bold tracking-tighter text-on-surface leading-none">Privacy <span className="text-primary">Policy</span></h1>
          <p className="text-on-surface-variant text-lg max-w-2xl font-light">Last Updated: June 15, 2024. Your trust is our primary asset. We ensure your data is handled with the same precision as your trades.</p>
        </header>

        <section id="intro" className="scroll-mt-32 group">
          <div className="flex items-start gap-6">
            <div className="mt-1 w-12 h-12 flex items-center justify-center rounded-lg bg-surface-container-highest border border-primary/20 text-primary">
              <ShieldCheck className="w-6 h-6" />
            </div>
            <div className="space-y-6">
              <h2 className="font-headline text-3xl font-bold tracking-tight group-hover:text-primary transition-colors">01. Introduction</h2>
              <p className="text-on-surface-variant leading-relaxed text-lg">
                TradingNova ("we," "our," or "us") is committed to protecting your privacy. This Privacy Policy explains how we collect, use, and share information about you when you use our trading observatory.
              </p>
            </div>
          </div>
        </section>

        <section id="data" className="scroll-mt-32 group">
          <div className="flex items-start gap-6">
            <div className="mt-1 w-12 h-12 flex items-center justify-center rounded-lg bg-surface-container-highest border border-primary/20 text-primary">
              <Database className="w-6 h-6" />
            </div>
            <div className="space-y-6">
              <h2 className="font-headline text-3xl font-bold tracking-tight group-hover:text-primary transition-colors">02. Data We Collect</h2>
              <ul className="space-y-4 text-on-surface-variant text-lg">
                <li className="flex items-start gap-3">
                  <span className="text-primary mt-1.5">•</span>
                  <span><strong>Personal Identification:</strong> Name, email, and KYC documents.</span>
                </li>
                <li className="flex items-start gap-3">
                  <span className="text-primary mt-1.5">•</span>
                  <span><strong>Financial Data:</strong> Wallet addresses and transaction history.</span>
                </li>
              </ul>
            </div>
          </div>
        </section>

        <section id="security" className="scroll-mt-32 group">
          <div className="flex items-start gap-6">
            <div className="mt-1 w-12 h-12 flex items-center justify-center rounded-lg bg-surface-container-highest border border-primary/20 text-primary">
              <Lock className="w-6 h-6" />
            </div>
            <div className="space-y-6">
              <h2 className="font-headline text-3xl font-bold tracking-tight group-hover:text-primary transition-colors">04. Security Protocols</h2>
              <div className="glass-card p-8 rounded-2xl border border-primary/10 relative overflow-hidden">
                <p className="text-on-surface-variant text-lg relative z-10">We implement AES-256 encryption for all data at rest and TLS 1.3 for all data in transit. Our internal "Kinetic Shield" protocol ensures data integrity.</p>
              </div>
            </div>
          </div>
        </section>
      </article>
    </div>
  );
}
