import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import SectionEyebrow, { EASE, VIEWPORT } from '../common/SectionEyebrow';
import { socials } from '../../data/siteData';
import api from '../../config/api';

const subjects = [
  'Software Development',
  'Information Management System',
  'VFX & Media',
  'General Enquiry',
  'Partnership',
  'Other',
];

const channels = [
  {
    num: '01',
    label: 'Direct Email',
    value: 'tukamuhebwanewton@gmail.com',
    href: 'mailto:tukamuhebwanewton@gmail.com',
    note: 'Proposals, system audits & technical enquiries',
  },
  {
    num: '02',
    label: 'WhatsApp Desk',
    value: 'Chat with engineering team',
    href: 'https://wa.me/2348000000000',
    note: 'Quick scheduling & follow-up updates',
  },
  {
    num: '03',
    label: 'Location & SLA',
    value: 'Kampala · Response within 24h',
    href: null,
    note: 'Based in Africa — building beyond it',
  },
];

function validate(form) {
  const errors = {};

  if (!form.name.trim()) {
    errors.name = 'Name is required.';
  } else if (form.name.trim().length < 2) {
    errors.name = 'Name must be at least 2 characters.';
  } else if (!/^[a-zA-Z\s'-]+$/.test(form.name.trim())) {
    errors.name = 'Name can only contain letters, spaces, hyphens, or apostrophes.';
  }

  if (!form.email.trim()) {
    errors.email = 'Email is required.';
  } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email.trim())) {
    errors.email = 'Please enter a valid email address.';
  }

  if (!form.subject) {
    errors.subject = 'Please select a subject.';
  }

  if (!form.message.trim()) {
    errors.message = 'Message is required.';
  } else if (form.message.trim().length < 20) {
    errors.message = 'Message must be at least 20 characters.';
  } else if (form.message.trim().length > 1000) {
    errors.message = 'Message cannot exceed 1000 characters.';
  }

  return errors;
}

export default function ContactSection() {
  const [form, setForm] = useState({ name: '', email: '', subject: '', message: '' });
  const [errors, setErrors] = useState({});
  const [touched, setTouched] = useState({});
  const [status, setStatus] = useState('idle');

  useEffect(() => {
    if (status === 'success') {
      const timer = setTimeout(() => setStatus('idle'), 5000);
      return () => clearTimeout(timer);
    }
  }, [status]);

  const handleChange = (e) => {
    const { name, value } = e.target;
    const updated = { ...form, [name]: value };
    setForm(updated);
    if (touched[name]) {
      const newErrors = validate(updated);
      setErrors((prev) => ({ ...prev, [name]: newErrors[name] }));
    }
  };

  const handleBlur = (e) => {
    const { name } = e.target;
    setTouched((prev) => ({ ...prev, [name]: true }));
    const newErrors = validate(form);
    setErrors((prev) => ({ ...prev, [name]: newErrors[name] }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setTouched({ name: true, email: true, subject: true, message: true });
    const newErrors = validate(form);
    setErrors(newErrors);
    if (Object.keys(newErrors).length > 0) return;

    setStatus('loading');
    try {
      const response = await api.post('/contact', form);
      if (response.data.status === 'success') {
        setStatus('success');
        setForm({ name: '', email: '', subject: '', message: '' });
        setTouched({});
      } else {
        throw new Error(response.data.message || 'Something went wrong');
      }
    } catch (error) {
      if (error.response && error.response.status === 422) {
        const backendErrors = error.response.data.errors;
        const mapped = {};
        const nextTouched = { ...touched };
        Object.keys(backendErrors).forEach((key) => {
          mapped[key] = backendErrors[key][0];
          nextTouched[key] = true;
        });
        setErrors(mapped);
        setTouched(nextTouched);
      }
      setStatus('error');
    }
  };

  const isLoading = status === 'loading';
  const labelCls =
    'text-bg-dark/80 text-xs font-semibold tracking-[0.16em] uppercase';
  const fieldBase =
    'w-full border px-4 py-3.5 text-sm sm:text-base bg-brand-grey/45 text-bg-dark placeholder:text-bg-dark/45 focus:outline-none focus:bg-text-light transition-colors duration-200';
  const getFieldClass = (field) =>
    `${fieldBase} ${
      errors[field] && touched[field]
        ? 'border-brand-orange focus:border-brand-orange'
        : 'border-bg-dark/20 focus:border-brand-blue'
    }`;

  return (
    <div>
      {/* Band 1: Deep Ocean Blue (#004D66) Direct Channels Strip */}
      <section className="bg-brand-blue text-text-light py-14 sm:py-16 border-b border-text-light/15">
        <div className="max-w-[90rem] mx-auto px-5 sm:px-8 lg:px-14">
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={VIEWPORT}
            transition={{ duration: 0.45, ease: EASE }}
            className="grid grid-cols-1 md:grid-cols-3 gap-8 lg:gap-10"
          >
            {channels.map((ch) => (
              <div
                key={ch.num}
                className="border-l-2 border-brand-orange pl-5 py-1"
              >
                <span className="text-[11px] font-semibold tracking-[0.2em] uppercase text-brand-orange block mb-2">
                  {ch.num} · {ch.label}
                </span>
                {ch.href ? (
                  <a
                    href={ch.href}
                    target={ch.href.startsWith('http') ? '_blank' : undefined}
                    rel="noreferrer"
                    className="block font-fraunces text-lg sm:text-xl font-bold text-text-light break-words hover:text-brand-orange transition-colors mb-1.5"
                  >
                    {ch.value}
                  </a>
                ) : (
                  <div className="font-fraunces text-lg sm:text-xl font-bold text-text-light mb-1.5">
                    {ch.value}
                  </div>
                )}
                <p className="text-brand-grey text-xs sm:text-sm leading-[1.7]">
                  {ch.note}
                </p>
              </div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* Band 2: Warm Grey (#EBEBEB) Intake Section */}
      <section className="bg-brand-grey text-bg-dark py-16 sm:py-20 lg:py-28">
        <div className="max-w-[90rem] mx-auto px-5 sm:px-8 lg:px-14">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-14 items-start">
            {/* Left Intro & Social Channels */}
            <motion.div
              initial={{ opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={VIEWPORT}
              transition={{ duration: 0.45, ease: EASE }}
              className="lg:col-span-4 space-y-10"
            >
              <div>
                <SectionEyebrow
                  label="Intake Brief"
                  textClass="text-brand-blue"
                  className="mb-4"
                />
                <h2 className="font-fraunces text-3xl sm:text-4xl font-bold leading-[1.08] mb-5">
                  Structured discovery{' '}
                  <span className="text-brand-blue">from day one.</span>
                </h2>
                <p className="text-bg-dark/75 text-sm sm:text-base leading-[1.85]">
                  Share your core requirements, target launch window, and preferred communication channel. Every brief goes straight to our engineering and production leads.
                </p>
              </div>

              <div className="pt-8 border-t border-bg-dark/15">
                <span className="text-[11px] font-semibold tracking-[0.22em] uppercase text-brand-blue block mb-4">
                  Follow Linkframe
                </span>
                <div className="flex flex-wrap gap-2.5">
                  {socials.map(({ label, href, path }) => (
                    <a
                      key={label}
                      href={href}
                      target="_blank"
                      rel="noreferrer"
                      aria-label={label}
                      className="w-11 h-11 border border-bg-dark/20 text-bg-dark flex items-center justify-center transition-colors duration-150 hover:border-brand-blue hover:bg-brand-blue hover:text-text-light"
                    >
                      <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 24 24">
                        <path d={path} />
                      </svg>
                    </a>
                  ))}
                </div>
              </div>
            </motion.div>

            {/* Right Intake Form Panel */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={VIEWPORT}
              transition={{ duration: 0.45, delay: 0.06, ease: EASE }}
              className="lg:col-span-8 bg-text-light border border-bg-dark/15 border-t-4 border-t-brand-blue p-6 sm:p-10 lg:p-12"
            >
              <div className="flex flex-wrap items-center justify-between gap-2 pb-6 mb-8 border-b border-bg-dark/10">
                <div>
                  <span className="text-[11px] font-semibold tracking-[0.22em] uppercase text-brand-blue block mb-1.5">
                    Project Intake Form
                  </span>
                  <h3 className="font-fraunces text-2xl sm:text-3xl font-bold text-bg-dark">
                    Tell us what you&apos;re building
                  </h3>
                </div>
                <span className="text-xs font-semibold tracking-[0.16em] uppercase text-brand-orange">
                  24h Response SLA
                </span>
              </div>

              {status === 'success' ? (
                <motion.div
                  initial={{ opacity: 0, y: 12 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.35, ease: EASE }}
                  className="p-8 sm:p-10 border border-brand-blue/25 bg-brand-grey/40"
                >
                  <span className="text-xs font-semibold tracking-[0.22em] uppercase text-brand-orange block mb-3">
                    Received
                  </span>
                  <h4 className="font-fraunces text-2xl sm:text-3xl font-bold text-bg-dark mb-3">
                    Message sent cleanly.
                  </h4>
                  <p className="text-sm sm:text-base text-bg-dark/75 leading-[1.8] mb-7">
                    Thanks for reaching out. Our engineering desk will review your brief and reply within 24 hours.
                  </p>
                  <button
                    type="button"
                    onClick={() => setStatus('idle')}
                    className="inline-flex items-center gap-2 bg-brand-blue text-text-light px-6 py-3 text-xs font-semibold tracking-[0.16em] uppercase hover:bg-brand-orange hover:text-bg-dark transition-colors cursor-pointer"
                  >
                    <span>Send Another Brief</span>
                    <span>→</span>
                  </button>
                </motion.div>
              ) : (
                <form onSubmit={handleSubmit} noValidate className="space-y-7">
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-7">
                    <div className="flex flex-col gap-2">
                      <label htmlFor="name" className={labelCls}>
                        Name
                      </label>
                      <input
                        id="name"
                        name="name"
                        type="text"
                        value={form.name}
                        onChange={handleChange}
                        onBlur={handleBlur}
                        placeholder="Your full name"
                        disabled={isLoading}
                        className={getFieldClass('name')}
                      />
                      {errors.name && touched.name && (
                        <p className="text-brand-orange text-xs font-medium">
                          {errors.name}
                        </p>
                      )}
                    </div>

                    <div className="flex flex-col gap-2">
                      <label htmlFor="email" className={labelCls}>
                        Email
                      </label>
                      <input
                        id="email"
                        name="email"
                        type="email"
                        value={form.email}
                        onChange={handleChange}
                        onBlur={handleBlur}
                        placeholder="you@organization.com"
                        disabled={isLoading}
                        className={getFieldClass('email')}
                      />
                      {errors.email && touched.email && (
                        <p className="text-brand-orange text-xs font-medium">
                          {errors.email}
                        </p>
                      )}
                    </div>
                  </div>

                  <div className="flex flex-col gap-2">
                    <label htmlFor="subject" className={labelCls}>
                      Discipline / Subject
                    </label>
                    <select
                      id="subject"
                      name="subject"
                      value={form.subject}
                      onChange={handleChange}
                      onBlur={handleBlur}
                      disabled={isLoading}
                      className={`${getFieldClass('subject')} cursor-pointer`}
                    >
                      <option value="" disabled className="bg-text-light text-bg-dark/60">
                        Select a subject...
                      </option>
                      {subjects.map((s) => (
                        <option key={s} value={s} className="bg-text-light text-bg-dark">
                          {s}
                        </option>
                      ))}
                    </select>
                    {errors.subject && touched.subject && (
                      <p className="text-brand-orange text-xs font-medium">
                        {errors.subject}
                      </p>
                    )}
                  </div>

                  <div className="flex flex-col gap-2">
                    <div className="flex items-center justify-between gap-4">
                      <label htmlFor="message" className={labelCls}>
                        Project Scope
                      </label>
                      <span
                        className={`text-xs font-medium tabular-nums ${
                          form.message.length > 1000
                            ? 'text-brand-orange'
                            : 'text-bg-dark/50'
                        }`}
                      >
                        {form.message.length} / 1000
                      </span>
                    </div>
                    <textarea
                      id="message"
                      name="message"
                      rows={5}
                      value={form.message}
                      onChange={handleChange}
                      onBlur={handleBlur}
                      placeholder="Outline your goals, system users, or timeline..."
                      disabled={isLoading}
                      className={`${getFieldClass('message')} resize-y`}
                    />
                    {errors.message && touched.message && (
                      <p className="text-brand-orange text-xs font-medium">
                        {errors.message}
                      </p>
                    )}
                  </div>

                  {status === 'error' && (
                    <div className="p-4 border-l-4 border-l-brand-orange bg-brand-orange/10 text-bg-dark text-sm">
                      Could not send your message. Please try again or email us directly at{' '}
                      <a
                        href="mailto:tukamuhebwanewton@gmail.com"
                        className="underline font-semibold text-brand-blue"
                      >
                        tukamuhebwanewton@gmail.com
                      </a>
                      .
                    </div>
                  )}

                  <div className="pt-2">
                    <button
                      type="submit"
                      disabled={isLoading}
                      className="group inline-flex items-center gap-3 bg-brand-blue text-text-light px-8 py-4 text-xs sm:text-sm font-semibold tracking-[0.16em] uppercase transition-colors duration-200 hover:bg-brand-orange hover:text-bg-dark disabled:opacity-60 disabled:cursor-not-allowed cursor-pointer"
                    >
                      <span>{isLoading ? 'Sending Brief...' : 'Send Project Brief'}</span>
                      {!isLoading && (
                        <span className="transition-transform duration-200 group-hover:translate-x-1">
                          →
                        </span>
                      )}
                    </button>
                  </div>
                </form>
              )}
            </motion.div>
          </div>
        </div>
      </section>
    </div>
  );
}
