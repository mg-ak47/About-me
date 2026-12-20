import { Check, Copy, Link2 } from 'lucide-react';
import { useEffect, useState } from 'react';
import type { ProfileSettings } from '../types/portfolio';
import type { AudioTrack, VibeTheme } from '../utils/audioLogic';
import { cleanSocialHandle } from '../utils/portfolioLogic';
import { TrackArtwork } from './TrackArtwork';

interface FooterProps {
  profile: ProfileSettings;
  activeTrack: AudioTrack;
  resolvedVibe: VibeTheme;
}

export function Footer({ profile, activeTrack, resolvedVibe }: FooterProps) {
  const insta = cleanSocialHandle(profile.instagramHandle);
  const snap = cleanSocialHandle(profile.snapchatHandle);
  const spotify = cleanSocialHandle(profile.spotifyHandle);
  const [siteUrl, setSiteUrl] = useState('');
  const [isPreviewUrl, setIsPreviewUrl] = useState(false);
  const [copiedLink, setCopiedLink] = useState(false);

  useEffect(() => {
    const rawHref = window.location.href.split('#')[0];
    const host = window.location.hostname;
    const preview =
      host.startsWith('ais-dev-') ||
      host.startsWith('ais-pre-') ||
      host === 'localhost' ||
      host === '127.0.0.1';
    setSiteUrl(rawHref);
    setIsPreviewUrl(preview);
  }, []);

  const handleCopyLink = async () => {
    const targetUrl = siteUrl || window.location.href.split('#')[0];
    let copied = false;
    try {
      await navigator.clipboard.writeText(targetUrl);
      copied = true;
    } catch {
      try {
        const helper = document.createElement('textarea');
        helper.value = targetUrl;
        helper.setAttribute('readonly', '');
        helper.style.position = 'fixed';
        helper.style.opacity = '0';
        document.body.appendChild(helper);
        helper.select();
        copied = document.execCommand('copy');
        document.body.removeChild(helper);
      } catch {
        copied = false;
      }
    }
    if (copied) {
      setCopiedLink(true);
      window.setTimeout(() => setCopiedLink(false), 2000);
    }
  };

  return (
    <footer className="bg-[var(--vibe-bg-base)] border-t border-[var(--vibe-border)] pt-16 pb-[calc(7.5rem+env(safe-area-inset-bottom))] sm:pb-32">
      <div className="mx-auto max-w-[1440px] px-5 sm:px-8 md:px-12 lg:px-16">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-10 pb-10 border-b border-[var(--vibe-border)]">
          <div className="flex items-start gap-4 sm:gap-5 min-w-0">
            <div className="w-12 h-12 sm:w-16 sm:h-16 rounded-xl overflow-hidden border border-[var(--vibe-hot)]/60 shrink-0 shadow-lg mt-1">
              <TrackArtwork track={activeTrack} className="w-full h-full" />
            </div>
            <div className="min-w-0">
              <p className="font-display font-extrabold text-3xl sm:text-5xl md:text-6xl text-[#F5F5F7] tracking-tight">
                <span className="wavy-underline">{profile.displayName}</span>
                <span className="text-[var(--vibe-accent)]">.ai</span>
              </p>
              <p className="mt-4 text-sm md:text-base text-[#9AA4C2] max-w-[46ch]">
                Middle Schooler leading Echo Studios — a group of businesses launching websites,
                apps, and AI automations alongside competition robotics.
              </p>
            </div>
          </div>
        </div>

        {/* Share & Copy Link bar */}
        <div className="py-6 border-b border-[var(--vibe-border)] flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div className="flex items-center gap-3 min-w-0 flex-1">
            <div className="w-9 h-9 rounded-full bg-[var(--vibe-panel-deep)] border border-[var(--vibe-blue)]/40 inline-flex items-center justify-center shrink-0">
              <Link2 className="w-4 h-4 text-[var(--vibe-blue-soft)]" />
            </div>
            <div className="min-w-0 flex-1">
              <p className="font-mono text-[11px] uppercase tracking-[0.16em] text-[#9AA4C2]">
                {isPreviewUrl
                  ? 'Preview link (publish for Instagram & public sharing)'
                  : 'Shareable site link'}
              </p>
              <a
                href={siteUrl || '#top'}
                target={siteUrl ? '_blank' : undefined}
                rel={siteUrl ? 'noopener noreferrer' : undefined}
                className="block font-mono text-xs sm:text-sm text-[#F5F5F7] hover:text-[var(--vibe-accent)] transition-colors truncate"
              >
                {siteUrl || `${profile.displayName}.ai`}
              </a>
            </div>
          </div>

          <button
            type="button"
            onClick={handleCopyLink}
            aria-label="Copy site link"
            className="inline-flex items-center justify-center gap-2 rounded-full bg-[var(--vibe-accent)] hover:bg-[var(--vibe-accent-bright)] text-[#07060B] text-sm font-extrabold px-5 py-2.5 transition-colors cursor-pointer whitespace-nowrap shrink-0"
          >
            {copiedLink ? (
              <>
                <Check className="w-4 h-4" />
                Link Copied!
              </>
            ) : (
              <>
                <Copy className="w-4 h-4" />
                Copy Link
              </>
            )}
          </button>
        </div>

        <div className="pt-8 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 text-xs font-mono text-[#9AA4C2]">
          <p>
            ig:@{insta} · snap:{snap} · spotify:{spotify}
          </p>
          <p>
            &copy; {new Date().getFullYear()} {profile.displayName}.ai ·{' '}
            {resolvedVibe === 'sundown' ? 'Beach Sundown' : 'Night City'} Edition
          </p>
        </div>
      </div>
    </footer>
  );
}
