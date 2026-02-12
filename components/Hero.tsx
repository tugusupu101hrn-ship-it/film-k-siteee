import React from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import { Button } from './Button'; // './ui/Button' ではなく './Button' に修正

export const Hero: React.FC = () => {
  const { scrollY } = useScroll();
  const y1 = useTransform(scrollY, [0, 500], [0, 200]);

  return (
    <section className="relative h-screen flex items-center justify-center overflow-hidden bg-wood-950 text-white">
      <div className="absolute inset-0 z-0">
        <motion.div style={{ y: y1 }} className="absolute inset-0 bg-cover bg-center opacity-60">
             <img src="https://images.unsplash.com/photo-1492691527719-9d1e07e534b4?q=80&w=2070&auto=format&fit=crop" alt="Background" className="w-full h-full object-cover" />
        </motion.div>
      </div>

      <div className="relative z-10 text-center px-6">
        <motion.h1 className="text-4xl md:text-6xl lg:text-7xl font-serif font-bold mb-6">
          企業の価値を映し出す
        </motion.h1>
        <div className="flex gap-4 justify-center">
             <Button variant="secondary" onClick={() => document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth'})}>お問い合わせ</Button>
             <Button variant="outline" className="border-white text-white" onClick={() => document.getElementById('works')?.scrollIntoView({ behavior: 'smooth'})}>制作実績を見る</Button>
        </div>
      </div>
    </section>
  );
};