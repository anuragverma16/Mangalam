import { useState } from 'react';
import {
  AlertCircle,
  ArrowUpRight,
  CheckCircle,
  Clock,
  Mail,
  MapPin,
  MessageCircle,
  Phone,
  Loader2,
} from 'lucide-react';
import { motion, useReducedMotion } from 'framer-motion';
import { siteConfig } from '../config/siteConfig';
import { Button } from '../components/common/Button';
import { Input, TextArea } from '../components/common/Input';
import { validateForm } from '../utils/validation';
import { apiRequest } from '../services/api';

const Reveal = ({ children, delay = 0 }) => {
  const prefersReducedMotion = useReducedMotion();

  return (
    <motion.div
      initial={prefersReducedMotion ? false : { opacity: 0, y: 22 }}
      whileInView={prefersReducedMotion ? undefined : { opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.12 }}
      transition={{ duration: 0.65, delay, ease: 'easeOut' }}
    >
      {children}
    </motion.div>
  );
};

const contactDetails = [
  {
    icon: Phone,
    title: 'Call us',
    value: siteConfig.phone,
    href: `tel:${siteConfig.phone}`,
    note: 'We are happy to help.',
  },
  {
    icon: Mail,
    title: 'Email',
    value: siteConfig.email,
    href: `mailto:${siteConfig.email}`,
    note: 'Send us your questions anytime.',
  },
  {
    icon: MessageCircle,
    title: 'WhatsApp',
    value: siteConfig.whatsapp,
    href: `https://wa.me/${siteConfig.whatsapp.replace(/\D/g, '')}`,
    note: 'Message us for quick assistance.',
    external: true,
  },
  {
    icon: MapPin,
    title: 'Visit the store',
    value: siteConfig.address,
    href: `https://maps.google.com/?q=${encodeURIComponent(siteConfig.address)}`,
    note: `Rewa, Madhya Pradesh ${siteConfig.pincode}`,
    external: true,
  },
];

export const Contact = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    message: '',
  });
  const [errors, setErrors] = useState({});
  const [submitted, setSubmitted] = useState(false);
  const [loading, setLoading] = useState(false);
  const [submitError, setSubmitError] = useState('');
  const prefersReducedMotion = useReducedMotion();

  const handleChange = (event) => {
    const { name, value } = event.target;

    setFormData((previous) => ({
      ...previous,
      [name]: value,
    }));
    setErrors((previous) => ({
      ...previous,
      [name]: '',
    }));
    setSubmitError('');
    setSubmitted(false);
  };

  const handleSubmit = async (event) => {
    event.preventDefault();
    if (loading) return;

    setSubmitted(false);
    setSubmitError('');

    const validationErrors = validateForm(formData, ['name', 'email', 'message']);
    setErrors(validationErrors);
    if (Object.keys(validationErrors).length > 0) return;

    setLoading(true);
    try {
      await apiRequest('/messages', {
        method: 'POST',
        body: JSON.stringify({
          name: formData.name.trim(),
          email: formData.email.trim(),
          message: formData.message.trim(),
        }),
      });
      setSubmitted(true);
      setFormData({ name: '', email: '', message: '' });
      setErrors({});
    } catch (error) {
      setSubmitError(error.message || 'Unable to send your message. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <main className="overflow-hidden bg-[#fffefa]">
      <section className="relative isolate overflow-hidden bg-gradient-to-br from-[#062f25] via-[#064e3b] to-[#183d31] py-14 text-white sm:py-18 lg:py-20">
        <div className="pointer-events-none absolute -right-20 -top-32 -z-10 h-96 w-96 rounded-full border border-[#e6c879]/20" />
        <motion.div
          className="container relative text-center"
          initial={prefersReducedMotion ? false : { opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: prefersReducedMotion ? 0 : 0.7, ease: 'easeOut' }}
        >
          <p className="mb-3 text-[10px] font-semibold uppercase tracking-[0.28em] text-[#e6c879] sm:text-xs">
            We are here for you
          </p>
          <h1 className="font-display text-4xl font-semibold text-white sm:text-5xl lg:text-6xl">
            Let’s start a conversation.
          </h1>
          <p className="mx-auto mt-4 max-w-xl text-sm leading-7 text-white/75 sm:text-base">
            Questions about a style or your visit? Our team would love to hear from you.
          </p>
        </motion.div>
      </section>

      <div className="container py-10 sm:py-14 lg:py-16">
        <div className="grid items-start gap-8 lg:grid-cols-[0.9fr_1.1fr] lg:gap-10">
          <div>
            <Reveal>
              <p className="mb-2 text-[10px] font-semibold uppercase tracking-[0.24em] text-[#a17d2d]">Get in touch</p>
              <h2 className="font-display text-3xl font-semibold text-[#064e3b] sm:text-4xl">
                We’d love to help.
              </h2>
              <p className="mt-3 max-w-lg text-sm leading-6 text-[#59675d]">
                Choose the easiest way to reach us. We look forward to welcoming you.
              </p>
            </Reveal>

            <div className="mt-6 grid gap-3 sm:grid-cols-2 lg:grid-cols-1">
              {contactDetails.map(({ icon: Icon, title, value, href, note, external }, index) => (
                <Reveal key={title} delay={index * 0.07}>
                  <article className="group flex h-full gap-4 rounded-2xl border border-[#e9e2d2] bg-white p-4 shadow-[0_6px_24px_rgba(27,52,36,0.04)] transition-all duration-300 hover:-translate-y-0.5 hover:border-[#c6a64d]/60 hover:shadow-lg sm:p-5">
                    <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-[#eaf2ec] text-[#064e3b] transition-colors group-hover:bg-[#064e3b] group-hover:text-[#e6c879]">
                      <Icon size={19} />
                    </span>
                    <div className="min-w-0 flex-1">
                      <p className="text-sm font-semibold text-[#064e3b]">{title}</p>
                      <a
                        href={href}
                        target={external ? '_blank' : undefined}
                        rel={external ? 'noopener noreferrer' : undefined}
                        className="mt-1 inline-flex max-w-full items-start gap-1 break-words text-sm text-[#3d5144] transition-colors hover:text-[#a17d2d]"
                      >
                        <span>{value}</span>
                        {external && <ArrowUpRight size={14} className="mt-1 shrink-0" />}
                      </a>
                      <p className="mt-1 text-xs text-[#7a837b]">{note}</p>
                    </div>
                  </article>
                </Reveal>
              ))}
            </div>

            <Reveal delay={0.16}>
              <div className="mt-4 flex items-center gap-4 rounded-2xl bg-[#edf4ef] px-5 py-4">
                <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-white text-[#064e3b]">
                  <Clock size={18} />
                </span>
                <div>
                  <p className="text-sm font-semibold text-[#064e3b]">Store hours</p>
                  <p className="mt-0.5 text-sm text-[#59675d]">
                    Every day, {siteConfig.openingTime} – {siteConfig.closingTime}
                  </p>
                </div>
              </div>
            </Reveal>
          </div>

          <Reveal delay={0.12}>
            <section className="rounded-3xl border border-[#e9e2d2] bg-white p-5 shadow-[0_18px_55px_rgba(27,52,36,0.08)] sm:p-8 lg:p-10">
              <p className="text-[10px] font-semibold uppercase tracking-[0.24em] text-[#a17d2d]">Send a note</p>
              <h2 className="mt-2 font-display text-2xl font-semibold text-[#064e3b] sm:text-3xl">
                How can we help?
              </h2>
              <p className="mt-2 text-sm leading-6 text-[#68746a]">
                Leave us a message and we’ll be in touch.
              </p>

              {submitted && (
                <motion.div
                  role="status"
                  initial={prefersReducedMotion ? false : { opacity: 0, y: 8 }}
                  animate={{ opacity: 1, y: 0 }}
                  className="mt-6 flex items-start gap-3 rounded-xl border border-[#c6dfcc] bg-[#edf7ef] p-4 text-[#155b35]"
                >
                  <CheckCircle size={21} className="mt-0.5 shrink-0" />
                  <div>
                    <p className="font-semibold">Message sent successfully!</p>
                    <p className="mt-1 text-sm">Thank you for contacting us. We’ll get back to you soon.</p>
                  </div>
                </motion.div>
              )}

              {submitError && (
                <motion.div
                  role="alert"
                  initial={prefersReducedMotion ? false : { opacity: 0, y: 8 }}
                  animate={{ opacity: 1, y: 0 }}
                  className="mt-6 flex items-start gap-3 rounded-xl border border-red-200 bg-red-50 p-4 text-red-700"
                >
                  <AlertCircle size={20} className="mt-0.5 shrink-0" />
                  <p className="text-sm">{submitError}</p>
                </motion.div>
              )}

              <form onSubmit={handleSubmit} className="mt-6 space-y-5">
                <Input
                  label="Your name"
                  name="name"
                  value={formData.name}
                  onChange={handleChange}
                  error={errors.name}
                  placeholder="Enter your full name"
                  disabled={loading}
                  required
                  className="rounded-xl border-[#ded9cb] px-4 py-3 focus:border-[#064e3b] focus:ring-[#064e3b]/10"
                />
                <Input
                  label="Email address"
                  type="email"
                  name="email"
                  value={formData.email}
                  onChange={handleChange}
                  error={errors.email}
                  placeholder="Enter your email address"
                  disabled={loading}
                  required
                  className="rounded-xl border-[#ded9cb] px-4 py-3 focus:border-[#064e3b] focus:ring-[#064e3b]/10"
                />
                <TextArea
                  label="Your message"
                  name="message"
                  value={formData.message}
                  onChange={handleChange}
                  error={errors.message}
                  required
                  disabled={loading}
                  rows={5}
                  placeholder="Tell us how we can help..."
                  className="rounded-xl border-[#ded9cb] px-4 py-3 focus:border-[#064e3b] focus:ring-[#064e3b]/10"
                />
                <Button
                  type="submit"
                  variant="primary"
                  size="lg"
                  disabled={loading}
                  className="w-full rounded-full bg-[#064e3b] hover:bg-[#043d2e]"
                >
                  {loading ? (
                    <span className="flex items-center justify-center gap-2">
                      <Loader2 size={19} className="animate-spin" />
                      Sending message...
                    </span>
                  ) : (
                    <span className="flex items-center justify-center gap-2">
                      Send message <ArrowUpRight size={17} />
                    </span>
                  )}
                </Button>
              </form>

              <p className="mt-5 rounded-xl bg-[#fbf8ee] p-4 text-xs leading-5 text-[#657167]">
                Prefer a quick reply? Call us or connect on WhatsApp using the details alongside this form.
              </p>
            </section>
          </Reveal>
        </div>
      </div>
    </main>
  );
};
