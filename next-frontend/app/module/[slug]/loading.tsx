// app/loading.tsx

export default function Loading() {
  return (
    <div className="h-screen w-full bg-black flex flex-col items-center justify-center z-50 fixed inset-0">
      
      {/* انیمیشن پالس */}
      <div className="relative flex h-8 w-8 mb-4">
        <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
        <span className="relative inline-flex rounded-full h-8 w-8 bg-emerald-500"></span>
      </div>

      <h2 className="text-emerald-500 font-mono text-sm tracking-[0.3em] animate-pulse">
        INITIALIZING SYSTEM...
      </h2>
      
      <div className="mt-8 w-48 h-[1px] bg-gray-800 overflow-hidden">
        <div className="w-full h-full bg-emerald-500/50 animate-progress origin-left"></div>
      </div>
      
    </div>
  );
}