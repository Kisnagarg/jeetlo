import React from 'react';
import { Footer } from '../components/Footer';

export const ContactPage: React.FC = () => {
  const [name, setName] = React.useState('');
  const [email, setEmail] = React.useState('');
  const [message, setMessage] = React.useState('');

  return (
    <div className="min-h-screen bg-[#050608] text-white flex flex-col">
      <main className="flex-1">
        <section className="max-w-4xl mx-auto px-4 pt-24 pb-16">
          <div className="mb-8">
            <p className="font-bungee text-xs tracking-[0.25em] text-gray-400 uppercase mb-3">
              CONTACT
            </p>
            <h1 className="text-4xl md:text-5xl font-bungee tracking-tight">
              Get in Touch
            </h1>
            <p className="mt-3 text-sm md:text-base text-gray-300 font-semibold leading-relaxed">
              We&apos;re happy to hear from you. For questions about your
              account, payments, or compliance, you can reach us directly at{' '}
              <span className="font-bold">goodoit123@gmail.com</span>.
            </p>
          </div>

          <div className="grid gap-10 md:grid-cols-2 items-start">
            <div className="space-y-4 text-sm md:text-base text-gray-200 font-semibold leading-relaxed">
              <div className="bg-white/5 border border-white/10 rounded-3xl p-6">
                <p className="font-bungee text-xs tracking-[0.25em] text-gray-400 uppercase mb-3">
                  PRIMARY EMAIL
                </p>
                <p className="text-lg font-semibold break-all">
                  goodoit123@gmail.com
                </p>
                <p className="mt-3 text-sm text-gray-300">
                  Please include as much relevant detail as possible so we can
                  respond accurately and quickly.
                </p>
              </div>
              <div className="bg-white/5 border border-white/10 rounded-3xl p-6">
                <p className="font-bungee text-xs tracking-[0.25em] text-gray-400 uppercase mb-3">
                  SUPPORT TOPICS
                </p>
                <ul className="list-disc list-inside space-y-1 text-gray-200 text-sm">
                  <li>Account or login issues</li>
                  <li>Goal or commitment clarification</li>
                  <li>Payment or billing questions</li>
                  <li>Data privacy or deletion requests</li>
                </ul>
              </div>
            </div>

            <div className="bg-white/5 border border-white/10 rounded-3xl p-6 md:p-8">
              <p className="font-bungee text-xs tracking-[0.25em] text-gray-400 uppercase mb-4">
                SEND US A MESSAGE
              </p>
              <ContactForm
                name={name}
                setName={setName}
                email={email}
                setEmail={setEmail}
                message={message}
                setMessage={setMessage}
              />
            </div>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
};

interface ContactFormProps {
  name: string;
  setName: (v: string) => void;
  email: string;
  setEmail: (v: string) => void;
  message: string;
  setMessage: (v: string) => void;
}

const ContactForm: React.FC<ContactFormProps> = ({ name, setName, email, setEmail, message, setMessage }) => {
  const [status, setStatus] = React.useState<'idle' | 'sending' | 'sent' | 'error'>('idle');

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setStatus('sending');
    try {
      // Sign up free at https://formspree.io and replace YOUR_FORMSPREE_ID with your form ID
      const res = await fetch('https://formspree.io/f/mpqjnrkq', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ name, email, message }),
      });
      if (res.ok) {
        setStatus('sent');
        setName('');
        setEmail('');
        setMessage('');
      } else {
        setStatus('error');
      }
    } catch {
      setStatus('error');
    }
  };

  if (status === 'sent') {
    return (
      <div className="text-center py-8">
        <p className="text-3xl mb-4">✅</p>
        <p className="font-bungee text-lg mb-2">Message Sent!</p>
        <p className="text-sm text-gray-300">We&apos;ll get back to you as soon as possible.</p>
      </div>
    );
  }

  return (
    <form className="space-y-4" onSubmit={handleSubmit}>
      <div>
        <label className="block text-xs font-bungee tracking-[0.18em] uppercase text-gray-400 mb-2">
          NAME
        </label>
        <input
          type="text"
          value={name}
          required
          onChange={(e) => setName(e.target.value)}
          className="w-full rounded-2xl bg-black/40 border border-white/15 px-4 py-3 text-sm font-semibold text-white placeholder:text-gray-500 outline-none focus:border-white focus:ring-2 focus:ring-white/30"
          placeholder="Your name"
        />
      </div>
      <div>
        <label className="block text-xs font-bungee tracking-[0.18em] uppercase text-gray-400 mb-2">
          EMAIL
        </label>
        <input
          type="email"
          value={email}
          required
          onChange={(e) => setEmail(e.target.value)}
          className="w-full rounded-2xl bg-black/40 border border-white/15 px-4 py-3 text-sm font-semibold text-white placeholder:text-gray-500 outline-none focus:border-white focus:ring-2 focus:ring-white/30"
          placeholder="you@example.com"
        />
      </div>
      <div>
        <label className="block text-xs font-bungee tracking-[0.18em] uppercase text-gray-400 mb-2">
          MESSAGE
        </label>
        <textarea
          value={message}
          required
          onChange={(e) => setMessage(e.target.value)}
          rows={4}
          className="w-full rounded-2xl bg-black/40 border border-white/15 px-4 py-3 text-sm font-semibold text-white placeholder:text-gray-500 outline-none focus:border-white focus:ring-2 focus:ring-white/30 resize-none"
          placeholder="How can we help?"
        />
      </div>
      {status === 'error' && (
        <p className="text-red-400 text-xs font-semibold">
          Something went wrong. Please email us directly at goodoit123@gmail.com.
        </p>
      )}
      <button
        type="submit"
        disabled={status === 'sending'}
        className="w-full bg-white text-black font-bungee text-sm py-3 rounded-2xl border border-white/10 shadow-[0_18px_40px_rgba(15,23,42,0.65)] hover:-translate-y-0.5 active:translate-y-0 transition-transform disabled:opacity-60 disabled:cursor-not-allowed"
      >
        {status === 'sending' ? 'SENDING...' : 'SEND MESSAGE'}
      </button>
    </form>
  );
};
