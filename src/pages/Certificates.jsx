import { useEffect, useState } from 'react';
import Section from '../components/Section';

const certificates = [
  {
    title: 'CodeQuest Prototype',
    provider: 'CodeQuest',
    description: 'Prototype development participation certificate',
    image: '/certificates/codequest-prototype.jpg'
  },
  {
    title: 'C Data Structures',
    provider: 'SkillRack',
    description: 'Data structures achievement',
    image: '/certificates/skillrack-c-data-structures.jpg'
  },
  {
    title: 'Joy of Python',
    provider: 'NPTEL',
    description: 'Course completion certificate',
    image: '/certificates/nptel-joy-of-python.jpg'
  },
  {
    title: 'Cloud Infrastructure',
    provider: 'Microsoft',
    description: 'Cloud infrastructure learning certificate',
    image: '/certificates/microsoft-cloud-infrastructure.jpg'
  },
  {
    title: 'HTML',
    provider: 'Simplilearn',
    description: 'HTML learning certificate',
    image: '/certificates/simplilearn-html.jpg'
  },
  {
    title: 'Design Thinking',
    provider: 'NPTEL',
    description: 'Course completion certificate',
    image: '/certificates/nptel-design-thinking.jpg'
  }
];

const profileImage = {
  title: 'SkillRack Profile',
  provider: 'SkillRack',
  description: 'Coding practice profile screenshot',
  image: '/certificates/skillrack-profile.jpg'
};

export default function Certificates() {
  const [selected, setSelected] = useState(null);

  useEffect(() => {
    if (!selected) return undefined;

    const closeOnEscape = (event) => {
      if (event.key === 'Escape') setSelected(null);
    };
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', closeOnEscape);

    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener('keydown', closeOnEscape);
    };
  }, [selected]);

  return (
    <>
      <section className="wrap pt-16 pb-8 md:pt-24">
        <p className="chip mb-5 inline-block">Learning · Practice · Progress</p>
        <h1 className="text-5xl md:text-7xl">
          My <span className="text-lime">Certificates</span>
        </h1>
        <p className="mt-5 max-w-2xl text-lg text-white/70">
          A collection of certificates and learning achievements. Select any card to view the full image.
        </p>
      </section>

      <Section title="Certificates & achievements">
        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {certificates.map((certificate) => (
            <button
              key={certificate.image}
              type="button"
              onClick={() => setSelected(certificate)}
              className="certificate-card card group text-left transition duration-300 hover:-translate-y-1 hover:border-lime/60"
              aria-label={`View ${certificate.title} certificate`}
            >
              <div className="certificate-card__preview">
                <img
                  src={certificate.image}
                  alt={`${certificate.title} certificate preview`}
                  loading="lazy"
                />
                <span className="certificate-card__open">Click to view</span>
              </div>
              <div className="mt-4 flex items-start justify-between gap-3">
                <div>
                  <h2 className="text-xl font-bold">{certificate.title}</h2>
                  <p className="mt-1 text-sm text-lime">{certificate.provider}</p>
                  <p className="mt-2 text-sm text-white/60">{certificate.description}</p>
                </div>
                <span className="text-xl text-lime" aria-hidden="true">↗</span>
              </div>
            </button>
          ))}
        </div>
      </Section>

      <Section title="Coding profile">
        <button
          type="button"
          onClick={() => setSelected(profileImage)}
          className="certificate-card card flex w-full max-w-2xl flex-col gap-4 text-left transition hover:border-lime/60 sm:flex-row sm:items-center"
          aria-label="View SkillRack profile image"
        >
          <img
            src={profileImage.image}
            alt="SkillRack coding profile preview"
            loading="lazy"
            className="h-36 w-full rounded-lg object-cover object-top sm:w-52"
          />
          <span>
            <strong className="block text-xl">{profileImage.title}</strong>
            <span className="mt-1 block text-sm text-white/60">
              Open the profile screenshot to inspect the achievement details.
            </span>
            <span className="mt-3 inline-block text-sm text-lime">View profile image ↗</span>
          </span>
        </button>
      </Section>

      {selected && (
        <div
          className="certificate-modal"
          role="dialog"
          aria-modal="true"
          aria-label={selected.title}
          onClick={() => setSelected(null)}
        >
          <div className="certificate-modal__panel" onClick={(event) => event.stopPropagation()}>
            <div className="mb-3 flex flex-wrap items-center justify-between gap-3">
              <div>
                <h2 className="text-xl font-bold">{selected.title}</h2>
                <p className="text-sm text-lime">{selected.provider}</p>
              </div>
              <div className="flex items-center gap-3">
                <a
                  className="chip hover:border-lime"
                  href={selected.image}
                  target="_blank"
                  rel="noreferrer"
                >
                  Open original ↗
                </a>
                <button
                  className="chip"
                  type="button"
                  onClick={() => setSelected(null)}
                  aria-label="Close certificate preview"
                >
                  ✕ Close
                </button>
              </div>
            </div>
            <img
              src={selected.image}
              alt={`${selected.title} full image`}
              className="max-h-[75vh] w-full rounded-lg object-contain"
            />
          </div>
        </div>
      )}
    </>
  );
}
