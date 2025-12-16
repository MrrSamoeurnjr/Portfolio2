// import Image from 'next/image';
// import { Project } from '../data/projects';

// export default function ProjectCard({ project }: { project: Project }) {
//   return (
//     <div className="bg-white p-4 rounded shadow">
//       <Image src={project.image} alt={project.title} width={300} height={200} className="object-cover" />
//       <h3 className="mt-2 text-center font-semibold">{project.title}</h3>
//     </div>
//   );
// }

'use client';

import Image from 'next/image';
import { Project } from '../data/projects';
import { useRouter } from 'next/navigation';

export default function ProjectCard({ project }: { project: Project }) {
  const router = useRouter();

//   // In ProjectCard.tsx
// const openModal = () => {
//   router.push(`/#${project.id}`);
//   document.body.style.overflow = 'hidden';
// };
const openModal = (e: React.MouseEvent) => {
  e.preventDefault(); // Prevent any default link behavior if needed
  window.location.hash = project.id; // Direct hash change → triggers hashchange event instantly
  document.body.style.overflow = 'hidden';
};

  return (
    <button
      onClick={openModal}
      className="bg-white rounded-lg shadow-md overflow-hidden hover:shadow-xl transition transform hover:-translate-y-2 cursor-pointer text-left"
    >
      <Image 
        src={project.thumbnail} 
        alt={project.title} 
        width={400} 
        height={300} 
        className="w-full object-cover aspect-video" 
      />
      <div className="p-4">
        <h3 className="font-semibold text-lg">{project.title}</h3>
      </div>
    </button>
  );
}