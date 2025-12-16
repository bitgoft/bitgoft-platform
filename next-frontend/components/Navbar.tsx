import Link from "next/link";

export default function Navbar() {
  return (
    <nav className="fixed top-0 left-0 w-full z-40 border-b border-white/5 bg-background/80 backdrop-blur-md">
      <div className="max-w-7xl mx-auto px-6 h-16 flex items-center justify-between">
        
        {/* لوگو */}
        <Link href="/" className="flex items-center gap-2 group">
            <div className="w-8 h-8 bg-white text-black flex items-center justify-center font-bold text-lg rounded-sm group-hover:bg-emerald-400 transition-colors">
                B
            </div>
            <span className="font-bold tracking-tighter text-xl">BITGOFT</span>
        </Link>

        {/* لینک‌ها */}
        <div className="flex items-center gap-6 text-sm font-mono text-secondary">
            <span className="hidden md:block text-xs opacity-50">v1.0.0 PUBLIC BETA</span>
            <a href="https://github.com" target="_blank" className="hover:text-white transition-colors">GITHUB</a>
            <a href="#" className="hover:text-white transition-colors">LOGIN</a>
        </div>

      </div>
    </nav>
  );
}