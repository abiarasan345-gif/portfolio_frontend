import { useState } from 'react';
import api from '../api';
import { profile } from '../data/portfolioData';
import Button from '../components/Button';

export default function Contact() {
  const [errors, setErrors] = useState({});
  const [note, setNote] = useState('');
  const [sending, setSending] = useState(false);

  async function submit(e) {
    e.preventDefault();
    const form = e.target;
    const d = Object.fromEntries(new FormData(e.target));
    const err = {};
    for (const k in d) if (!d[k].trim()) err[k] = `Enter your ${k}.`;
    if (d.email && !/^\\S+@\\S+\\.\\S+$/.test(d.email)) err.email = 'Enter a valid email address.';
    setErrors(err);
    if (Object.keys(err).length) return setNote('');
    setSending(true);
    setNote('');
    try {
      await api.post('/contact', d);
      form.reset();
      setNote('Your message was received.');
    } catch (error) {
      setNote(
        `${error.response?.data?.message || 'The message could not be sent.'} You can email ${profile.email} instead.`
      );
    } finally {
      setSending(false);
    }
  }

  return (
    <div className="wrap grid gap-10 py-16 md:grid-cols-2">
      <div className="space-y-6">
        <div className="space-y-4">
          <p className="text-sm font-semibold uppercase tracking-[0.25em] text-lime">Get in touch</p>
          <h1 className="text-5xl md:text-6xl">Let’s Build Something Together.</h1>
          <p className="text-white/70">
            Have a project, collaboration idea, or opportunity? I’d be glad to connect.
          </p>
        </div>

        <div className="card space-y-4">
          <div>
            <p className="text-sm uppercase tracking-wider text-white/50">Name</p>
            <p className="text-xl font-semibold">ABIARASAN KM</p>
          </div>
          <div>
            <p className="text-sm uppercase tracking-wider text-white/50">Field of study</p>
            <p className="text-lg">Artificial Intelligence &amp; Machine Learning (AI &amp; ML)</p>
          </div>
          <div>
            <p className="text-sm uppercase tracking-wider text-white/50">College</p>
            <p className="text-lg">Sri Eshwar College of Engineering</p>
          </div>
          <div>
            <p className="text-sm uppercase tracking-wider text-white/50">Location</p>
            <p className="text-lg">Coimbatore, Tamil Nadu, India</p>
          </div>
        </div>

        <div className="rounded-2xl border border-lime/30 bg-lime/5 p-5">
          <p className="text-lg italic leading-relaxed text-white">
            “Great things are built one line of code, one idea, and one bold step at a time.”
          </p>
          <p className="mt-3 text-sm font-semibold text-lime">— ABIARASAN KM</p>
        </div>

        <a className="block break-all text-lg text-lime underline" href={`mailto:${profile.email}`}>
          {profile.email}
        </a>
        <div className="flex gap-3">
          <Button ghost href={profile.github}>GitHub</Button>
          <Button ghost href={profile.linkedin}>LinkedIn</Button>
        </div>
      </div>

      <form onSubmit={submit} noValidate className="card space-y-4">
        {['name', 'email', 'subject', 'message'].map((k) => {
          const Tag = k === 'message' ? 'textarea' : 'input';
          return (
            <label key={k} className="block capitalize">
              {k}
              <Tag
                name={k}
                type={Tag === 'input' ? (k === 'email' ? 'email' : 'text') : undefined}
                rows={k === 'message' ? 5 : undefined}
                aria-invalid={!!errors[k]}
                className="field mt-1"
              />
              {errors[k] && (
                <span role="alert" className="text-sm normal-case text-red-300">
                  {errors[k]}
                </span>
              )}
            </label>
          );
        })}
        <Button type="submit" disabled={sending}>
          {sending ? 'Sending…' : 'Send message'}
        </Button>
        <p role="status" className="text-lime">{note}</p>
      </form>
    </div>
  );
}
