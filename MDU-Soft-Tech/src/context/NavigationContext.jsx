/* eslint-disable react-refresh/only-export-components -- context module exports Provider + hook */
import { createContext, useCallback, useContext, useEffect, useMemo, useState } from 'react';
import { SECTION_IDS } from '../constants/sections.js';

const NAV_OFFSET = 90;

const NavigationContext = createContext(null);

export function NavigationProvider({ children }) {
  const [activeSection, setActiveSection] = useState('home');

  const scrollToSection = useCallback((rawId) => {
    const id = rawId.startsWith('#') ? rawId.slice(1) : rawId;
    const el = document.getElementById(id);
    if (!el) return;
    const top = el.getBoundingClientRect().top + window.scrollY - NAV_OFFSET;
    window.scrollTo({ top, behavior: 'smooth' });
    window.history.replaceState(null, '', `#${id}`);
    setActiveSection(id);
  }, []);

  const handleHashClick = useCallback(
    (e, href) => {
      if (!href || href === '#') return;
      const id = href.startsWith('#') ? href.slice(1) : href;
      if (!SECTION_IDS.includes(id)) return;
      e.preventDefault();
      scrollToSection(id);
    },
    [scrollToSection],  
  );

  // Deep link: #section on load
  useEffect(() => {
    const hash = window.location.hash.slice(1);
    if (!SECTION_IDS.includes(hash)) return;
    const t = window.setTimeout(() => {
      const el = document.getElementById(hash);
      if (!el) return;
      const top = el.getBoundingClientRect().top + window.scrollY - NAV_OFFSET;
      window.scrollTo({ top, behavior: 'auto' });
      setActiveSection(hash);
    }, 50);
    return () => window.clearTimeout(t);
  }, []);

  // Scroll spy + hash sync
  useEffect(() => {
    const observers = [];

    const attach = () => {
      observers.forEach((o) => o.disconnect());
      observers.length = 0;
      SECTION_IDS.forEach((id) => {
        const el = document.getElementById(id);
        if (!el) return;
        const obs = new IntersectionObserver(
          ([entry]) => {
            if (!entry.isIntersecting) return;
            setActiveSection(id);
            const next = `${window.location.pathname}${window.location.search}#${id}`;
            if (window.location.hash !== `#${id}`) {
              window.history.replaceState(null, '', next);
            }
          },
          { rootMargin: '-42% 0px -48% 0px', threshold: 0 },
        );
        obs.observe(el);
        observers.push(obs);
      });
    };

    attach();
    window.addEventListener('resize', attach);
    return () => {
      observers.forEach((o) => o.disconnect());
      window.removeEventListener('resize', attach);
    };
  }, []);

  const value = useMemo(
    () => ({
      activeSection,
      scrollToSection,
      handleHashClick,
      navOffset: NAV_OFFSET,
    }),
    [activeSection, scrollToSection, handleHashClick],
  );

  return <NavigationContext.Provider value={value}>{children}</NavigationContext.Provider>;
}

export function useNavigation() {
  const ctx = useContext(NavigationContext);
  if (!ctx) throw new Error('useNavigation must be used within NavigationProvider');
  return ctx;
}


//reusable logic for smooth scrolling, hash sync, and tracking visible section.