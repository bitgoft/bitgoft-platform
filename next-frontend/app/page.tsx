import { client } from "@/lib/sanity";
import ModuleCard from "@/components/ModuleCard";
import Hero from "@/components/Hero"; // 👈 ایمپورت کردن هیرو

// این خط باعث می‌شود تغییرات Sanity سریع دیده شود
export const revalidate = 0;

const getData = async () => {
  const query = `*[_type == "module"] | order(codeName asc) {
    _id,
    codeName,
    title,
    manifesto,
    techStack,
    "slug": slug.current,
    "imageUrl": visual.asset->url
  }`;
  return await client.fetch(query);
};

export default async function Home() {
  const modules = await getData();

  return (
    <main className="min-h-screen bg-background relative">
      
      {/* 1. بخش ورودی جدید */}
      <Hero />

      {/* 2. لیست ماژول‌ها */}
      <div className="max-w-7xl mx-auto px-6 py-32 relative z-10">
        
        <div className="flex items-end justify-between mb-16 border-b border-white/10 pb-6">
            <h2 className="text-2xl md:text-4xl font-bold text-white tracking-tight">
              CORE MODULES
            </h2>
            <span className="font-mono text-xs text-emerald-500/80 bg-emerald-500/10 px-3 py-1 rounded border border-emerald-500/20">
               // DEPLOYED UNITS: {modules.length}
            </span>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {modules.map((mod: any, index: number) => (
            <ModuleCard key={mod._id} module={mod} index={index} />
          ))}
        </div>

      </div>
    </main>
  );
}