"use client";
import { motion } from "framer-motion";
import Image from "next/image";
import Link from "next/link"; // <--- ابزار لینک‌دهی
import { urlFor } from "@/lib/sanity";

interface ModuleProps {
  module: any;
  index: number;
}

export default function ModuleCard({ module, index }: ModuleProps) {
  return (
    <Link href={`/module/${module.slug}`} className="block h-full">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5, delay: index * 0.1 }}
        className="group relative h-full overflow-hidden rounded-xl border border-border bg-surface hover:border-gray-500 transition-colors duration-300"
      >
        {/* بخش تصویر */}
        <div className="relative h-48 w-full overflow-hidden bg-gray-900">
          <div className="absolute inset-0 bg-gradient-to-t from-surface to-transparent z-10" />
          {module.imageUrl && (
            <Image
              src={urlFor(module.imageUrl).width(600).url()}
              alt={module.title}
              fill
              className="object-cover opacity-50 group-hover:scale-110 group-hover:opacity-100 transition-all duration-700 ease-out"
            />
          )}
        </div>

        {/* بخش متن */}
        <div className="p-6 relative z-20 -mt-10">
          <div className="flex items-center justify-between mb-2">
            <span className="font-mono text-xs text-secondary bg-accent/30 px-2 py-1 rounded border border-white/5 group-hover:text-white group-hover:border-white/20 transition-colors">
              {module.codeName}
            </span>
            {/* فلش کوچک که موقع هاور ظاهر می‌شود */}
            <span className="text-white opacity-0 -translate-x-2 group-hover:opacity-100 group-hover:translate-x-0 transition-all duration-300">
              →
            </span>
          </div>

          <h3 className="text-2xl font-bold text-primary mb-3 group-hover:text-white transition-colors">
            {module.title}
          </h3>
          
          <p className="text-sm text-secondary line-clamp-2 mb-6 font-light leading-relaxed">
              {module.manifesto}
          </p>

          <div className="flex flex-wrap gap-2 pt-4 border-t border-white/5">
            {module.techStack?.slice(0, 3).map((tech: string) => (
              <span key={tech} className="text-[10px] font-mono text-gray-400">
                #{tech}
              </span>
            ))}
          </div>
        </div>
      </motion.div>
    </Link>
  );
}