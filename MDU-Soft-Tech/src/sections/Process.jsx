import { motion } from "framer-motion";
import { useNavigation } from "../context/NavigationContext";

const steps = [
  {
    number: "01",
    title: "Discovery & Strategy",
    description:
      "We run deep-dive workshops to understand your business goals, user needs, technical landscape, then define a precise roadmap with clear milestones.",
    duration: "1–2 weeks",
  },
  {
    number: "02",
    title: "Design & Prototype",
    description:
      "Our design team creates high-fidelity prototypes that align with your brand. You see exactly what you're getting before a single line of code is written.",
    duration: "2–3 weeks",
  },
  {
    number: "03",
    title: "Engineer & Build",
    description:
      "Using cutting-edge technology and rigorous engineering standards, we build scalable, secure, and maintainable solutions — with weekly demo check-ins.",
    duration: "4–12 weeks",
  },
  {
    number: "04",
    title: "Launch & Scale",
    description:
      "Rigorous QA, seamless deployment, and post-launch monitoring. We don't disappear after launch — we stay to ensure your product grows.",
    duration: "Ongoing",
  },
];

export default function Process() {
  const { handleHashClick } = useNavigation();

  return (
    <section
      id="about"
      className="relative py-28 md:py-32 bg-[#030712] overflow-hidden"
    >
      <div className="pointer-events-none absolute inset-0 bg-gradient-to-b from-[#050814] via-transparent to-[#050814] opacity-90" />

      <div className="section-container relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.65, ease: [0.25, 0.1, 0.25, 1] }}
          className="text-center max-w-2xl mx-auto mb-20"
        >
          <p className="section-label justify-center">About Our Company</p>
          <h2 className="section-title mb-4">
            A methodology built for{" "}
            <span className="text-slate-500">velocity & clarity.</span>
          </h2>
          <p className="section-subtitle text-center mx-auto">
            We’re dedicated to delivering cutting-edge software solutions that
            drive innovation and efficiency. With a team of experienced
            professionals, we specialize in custom software development, mobile
            and web applications, cloud services, and IT consulting. Our mission
            is to empower businesses with technology that meets their unique
            needs and helps them achieve their goals. 
          </p>
          
        </motion.div>

        <div className="relative">
          <div className="hidden lg:block absolute top-7 left-[6.5%] right-[6.5%] h-px section-glow-line opacity-70" />

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8 lg:gap-6">
            {steps.map(({ number, title, description, duration }, i) => (
              <motion.div
                key={number}
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-60px" }}
                transition={{
                  duration: 0.55,
                  delay: i * 0.08,
                  ease: [0.25, 0.1, 0.25, 1],
                }}
                className="relative flex flex-col"
              >
                <div className="w-14 h-14 rounded-2xl border border-white/[0.08] bg-white/[0.03] backdrop-blur-md flex items-center justify-center text-sm font-bold text-white mb-6 shadow-glow mx-auto lg:mx-0 relative z-10">
                  {number}
                </div>

                <div className="text-center lg:text-left">
                  <h3 className="text-[17px] font-semibold text-white tracking-tight mb-3">
                    {title}
                  </h3>
                  <p className="text-sm text-slate-400 leading-relaxed mb-4">
                    {description}
                  </p>
                  <span className="inline-flex items-center gap-1.5 text-[11px] font-semibold tracking-[0.15em] uppercase text-slate-500 bg-white/[0.04] border border-white/[0.06] px-3 py-1.5 rounded-full">
                    <span className="w-1.5 h-1.5 bg-sky-400 rounded-full shadow-[0_0_8px_rgba(56,189,248,0.8)]" />
                    {duration}
                  </span>
                </div>
              </motion.div>
            ))}
          </div>
        </div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-60px" }}
          transition={{ duration: 0.55, delay: 0.15 }}
          className="mt-20 rounded-3xl border border-white/[0.08] bg-gradient-to-br from-white/[0.06] to-white/[0.02] p-10 md:p-14 flex flex-col md:flex-row items-center justify-between gap-8 text-center md:text-left backdrop-blur-xl shadow-[0_40px_100px_-60px_rgba(56,189,248,0.35)]"
        >
          <div>
            <h3 className="text-2xl md:text-3xl font-bold text-white tracking-tight mb-2">
              Ready to get started?
            </h3>
            <p className="text-slate-400 text-sm max-w-md">
              Tell us about your project and we&apos;ll schedule a free
              30-minute strategy call.
            </p>
          </div>
          <a
            href="#contact"
            onClick={(e) => handleHashClick(e, "#contact")}
            className="inline-flex items-center justify-center px-8 py-3.5 text-sm font-semibold text-[#030712] rounded-full bg-white hover:bg-slate-100 active:scale-[0.98] transition-all whitespace-nowrap shrink-0 shadow-glow"
          >
            Book a free call →
          </a>
        </motion.div>
      </div>

      <div className="section-glow-line mx-auto max-w-5xl mt-24 opacity-70" />
    </section>
  );
}
