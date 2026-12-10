import { useEffect, useState } from 'react';

const slides = [
  '/certificates/codequest-prototype.jpg',
  '/certificates/skillrack-c-data-structures.jpg',
  '/certificates/nptel-joy-of-python.jpg',
  '/certificates/microsoft-cloud-infrastructure.jpg',
  '/certificates/simplilearn-html.jpg',
  '/certificates/nptel-design-thinking.jpg'
];

export default function CertificateBackground() {
  const [active, setActive] = useState(0);

  useEffect(() => {
    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)');
    if (reducedMotion.matches) return undefined;

    const timer = window.setInterval(() => {
      setActive((current) => (current + 1) % slides.length);
    }, 6500);
    return () => window.clearInterval(timer);
  }, []);

  return (
    <div className="certificate-backdrop" aria-hidden="true">
      {slides.map((src, index) => (
        <img
          key={src}
          src={src}
          alt=""
          className={`certificate-backdrop__slide ${index === active ? 'is-active' : ''}`}
        />
      ))}
      <div className="certificate-backdrop__shade" />
    </div>
  );
}
