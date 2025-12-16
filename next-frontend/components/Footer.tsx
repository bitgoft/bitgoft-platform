export default function Footer() {
  return (
    <footer className="border-t border-white/10 bg-surface mt-20">
      <div className="max-w-7xl mx-auto px-6 py-12 flex flex-col md:flex-row items-center justify-between gap-6">
        
        <div className="flex flex-col gap-2">
            <h4 className="font-bold text-lg tracking-tighter">BITGOFT PLATFORM</h4>
            <p className="text-xs text-secondary max-w-xs">
                Architecting the infrastructure for responsible AI governance and digital sovereignty.
            </p>
        </div>

        <div className="text-right">
            <p className="text-[10px] font-mono text-secondary">
                © 2025 BITGOFT INC. ALL RIGHTS RESERVED.
            </p>
            <p className="text-[10px] font-mono text-emerald-500/50 mt-1">
                SYSTEM STATUS: OPERATIONAL
            </p>
        </div>

      </div>
    </footer>
  );
}