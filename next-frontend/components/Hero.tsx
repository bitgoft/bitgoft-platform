"use client";
import { motion } from "framer-motion";

export default function Hero() {
  return (
    <section className="relative h-[90vh] flex flex-col justify-center items-start border-b border-white/5 overflow-hidden">
      
      {/* 1. پس‌زمینه با گرادینت‌های نرم */}
      <div className="absolute inset-0 bg-background">
        <div className="absolute top-0 left-0 w-full h-full bg-[radial-gradient(circle_at_50%_0%,rgba(16,185,129,0.05),transparent_50%)]" />
        <div className="absolute top-0 right-0 w-1/3 h-full bg-gradient-to-l from-white/5 to-transparent opacity-20" />
      </div>

      <div className="relative z-20 max-w-7xl mx-auto px-6 w-full">
        
        {/* 2. برچسب وضعیت سیستم */}
        <motion.div 
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
            className="flex items-center gap-3 mb-8"
        >
            <span className="relative flex h-3 w-3">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
              <span className="relative inline-flex rounded-full h-3 w-3 bg-emerald-500"></span>
            </span>
            <span className="font-mono text-xs md:text-sm text-emerald-500 tracking-[0.2em]">
                SYSTEM ONLINE :: V1.0
            </span>
        </motion.div>

        {/* 3. تیتر اصلی و غول‌پیکر */}
        <motion.h1 
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="text-6xl md:text-9xl font-bold tracking-tighter text-white mb-6 leading-[0.9]"
        >
            DIGITAL <br />
            <span className="text-white/20">SOVEREIGNTY.</span>
        </motion.h1>

        {/* 4. متن توضیحات */}
        <motion.p 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.8, delay: 0.4 }}
            className="max-w-xl text-lg md:text-xl text-gray-400 font-light leading-relaxed border-l border-white/10 pl-6 mt-8"
        >
            Architecting the infrastructure for responsible AI governance. 
            Merging technical precision with strategic foresight.
        </motion.p>

      </div>

      {/* 5. انیمیشن اسکرول پایین */}
      <motion.div 
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1, duration: 1 }}
        className="absolute bottom-12 left-6 md:left-auto md:right-12 flex items-center gap-4 rotate-90 origin-right md:rotate-0"
      >
        <span className="text-[10px] font-mono text-gray-600 tracking-widest">SCROLL TO EXPLORE</span>
        <div className="w-12 h-[1px] bg-gray-600"></div>
      </motion.div>

    </section>
  );
}