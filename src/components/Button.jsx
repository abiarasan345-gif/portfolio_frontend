import { Link } from 'react-router-dom';

export default function Button({ to, href, ghost, children, ...rest }) {
  const cls = `inline-block rounded-full px-5 py-2.5 font-semibold transition hover:-translate-y-0.5 ${ghost ? 'border border-white/30 hover:border-lime' : 'bg-lime text-ink'}`;
  if (to)
    return (
      <Link to={to} className={cls}>
        {children}
      </Link>
    );
  if (href === '')
    return (
      <span className={cls + ' opacity-40 pointer-events-none'} title="Link not added yet">
        {children}
      </span>
    );
  if (href)
    return (
      <a href={href} target="_blank" rel="noreferrer" className={cls}>
        {children}
      </a>
    );
  return (
    <button className={cls} {...rest}>
      {children}
    </button>
  );
}
