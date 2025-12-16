'use client';

import Image from 'next/image';
import { projects } from '../data/projects';
import { useRouter } from 'next/navigation';
import { useEffect, useState } from 'react';
import { X, ArrowLeft, ArrowRight } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

export default function ProjectModal() {
  const router = useRouter();
  const [currentHash, setCurrentHash] = useState('');
  const [activeImage, setActiveImage] = useState(0);

  useEffect(() => {
    const handleHashChange = () => {
      setCurrentHash(window.location.hash.slice(1) || '');
    };

    handleHashChange();
    window.addEventListener('hashchange', handleHashChange);
    document.body.style.overflow = 'hidden';

    return () => {
      window.removeEventListener('hashchange', handleHashChange);
      document.body.style.overflow = 'auto';
    };
  }, []);

//   useEffect(() => {
//     const handleEsc = (e: KeyboardEvent) => {
//       if (e.key === 'Escape') closeModal();
//     };
//     window.addEventListener('keydown', handleEsc);
//     return () => window.removeEventListener('keydown', handleEsc);
//   }, []);
useEffect(() => {
  const handleHashChange = () => {
    setCurrentHash(window.location.hash.slice(1) || '');
    // Prevent auto-scroll
    window.scrollTo(0, 0);
  };

  // ... rest of your code
}, []);

  const project = projects.find(p => p.id === currentHash);
  if (!project) return null;

//   const closeModal = () => router.back();

const closeModal = () => {
  history.back(); // Or window.location.hash = '' for no history change
  document.body.style.overflow = 'auto';
};
  return (
    <AnimatePresence>
      <motion.div
        className="fixed inset-0 z-50 bg-black/80 backdrop-blur-lg overflow-y-auto"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        onClick={closeModal}
      >
        <motion.div
          className="relative max-w-7xl mx-auto my-10 bg-white rounded-3xl overflow-hidden shadow-2xl"
          initial={{ scale: 0.95, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          exit={{ scale: 0.95, opacity: 0 }}
          transition={{ duration: 0.25 }}
          onClick={(e) => e.stopPropagation()}
        >
          {/* Close */}
          <button
            onClick={closeModal}
            className="absolute top-6 right-6 z-20 rounded-full bg-black/70 text-white p-3 hover:bg-black transition"
          >
            <X size={28} />
          </button>

          {/* Hero Section */}
          <div className="relative h-[70vh]">
            <Image
              src={project.images[activeImage]}
              alt={project.title}
              fill
              priority
              className="object-cover"
            />

            {/* Image Controls */}
            {project.images.length > 1 && (
              <>
                <button
                  onClick={() => setActiveImage((i) => Math.max(i - 1, 0))}
                  className="absolute left-6 top-1/2 -translate-y-1/2 bg-black/60 text-white p-3 rounded-full"
                >
                  <ArrowLeft />
                </button>
                <button
                  onClick={() => setActiveImage((i) => Math.min(i + 1, project.images.length - 1))}
                  className="absolute right-6 top-1/2 -translate-y-1/2 bg-black/60 text-white p-3 rounded-full"
                >
                  <ArrowRight />
                </button>
              </>
            )}
          </div>

          {/* Content */}
          <div className="px-10 py-14 md:px-20">
            <h2 className="text-4xl md:text-6xl font-bold mb-6">
              {project.title}
            </h2>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-8 text-lg mb-12">
              <Info label="Role" value={project.role} />
              <Info label="Tools" value={project.tools.join(', ')} />
              <Info label="Year" value={project.year} />
            </div>

            <p className="max-w-4xl text-xl leading-relaxed text-gray-700 mb-16">
              {project.description}
            </p>

            {/* Gallery Thumbnails */}
            {project.images.length > 1 && (
              <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
                {project.images.map((img, i) => (
                  <button
                    key={i}
                    onClick={() => setActiveImage(i)}
                    className={`relative h-40 rounded-xl overflow-hidden ring-4 transition ${
                      activeImage === i ? 'ring-black' : 'ring-transparent'
                    }`}
                  >
                    <Image
                      src={img}
                      alt={`${project.title} ${i + 1}`}
                      fill
                      className="object-cover"
                    />
                  </button>
                ))}
              </div>
            )}
          </div>
        </motion.div>
      </motion.div>
    </AnimatePresence>
  );
}

function Info({ label, value }: { label: string; value: string }) {
  return (
    <div>
      <span className="block text-sm uppercase tracking-wide text-gray-500 mb-1">
        {label}
      </span>
      <p className="font-medium">{value}</p>
    </div>
  );
}
