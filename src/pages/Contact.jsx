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
    if (d.email && !/^\S+@\S+\.\S+$/.test(d.email)) err.email = 'Enter a valid email address.';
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
      <div className="space-y-5">
        <h1 className="text-5xl md:text-6xl">Let’s Build Something Together.</h1>
        <p className="text-white/70">
          Have a project or an opportunity? Send a message here or email me directly.
        </p>
        <a className="block text-xl text-lime underline" href={`mailto:${profile.email}`}>
          {profile.email}
        </a>
        <div className="flex gap-3">
          <Button ghost href={profile.github}>
            GitHub
          </Button>
          <Button ghost href={profile.linkedin}>
            LinkedIn
          </Button>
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
        <p role="status" className="text-lime">
          {note}
        </p>
      </form>
    </div>
  );
}
