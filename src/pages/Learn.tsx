import { useState, useEffect } from 'react';
import { PlayCircle, CheckCircle, Lock, BarChart as Analytics, Rocket, Shield, BookOpen, Send, X, Zap } from 'lucide-react';
import { cn } from '@/src/lib/utils';
import { motion, AnimatePresence } from 'motion/react';

const MODULES = [
  { id: 1, title: 'Basics of Trading', description: 'The foundational pillars of technical and fundamental analysis in the modern age.', duration: '12:45', videoId: '4CQzOXbkLqY', icon: Analytics, color: 'text-primary', bg: 'bg-primary/10' },
  { id: 2, title: 'Market Types', description: 'From Crypto to Forex and Stocks—understanding the different battlegrounds.', duration: '18:20', videoId: '1YZ-cyKjXZo', icon: BookOpen, color: 'text-secondary', bg: 'bg-secondary/10' },
  { id: 3, title: 'Risk Management', description: 'The art of not losing. How to size positions and protect your capital from volatility.', duration: '24:15', videoId: '94GFz7tPKVE', icon: Shield, color: 'text-error', bg: 'bg-error/10' },
  { id: 4, title: 'First Trade', description: 'Execution 101. Placing your first entry, setting stop-losses, and monitoring performance.', duration: '15:50', videoId: 'xHU5MHuUSKI', icon: Rocket, color: 'text-tertiary', bg: 'bg-tertiary/10' },
];

export default function Learn() {
  const [completedModules, setCompletedModules] = useState<number[]>([]);
  const [activeVideo, setActiveVideo] = useState<string | null>(null);

  useEffect(() => {
    const saved = localStorage.getItem('completed-modules');
    if (saved) setCompletedModules(JSON.parse(saved));
  }, []);

  const toggleComplete = (id: number) => {
    setCompletedModules(prev => {
      const next = prev.includes(id) ? prev.filter(m => m !== id) : [...prev, id];
      localStorage.setItem('completed-modules', JSON.stringify(next));
      return next;
    });
  };

  const progressPercent = Math.round((completedModules.length / MODULES.length) * 100);

  return (
    <div className="pt-32 pb-24 px-8 max-w-7xl mx-auto">
      <header className="mb-20 flex flex-col md:flex-row md:items-end justify-between gap-8">
        <div className="max-w-2xl">
          <h1 className="font-headline text-6xl md:text-7xl font-black tracking-tighter mb-4 text-glow text-primary">
            Learn Trading
          </h1>
          <p className="text-on-surface-variant text-lg max-w-lg leading-relaxed">
            Master the kinetic energy of the markets through our immersive, high-frequency learning path.
          </p>
        </div>
        <div className="glass-card p-6 rounded-xl w-full md:w-80 border border-outline-variant/15 relative">
          <div className="flex justify-between items-center mb-4">
            <span className="font-headline font-bold uppercase tracking-widest text-xs text-secondary">Course Progress</span>
            <span className="font-headline font-black text-primary">{progressPercent}%</span>
          </div>
          <div className="h-2 bg-surface-container-highest rounded-full overflow-hidden mb-3">
            <motion.div 
              initial={{ width: 0 }}
              animate={{ width: `${progressPercent}%` }}
              className="h-full bg-gradient-to-r from-primary to-secondary shadow-[0_0_15px_#00F0FF]"
            />
          </div>
          <div className="flex flex-col gap-2">
            <div className="flex items-center gap-2 text-[10px] uppercase tracking-tighter text-on-surface/50">
              <Zap className="w-3 h-3 fill-primary text-primary" />
              <span>{completedModules.length} / {MODULES.length} MODULES COMPLETED</span>
            </div>
            {progressPercent === 100 && (
              <div className="text-primary font-bold text-xs animate-pulse">
                🎉 Course Completed Successfully!
              </div>
            )}
          </div>
        </div>
      </header>

      {/* Featured Masterclass */}
      <section className="mb-24 relative">
        <motion.div 
          whileHover={{ scale: 1.02 }}
          className="glass-card p-1 border border-primary/20 rounded-3xl transition-all duration-500 cursor-pointer overflow-hidden group"
          onClick={() => setActiveVideo('_67MWD7XW9Q')}
        >
          <div className="flex flex-col md:flex-row items-center min-h-[480px]">
            <div className="flex-1 p-12 md:p-16 z-20">
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-primary/10 border border-primary/30 text-primary text-[10px] font-bold uppercase tracking-widest mb-6">
                Featured Masterclass
              </div>
              <h2 className="font-headline text-4xl md:text-5xl font-black mb-6 leading-tight">
                Earn Your First Dollar <br/><span className="text-secondary">from Trading</span>
              </h2>
              <p className="text-on-surface-variant mb-8 text-lg max-w-md">
                A focused session designed to bridge the gap between theory and your very first profitable trade.
              </p>
              <button className="px-8 py-4 bg-primary text-on-primary font-bold rounded-xl flex items-center gap-3 hover:scale-105 transition-transform duration-300 shadow-[0_0_20px_rgba(143,245,255,0.3)]">
                Launch Session <PlayCircle className="w-5 h-5" />
              </button>
            </div>
            <div className="w-full md:w-1/2 h-full flex items-center justify-center p-8 md:p-12">
              <img 
                alt="Holographic Dollar" 
                className="max-w-full max-h-full object-contain rounded-2xl shadow-[0_0_30px_rgba(143,245,255,0.2)] border border-primary/10" 
                src="https://lh3.googleusercontent.com/aida-public/AB6AXuBU5i78acpJX37BAWxKCm0be9zapGk1RCzLLUQIiNfLn5WuwL2ieEdRl4J-2rWZyErH0DMLwudGlzWVXi5xdzrFpJmXZfQ-BBJLOZy9tNkIQx96pSCwGdc1_hKTtKwN9fdGRpVV6FrsPWYXddKFZxUQkHIo_6bwDbl0DinzFuYCubf5-EcH8-7uvu2y5wJwcrjAdmodVemodMSCzfnhxeEz3Fd7MJq1tWqccaqRQsk8stkqaRlkXOi9GUDa-6fGlNo_OodMJNd3r6Yg"
                referrerPolicy="no-referrer"
              />
            </div>
          </div>
        </motion.div>
      </section>

      {/* Modules Grid */}
      <section className="grid grid-cols-1 lg:grid-cols-2 gap-12">
        {MODULES.map((module, idx) => {
          const isLocked = idx > 0 && !completedModules.includes(MODULES[idx-1].id);
          const isCompleted = completedModules.includes(module.id);

          return (
            <div 
              key={module.id}
              className={cn(
                "glass-card rounded-3xl p-8 border border-outline-variant/10 flex flex-col gap-6 group transition-all duration-500 relative",
                isLocked ? "opacity-50 grayscale pointer-events-none" : "hover:border-primary/40 hover:shadow-[0_0_25px_rgba(143,245,255,0.2)]"
              )}
            >
              {isLocked && (
                <div className="absolute inset-0 z-20 flex items-center justify-center bg-background/40 rounded-3xl">
                  <Lock className="w-12 h-12 text-on-surface/40" />
                </div>
              )}
              <div className="flex justify-between items-start">
                <div className={cn("h-12 w-12 rounded-xl flex items-center justify-center", module.bg, module.color)}>
                  <module.icon className="w-6 h-6" />
                </div>
                <span className="text-[10px] font-black uppercase tracking-[0.2em] text-on-surface/30">Module 0{module.id}</span>
              </div>
              <div>
                <h3 className="font-headline text-2xl font-bold mb-3">{module.title}</h3>
                <p className="text-on-surface-variant text-sm leading-relaxed">{module.description}</p>
              </div>
              <div 
                className="aspect-video rounded-xl bg-surface-container-highest overflow-hidden relative cursor-pointer hover:scale-[1.02] transition-transform duration-500 border border-primary/20"
                onClick={() => setActiveVideo(module.videoId)}
              >
                <div className="absolute inset-0 flex items-center justify-center bg-black/40 group-hover:bg-black/10 transition-colors z-10">
                  <div className="w-16 h-16 rounded-full bg-primary/20 backdrop-blur-sm border border-primary/40 flex items-center justify-center text-primary group-hover:scale-110 group-hover:bg-primary group-hover:text-on-primary transition-all duration-300">
                    <PlayCircle className="w-10 h-10" />
                  </div>
                </div>
                <img 
                  src={`https://img.youtube.com/vi/${module.videoId}/maxresdefault.jpg`} 
                  alt={module.title}
                  className="w-full h-full object-cover"
                  referrerPolicy="no-referrer"
                />
              </div>
              <div className="flex items-center justify-between pt-4 border-t border-outline-variant/10">
                <span className="text-xs text-on-surface/50 italic">{module.duration} Duration</span>
                <button 
                  onClick={() => toggleComplete(module.id)}
                  className={cn(
                    "text-xs font-bold uppercase tracking-widest flex items-center gap-2 transition-all",
                    isCompleted ? "text-primary" : "text-on-surface/60 hover:text-on-surface"
                  )}
                >
                  <CheckCircle className={cn("w-4 h-4", isCompleted && "fill-primary text-on-primary")} />
                  {isCompleted ? 'Completed' : 'Mark as Complete'}
                </button>
              </div>
            </div>
          );
        })}
      </section>

      {/* Video Modal */}
      <AnimatePresence>
        {activeVideo && (
          <motion.div 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[100] flex items-center justify-center px-4"
          >
            <div className="absolute inset-0 bg-black/80 backdrop-blur-xl" onClick={() => setActiveVideo(null)}></div>
            <motion.div 
              initial={{ scale: 0.9, y: 20 }}
              animate={{ scale: 1, y: 0 }}
              className="relative w-full max-w-5xl aspect-video bg-black rounded-2xl overflow-hidden shadow-[0_0_50px_rgba(0,0,0,0.5)] border border-white/10"
            >
              <button 
                className="absolute top-4 right-4 z-50 w-10 h-10 rounded-full bg-black/40 hover:bg-white/10 text-white flex items-center justify-center backdrop-blur-md transition-colors border border-white/10 group"
                onClick={() => setActiveVideo(null)}
              >
                <X className="w-5 h-5 transition-transform group-hover:rotate-90" />
              </button>
              <iframe 
                className="w-full h-full" 
                src={`https://www.youtube.com/embed/${activeVideo}?autoplay=1`} 
                title="Trading Video" 
                frameBorder="0" 
                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share" 
                allowFullScreen
              ></iframe>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
