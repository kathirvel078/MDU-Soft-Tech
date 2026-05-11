import { FaGithub, FaLinkedin, FaXTwitter } from 'react-icons/fa6';
import { useNavigation } from '../context/NavigationContext';

const footerLinks = {
  Services: [
    { label: 'Web Development', href: '#services' },
    { label: 'App Development', href: '#services' },
    { label: 'AI & Automation', href: '#services' },
    { label: 'Marketing', href: '#services' },
  ],
  Company: [
    { label: 'About', href: '#about' },
    { label: 'Featured Work', href: '#projects' },
    { label: 'Blog', href: '#blog' },
    { label: 'Contact', href: '#contact' },
  ],
  Legal: [
    { label: 'Privacy Policy', href: '#' },
    { label: 'Terms of Service', href: '#' },
    { label: 'Cookie Policy', href: '#' },
  ],
};

const socials = [
  { icon: FaXTwitter, href: '#', label: 'Twitter' },
  { icon: FaGithub, href: '#', label: 'GitHub' },
  { icon: FaLinkedin, href: '#', label: 'LinkedIn' },
];

export default function Footer() {
  const { handleHashClick } = useNavigation();

  const handleLink = (e, href) => {
    if (href === '#') return;
    handleHashClick(e, href);
  };

  return (
    <footer className="relative border-t border-white/[0.06] bg-[#050814] overflow-hidden">
      <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/40 to-transparent" />
      <div className="max-w-7xl mx-auto px-6 sm:px-8 lg:px-12 pt-16 pb-10 relative z-10">
        <div className="grid grid-cols-1 md:grid-cols-5 gap-10 mb-14">
          <div className="md:col-span-2 space-y-4">
            <a
              href="#home"
              onClick={(e) => handleLink(e, '#home')}
              className="inline-flex items-center gap-2.5 group"
            >
              <div className="w-8 h-8 rounded-xl bg-gradient-to-br from-sky-400 to-violet-500 flex items-center justify-center shadow-glow border border-white/10">
                <span className="text-[#030712] text-xs font-black tracking-tight">M</span>
              </div>
              <span className="font-semibold text-[15px] tracking-tight text-white">
                MDU Soft Tech
              </span>
            </a>
            <p className="text-slate-400 text-sm leading-relaxed max-w-xs">
              Transforming ideas into intelligent digital products. We build scalable SaaS solutions and
              enterprise platforms that perform.
            </p>
            <div className="flex items-center gap-3 pt-1">
              {socials.map(({ icon: Icon, href, label }) => (
                <a
                  key={label}
                  href={href}
                  aria-label={label}
                  className="w-9 h-9 flex items-center justify-center rounded-full border border-white/[0.08] text-slate-400 hover:text-white hover:border-sky-400/35 hover:bg-white/[0.04] transition-all"
                >
                  <Icon size={14} strokeWidth={1.8} />
                </a>
              ))}
            </div>
          </div>

          {Object.entries(footerLinks).map(([group, links]) => (
            <div key={group}>
              <h4 className="text-xs font-semibold tracking-[0.2em] uppercase text-slate-500 mb-4">
                {group}
              </h4>
              <ul className="space-y-2.5">
                {links.map(({ label, href }) => (
                  <li key={label}>
                    <a
                      href={href}
                      onClick={(e) => handleLink(e, href)}
                      className="text-sm text-slate-400 hover:text-white transition-colors"
                    >
                      {label}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <div className="section-glow-line mb-8 opacity-70" />

        <div className="pt-2 flex flex-col sm:flex-row items-center justify-between gap-4">
          <p className="text-xs text-slate-500">
            © {new Date().getFullYear()} MDU Soft Tech. All rights reserved.
          </p>
          <p className="text-xs text-slate-500">Built with precision, shipped with confidence.</p>
        </div>
      </div>
    </footer>
  );
}
