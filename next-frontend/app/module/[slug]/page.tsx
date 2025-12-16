import { client, urlFor } from "@/lib/sanity";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";

export const revalidate = 0;

interface PageProps {
  params: Promise<{ slug: string }>;
}

const getModule = async (slug: string) => {
  const query = `*[_type == "module" && slug.current == $slug][0] {
    title,
    codeName,
    manifesto,
    techStack,
    squad,
    visual
  }`;
  
  const data = await client.fetch(query, { slug });
  return data;
};

export default async function ModuleDetail(props: PageProps) {
  const params = await props.params;
  const { slug } = params;
  const module = await getModule(slug);

  if (!module) return notFound();

  return (
    <main className="min-h-screen bg-background text-white selection:bg-white selection:text-black pb-20">
      
      {/* نوار بازگشت */}
      <nav className="fixed top-0 left-0 w-full p-6 z-50 flex items-center pointer-events-none">
        <Link 
            href="/" 
            className="pointer-events-auto text-xs font-mono text-white/70 hover:text-white bg-black/40 hover:bg-black/60 px-4 py-2 rounded-full backdrop-blur-md border border-white/10 flex items-center gap-2 transition-all"
        >
          ← SYSTEM
        </Link>
      </nav>

      {/* هدر */}
      <header className="relative w-full h-[70vh] flex items-end bg-surface overflow-hidden">
        
        <div className="absolute inset-0 w-full h-full">
            {module.visual && (
                 <Image 
                 src={urlFor(module.visual).width(1920).url()} 
                 alt={module.title} 
                 fill
                 priority
                 sizes="100vw"
                 className="object-cover opacity-60"
               />
            )}
           <div className="absolute inset-0 bg-gradient-to-t from-background via-background/40 to-black/30" />
           <div className="absolute inset-0 bg-grid-pattern opacity-[0.1] mix-blend-overlay" />
        </div>
        
        <div className="relative z-10 max-w-5xl mx-auto px-6 pb-16 w-full">
            <div className="flex items-center gap-3 mb-6">
                <span className="w-2 h-2 bg-emerald-500 rounded-full animate-pulse shadow-[0_0_10px_#10b981]"></span>
                <span className="font-mono text-xs md:text-sm text-emerald-400 tracking-widest opacity-80">
                    OPERATIONAL :: {module.codeName}
                </span>
            </div>
            
            <h1 className="text-6xl md:text-9xl font-bold tracking-tighter text-white mb-6 drop-shadow-2xl">
                {module.title}
            </h1>
            
            <p className="text-lg md:text-2xl text-gray-200 max-w-2xl leading-relaxed font-light border-l-4 border-emerald-500 pl-6 bg-black/30 backdrop-blur-sm p-4 rounded-r-lg">
                {module.manifesto}
            </p>
        </div>
      </header>

      {/* بدنه صفحه */}
      <div className="max-w-5xl mx-auto px-6 mt-24 grid grid-cols-1 md:grid-cols-2 gap-20">
        <div>
            <h3 className="text-sm font-mono text-secondary mb-8 border-b border-white/10 pb-2">
                // TECHNOLOGY STACK
            </h3>
            <div className="flex flex-wrap gap-3">
                {module.techStack?.map((tech: string) => (
                    <span key={tech} className="px-5 py-3 bg-surface border border-white/10 rounded-lg text-sm text-gray-300">
                        {tech}
                    </span>
                ))}
            </div>
        </div>

        <div>
            <h3 className="text-sm font-mono text-secondary mb-8 border-b border-white/10 pb-2">
                // ASSIGNED SQUAD
            </h3>
            <ul className="space-y-4">
                {module.squad?.map((member: string) => (
                    <li key={member} className="flex items-center gap-4 group">
                        <div className="w-10 h-10 rounded-full bg-white/5 border border-white/10 flex items-center justify-center font-mono text-xs text-secondary">
                            {member.substring(0,2).toUpperCase()}
                        </div>
                        <span className="text-gray-300">{member}</span>
                    </li>
                ))}
            </ul>
        </div>
      </div>
    </main>
  );
}