import { useState, useEffect } from 'react';
import { FileText, AlertTriangle, Scale, TrendingDown, ServerCrash, Anchor, Activity, Clock, ShieldAlert, Printer, Target } from 'lucide-react';
import { whitePaperData } from './data';
import { Thread } from './types';

function ThreadIcon({ index }: { index: number }) {
  switch (index) {
    case 0: return <Target className="w-4 h-4" />;
    case 1: return <Activity className="w-4 h-4" />;
    case 2: return <ServerCrash className="w-4 h-4" />;
    case 3: return <Clock className="w-4 h-4" />;
    case 4: return <Scale className="w-4 h-4" />;
    case 5: return <TrendingDown className="w-4 h-4" />;
    case 6: return <ShieldAlert className="w-4 h-4" />;
    default: return <FileText className="w-4 h-4" />;
  }
}

export default function App() {
  const [activeSection, setActiveSection] = useState<string>('executive-summary');
  const [showPrintWarning, setShowPrintWarning] = useState(false);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setActiveSection(entry.target.id);
          }
        });
      },
      { rootMargin: '-20% 0px -60% 0px' }
    );

    document.querySelectorAll('section[id]').forEach((section) => {
      observer.observe(section);
    });

    return () => observer.disconnect();
  }, []);

  const handlePrint = () => {
    if (window.self !== window.top) {
      setShowPrintWarning(true);
      setTimeout(() => setShowPrintWarning(false), 5000);
    } else {
      window.print();
    }
  };

  const scrollTo = (id: string) => {
    const element = document.getElementById(id);
    if (element) {
      const offset = 80;
      const bodyRect = document.body.getBoundingClientRect().top;
      const elementRect = element.getBoundingClientRect().top;
      const elementPosition = elementRect - bodyRect;
      const offsetPosition = elementPosition - offset;

      window.scrollTo({
        top: offsetPosition,
        behavior: 'smooth'
      });
    }
  };

  return (
    <div className="flex min-h-screen bg-slate-50 text-slate-900 selection:bg-slate-200 print:bg-white print:block">
      
      {/* Sidebar Navigation */}
      <aside className="hidden lg:flex flex-col w-72 h-screen sticky top-0 border-r border-slate-200 bg-white/50 backdrop-blur-xl print:hidden">
        <div className="p-8 border-b border-slate-200/50">
          <div className="flex items-center gap-2 text-rose-600 mb-4">
            <AlertTriangle className="w-5 h-5 fill-current" />
            <span className="font-mono text-xs font-semibold tracking-wider uppercase">Adversarial Review</span>
          </div>
          <h1 className="font-serif text-2xl font-bold leading-tight">Project<br/>GENESIS 2.0</h1>
          <p className="mt-2 text-xs font-mono text-slate-500 uppercase tracking-widest">S-1 Forensic Audit</p>
        </div>
        
        <nav className="flex-1 overflow-y-auto p-6 space-y-1">
          {whitePaperData.map((thread) => (
            <button
              key={thread.id}
              onClick={() => scrollTo(thread.id)}
              className={`w-full flex items-start gap-3 p-3 rounded-lg text-left transition-all duration-200 ${
                activeSection === thread.id 
                  ? 'bg-slate-100/80 shadow-sm text-slate-900 border border-slate-200/50' 
                  : 'text-slate-500 hover:text-slate-800 hover:bg-slate-50/50'
              }`}
            >
              <div className={`mt-0.5 ${activeSection === thread.id ? 'text-blue-600' : 'text-slate-400'}`}>
                <ThreadIcon index={thread.number} />
              </div>
              <div>
                <div className="font-mono text-[10px] tracking-widest uppercase mb-1 opacity-70">
                  {thread.number === 0 ? 'Summary' : thread.number === 6 ? 'Appendix' : `Thread 0${thread.number}`}
                </div>
                <div className="font-sans text-sm font-medium leading-snug">
                  {thread.title}
                </div>
              </div>
            </button>
          ))}
        </nav>
      </aside>

      {/* Main Content Area */}
      <main className="flex-1 max-w-4xl px-6 lg:px-16 py-12 lg:py-24 mx-auto print:max-w-none print:w-full print:p-0 print:m-0">
        <header className="mb-24 animate-in fade-in slide-in-from-bottom-8 duration-700">
          <div className="flex flex-wrap items-center justify-between gap-4 mb-8">
            <div className="inline-flex items-center gap-2 px-3 py-1 bg-rose-100 text-rose-800 rounded-full text-xs font-mono font-medium tracking-wide">
              <AlertTriangle className="w-3.5 h-3.5" />
              STRICTLY ANALYTICAL
            </div>
            <div className="relative">
              <button
                onClick={handlePrint}
                className="print:hidden inline-flex items-center gap-2 px-4 py-2 bg-slate-900 text-white rounded-lg text-sm font-medium hover:bg-slate-800 transition-colors shadow-sm"
              >
                <Printer className="w-4 h-4" />
                Print / Save as PDF
              </button>
              {showPrintWarning && (
                <div className="absolute right-0 top-full mt-2 w-64 p-3 bg-white border border-slate-200 rounded-xl shadow-lg text-sm text-slate-600 animate-in fade-in slide-in-from-top-2 z-50">
                  <span className="font-semibold text-slate-900 block mb-1">Preview Mode Limitation</span>
                  To save as a PDF, please open this app in a new tab first (using the arrow icon in the top right of the screen).
                </div>
              )}
            </div>
          </div>
          <h1 className="font-serif text-5xl lg:text-6xl font-bold tracking-tight text-slate-950 leading-[1.1] mb-6">
            The SpaceX S-1<br />Adversarial Review
          </h1>
          <p className="font-sans text-xl lg:text-2xl text-slate-600 leading-relaxed max-w-2xl">
            Exposing structural gaps, corporate opacity, and hidden risks embedded within the Draft Form S-1 framework.
          </p>
          <div className="mt-10 flex gap-6 text-sm font-mono text-slate-400 border-t border-slate-200 pt-6">
            <div>TARGET: PROJECT VESPER</div>
            <div>STATUS: FORENSIC DECONSTRUCTION</div>
          </div>
        </header>

        <div className="space-y-32">
          {whitePaperData.map((thread) => (
            <ThreadSection key={thread.id} thread={thread} />
          ))}
        </div>
      </main>

    </div>
  );
}

function ThreadSection({ thread }: { thread: Thread }) {
  return (
    <section id={thread.id} className="scroll-mt-24 pb-8 border-b border-slate-200 mx-auto max-w-3xl last:border-0 relative print:border-b-0 print:pb-12 print:max-w-none">
      
      {/* Visual background marker */}
      <div className="absolute -left-12 lg:-left-24 top-0 bottom-0 w-px bg-slate-200 hidden lg:block print:hidden" />
      <div className="absolute -left-14 lg:-left-[6.15rem] top-1.5 w-4 h-4 rounded-full border-4 border-slate-50 bg-slate-200 hidden lg:block print:hidden" />

      <header className="mb-12">
        <h2 className="font-mono text-sm tracking-widest text-slate-500 uppercase mb-4">
           {thread.number === 0 ? 'Executive Summary' : thread.number === 6 ? 'Appendix' : `Thread 0${thread.number}`}
        </h2>
        <h3 className="font-serif text-3xl lg:text-4xl font-bold text-slate-900 mb-3 tracking-tight">
          {thread.title}
        </h3>
        <p className="font-sans text-lg font-medium text-slate-600 border-l-2 border-slate-300 pl-4">
          {thread.subtitle}
        </p>
      </header>
      
      <div className="bg-white border border-slate-200 rounded-xl p-6 lg:p-8 mb-12 shadow-sm">
        <p className="font-sans text-slate-700 leading-relaxed text-lg">
          {thread.summary}
        </p>
      </div>

      {thread.metrics && thread.metrics.length > 0 && (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 mb-16">
          {thread.metrics.map((metric, idx) => {
            const getColorClasses = (trend?: string) => {
              if (trend === 'critical') return 'text-rose-600 bg-rose-50 border-rose-100';
              if (trend === 'up') return 'text-emerald-700 bg-emerald-50 border-emerald-100';
              if (trend === 'down') return 'text-blue-700 bg-blue-50 border-blue-100';
              return 'text-slate-700 bg-slate-50 border-slate-200';
            };

            return (
              <div key={idx} className={`p-5 rounded-xl border ${getColorClasses(metric.trend)}`}>
                <div className="font-mono text-[10px] tracking-widest uppercase opacity-75 mb-3">{metric.label}</div>
                <div className="font-serif text-3xl font-bold tracking-tight mb-2">{metric.value}</div>
                <div className="font-sans text-xs font-medium opacity-80 leading-tight">{metric.context}</div>
              </div>
            );
          })}
        </div>
      )}

      <div className="space-y-12">
        {thread.content.map((block, idx) => (
          <div key={idx} className="space-y-6">
            {block.heading && (
              <h4 className="font-sans text-xl font-semibold text-slate-900 tracking-tight">
                {block.heading}
              </h4>
            )}
            
            {block.type === 'text' && block.paragraphs && (
              <div className="space-y-5">
                {block.paragraphs.map((p, pIdx) => (
                  <p key={pIdx} className="font-sans text-slate-700 leading-relaxed">
                    {p}
                  </p>
                ))}
              </div>
            )}

            {block.type === 'table' && block.tableHeaders && block.tableRows && (
              <div className="overflow-x-auto rounded-lg border border-slate-200 my-8">
                <table className="w-full text-sm text-left">
                  <thead className="text-xs font-mono text-slate-500 uppercase bg-slate-50/80 border-b border-slate-200">
                    <tr>
                      {block.tableHeaders.map((h, i) => (
                        <th key={i} className="px-6 py-4">{h}</th>
                      ))}
                    </tr>
                  </thead>
                  <tbody>
                    {block.tableRows.map((row, rIdx) => (
                      <tr key={rIdx} className="bg-white border-b border-slate-100 last:border-0 hover:bg-slate-50/50 transition-colors">
                        {row.map((cell, cIdx) => (
                          <td key={cIdx} className={`px-6 py-4 font-sans ${cIdx === 0 ? 'font-medium text-slate-900' : 'text-slate-600'}`}>
                            {cell}
                          </td>
                        ))}
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            )}

            {(block.type === 'formula' || block.codeSnippet) && (
              <div className="my-8 rounded-lg bg-[#0d1117] border border-slate-800 p-6 overflow-x-auto shadow-inner">
                <div className="flex gap-2 mb-3">
                  <div className="w-2.5 h-2.5 rounded-full bg-slate-700" />
                  <div className="w-2.5 h-2.5 rounded-full bg-slate-700" />
                  <div className="w-2.5 h-2.5 rounded-full bg-slate-700" />
                </div>
                <pre className="font-mono text-xs md:text-sm text-slate-300 leading-relaxed whitespace-pre-wrap">
                  {block.codeSnippet}
                </pre>
              </div>
            )}
          </div>
        ))}
      </div>
    </section>
  );
}

