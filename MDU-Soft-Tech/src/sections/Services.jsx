import { useRef } from 'react';
import { motion, useMotionTemplate, useMotionValue } from 'framer-motion';
import {
  Bot,
  Globe,
  Smartphone,
  MessageCircle,
  TrendingUp,
  PenLine,
} from 'lucide-react';

const services = [
  {
    icon: Bot,
    title: 'AI Agents & Automation',
    description:
      'Deploy autonomous workflows, LLM-powered assistants, and orchestration layers that reduce manual work and accelerate execution.',
    tag: 'AI',
  },
  {
    icon: Globe,
    title: 'Website Development',
    description:
      'High-performance marketing sites and web apps with polished UX, accessibility, and SEO-ready architecture built for conversion.',
    tag: 'Web',
  },
  {
    icon: Smartphone,
    title: 'App Development',
    description:
      'Cross-platform mobile experiences with native-grade interactions, secure APIs, and analytics wired from day one.',
    tag: 'Mobile',
  },
  {
    icon: MessageCircle,
    title: 'WhatsApp Marketing',
    description:
      'Conversation-led campaigns, automation sequences, and CRM integrations that turn chats into measurable pipeline.',
    tag: 'Growth',
  },
  {
    icon: TrendingUp,
    title: 'Digital Marketing',
    description:
      'Paid media, lifecycle messaging, and attribution-friendly funnels engineered for efficient acquisition and retention.',
    tag: 'Demand',
  },
  {
    icon: PenLine,
    title: 'Content Creation',
    description:
      'Brand narratives, product storytelling, and multimedia assets aligned with a cohesive premium voice across channels.',
    tag: 'Brand',
  },
];

const container = {
  hidden: {},
  visible: {
    transition: { staggerChildren: 0.07, delayChildren: 0.08 },
  },
};

const item = {
  hidden: { opacity: 0, y: 22 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.55, ease: [0.25, 0.1, 0.25, 1] },
  },
};

function ServiceCard({ icon: Icon, title, description, tag }) {
  const ref = useRef(null);
  const mx = useMotionValue(0);
  const my = useMotionValue(0);

  const onMove = (e) => {
    const el = ref.current;
    if (!el) return;
    const r = el.getBoundingClientRect();
    const px = (e.clientX - r.left) / r.width - 0.5;
    const py = (e.clientY - r.top) / r.height - 0.5;
    mx.set(px * 10);
    my.set(py * -10);
  };

  const rotateX = useMotionTemplate`${my}deg`;
  const rotateY = useMotionTemplate`${mx}deg`;

  return (
    <motion.article
      ref={ref}
      variants={item}
      onPointerMove={onMove}
      onPointerLeave={() => {
        mx.set(0);
        my.set(0);
      }}
      style={{
        rotateX,
        rotateY,
        transformPerspective: 900,
      }}
      whileHover={{
        y: -6,
        transition: { duration: 0.35, ease: [0.25, 0.1, 0.25, 1] },
      }}
      className="group relative rounded-3xl border border-white/[0.07] bg-white/[0.03] p-7 shadow-apple backdrop-blur-xl transition-shadow duration-500 hover:shadow-[0_0_50px_-12px_rgba(56,189,248,0.35)] hover:border-sky-400/25"
    >
      <div className="relative flex items-start justify-between gap-4 mb-6">
        <motion.div
          whileHover={{ rotate: [0, -6, 6, 0], transition: { duration: 0.55 } }}
          className="relative flex h-12 w-12 items-center justify-center rounded-2xl border border-white/10 bg-gradient-to-br from-sky-500/25 to-violet-500/15 shadow-inner"
        >
          <Icon size={22} className="text-sky-200" strokeWidth={1.65} />
          <span className="absolute inset-0 rounded-2xl opacity-0 blur-xl transition-opacity duration-500 group-hover:opacity-100 bg-sky-400/25" />
        </motion.div>
        <span className="text-[10px] font-semibold tracking-[0.2em] uppercase text-slate-500 bg-white/[0.04] border border-white/[0.06] px-2.5 py-1 rounded-full">
          {tag}
        </span>
      </div>

      <h3 className="relative text-[17px] font-semibold text-white mb-2 tracking-tight">
        {title}
      </h3>
      <p className="relative text-sm text-slate-400 leading-relaxed">{description}</p>

      <div
        aria-hidden
        className="absolute inset-x-6 bottom-0 h-px bg-gradient-to-r from-transparent via-sky-400/40 to-transparent opacity-0 transition-opacity duration-500 group-hover:opacity-100"
      />
    </motion.article>
  );
}

export default function Services() {
  return (
    <section id="services" className="relative py-28 md:py-32 bg-[#050814] overflow-hidden">
      <div className="pointer-events-none absolute inset-0 bg-gradient-to-b from-[#030712] via-transparent to-[#030712] opacity-90" />
      <div className="pointer-events-none absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 h-[min(80vw,560px)] w-[min(80vw,560px)] rounded-full bg-violet-600/10 blur-[120px]" />

      <div className="section-container relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-80px' }}
          transition={{ duration: 0.65, ease: [0.25, 0.1, 0.25, 1] }}
          className="text-center max-w-2xl mx-auto mb-16 md:mb-20"
        >
          <p className="section-label justify-center">Capabilities</p>
          <h2 className="section-title mb-4">
            Enterprise execution,
            <span className="text-slate-500"> creative precision.</span>
          </h2>
          <p className="section-subtitle text-center mx-auto">
            A unified practice across AI, product engineering, and growth — engineered for reliability,
            velocity, and measurable outcomes.
          </p>
        </motion.div>

        <motion.div
          variants={container}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: '-60px' }}
          className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-5 md:gap-6"
          style={{ perspective: 1200 }}
        >
          {services.map((s) => (
            <ServiceCard key={s.title} {...s} />
          ))}
        </motion.div>
      </div>

      <div className="section-glow-line mx-auto max-w-5xl mt-24 opacity-80" />
    </section>
  );
}
