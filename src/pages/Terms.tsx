import { Gavel, Verified, Terminal, Copyright, UserCheck, ShieldAlert, ShieldCheck, Link as LinkIcon, Ban, RefreshCw, Globe, Mail } from 'lucide-react';

export default function Terms() {
  return (
    <div className="pt-32 pb-24 px-8 max-w-7xl mx-auto">
      <header className="relative overflow-hidden pt-20 pb-32 border-b border-outline-variant/10">
        <div className="absolute inset-0 bg-gradient-to-b from-primary/5 to-transparent pointer-events-none"></div>
        <div className="flex flex-col items-start gap-4 relative z-10">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-surface-container-highest border border-outline-variant/20">
            <Gavel className="text-primary w-4 h-4" />
            <span className="text-[10px] font-headline uppercase tracking-widest text-primary">Legal Documentation</span>
          </div>
          <h1 className="text-5xl md:text-7xl font-headline font-bold tracking-tighter text-on-surface leading-none">
            Terms & <span className="text-primary text-glow">Services</span>
          </h1>
          <p className="text-on-surface-variant max-w-2xl text-lg md:text-xl font-light">
            Please read these terms carefully before using our platform. These terms govern your access to and use of TradingNova's advanced ecosystem.
          </p>
          <div className="mt-4 flex items-center gap-4 text-xs font-label uppercase tracking-widest text-on-surface-variant">
            <span>Last Updated: October 2026</span>
            <span className="w-1 h-1 bg-on-surface-variant rounded-full"></span>
            <span>Version 4.2.0-CYBER</span>
          </div>
        </div>
      </header>

      <div className="flex flex-col md:flex-row gap-16 py-20">
        <aside className="hidden md:block w-72 shrink-0">
          <div className="sticky top-32 space-y-1">
            <p className="text-[10px] font-headline uppercase tracking-[0.2em] text-on-surface-variant mb-6">Table of Contents</p>
            <nav className="flex flex-col gap-2 border-l border-outline-variant/20">
              {['Acceptance', 'Use', 'Property', 'Responsibilities', 'Disclaimer', 'Liability', 'Third-Party', 'Termination', 'Changes', 'Law', 'Contact'].map((item, i) => (
                <a key={item} href={`#${item.toLowerCase()}`} className="pl-4 py-2 text-sm border-l-2 border-transparent hover:border-primary/40 hover:text-primary transition-all">
                  {i + 1}. {item}
                </a>
              ))}
            </nav>
          </div>
        </aside>

        <article className="flex-1 space-y-24">
          <section id="acceptance" className="scroll-mt-32">
            <div className="flex items-center gap-4 mb-6">
              <Verified className="text-primary w-8 h-8" />
              <h2 className="text-2xl font-headline font-bold uppercase tracking-tight text-primary">1. Acceptance of Terms</h2>
            </div>
            <div className="bg-surface-container p-8 rounded-xl border border-outline-variant/10 shadow-2xl">
              <p className="text-on-surface-variant leading-relaxed text-lg">
                By accessing and using this website, you acknowledge that you have read, understood, and agree to be bound by these Terms & Services. If you do not agree with any part of these terms, you must immediately discontinue use of the platform.
              </p>
            </div>
          </section>

          <section id="use" className="scroll-mt-32">
            <div className="flex items-center gap-4 mb-6">
              <Terminal className="text-primary w-8 h-8" />
              <h2 className="text-2xl font-headline font-bold uppercase tracking-tight text-primary">2. Use of the Website</h2>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {[
                "No disruptive activity on site servers.",
                "No hacking or reverse engineering.",
                "No automated data harvesting.",
                "No fraudulent transactions."
              ].map((text) => (
                <div key={text} className="flex items-start gap-3 p-4 bg-surface-container-low rounded-lg">
                  <Ban className="text-error w-5 h-5 shrink-0" />
                  <span className="text-on-surface-variant">{text}</span>
                </div>
              ))}
            </div>
          </section>

          <section id="disclaimer" className="scroll-mt-32">
            <div className="flex items-center gap-4 mb-6">
              <ShieldAlert className="text-error w-8 h-8" />
              <h2 className="text-2xl font-headline font-bold uppercase tracking-tight text-error">5. Disclaimer (CRITICAL)</h2>
            </div>
            <div className="bg-error/5 border border-error/20 p-8 rounded-xl backdrop-blur-sm">
              <p className="text-on-surface font-bold uppercase tracking-widest text-sm mb-4">Not Financial Advice</p>
              <p className="text-on-surface-variant leading-relaxed italic mb-4">
                TradingNova is an educational and data-analytical platform. The information provided does not constitute financial, investment, or trading advice.
              </p>
              <p className="text-on-surface-variant leading-relaxed">
                Financial markets involve significant risk. Trading performance is never guaranteed. You are solely responsible for your financial decisions.
              </p>
            </div>
          </section>

          <section id="contact" className="scroll-mt-32">
            <div className="flex items-center gap-4 mb-6">
              <Mail className="text-primary w-8 h-8" />
              <h2 className="text-2xl font-headline font-bold uppercase tracking-tight text-primary">11. Contact Information</h2>
            </div>
            <div className="bg-gradient-to-r from-surface-container to-surface-container-high p-10 rounded-2xl border border-primary/10 flex flex-col items-center text-center gap-6">
              <p className="text-on-surface-variant">If you have any questions about these Terms & Services, please contact our legal compliance team at:</p>
              <a href="mailto:support@tradingnova.io" className="text-3xl font-headline font-bold text-primary hover:text-secondary transition-colors underline decoration-primary/20 underline-offset-8">
                support@tradingnova.io
              </a>
            </div>
          </section>
        </article>
      </div>
    </div>
  );
}
