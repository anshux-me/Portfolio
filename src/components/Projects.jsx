import { useState } from 'react';
import { PROJECT_CATEGORIES } from '../data/portfolio';
import projectsData from '../data/projects.json';
import ProjectLogo from './ProjectLogo';
import ProjectModal from './ProjectModal';

export default function Projects() {
  const [selectedCategory, setSelectedCategory] = useState('All Projects');
  const [activeProject, setActiveProject] = useState(null);

  const filteredProjects =
    selectedCategory === 'All Projects'
      ? projectsData
      : projectsData.filter((p) => p.category === selectedCategory);

  const handleCardKeyDown = (e, project) => {
    if (e.key === 'Enter' || e.key === ' ') {
      e.preventDefault();
      setActiveProject(project);
    }
  };

  return (
    <section id="projects" className="scroll-mt-24">
      <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-8">
        <div>
          <p className="font-mono-tech text-xs tracking-[0.22em] uppercase text-[#8E7F70] mb-2">
            02 / SELECTED WORK
          </p>
          <h2 className="font-display text-4xl sm:text-5xl text-[#11100F] tracking-tight">
            Projects
          </h2>
        </div>

        {/* Category Filter Pills */}
        <div className="flex flex-wrap gap-2">
          {PROJECT_CATEGORIES.map((category) => {
            const isActive = selectedCategory === category;
            return (
              <button
                key={category}
                type="button"
                onClick={() => setSelectedCategory(category)}
                className={`font-editorial text-lg tracking-wide px-4 py-1 rounded-full border transition-colors duration-200 cursor-pointer ${
                  isActive
                    ? 'bg-[#141312] text-[#F2EBE0] border-[#141312]'
                    : 'bg-[#F7F2E8] text-[#5E5448] border-[#E2D9C9] hover:border-[#8E7F70]'
                }`}
              >
                {category}
              </button>
            );
          })}
        </div>
      </div>

      {/* Stacked Project Cards */}
      <div className="space-y-5">
        {filteredProjects.map((project) => (
          <div
            key={project.id}
            role="button"
            tabIndex={0}
            onClick={() => setActiveProject(project)}
            onKeyDown={(e) => handleCardKeyDown(e, project)}
            className="group flex flex-col sm:flex-row gap-5 sm:gap-7 p-4 sm:p-5 rounded-3xl bg-[#F7F2E8] border border-[#E2D9C9] hover:-translate-y-0.5 hover:shadow-[0_12px_30px_rgba(17,16,15,0.06)] transition-all duration-300 cursor-pointer focus:outline-none focus:ring-2 focus:ring-[#C86442]"
          >
            {/* Left Thumbnail / Logo Slot */}
            <div className="sm:w-56 shrink-0 aspect-[16/10] rounded-2xl bg-[#141312] border border-white/10 overflow-hidden flex items-center justify-center">
              {project.image ? (
                <img
                  src={project.image}
                  alt={project.title}
                  className="w-full h-full object-cover"
                />
              ) : (
                <ProjectLogo id={project.logo || project.id} className="w-14 h-14" />
              )}
            </div>

            {/* Right Content Slot */}
            <div className="flex flex-col justify-between py-1">
              <div>
                <p className="font-editorial text-lg tracking-wider text-[#8E7F70] mb-0.5">
                  {project.year} · {project.category}
                </p>
                <h3 className="font-display text-2xl sm:text-3xl text-[#11100F] group-hover:text-[#B85D3B] transition-colors duration-300 mb-2">
                  {project.title}
                </h3>
                <p className="font-editorial text-xl leading-snug tracking-wide text-[#3A3530] mb-3">
                  {project.summary}
                </p>
              </div>

              <p className="font-editorial text-base tracking-wider text-[#8E7F70]">
                {project.tags.join(' · ')}
              </p>
            </div>
          </div>
        ))}
      </div>

      <ProjectModal
        project={activeProject}
        onClose={() => setActiveProject(null)}
      />
    </section>
  );
}
