import { useEffect, useState, type FormEvent } from 'react';
import {
  CheckCircle2,
  Github,
  Instagram,
  Linkedin,
  Mail,
  Send,
  X,
} from 'lucide-react';
import { portfolioData, type SocialLink } from '../data/portfolioData';
import {
  hasFormErrors,
  validateContactForm,
  type ContactFormErrors,
  type ContactFormValues,
} from '../utils/portfolioLogic';

interface SubmittedInquiry {
  id: string;
  name: string;
  projectType: ContactFormValues['projectType'];
  submittedAt: string;
}

const PROJECT_TYPES: ContactFormValues['projectType'][] = [
  'UI/UX Design',
  'Web Development',
  'Robotics / IoT',
  'Full Collaboration',
];

function SocialIcon({ id }: { id: SocialLink['id'] }) {
  if (id === 'github') return <Github className="w-5 h-5" aria-hidden="true" />;
  if (id === 'linkedin') return <Linkedin className="w-5 h-5" aria-hidden="true" />;
  if (id === 'instagram') return <Instagram className="w-5 h-5" aria-hidden="true" />;
  return <Mail className="w-5 h-5" aria-hidden="true" />;
}

export function ContactFooterSection() {
  const [formValues, setFormValues] = useState<ContactFormValues>({
    name: '',
    email: '',
    projectType: 'UI/UX Design',
    message: '',
  });
  const [errors, setErrors] = useState<ContactFormErrors>({});
  const [recentInquiries, setRecentInquiries] = useState<SubmittedInquiry[]>([]);
  const [toastMessage, setToastMessage] = useState<string | null>(null);

  useEffect(() => {
    if (!toastMessage) return;
    const timeout = window.setTimeout(() => setToastMessage(null), 5500);
    return () => window.clearTimeout(timeout);
  }, [toastMessage]);

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const validationErrors = validateContactForm(formValues);
    if (hasFormErrors(validationErrors)) {
      setErrors(validationErrors);
      return;
    }

    setErrors({});
    const newInquiry: SubmittedInquiry = {
      id: `${Date.now()}`,
      name: formValues.name.trim(),
      projectType: formValues.projectType,
      submittedAt: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
    };

    setRecentInquiries((prev) => [newInquiry, ...prev.slice(0, 2)]);
    setToastMessage(
      `Thanks, ${newInquiry.name}! Your ${newInquiry.projectType} inquiry has been received.`
    );
    setFormValues({
      name: '',
      email: '',
      projectType: 'UI/UX Design',
      message: '',
    });
  };

  return (
    <footer
      id="contact"
      className="scroll-mt-16 bg-[#FFFDF9] pt-16 sm:pt-24 pb-10"
      aria-labelledby="contact-heading"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Bold Ribbon CTA Banner (Inspired by Image 1 Yellow/Red Stacked Banners) */}
        <div className="mb-14 relative">
          <div className="bg-[#FDB022] border-2 border-[#222222] shadow-[6px_6px_0px_#222222] px-6 sm:px-10 py-8 sm:py-10 relative overflow-hidden">
            {/* Decorative Corner Notches */}
            <div
              aria-hidden="true"
              className="hidden sm:block absolute -right-4 top-1/2 -translate-y-1/2 w-10 h-16 bg-[#FFFDF9] border-2 border-[#222222] rotate-45"
            />
            <p className="text-xs sm:text-sm font-extrabold text-[#1E1E1E] mb-2">
              Start a Conversation
            </p>
            <h2
              id="contact-heading"
              className="text-2xl sm:text-4xl lg:text-[2.75rem] leading-[1.12] text-[#F04438] max-w-4xl [text-wrap:balance]"
              style={{ fontFamily: 'var(--font-slab)' }}
            >
              Got a Web, UI/UX, or Robotics idea? Let&apos;s build it.
            </h2>
          </div>
        </div>

        {/* Contact Grid: Interactive Form + Social Links */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-start mb-16">
          {/* Interactive Contact Form */}
          <div className="lg:col-span-7 brutal-card p-6 sm:p-8 bg-[#F5F0E6]">
            <form onSubmit={handleSubmit} noValidate className="space-y-5">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                <div>
                  <label
                    htmlFor="contact-name"
                    className="block text-sm font-extrabold text-[#1E1E1E] mb-1.5"
                  >
                    Name
                  </label>
                  <input
                    id="contact-name"
                    name="name"
                    type="text"
                    value={formValues.name}
                    onChange={(event) => {
                      setFormValues((prev) => ({ ...prev, name: event.target.value }));
                      if (errors.name) setErrors((prev) => ({ ...prev, name: undefined }));
                    }}
                    placeholder="Your full name"
                    aria-invalid={Boolean(errors.name)}
                    aria-describedby={errors.name ? 'contact-name-error' : undefined}
                    className="w-full px-4 py-2.5 bg-[#FFFDF9] text-[#1E1E1E] text-sm font-medium border-2 border-[#222222] placeholder:text-[#1E1E1E]/45"
                  />
                  {errors.name && (
                    <p
                      id="contact-name-error"
                      role="alert"
                      className="mt-1.5 text-xs font-bold text-[#F04438]"
                    >
                      {errors.name}
                    </p>
                  )}
                </div>

                <div>
                  <label
                    htmlFor="contact-email"
                    className="block text-sm font-extrabold text-[#1E1E1E] mb-1.5"
                  >
                    Email
                  </label>
                  <input
                    id="contact-email"
                    name="email"
                    type="email"
                    value={formValues.email}
                    onChange={(event) => {
                      setFormValues((prev) => ({ ...prev, email: event.target.value }));
                      if (errors.email) setErrors((prev) => ({ ...prev, email: undefined }));
                    }}
                    placeholder="you@domain.com"
                    aria-invalid={Boolean(errors.email)}
                    aria-describedby={errors.email ? 'contact-email-error' : undefined}
                    className="w-full px-4 py-2.5 bg-[#FFFDF9] text-[#1E1E1E] text-sm font-medium border-2 border-[#222222] placeholder:text-[#1E1E1E]/45"
                  />
                  {errors.email && (
                    <p
                      id="contact-email-error"
                      role="alert"
                      className="mt-1.5 text-xs font-bold text-[#F04438]"
                    >
                      {errors.email}
                    </p>
                  )}
                </div>
              </div>

              {/* Project Type Selector */}
              <div>
                <span className="block text-sm font-extrabold text-[#1E1E1E] mb-2">
                  Project Type
                </span>
                <div
                  className="grid grid-cols-2 sm:grid-cols-4 gap-2"
                  role="group"
                  aria-label="Project Type"
                >
                  {PROJECT_TYPES.map((type) => {
                    const isSelected = formValues.projectType === type;
                    return (
                      <button
                        key={type}
                        type="button"
                        onClick={() =>
                          setFormValues((prev) => ({ ...prev, projectType: type }))
                        }
                        aria-pressed={isSelected}
                        className={`px-3 py-2 text-xs font-bold border-2 border-[#222222] transition-all cursor-pointer ${
                          isSelected
                            ? 'bg-[#1E1E1E] text-[#FFFDF9] shadow-[2px_2px_0px_#52FF00]'
                            : 'bg-[#FFFDF9] text-[#1E1E1E] hover:bg-[#FDB022]'
                        }`}
                      >
                        {type}
                      </button>
                    );
                  })}
                </div>
              </div>

              <div>
                <label
                  htmlFor="contact-message"
                  className="block text-sm font-extrabold text-[#1E1E1E] mb-1.5"
                >
                  Message
                </label>
                <textarea
                  id="contact-message"
                  name="message"
                  rows={4}
                  value={formValues.message}
                  onChange={(event) => {
                    setFormValues((prev) => ({ ...prev, message: event.target.value }));
                    if (errors.message) setErrors((prev) => ({ ...prev, message: undefined }));
                  }}
                  placeholder="Share your goals, timeline, or hardware/software stack..."
                  aria-invalid={Boolean(errors.message)}
                  aria-describedby={errors.message ? 'contact-message-error' : undefined}
                  className="w-full px-4 py-2.5 bg-[#FFFDF9] text-[#1E1E1E] text-sm font-medium border-2 border-[#222222] placeholder:text-[#1E1E1E]/45 resize-y"
                />
                {errors.message && (
                  <p
                    id="contact-message-error"
                    role="alert"
                    className="mt-1.5 text-xs font-bold text-[#F04438]"
                  >
                    {errors.message}
                  </p>
                )}
              </div>

              <button
                type="submit"
                className="brutal-btn inline-flex items-center justify-center gap-2 px-6 py-3 bg-[#1E1E1E] text-[#FFFDF9] text-sm font-extrabold hover:bg-[#F04438] cursor-pointer"
              >
                <Send className="w-4 h-4" aria-hidden="true" />
                <span>Send Message</span>
              </button>
            </form>

            {/* Persisted Session Inquiry Confirmation */}
            {recentInquiries.length > 0 && (
              <div
                className="mt-6 pt-5 border-t-2 border-[#222222]/20"
                data-testid="submitted-inquiries"
              >
                <p className="text-xs font-extrabold text-[#1E1E1E] mb-2">
                  Sent in this session ({recentInquiries.length})
                </p>
                <ul className="space-y-2">
                  {recentInquiries.map((inq) => (
                    <li
                      key={inq.id}
                      className="flex items-center justify-between gap-2 px-3 py-2 bg-[#FFFDF9] border-2 border-[#222222] text-xs font-semibold text-[#1E1E1E]"
                    >
                      <span>
                        {inq.name} · {inq.projectType}
                      </span>
                      <span className="text-[#1E1E1E]/70 tabular-nums">{inq.submittedAt}</span>
                    </li>
                  ))}
                </ul>
              </div>
            )}
          </div>

          {/* Right Column: Social Links & Direct Info */}
          <div className="lg:col-span-5 space-y-5">
            <div className="brutal-card p-6 bg-[#FFFDF9]">
              <h3
                className="text-xl text-[#1E1E1E] mb-2"
                style={{ fontFamily: 'var(--font-slab)' }}
              >
                Connect Directly
              </h3>
              <p className="text-sm text-[#1E1E1E]/80 leading-relaxed mb-5">
                Whether you need a crisp product interface, a responsive React web app, or a
                custom ESP32 hardware prototype, drop a note here or reach out directly.
              </p>

              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-1 gap-3">
                {portfolioData.socialLinks.map((social) => (
                  <a
                    key={social.id}
                    href={social.href}
                    target={social.id === 'email' ? undefined : '_blank'}
                    rel={social.id === 'email' ? undefined : 'noreferrer'}
                    className="brutal-btn flex items-center justify-between gap-3 px-4 py-3 bg-[#F5F0E6] text-[#1E1E1E] hover:bg-[#FFFDF9]"
                  >
                    <div className="flex items-center gap-3 min-w-0">
                      <span
                        className="w-9 h-9 border-2 border-[#222222] flex items-center justify-center shrink-0 text-[#1E1E1E]"
                        style={{ backgroundColor: social.accentColor }}
                      >
                        <SocialIcon id={social.id} />
                      </span>
                      <div className="min-w-0">
                        <p className="text-sm font-extrabold leading-tight">{social.label}</p>
                        <p className="text-xs font-medium text-[#1E1E1E]/75 truncate">
                          {social.handle}
                        </p>
                      </div>
                    </div>
                    <span className="text-xs font-extrabold shrink-0">↗</span>
                  </a>
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* Clean Minimal Footer Bottom Bar */}
        <div className="pt-6 border-t-2 border-[#222222] flex flex-col sm:flex-row items-center justify-between gap-4 text-xs font-semibold text-[#1E1E1E]/80">
          <div className="flex items-center gap-3">
            <span
              className="px-2.5 py-0.5 bg-[#FDB022] text-[#F04438] border-2 border-[#222222]"
              style={{ fontFamily: 'var(--font-slab)' }}
            >
              {portfolioData.profile.brandMark}
            </span>
            <span>© {new Date().getFullYear()} Arya Randani. All rights reserved.</span>
          </div>

          <div className="flex items-center gap-5">
            {portfolioData.navLinks.map((link) => (
              <a
                key={link.href}
                href={link.href}
                className="hover:text-[#F04438] transition-colors"
              >
                {link.label}
              </a>
            ))}
          </div>
        </div>
      </div>

      {/* Neo-Brutalist Toast Feedback */}
      {toastMessage && (
        <div
          role="status"
          aria-live="polite"
          className="fixed bottom-5 right-5 z-50 max-w-sm bg-[#52FF00] text-[#1E1E1E] border-2 border-[#222222] shadow-[5px_5px_0px_#222222] px-4 py-3.5 flex items-start gap-3"
        >
          <CheckCircle2 className="w-5 h-5 shrink-0 mt-0.5" aria-hidden="true" />
          <p className="text-sm font-extrabold leading-snug">{toastMessage}</p>
          <button
            type="button"
            onClick={() => setToastMessage(null)}
            aria-label="Dismiss notification"
            className="p-0.5 hover:bg-[#1E1E1E] hover:text-[#FFFDF9] cursor-pointer shrink-0"
          >
            <X className="w-4 h-4" />
          </button>
        </div>
      )}
    </footer>
  );
}
