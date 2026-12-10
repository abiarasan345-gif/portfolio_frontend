import { useState } from 'react';
import { projects } from '../data/portfolioData';
import ProjectCard from '../components/ProjectCard';

const categories = ['All', ...new Set(projects.map((p) => p.category))];

export default function Projects() {
  const [active, setActive] = useState('All');
  return (
    <div className="wrap py-16">
      <h1 className="mb-8 text-5xl md:text-7xl">Selected work</h1>
      <div className="mb-8 flex flex-wrap gap-2">
        {categories.map((c) => (
          <button
            key={c}
            aria-pressed={active === c}
            onClick={() => setActive(c)}
            className={`chip ${active === c ? 'bg-lime text-ink' : ''}`}
          >
            {c}
          </button>
        ))}
      </div>
      <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">
        {projects
          .filter((p) => active === 'All' || p.category === active)
          .map((p) => (
            <div key={p.title} className="enter grid">
              <ProjectCard p={p} />
            </div>
          ))}
      </div>
    </div>
  );
}
