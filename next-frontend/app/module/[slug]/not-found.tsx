// app/not-found.tsx
import Link from 'next/link'
 
export default function NotFound() {
  return (
    <div className="h-screen w-full bg-black text-white flex flex-col items-center justify-center p-4">
      
      <div className="border border-red-500/20 bg-red-900/10 p-12 rounded-lg text-center backdrop-blur-sm">
        <h1 className="text-6xl font-bold text-red-500 mb-4 tracking-tighter">404</h1>
        <h2 className="text-xl font-mono text-red-400 mb-8">
            :: SIGNAL LOST ::
        </h2>
        <p className="text-gray-400 mb-8 max-w-md font-light">
            The requested module could not be located in the neural network. 
            It may have been decommissioned or moved.
        </p>
        
        <Link 
            href="/" 
            className="px-6 py-3 bg-red-600 hover:bg-red-700 text-white rounded font-mono text-sm transition-all inline-flex items-center gap-2"
        >
          ← RETURN TO BASE
        </Link>
      </div>

    </div>
  )
}