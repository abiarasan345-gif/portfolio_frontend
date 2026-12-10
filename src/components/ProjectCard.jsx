import Button from './Button';
import Chips from './Chips';

export default function ProjectCard({ p }) {
  return (
    <article className="card group flex flex-col gap-4 transition hover:-translate-y-1 hover:border-lime/60">
      {p.image ? (
        <img src={p.image} alt={`${p.title} screenshot`} className="aspect-video rounded-lg object-cover" />
      ) : (
        <div
          aria-hidden="true"
          className="grid aspect-video place-items-center rounded-lg bg-ink font-display text-5xl text-lime transition group-hover:bg-lime group-hover:text-ink"
        >
          {'</>'}
        </div>
      )}
      <div>
        <h3 className="text-xl">{p.title}</h3>
        <p className="text-sm text-lime">{p.category}</p>
      </div>
      <p className="grow text-white/70">{p.text}</p>
      <Chips items={p.tech} />
      <div className="flex gap-3 text-sm">
        <Button ghost href={p.github}>
          GitHub
        </Button>
        <Button href={p.live}>Live demo</Button>
      </div>
    </article>
  );
}
