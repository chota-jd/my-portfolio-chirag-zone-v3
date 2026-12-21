export const SKIP_CINEMATIC_INTRO_KEY = 'skipCinematicIntro';
export const PENDING_SCROLL_HASH_KEY = 'pendingScrollHash';

export const CONTACT_PROJECT_KEY = 'contactProject';

export type ContactProject = { slug: string; title: string };

/** Remember which project a visitor was viewing so the contact form can prefill it. */
export function setContactProject(project: ContactProject) {
  if (typeof window === 'undefined') return;
  sessionStorage.setItem(CONTACT_PROJECT_KEY, JSON.stringify(project));
}

export function consumeContactProject(): ContactProject | null {
  if (typeof window === 'undefined') return null;
  const raw = sessionStorage.getItem(CONTACT_PROJECT_KEY);
  if (!raw) return null;
  sessionStorage.removeItem(CONTACT_PROJECT_KEY);
  try {
    const value = JSON.parse(raw) as Partial<ContactProject>;
    return value.slug && value.title ? { slug: value.slug, title: value.title } : null;
  } catch {
    return null;
  }
}

export const CONTACT_PREFILL_EVENT = 'contact:prefill';

export type ContactPrefill = { subject: string; message: string };

const CONTACT_PREFILL_KEY = 'contactPrefill';

/**
 * Fill the contact form. On the homepage the form updates at once; from other
 * pages the text is kept and the homepage opens at the form.
 */
export function prefillContact(prefill: ContactPrefill) {
  if (window.location.pathname !== '/') {
    sessionStorage.setItem(CONTACT_PREFILL_KEY, JSON.stringify(prefill));
    markSkipIntroAndScrollTo('contact');
    return;
  }
  window.dispatchEvent(new CustomEvent<ContactPrefill>(CONTACT_PREFILL_EVENT, { detail: prefill }));
}

export function consumeContactPrefill(): ContactPrefill | null {
  if (typeof window === 'undefined') return null;
  const raw = sessionStorage.getItem(CONTACT_PREFILL_KEY);
  if (!raw) return null;
  sessionStorage.removeItem(CONTACT_PREFILL_KEY);
  try {
    const { subject, message } = JSON.parse(raw) as Partial<ContactPrefill>;
    return subject && message ? { subject, message } : null;
  } catch {
    return null;
  }
}

export function markSkipIntroAndScrollTo(sectionId: string) {
  if (typeof window === 'undefined') return;
  sessionStorage.setItem(SKIP_CINEMATIC_INTRO_KEY, '1');
  sessionStorage.setItem(PENDING_SCROLL_HASH_KEY, `#${sectionId}`);
}

export function hasPendingHomeScroll(): boolean {
  if (typeof window === 'undefined') return false;
  return sessionStorage.getItem(PENDING_SCROLL_HASH_KEY) != null;
}

export function consumeSkipIntro(): boolean {
  if (typeof window === 'undefined') return false;
  const skip = sessionStorage.getItem(SKIP_CINEMATIC_INTRO_KEY) === '1';
  if (skip) sessionStorage.removeItem(SKIP_CINEMATIC_INTRO_KEY);
  return skip;
}

export function peekPendingScrollHash(): string | null {
  if (typeof window === 'undefined') return null;
  return sessionStorage.getItem(PENDING_SCROLL_HASH_KEY);
}

export function consumePendingScrollHash(): string | null {
  if (typeof window === 'undefined') return null;
  const hash = sessionStorage.getItem(PENDING_SCROLL_HASH_KEY);
  if (hash) sessionStorage.removeItem(PENDING_SCROLL_HASH_KEY);
  return hash;
}

/** Scroll to a home section by id; returns true when the target was found and scrolled. */
export function scrollToHomeSection(
  sectionId: string,
  lenis?: { scrollTo: (target: HTMLElement, opts: { offset: number; duration: number }) => void; resize?: () => void }
): boolean {
  const target = document.getElementById(sectionId);
  if (!target) return false;

  const top = target.getBoundingClientRect().top + window.scrollY;

  window.scrollTo({ top, left: 0, behavior: 'auto' });

  if (lenis) {
    lenis.resize?.();
    lenis.scrollTo(target, { offset: 0, duration: 0 });
  }

  return true;
}

export function runPendingHomeScroll(
  lenis: { scrollTo: (target: HTMLElement, opts: { offset: number; duration: number }) => void; resize?: () => void },
  onScrollTriggerRefresh?: () => void
) {
  const pendingHash = peekPendingScrollHash();
  if (!pendingHash) return () => undefined;

  const sectionId = pendingHash.replace(/^#/, '');
  let cancelled = false;
  let attempts = 0;

  const tryScroll = () => {
    if (cancelled) return;

    if (scrollToHomeSection(sectionId, lenis)) {
      consumePendingScrollHash();
      onScrollTriggerRefresh?.();
      return;
    }

    attempts += 1;
    if (attempts < 40) {
      requestAnimationFrame(tryScroll);
    }
  };

  requestAnimationFrame(tryScroll);

  return () => {
    cancelled = true;
  };
}
