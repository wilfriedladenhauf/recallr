import React from 'react';

export const TimeBlockItem: React.FC<{
  title: string;
  duration: string;
  category: string;
  isApproved?: boolean;
}> = ({ title, duration, category, isApproved }) => {
  return (
    <div 
      data-testid={`calendar-block-${title.toLowerCase().replace(/\s+/g, '-')}`}
      className={`
      group relative p-6 mb-4 
      bg-panel border-l-2 transition-all duration-300
      ${isApproved ? 'border-cobalt' : 'border-slate/30'}
      hover:bg-[#1A1A1E] cursor-pointer
    `}>
      <div className="flex justify-between items-start mb-2">
        <span className="mono text-[10px] uppercase tracking-[0.2em] text-slate font-medium">
          {category}
        </span>
        <span className="mono text-[10px] text-slate italic">
          {duration}
        </span>
      </div>
      
      <h3 className="text-lg font-semibold text-ghost leading-tight tracking-tight group-hover:text-white transition-colors">
        {title}
      </h3>

      <div className="mt-4 flex gap-2 opacity-0 group-hover:opacity-100 transition-opacity">
        <button 
          data-testid="btn-approve"
          className="px-3 py-1 bg-cobalt text-[10px] font-bold uppercase tracking-widest text-white hover:bg-blue-600">
          Approve
        </button>
        <button className="px-3 py-1 border border-slate/30 text-[10px] font-bold uppercase tracking-widest text-slate hover:border-ghost hover:text-ghost">
          Edit
        </button>
      </div>
    </div>
  );
};

export const Layout: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  return (
    <div className="min-h-screen grid grid-cols-[300px_1fr] bg-ink">
      <aside className="border-r border-white/5 p-8 flex flex-col justify-between">
        <div>
          <h1 className="text-3xl font-extrabold tracking-tighter mb-12">
            RECALL<span className="text-cobalt">R</span>
          </h1>
          <nav className="space-y-6">
            <div className="text-[10px] uppercase tracking-[0.3em] text-slate font-bold mb-4">Timeline</div>
            <div className="text-ghost text-sm font-medium hover:text-cobalt cursor-pointer">Shadow Calendar</div>
            <div className="text-slate text-sm font-medium hover:text-ghost cursor-pointer">Approved Blocks</div>
            <div className="text-slate text-sm font-medium hover:text-ghost cursor-pointer">Analytics</div>
          </nav>
        </div>
        
        <div className="text-[10px] mono text-slate/50">
          v0.1.0-alpha // LOCAL_FIRST
        </div>
      </aside>
      
      <main className="p-16 max-w-5xl mx-auto w-full overflow-y-auto">
        {children}
      </main>
    </div>
  );
};
