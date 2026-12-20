import { ArrowUpRight, Check, Copy, ExternalLink, Send } from 'lucide-react';
import { type FormEvent, useState } from 'react';
import { INQUIRY_TOPICS, PROFILE_AVATAR } from '../data/profile';
import type {
  ContactFormValues,
  ContactReceipt,
  ContactValidationErrors,
  ProfileSettings,
} from '../types/portfolio';
import {
  cleanSocialHandle,
  createContactReceipt,
  isSafeUrl,
  validateContactForm,
} from '../utils/portfolioLogic';

interface ContactSectionProps {
  profile: ProfileSettings;
  receipts: ContactReceipt[];
  themeSlug?: string;
  trackId?: string;
  onSubmitReceipt: (receipt: ContactReceipt) => void;
}

const EMPTY_FORM: ContactFormValues = {
  name: '',
  handle: '',
  topic: INQUIRY_TOPICS[0],
  message: '',
};

export function ContactSection({
  profile,
  receipts,
  themeSlug = 'night-city',
  trackId = 'starboy',
  onSubmitReceipt,
}: ContactSectionProps) {
  const [values, setValues] = useState<ContactFormValues>(EMPTY_FORM);
  const [errors, setErrors] = useState<ContactValidationErrors>({});
  const [copiedKey, setCopiedKey] = useState<string | null>(null);
  const [justSubmitted, setJustSubmitted] = useState(false);

  const insta = cleanSocialHandle(profile.instagramHandle);
  const snap = cleanSocialHandle(profile.snapchatHandle);
  const spotify = cleanSocialHandle(profile.spotifyHandle);
  const safeGithub = profile.githubUrl && isSafeUrl(profile.githubUrl) ? profile.githubUrl : '';

  const socials = [
    {
      key: 'instagram',
      label: 'Instagram',
      display: `@${insta}`,
      copyValue: insta,
      href: `https://www.instagram.com/${encodeURIComponent(insta)}/`,
    },
    {
      key: 'snapchat',
      label: 'Snapchat',
      display: snap,
      copyValue: snap,
      href: `https://www.snapchat.com/add/${encodeURIComponent(snap)}`,
    },
    {
      key: 'spotify',
      label: 'Spotify',
      display: spotify,
      copyValue: spotify,
      href: `https://open.spotify.com/search/${encodeURIComponent(spotify)}`,
    },
  ];

  const handleCopy = async (key: string, text: string) => {
    try {
      await navigator.clipboard.writeText(text);
      setCopiedKey(key);
      window.setTimeout(() => {
        setCopiedKey((prev) => (prev === key ? null : prev));
      }, 2000);
    } catch {
      // Clipboard API may be blocked in restricted frames
    }
  };

  const handleSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const validation = validateContactForm(values);
    setErrors(validation);
    if (Object.keys(validation).length > 0) {
      setJustSubmitted(false);
      return;
    }
    const receipt = createContactReceipt(values);
    onSubmitReceipt(receipt);
    setValues(EMPTY_FORM);
    setJustSubmitted(true);
  };

  return (
    <section id="contact" className="bg-[var(--vibe-bg-warm)] py-24 md:py-32">
      <div className="mx-auto max-w-[1440px] px-6 md:px-12 lg:px-16">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
          {/* Left: Social handles */}
          <div className="lg:col-span-5">
            <p className="font-mono text-xs md:text-sm tracking-[0.12em] text-[var(--vibe-blue-soft)]">
              {`$ connect --socials --theme ${themeSlug} --song ${trackId}`}
            </p>
            <h2 className="mt-4 font-display text-4xl md:text-6xl font-bold text-[#F5F5F7] leading-[1.14]">
              Let&rsquo;s build something{' '}
              <span className="wavy-underline-gold whitespace-nowrap">worth shipping</span>.
            </h2>
            <p className="mt-6 text-base md:text-lg text-[#CBD2E6] leading-[1.72] max-w-[48ch]">
              Reach out for a web system, automated workflow, Echo Studios piece, robotics idea, or
              just to say hi on Instagram, Snapchat, or Spotify.
            </p>

            <div className="vibe-surface mt-8 flex items-center gap-4 rounded-2xl bg-[var(--vibe-bg-base)]/70 border border-[var(--vibe-hot)]/35 p-3.5">
              <div className="w-14 h-14 rounded-full overflow-hidden ring-2 ring-[var(--vibe-accent)] bg-[var(--vibe-bg-base)] shrink-0">
                <img
                  src={PROFILE_AVATAR}
                  alt={`${profile.displayName} avatar`}
                  className="w-full h-full object-cover scale-[1.08]"
                />
              </div>
              <div className="min-w-0 flex-1">
                <p className="font-display text-lg font-bold text-[#F5F5F7] truncate">
                  {profile.displayName}
                </p>
                <p className="font-mono text-xs text-[var(--vibe-accent)] truncate">
                  @{insta} · Middle Schooler
                </p>
              </div>
              <a
                href={`https://www.instagram.com/${encodeURIComponent(insta)}/`}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1 rounded-full bg-[var(--vibe-accent)] hover:bg-[var(--vibe-accent-bright)] text-[#07060B] text-xs font-extrabold px-3.5 py-2 transition-colors whitespace-nowrap shrink-0"
              >
                Follow
                <ArrowUpRight className="w-3.5 h-3.5" />
              </a>
            </div>

            <div className="mt-8 divide-y divide-[var(--vibe-border-warm)] border-t border-b border-[var(--vibe-border-warm)]">
              {socials.map((item) => {
                const isCopied = copiedKey === item.key;
                return (
                  <div
                    key={item.key}
                    className="py-5 flex items-center justify-between gap-4"
                  >
                    <div className="min-w-0">
                      <p className="font-mono text-xs uppercase tracking-[0.18em] text-[#9AA4C2]">
                        {item.label}
                      </p>
                      <p className="mt-1 font-display text-2xl font-bold text-[#F5F5F7] truncate">
                        {item.display}
                      </p>
                    </div>
                    <div className="flex items-center gap-2 shrink-0">
                      <button
                        type="button"
                        onClick={() => handleCopy(item.key, item.copyValue)}
                        aria-label={`Copy ${item.label} ID ${item.copyValue}`}
                        className="inline-flex items-center gap-1.5 rounded-full border border-[var(--vibe-border-warm)] hover:border-[var(--vibe-accent)] px-3.5 py-2 text-xs font-semibold text-[#CBD2E6] hover:text-[var(--vibe-accent)] transition-colors cursor-pointer"
                      >
                        {isCopied ? (
                          <>
                            <Check className="w-3.5 h-3.5 text-[var(--vibe-accent)]" />
                            Copied
                          </>
                        ) : (
                          <>
                            <Copy className="w-3.5 h-3.5" />
                            Copy
                          </>
                        )}
                      </button>
                      <a
                        href={item.href}
                        target="_blank"
                        rel="noopener noreferrer"
                        aria-label={`Open ${item.label}`}
                        className="w-9 h-9 rounded-full bg-[var(--vibe-panel-warm)] border border-[var(--vibe-border-warm)] hover:bg-[var(--vibe-hot)] hover:border-[var(--vibe-hot)] text-[#F5F5F7] inline-flex items-center justify-center transition-colors"
                      >
                        <ExternalLink className="w-4 h-4" />
                      </a>
                    </div>
                  </div>
                );
              })}

              {safeGithub && (
                <div className="py-5 flex items-center justify-between gap-4">
                  <div className="min-w-0">
                    <p className="font-mono text-xs uppercase tracking-[0.18em] text-[#9AA4C2]">
                      GitHub
                    </p>
                    <p className="mt-1 font-display text-2xl font-bold text-[#F5F5F7] truncate">
                      {profile.displayName}
                    </p>
                  </div>
                  <a
                    href={safeGithub}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 rounded-full bg-[var(--vibe-panel-warm)] border border-[var(--vibe-border-warm)] hover:bg-[var(--vibe-blue)] hover:border-[var(--vibe-blue)] text-[#F5F5F7] px-4 py-2 text-xs font-semibold transition-colors shrink-0"
                  >
                    Profile
                    <ExternalLink className="w-3.5 h-3.5" />
                  </a>
                </div>
              )}
            </div>
          </div>

          {/* Right: Handle-based message form */}
          <div className="lg:col-span-7">
            <div className="vibe-surface rounded-3xl bg-[var(--vibe-panel-deep)] border border-[var(--vibe-border-blue)] p-7 sm:p-10 md:p-12">
              <h3 className="font-display text-2xl md:text-3xl font-bold text-[#F5F5F7]">
                Send a note
              </h3>
              <p className="mt-2 text-sm text-[#9AA4C2]">
                Messages are saved locally on this device as quick note receipts so nothing gets
                lost.
              </p>

              <form onSubmit={handleSubmit} noValidate className="mt-8 space-y-6">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                  <div>
                    <label
                      htmlFor="contact-name"
                      className="block text-xs font-mono uppercase tracking-[0.16em] text-[#CBD2E6] mb-2"
                    >
                      Your name
                    </label>
                    <input
                      id="contact-name"
                      type="text"
                      value={values.name}
                      onChange={(e) => {
                        setValues((prev) => ({ ...prev, name: e.target.value }));
                        if (errors.name) setErrors((prev) => ({ ...prev, name: undefined }));
                      }}
                      placeholder="Riya"
                      className="w-full rounded-xl bg-[var(--vibe-bg-base)] border border-[var(--vibe-border-blue)] focus:border-[var(--vibe-accent)] px-4 py-3.5 text-sm text-[#F5F5F7] placeholder:text-[#667294] outline-none transition-colors"
                    />
                    {errors.name && (
                      <p className="mt-1.5 text-xs text-[var(--vibe-hot-bright)]">{errors.name}</p>
                    )}
                  </div>

                  <div>
                    <label
                      htmlFor="contact-handle"
                      className="block text-xs font-mono uppercase tracking-[0.16em] text-[#CBD2E6] mb-2"
                    >
                      Instagram or Snapchat handle
                    </label>
                    <input
                      id="contact-handle"
                      type="text"
                      value={values.handle}
                      onChange={(e) => {
                        setValues((prev) => ({ ...prev, handle: e.target.value }));
                        if (errors.handle) setErrors((prev) => ({ ...prev, handle: undefined }));
                      }}
                      placeholder="@your_handle"
                      className="w-full rounded-xl bg-[var(--vibe-bg-base)] border border-[var(--vibe-border-blue)] focus:border-[var(--vibe-accent)] px-4 py-3.5 text-sm text-[#F5F5F7] placeholder:text-[#667294] outline-none transition-colors"
                    />
                    {errors.handle && (
                      <p className="mt-1.5 text-xs text-[var(--vibe-hot-bright)]">{errors.handle}</p>
                    )}
                  </div>
                </div>

                <div>
                  <label
                    htmlFor="contact-topic"
                    className="block text-xs font-mono uppercase tracking-[0.16em] text-[#CBD2E6] mb-2"
                  >
                    What&rsquo;s this about?
                  </label>
                  <select
                    id="contact-topic"
                    value={values.topic}
                    onChange={(e) => {
                      setValues((prev) => ({ ...prev, topic: e.target.value }));
                      if (errors.topic) setErrors((prev) => ({ ...prev, topic: undefined }));
                    }}
                    className="w-full rounded-xl bg-[var(--vibe-bg-base)] border border-[var(--vibe-border-blue)] focus:border-[var(--vibe-accent)] px-4 py-3.5 text-sm text-[#F5F5F7] outline-none transition-colors"
                  >
                    {INQUIRY_TOPICS.map((topic) => (
                      <option key={topic} value={topic} className="bg-[#080D1C]">
                        {topic}
                      </option>
                    ))}
                  </select>
                  {errors.topic && (
                    <p className="mt-1.5 text-xs text-[var(--vibe-hot-bright)]">{errors.topic}</p>
                  )}
                </div>

                <div>
                  <label
                    htmlFor="contact-message"
                    className="block text-xs font-mono uppercase tracking-[0.16em] text-[#CBD2E6] mb-2"
                  >
                    Message
                  </label>
                  <textarea
                    id="contact-message"
                    rows={4}
                    value={values.message}
                    onChange={(e) => {
                      setValues((prev) => ({ ...prev, message: e.target.value }));
                      if (errors.message) setErrors((prev) => ({ ...prev, message: undefined }));
                    }}
                    placeholder="Tell me what you're building or thinking about..."
                    className="w-full rounded-xl bg-[var(--vibe-bg-base)] border border-[var(--vibe-border-blue)] focus:border-[var(--vibe-accent)] px-4 py-3.5 text-sm text-[#F5F5F7] placeholder:text-[#667294] outline-none transition-colors resize-y"
                  />
                  {errors.message && (
                    <p className="mt-1.5 text-xs text-[var(--vibe-hot-bright)]">{errors.message}</p>
                  )}
                </div>

                <div className="flex flex-wrap items-center justify-between gap-4">
                  <button
                    type="submit"
                    className="inline-flex items-center gap-2.5 rounded-full bg-[var(--vibe-accent)] hover:bg-[var(--vibe-accent-bright)] text-[#07060B] font-bold text-sm px-8 py-3.5 transition-colors cursor-pointer"
                  >
                    <Send className="w-4 h-4" />
                    Save Message Note
                  </button>

                  {justSubmitted && (
                    <p className="text-sm font-medium text-[var(--vibe-blue-soft)]">
                      Note saved below — ready for follow-up.
                    </p>
                  )}
                </div>
              </form>

              {receipts.length > 0 && (
                <div className="mt-10 pt-8 border-t border-[var(--vibe-border-blue)]">
                  <p className="font-mono text-xs uppercase tracking-[0.18em] text-[#9AA4C2] mb-4">
                    Saved Note Receipts ({receipts.length})
                  </p>
                  <ul className="space-y-3">
                    {receipts.slice(0, 3).map((r) => (
                      <li
                        key={r.id}
                        className="rounded-2xl bg-[var(--vibe-bg-mid)] border border-[var(--vibe-border-blue)] p-4"
                      >
                        <div className="flex flex-wrap items-baseline justify-between gap-2">
                          <p className="text-sm font-semibold text-[#F5F5F7]">
                            {r.name}{' '}
                            <span className="font-normal text-[var(--vibe-accent)]">{r.handle}</span>
                          </p>
                          <span className="font-mono text-[11px] text-[#9AA4C2] tabular-nums">
                            {r.submittedAt}
                          </span>
                        </div>
                        <p className="mt-1 text-xs font-mono text-[var(--vibe-blue-soft)]">{r.topic}</p>
                        <p className="mt-2 text-sm text-[#CBD2E6]">{r.message}</p>
                      </li>
                    ))}
                  </ul>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
