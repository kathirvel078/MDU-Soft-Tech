import { FaGithub, FaLinkedin, FaXTwitter } from 'react-icons/fa6';
import { useNavigation } from '../context/NavigationContext';
import logo from '../../public/svg.svg'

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
    <footer className="relative border-t border-slate-200/60 bg-gradient-to-b from-white to-slate-50 overflow-hidden">

  {/* soft light overlay instead of dark */}
  <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-white/70 to-transparent" />

  <div className="max-w-7xl mx-auto px-6 sm:px-8 lg:px-12 pt-16 pb-10 relative z-10">

    <div className="grid grid-cols-1 md:grid-cols-5 gap-10 mb-14">

      <div className="md:col-span-2 space-y-4">

        <a
          href="#home"
          onClick={(e) => handleLink(e, '#home')}
          className="inline-flex items-center gap-2.5 group"
        >
          <div className="w-8 h-8 rounded-xl bg-gradient-to-br from-sky-400 to-violet-500 flex items-center justify-center shadow-lg border border-slate-200/60">
            {/* <span className="text-white text-xs font-black tracking-tight">M</span> */}
            <img src={logo} alt="Logo" />
          </div>

          {/* FIXED TEXT COLOR */}
          <span className="font-semibold text-[15px] tracking-tight text-slate-900">
            MDU Soft Tech
          </span>
        </a>

        {/* FIXED PARAGRAPH COLOR */}
        <p className="text-slate-700 text-sm leading-relaxed max-w-xs">
          Transforming ideas into intelligent digital products. We build scalable SaaS solutions and
          enterprise platforms that perform.
        </p>

        <div className="flex items-center gap-3 pt-1">
          {socials.map(({ icon: Icon, href, label }) => (
            <a
              key={label}
              href={href}
              aria-label={label}
              className="w-9 h-9 flex items-center justify-center rounded-full border border-slate-200 text-slate-500 hover:text-slate-900 hover:border-slate-300 hover:bg-white transition-all"
            >
              <Icon size={14} strokeWidth={1.8} />
            </a>
          ))}
        </div>

      </div>

      {Object.entries(footerLinks).map(([group, links]) => (
        <div key={group}>
          <h4 className="text-xs font-semibold tracking-[0.2em] uppercase text-slate-600 mb-4">
            {group}
          </h4>

          <ul className="space-y-2.5">
            {links.map(({ label, href }) => (
              <li key={label}>
                <a
                  href={href}
                  onClick={(e) => handleLink(e, href)}
                  className="text-sm text-slate-500 hover:text-slate-900 transition-colors"
                >
                  {label}
                </a>
              </li>
            ))}
          </ul>
        </div>
      ))}

    </div>

    {/* LIGHT DIVIDER */}
    <div className="section-glow-line mb-8 opacity-60" />

    <div className="pt-2 flex flex-col sm:flex-row items-center justify-between gap-4">

      <p className="text-xs text-slate-400">
        © {new Date().getFullYear()} MDU Soft Tech. All rights reserved.
      </p>

      <p className="text-xs text-slate-400">
        Built with precision, shipped with confidence.
      </p>

    </div>

  </div>
</footer>
  );
}
