import { profile, projects, skills, stats } from '../data/portfolioData';
import Button from '../components/Button';
import Chips from '../components/Chips';
import ProjectCard from '../components/ProjectCard';
import Section from '../components/Section';

export default function Home() {
  const code = [
    ['name', profile.name],
    ['role', profile.role],
    ['status', profile.status]
  ];
  return (
    <>
      <section className="wrap grid items-center gap-10 py-16 md:grid-cols-[1.3fr_1fr] md:py-24">
        <div className="space-y-6">
          <p className="chip inline-block">
            <span className="mr-2 inline-block size-2 rounded-full bg-lime" />
            {profile.status}
          </p>
          <h1 className="text-5xl leading-[.95] lg:text-7xl">
            Building <span className="text-lime">Digital Experiences</span> That Matter.
          </h1>
          <p className="max-w-lg text-lg text-white/70">{profile.intro}</p>
          <div className="flex flex-wrap gap-3">
            <Button to="/projects">Explore My Work</Button>
            <Button ghost to="/contact">
              Contact Me
            </Button>
          </div>
        </div>
        <div
          className="card rotate-2 overflow-x-auto bg-gradient-to-br from-panel to-lime/10 font-mono text-sm transition hover:rotate-0"
          aria-label="Profile shown as code"
        >
          <p className="mb-4 text-white/50">developer.js</p>
          <p>const developer = {'{'}</p>
          {code.map(([k, v], i) => (
            <p key={k} className="enter pl-5" style={{ animationDelay: `${(i + 1) * 0.25}s` }}>
              {k}: <span className="text-lime">'{v}'</span>,
            </p>
          ))}
          <p>{'}'}</p>
        </div>
      </section>
      <div className="wrap">
        <Chips items={Object.values(skills).flat()} />
      </div>
      <Section title="Featured projects">
        <div className="grid gap-5 md:grid-cols-3">
          {projects.slice(0, 3).map((p) => (
            <ProjectCard key={p.title} p={p} />
          ))}
        </div>
      </Section>
      <Section title="A little about me">
        <p className="mb-5 max-w-xl text-white/70">{profile.intro}</p>
        <Button ghost to="/about">
          Read my story
        </Button>
      </Section>
      <div className="wrap grid gap-5 sm:grid-cols-3">
        {stats.map(([n, l]) => (
          <div key={l} className="border-t-2 border-lime pt-3">
            <p className="font-display text-5xl">{n}</p>
            <p>{l}</p>
          </div>
        ))}
      </div>
    </>
  );
}
