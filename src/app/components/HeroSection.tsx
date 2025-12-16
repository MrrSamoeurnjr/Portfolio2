// src/components/HeroSection.tsx
import Link from 'next/link';
import { ArrowDown } from 'lucide-react';

export default function HeroSection() {
  return (
    <section id="home" className="relative h-screen flex items-center justify-center overflow-hidden bg-linear-to-br from-pink-50 via-white to-purple-50">
      {/* Optional subtle background pattern or illustration can go here later */}

      <div className="container mx-auto px-6 text-center z-10">
        <h1 className="text-6xl md:text-8xl font-bold text-gray-900 mb-6 tracking-tight">
            Samoeurn Art
        </h1>
        
        <p className="text-3xl md:text-5xl font-light text-gray-700 mb-8">
          Designer & Illustrator
        </p>
        
        <p className="text-xl md:text-2xl text-gray-600 max-w-3xl mx-auto mb-12">
          Crafting meaningful digital experiences through clean design, thoughtful illustration, and creative branding.
        </p>

        <Link
          href="#work"
          className="inline-flex items-center gap-3 bg-black text-white px-10 py-5 rounded-full text-lg font-semibold hover:bg-gray-800 transition shadow-lg hover:shadow-2xl"
        >
          View My Work
          <ArrowDown size={24} className="animate-bounce" />
        </Link>
      </div>

      {/* Scroll indicator */}
      <div className="absolute bottom-10 left-1/2 -translate-x-1/2 animate-bounce">
        <ArrowDown size={32} className="text-gray-400" />
      </div>
    </section>
  );
}