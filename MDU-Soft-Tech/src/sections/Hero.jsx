import { useRef } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import { ArrowRight, Sparkles, Cpu, Zap, Activity } from 'lucide-react';
import Magnetic from '../components/Magnetic';
import { useNavigation } from '../context/NavigationContext';

const fadeUp = (delay = 0) => ({
  initial: { opacity: 0, y: 22 },
  animate: { opacity: 1, y: 0 },
  transition: { duration: 0.65, delay, ease: [0.25, 0.1, 0.25, 1] },
});

const trustedBy = [
  'React',
  'Node.js',
  'Typescript',
  'Python',
  'MongoDB',
  'Next.js',
  'React Native',
  'AWS',
  'Docker',
];

const stats = [
  { label: 'Platform uptime', value: '99.99%', hint: 'enterprise SLA' },
  { label: 'Median API latency', value: '< 85ms', hint: 'global edge' },
  { label: 'Products shipped', value: '100+', hint: 'since 2026' },
];

export default function Hero() {
  const { handleHashClick } = useNavigation();
  const sectionRef = useRef(null);

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ['start start', 'end start'],
  });

  const bgY = useTransform(scrollYProgress, [0, 1], ['0%', '28%']);
  const orbScale = useTransform(scrollYProgress, [0, 1], [1, 1.15]);
  const spotlightOpacity = useTransform(scrollYProgress, [0, 0.6], [1, 0.35]);

  return (
    <section
      ref={sectionRef}
      id="home"
      className="relative min-h-[100svh] flex flex-col justify-center overflow-hidden pt-28 pb-20 md:pb-28 bg-gradient-to-b from-white via-slate-50 to-[#f8fbff]"
    >
      {/* Mesh + noise */}
      <motion.div
        style={{ opacity: spotlightOpacity }}
        className="absolute inset-0 bg-[radial-gradient(circle_at_top,rgba(59,130,246,0.08),transparent_40%)] pointer-events-none"
      />

      <div className="absolute inset-0 noise-bg opacity-30 pointer-events-none z-[1]" />

      {/* Grid */}
      <div
        className="absolute inset-0 pointer-events-none z-[1]"
        style={{
          backgroundImage:
            'linear-gradient(to right,rgba(148,163,184,0.08) 1px,transparent 1px),linear-gradient(to bottom,rgba(148,163,184,0.08) 1px,transparent 1px)',
          backgroundSize: '3.5rem 3.5rem',
          WebkitMaskImage:
            'radial-gradient(ellipse 85% 65% at 50% -10%,#000 42%,transparent 100%)',
          maskImage:
            'radial-gradient(ellipse 85% 65% at 50% -10%,#000 42%,transparent 100%)',
          opacity: 0.4,
        }}
      />

      {/* Parallax orbs */}
      <motion.div
        style={{ y: bgY, scale: orbScale }}
        className="absolute -top-40 left-1/4 h-[520px] w-[520px] rounded-full bg-blue-400/10 blur-[120px] pointer-events-none z-[0]"
      />

      <motion.div
        style={{ y: bgY }}
        className="absolute top-1/3 right-[-10%] h-[440px] w-[440px] rounded-full bg-cyan-400/10 blur-[110px] pointer-events-none z-[0]"
      />

      <motion.div
        style={{ y: bgY }}
        className="absolute bottom-[-20%] left-[15%] h-[380px] w-[380px] rounded-full bg-sky-300/10 blur-[100px] pointer-events-none z-[0]"
      />

      {/* Spotlight */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[min(120vw,900px)] h-[420px] bg-gradient-to-b from-blue-100/40 to-transparent rounded-[100%] blur-3xl pointer-events-none z-[1]" />

      <div className="relative z-10 section-container">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-10 items-center">
          {/* Copy */}
          <div className="lg:col-span-6 text-center lg:text-left">
            <motion.div
              {...fadeUp(0)}
              className="mb-8 flex justify-center lg:justify-start"
            >
              <span className="inline-flex items-center gap-2 rounded-full border border-slate-200 bg-white/80 px-4 py-2 text-xs font-semibold tracking-wide text-slate-700 shadow-sm backdrop-blur-xl">
                <Sparkles
                  size={13}
                  className="text-blue-500"
                  strokeWidth={2}
                />
                AI-native engineering studio
              </span>
            </motion.div>

            <motion.h1
              {...fadeUp(0.06)}
              className="text-[2.5rem] sm:text-5xl md:text-[3.35rem] lg:text-[4rem] xl:text-[4.5rem] font-bold tracking-[-0.04em] leading-[1.02] mb-6 text-balance"
            >
              <span className="bg-gradient-to-r from-slate-900 via-blue-700 to-cyan-600 bg-clip-text text-transparent">
                Ship intelligent products
              </span>

              <br />

              <span className="text-slate-500 font-semibold">
                at enterprise speed.
              </span>
            </motion.h1>

            <motion.p
              {...fadeUp(0.14)}
              className="text-[15px] sm:text-lg text-slate-600 leading-relaxed max-w-xl mx-auto lg:mx-0 mb-10"
            >
              From AI workflows to premium interfaces — we design and build the
              systems ambitious teams rely on: scalable, secure, and
              unmistakably modern.
            </motion.p>

            <motion.div
              {...fadeUp(0.22)}
              className="flex flex-col sm:flex-row items-stretch sm:items-center justify-center lg:justify-start gap-3"
            >
              <Magnetic className="w-full sm:w-auto justify-center">
                <a
                  href="#contact"
                  onClick={(e) => handleHashClick(e, '#contact')}
                  className="btn-primary px-8 py-3.5 text-[15px] w-full sm:w-auto justify-center"
                >
                  Start a project
                </a>
              </Magnetic>

              <a
                href="#services"
                onClick={(e) => handleHashClick(e, '#services')}
                className="btn-secondary px-8 py-3.5 text-[15px] w-full sm:w-auto justify-center group"
              >
                Explore capabilities

                <ArrowRight
                  size={15}
                  className="transition-transform group-hover:translate-x-0.5 text-blue-500"
                />
              </a>
            </motion.div>

            {/* Stats */}
            <motion.div
              {...fadeUp(0.32)}
              className="mt-14 grid grid-cols-1 sm:grid-cols-3 gap-4 max-w-xl mx-auto lg:mx-0"
            >
              {stats.map((s) => (
                <div
                  key={s.label}
                  className="rounded-2xl border border-slate-200 bg-white/80 px-4 py-4 text-left backdrop-blur-xl shadow-[0_10px_30px_rgba(15,23,42,0.04)]"
                >
                  <p className="text-[10px] font-semibold uppercase tracking-widest text-slate-500 mb-1">
                    {s.label}
                  </p>

                  <p className="text-xl font-bold text-slate-900 tracking-tight">
                    {s.value}
                  </p>

                  <p className="text-[11px] text-slate-500 mt-1">
                    {s.hint}
                  </p>
                </div>
              ))}
            </motion.div>

            <motion.div
              {...fadeUp(0.4)}
              className="mt-12 sm:mt-14 flex flex-col items-center lg:items-start gap-5"
            >
              <p className="text-[11px] text-slate-500 font-semibold tracking-[0.25em] uppercase">
                Trusted by teams building at scale
              </p>

              <div className="flex flex-wrap items-center justify-center lg:justify-start gap-x-10 gap-y-4">
                {trustedBy.map((name) => (
                  <span
                    key={name}
                    className="text-sm font-medium text-slate-500 hover:text-blue-600 transition-colors cursor-default select-none"
                  >
                    {name}
                  </span>
                ))}
              </div>
            </motion.div>
          </div>

          {/* Visual cluster */}
          <div className="lg:col-span-6 relative min-h-[380px] sm:min-h-[460px] lg:min-h-[520px]">
            {/* Floating mini cards */}
            <motion.div
              animate={{ y: [0, -10, 0] }}
              transition={{
                duration: 8,
                repeat: Infinity,
                ease: 'easeInOut',
              }}
              className="absolute top-6 right-4 md:right-10 z-20 hidden sm:flex items-center gap-3 rounded-2xl border border-slate-200 bg-white/90 px-4 py-3 shadow-[0_10px_30px_rgba(15,23,42,0.05)] backdrop-blur-xl"
            >
              <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-gradient-to-br from-blue-100 to-cyan-100 border border-slate-200">
                <Cpu
                  size={18}
                  className="text-blue-600"
                  strokeWidth={1.8}
                />
              </div>

              <div>
                <p className="text-[11px] font-semibold uppercase tracking-wider text-slate-500">
                  Built for Growth
                </p>
              </div>
            </motion.div>

            <motion.div
              animate={{ y: [0, 12, 0] }}
              transition={{
                duration: 9,
                repeat: Infinity,
                ease: 'easeInOut',
                delay: 0.6,
              }}
              className="absolute bottom-24 left-0 z-20 hidden md:flex items-center gap-3 rounded-2xl border border-slate-200 bg-white/90 px-4 py-3 shadow-[0_10px_30px_rgba(15,23,42,0.05)] backdrop-blur-xl"
            >
              <Activity
                size={18}
                className="text-emerald-500"
                strokeWidth={2}
              />

              <div>
                <p className="text-[11px] text-slate-500 uppercase tracking-wider font-semibold">
                  Digital products engineered to
                </p>

                <p className="text-sm font-semibold text-slate-900">
                  scale with your business.
                </p>
              </div>
            </motion.div>

            {/* Main dashboard mock */}
            <motion.div
              initial={{ opacity: 0, y: 26 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{
                duration: 0.75,
                delay: 0.15,
                ease: [0.25, 0.1, 0.25, 1],
              }}
              className="relative mx-auto max-w-md sm:max-w-lg lg:max-w-none"
            >
              <div className="relative rounded-3xl border border-slate-200 bg-white/90 p-1 shadow-[0_30px_100px_rgba(15,23,42,0.08)] backdrop-blur-2xl">
                <div className="rounded-[1.35rem] bg-white border border-slate-200 overflow-hidden">
                  {/* Window chrome */}
                  <div className="flex items-center gap-2 px-4 py-3 border-b border-slate-200 bg-slate-50">
                    <span className="h-2.5 w-2.5 rounded-full bg-red-400/80" />
                    <span className="h-2.5 w-2.5 rounded-full bg-amber-400/80" />
                    <span className="h-2.5 w-2.5 rounded-full bg-emerald-400/80" />

                    <span className="ml-3 text-[11px] text-slate-500 font-medium tracking-wide">
                      MDU_Command_Center
                    </span>
                  </div>

                  <div className="p-5 sm:p-6 space-y-5">
                    <div className="flex flex-wrap items-end justify-between gap-4">
                      <div>
                        <p className="text-[11px] uppercase tracking-widest text-slate-500 font-semibold mb-1">
                          Revenue intelligence
                        </p>

                        <p className="text-2xl font-bold text-slate-900 tracking-tight">
                          $284k{' '}
                          <span className="text-emerald-500 text-lg font-semibold">
                            +18.4%
                          </span>
                        </p>
                      </div>

                      <div className="flex gap-2">
                        <span className="rounded-full border border-slate-200 px-3 py-1 text-[11px] text-slate-500 bg-white">
                          24h
                        </span>

                        <span className="rounded-full border border-blue-200 bg-blue-50 px-3 py-1 text-[11px] text-blue-600">
                          Live
                        </span>
                      </div>
                    </div>

                    {/* Fake chart */}
                    <div className="relative h-36 rounded-2xl border border-slate-200 bg-gradient-to-t from-blue-50 to-cyan-50 overflow-hidden">
                      <div className="absolute inset-0 flex items-end justify-between gap-1 px-3 pb-3 pt-8">
                        {[44, 62, 48, 74, 56, 88, 70, 92, 78].map((h, i) => (
                          <motion.div
                            key={i}
                            initial={{ height: 0 }}
                            animate={{ height: `${h}%` }}
                            transition={{
                              duration: 0.9,
                              delay: 0.08 * i,
                              ease: [0.25, 0.1, 0.25, 1],
                            }}
                            className="flex-1 rounded-t-md bg-gradient-to-t from-blue-500 to-cyan-400 min-h-[12%]"
                          />
                        ))}
                      </div>

                      <div className="absolute top-3 left-3 flex items-center gap-2 text-[11px] text-slate-500">
                        <Zap size={13} className="text-amber-500" />
                        Model inference — edge routing
                      </div>
                    </div>

                    <div className="grid grid-cols-2 gap-3">
                      <div className="rounded-xl border border-slate-200 bg-slate-50 p-3">
                        <p className="text-[10px] uppercase tracking-wider text-slate-500 font-semibold mb-2">
                          Automation runs
                        </p>

                        <p className="text-lg font-semibold text-slate-900">
                          12.4k
                        </p>

                        <div className="mt-2 h-1 rounded-full bg-slate-200 overflow-hidden">
                          <motion.div
                            initial={{ width: 0 }}
                            animate={{ width: '72%' }}
                            transition={{
                              duration: 1.2,
                              delay: 0.5,
                            }}
                            className="h-full rounded-full bg-gradient-to-r from-blue-500 to-cyan-400"
                          />
                        </div>
                      </div>

                      <div className="rounded-xl border border-slate-200 bg-slate-50 p-3">
                        <p className="text-[10px] uppercase tracking-wider text-slate-500 font-semibold mb-2">
                          Customer health
                        </p>

                        <p className="text-lg font-semibold text-emerald-500">
                          Excellent
                        </p>

                        <p className="text-[11px] text-slate-500 mt-1">
                          CSAT 4.9 · NPS 72
                        </p>
                      </div>
                    </div>
                  </div>
                </div>
              </div>

              {/* Glow ring */}
              <div className="pointer-events-none absolute -inset-6 -z-10 rounded-[2rem] bg-gradient-to-tr from-blue-200/40 via-transparent to-cyan-200/40 blur-2xl opacity-80" />
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
}