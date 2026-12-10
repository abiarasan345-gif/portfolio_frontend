import { certificates, education, interests, journey, profile, skills, strengths } from '../data/portfolioData';
import Chips from '../components/Chips';
import Section from '../components/Section';

export default function About() {
  return (
    <>
      <div className="wrap py-16">
        <h1 className="mb-5 text-5xl md:text-7xl">
          Hello, I’m <br />
          {profile.name}.
        </h1>
        <p className="mb-3 text-lime">{profile.role}</p>
        <p className="max-w-xl text-lg text-white/70">{profile.intro}</p>
      </div>
      <Section title="My learning journey">
        <ol className="space-y-8 border-l-2 border-lime/40 pl-6">
          {journey.map((j) => (
            <li key={j.title}>
              <h3 className="text-xl">{j.title}</h3>
              <p className="text-white/70">{j.text}</p>
            </li>
          ))}
        </ol>
      </Section>
      <Section title="Education">
        {education.map((e) => (
          <div key={e.title} className="card">
            <h3 className="text-xl">{e.title}</h3>
            <p>{e.place}</p>
            <p className="text-lime">{e.year}</p>
          </div>
        ))}
      </Section>
      <Section title="NPTEL certifications">
        <div className="grid gap-5 md:grid-cols-2">
          {certificates.map((c) => (
            <div key={c.title} className="card">
              <p className="mb-2 text-sm text-lime">{c.provider} · Completed</p>
              <h3 className="text-xl">{c.title}</h3>
              <p className="mt-2 text-white/60">{c.description}</p>
            </div>
          ))}
        </div>
      </Section>
      <Section title="Skills">
        <div className="grid gap-5 md:grid-cols-2">
          {Object.entries(skills).map(([g, items]) => (
            <div key={g} className="card">
              <h3 className="mb-3 text-xl">{g}</h3>
              <Chips items={items} />
            </div>
          ))}
        </div>
      </Section>
      <Section title="Technical interests">
        <Chips items={interests} />
      </Section>
      <Section title="Strengths">
        <ul className="grid gap-5 md:grid-cols-3">
          {strengths.map((s) => (
            <li key={s} className="card">
              {s}
            </li>
          ))}
        </ul>
      </Section>
    </>
  );
}
