import { useState, type FormEvent } from 'react';
import { AlertCircle, CheckCircle2, Github, Loader2, Mail, Send } from 'lucide-react';
import { supabase } from '@/lib/supabase';
import { profile } from '@/data/content';
import { FadeIn, SectionHeading } from '@/components/motion';

type Status = 'idle' | 'sending' | 'success' | 'error';

export function Contact() {
  const [status, setStatus] = useState<Status>('idle');
  const [errorMsg, setErrorMsg] = useState('');

  async function handleSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const form = e.currentTarget;
    const data = new FormData(form);

    const name = String(data.get('name') ?? '').trim();
    const email = String(data.get('email') ?? '').trim();
    const subject = String(data.get('subject') ?? '').trim();
    const message = String(data.get('message') ?? '').trim();

    if (!name || !email || !subject || !message) {
      setStatus('error');
      setErrorMsg('Please fill in every field before sending.');
      return;
    }

    setStatus('sending');
    setErrorMsg('');

    const { error } = await supabase.from('contact_messages').insert({
      name,
      email,
      subject,
      message,
    });

    if (error) {
      setStatus('error');
      setErrorMsg(
        'Something went wrong while sending your message. Please reach out directly by email instead.',
      );
      return;
    }

    setStatus('success');
    form.reset();
  }

  return (
    <section id="contact" className="py-24 sm:py-28">
      <div className="container-site">
        <SectionHeading
          label="Contact"
          title="Let's connect and build something meaningful"
          className="mb-14"
        />

        <div className="grid gap-12 lg:grid-cols-[1fr_1.2fr] lg:gap-16">
          <FadeIn>
            <p className="max-w-md leading-[1.85]">
              Have a project in mind, an opportunity to share, or just want to talk shop? My inbox
              is always open.
            </p>

            <div className="mt-8 space-y-4">
              <a
                href={`mailto:${profile.email}`}
                className="card card-hover flex items-center gap-4 p-5"
              >
                <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-lg bg-cyanx/10 text-cyanx">
                  <Mail className="h-5 w-5" />
                </span>
                <span className="min-w-0">
                  <span className="block font-mono text-[11px] uppercase tracking-[0.18em]">
                    Email
                  </span>
                  <span className="block truncate text-sm font-semibold text-txt-primary">
                    {profile.email}
                  </span>
                </span>
              </a>

              <a
                href={profile.github}
                target="_blank"
                rel="noopener noreferrer"
                className="card card-hover flex items-center gap-4 p-5"
              >
                <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-lg bg-cyanx/10 text-cyanx">
                  <Github className="h-5 w-5" />
                </span>
                <span className="min-w-0">
                  <span className="block font-mono text-[11px] uppercase tracking-[0.18em]">
                    GitHub
                  </span>
                  <span className="block truncate text-sm font-semibold text-txt-primary">
                    github.com/andradivya2402
                  </span>
                </span>
              </a>
            </div>
          </FadeIn>

          <FadeIn delay={120}>
            <form onSubmit={handleSubmit} className="card p-7 sm:p-9">
              <div className="mb-5 grid gap-5 sm:grid-cols-2">
                <div>
                  <label htmlFor="contact-name" className="mb-1.5 block text-xs font-semibold text-txt-primary">
                    Full Name
                  </label>
                  <input
                    id="contact-name"
                    name="name"
                    type="text"
                    required
                    autoComplete="name"
                    placeholder="Your name"
                    className="input-field"
                  />
                </div>
                <div>
                  <label htmlFor="contact-email" className="mb-1.5 block text-xs font-semibold text-txt-primary">
                    Email Address
                  </label>
                  <input
                    id="contact-email"
                    name="email"
                    type="email"
                    required
                    autoComplete="email"
                    placeholder="you@example.com"
                    className="input-field"
                  />
                </div>
              </div>

              <div className="mb-5">
                <label htmlFor="contact-subject" className="mb-1.5 block text-xs font-semibold text-txt-primary">
                  Subject
                </label>
                <input
                  id="contact-subject"
                  name="subject"
                  type="text"
                  required
                  placeholder="What is this about?"
                  className="input-field"
                />
              </div>

              <div className="mb-7">
                <label htmlFor="contact-message" className="mb-1.5 block text-xs font-semibold text-txt-primary">
                  Message
                </label>
                <textarea
                  id="contact-message"
                  name="message"
                  required
                  rows={5}
                  placeholder="Tell me about your project or opportunity..."
                  className="input-field resize-none"
                />
              </div>

              <button
                type="submit"
                disabled={status === 'sending'}
                className="btn-primary w-full disabled:cursor-not-allowed disabled:opacity-60"
              >
                {status === 'sending' ? (
                  <>
                    <Loader2 className="h-4 w-4 animate-spin" />
                    Sending...
                  </>
                ) : (
                  <>
                    <Send className="h-4 w-4" />
                    Send Message
                  </>
                )}
              </button>

              {status === 'success' && (
                <p
                  role="status"
                  className="mt-5 flex items-start gap-2 rounded-lg border border-cyanx/30 bg-cyanx/10 p-4 text-sm text-cyanx"
                >
                  <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0" />
                  Thank you — your message has been sent. I will get back to you soon.
                </p>
              )}
              {status === 'error' && (
                <p
                  role="alert"
                  className="mt-5 flex items-start gap-2 rounded-lg border border-red-500/30 bg-red-500/10 p-4 text-sm text-red-400"
                >
                  <AlertCircle className="mt-0.5 h-4 w-4 shrink-0" />
                  {errorMsg || 'Something went wrong. Please try again or email me directly.'}
                </p>
              )}
            </form>
          </FadeIn>
        </div>
      </div>
    </section>
  );
}
