// 'use client'; // Client-side for state

// import { useState } from 'react';
// import { projects, categories } from '../data/projects';
// import ProjectCard from './ProjectCard';

// export default function WorkSection() {
//   const [selectedCategory, setSelectedCategory] = useState('All');

//   const filteredProjects = selectedCategory === 'All'
//     ? projects
//     : projects.filter(p => p.category === selectedCategory);

//   return (
//     <section id="work" className="container mx-auto py-8">
//       <nav className="flex space-x-4 mb-8">
//         {categories.map(cat => (
//           <button
//             key={cat}
//             onClick={() => setSelectedCategory(cat)}
//             className={`text-sm ${selectedCategory === cat ? 'font-bold underline' : ''}`}
//           >
//             {cat}
//           </button>
//         ))}
//       </nav>
//       <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
//         {filteredProjects.map((project, index) => (
//           <ProjectCard key={index} project={project} />
//         ))}
//       </div>
//     </section>
//   );
// }

'use client';
import { useState } from 'react';
import { projects, categories } from '../data/projects';
import ProjectCard from './ProjectCard';

export default function WorkSection() {
  const [selectedCategory, setSelectedCategory] = useState('All');

  const filteredProjects = selectedCategory === 'All'
    ? projects
    : projects.filter(p => p.category === selectedCategory);

  return (
    <section id="work" className="container mx-auto py-20 px-6 bg-white">
      <h2 className="text-4xl font-bold text-center mb-6">Work</h2>
      
      <div className="flex justify-center gap-8 mb-12 flex-wrap">
        {categories.map(cat => (
          <button
            key={cat}
            onClick={() => setSelectedCategory(cat)}
            className={`text-lg pb-1 border-b-2 transition ${
              selectedCategory === cat 
                ? 'border-blue-600 text-blue-600 font-bold' 
                : 'border-transparent hover:border-gray-400'
            }`}
          >
            {cat}
          </button>
        ))}
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
        {filteredProjects.map((project, index) => (
          <ProjectCard key={index} project={project} />
        ))}
      </div>
    </section>
  );
}