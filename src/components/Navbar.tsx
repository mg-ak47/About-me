import { Menu, X } from 'lucide-react';
import { useState } from 'react';
import { PROFILE_AVATAR } from '../data/profile';
import { cleanSocialHandle } from '../utils/portfolioLogic';

interface NavbarProps {
  brandName: string;
  instagramHandle: string;
}

const NAV_LINKS = [
  { href: '#studio', label: 'Studio' },
  { href: '#web-systems', label: 'Web & AI' },
  { href: '#maker', label: 'Echo Studios' },
  { href: '#robotics', label: 'Robotics' },
  { href: '#diplomacy', label: 'Diplomacy' },
  { href: '#work', label: 'Archive' },
];

export function Navbar({ brandName, instagramHandle }: NavbarProps) {
  const [mobileOpen, setMobileOpen] = useState(false);
  const insta = cleanSocialHandle(instagramHandle);

  return (
    <header className="sticky top-0 z-40 w-full bg-[var(--vibe-bg-base)]/92 backdrop-blur-md border-b border-[var(--vibe-hot)]/25">
      <div className="mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-10 xl:px-16 h-18 md:h-20 flex items-center justify-between gap-4 xl:gap-6">
        <a
          href="#top"
          className="inline-flex items-center gap-2.5 text-[#F5F5F7] hover:text-[var(--vibe-accent)] transition-colors whitespace-nowrap shrink-0"
        >
          <span className="w-8 h-8 rounded-full overflow-hidden ring-2 ring-[var(--vibe-accent)]/75 bg-[var(--vibe-bg-base)] shrink-0">
            <img
              src={PROFILE_AVATAR}
              alt={`${brandName} profile photo`}
              className="w-full h-full object-cover scale-[1.08]"
            />
          </span>
          <span className="font-mono font-semibold text-base md:text-lg tracking-tight">
            {brandName}
            <span className="text-[var(--vibe-accent)]">.ai</span>
          </span>
        </a>

        <nav aria-label="Primary" className="hidden lg:flex items-center gap-5 xl:gap-7">
          {NAV_LINKS.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="text-sm font-medium text-[#CDD2E0] hover:text-[var(--vibe-accent)] transition-colors whitespace-nowrap shrink-0"
            >
              {link.label}
            </a>
          ))}
        </nav>

        <div className="flex items-center gap-3 shrink-0">
          <a
            href={`https://www.instagram.com/${encodeURIComponent(insta)}/`}
            target="_blank"
            rel="noopener noreferrer"
            className="hidden sm:inline-flex items-center justify-center rounded-full bg-[var(--vibe-accent)] hover:bg-[var(--vibe-accent-bright)] text-[#07060B] text-sm font-extrabold px-5 py-2.5 transition-colors whitespace-nowrap shrink-0"
          >
            Follow me on Instagram
          </a>

          <button
            type="button"
            aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
            aria-expanded={mobileOpen}
            onClick={() => setMobileOpen((prev) => !prev)}
            className="lg:hidden inline-flex items-center justify-center w-10 h-10 rounded-full border border-[var(--vibe-blue)]/45 text-[#F5F5F7] hover:bg-[var(--vibe-panel-deep)] transition-colors"
          >
            {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {mobileOpen && (
        <div className="lg:hidden border-t border-[var(--vibe-border)] bg-[var(--vibe-bg-base)] px-6 py-5">
          <nav aria-label="Mobile" className="flex flex-col gap-1">
            {NAV_LINKS.map((link) => (
              <a
                key={link.href}
                href={link.href}
                onClick={() => setMobileOpen(false)}
                className="py-3 text-base font-medium text-[#CDD2E0] hover:text-[var(--vibe-accent)] border-b border-[var(--vibe-border)]/70 last:border-b-0"
              >
                {link.label}
              </a>
            ))}
            <a
              href={`https://www.instagram.com/${encodeURIComponent(insta)}/`}
              target="_blank"
              rel="noopener noreferrer"
              onClick={() => setMobileOpen(false)}
              className="mt-4 inline-flex items-center justify-center rounded-full bg-[var(--vibe-accent)] hover:bg-[var(--vibe-accent-bright)] text-[#07060B] text-sm font-extrabold px-5 py-3"
            >
              Follow me on Instagram
            </a>
          </nav>
        </div>
      )}
    </header>
  );
}
