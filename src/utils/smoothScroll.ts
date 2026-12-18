import type Lenis from 'lenis';

let lenisInstance: Lenis | null = null;
const scrollSubscribers = new Set<() => void>();

export function registerLenis(instance: Lenis | null) {
  lenisInstance = instance;
  if (instance) {
    instance.on('scroll', () => {
      scrollSubscribers.forEach((cb) => cb());
    });
  }
}

export function subscribeScroll(callback: () => void): () => void {
  scrollSubscribers.add(callback);
  return () => {
    scrollSubscribers.delete(callback);
  };
}

export function smoothScrollTo(targetId: string, offset = -84) {
  const cleanId = targetId.replace(/^#/, '');
  if (cleanId === 'top') {
    if (lenisInstance) {
      lenisInstance.scrollTo(0, { duration: 1.15 });
    } else {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
    return;
  }

  const element = document.getElementById(cleanId);
  if (!element) return;

  if (lenisInstance) {
    lenisInstance.scrollTo(element, {
      offset,
      duration: 1.15,
    });
  } else {
    const top = element.getBoundingClientRect().top + window.scrollY + offset;
    window.scrollTo({ top, behavior: 'smooth' });
  }
}
