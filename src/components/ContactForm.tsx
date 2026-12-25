'use client';

import { type FormEvent, useState } from 'react';
import { contact } from '@/content';
import { Icon } from './Icon';

const label = 'flex flex-col gap-gutter-xs text-small text-on-surface-variant';

type Status = 'idle' | 'sending' | 'sent' | 'failed';

export function ContactForm() {
  const [status, setStatus] = useState<Status>('idle');

  const send = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (status === 'sending') return;
    const form = event.currentTarget;
    setStatus('sending');
    try {
      const response = await fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(Object.fromEntries(new FormData(form))),
      });
      if (!response.ok) throw new Error(`The server answered ${response.status}`);
      form.reset();
      setStatus('sent');
    } catch (error) {
      console.error(error);
      setStatus('failed');
    }
  };

  return (
    <form
      onSubmit={send}
      className="flex flex-col gap-gutter-lg rounded border border-outline-variant bg-surface-container-low/90 p-gutter-lg md:p-gutter-xl"
    >
      <div className="grid grid-cols-1 gap-gutter-lg md:grid-cols-2">
        <label className={label}>
          Full name
          <input name="name" required autoComplete="name" placeholder="Your full name" className="field" />
        </label>
        <label className={label}>
          Phone number
          <input type="tel" name="phone" autoComplete="tel" placeholder="Optional" className="field" />
        </label>
      </div>
      <label className={label}>
        Email address
        <span className="relative flex items-center">
          <Icon name="mail" className="pointer-events-none absolute left-gutter-md h-5 w-5 text-outline" />
          <input
            type="email"
            name="email"
            required
            autoComplete="email"
            placeholder="name@company.com"
            className="field !pl-12"
          />
        </span>
      </label>
      <label className={label}>
        Message
        <textarea
          name="message"
          rows={4}
          required
          placeholder="Tell me about the role or project"
          className="field"
        />
      </label>
      {/* Hidden from visitors. Bots fill it in, and the server then drops the message. */}
      <input name="fax" tabIndex={-1} autoComplete="off" aria-hidden="true" className="hidden" />
      <div className="flex flex-wrap items-center justify-between gap-gutter-md">
        <p role="status" className="min-w-0 flex-1 basis-56 text-small text-primary">
          {status === 'sent' && 'Thank you. Your message has been sent.'}
          {status === 'failed' && (
            <span className="text-error">
              Your message could not be sent. Please email{' '}
              <a href={`mailto:${contact.email}`} className="break-all underline">
                {contact.email}
              </a>
              .
            </span>
          )}
        </p>
        <button
          type="submit"
          disabled={status === 'sending'}
          className="rounded-full bg-primary px-gutter-xl py-3 text-body font-semibold text-on-primary transition-colors duration-state-change hover:bg-on-primary-container disabled:opacity-60 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary"
        >
          {status === 'sending' ? 'Sending…' : 'Send message'}
        </button>
      </div>
    </form>
  );
}
