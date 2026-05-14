import { motion } from "framer-motion";
import { useNavigation } from "../context/NavigationContext";

const steps = [
  {
    number: "01",
    duration: "1–2 weeks",
    title: "Discovery & Strategy",
    description:
      "We run deep-dive workshops to understand your business goals, user needs, technical landscape, then define a precise roadmap with clear milestones.",
   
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
      className="relative py-16 md:py-18 bg-gradient-to-b from-white via-slate-50 to-[#f8fbff] overflow-hidden"
    >
      {/* Background Glow */}
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_top,rgba(59,130,246,0.08),transparent_40%)]" />

      <div className="section-container relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.65, ease: [0.25, 0.1, 0.25, 1] }}
          className="text-center max-w-2xl mx-auto mb-20"
        >
          <p className="section-label justify-center">
            About Our Company
          </p>

          <h2 className="section-title mb-4">
            A methodology built for{" "}
            <span className="text-slate-400">
              velocity & clarity.
            </span>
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
          <div className="hidden lg:block absolute top-1 left-[6.5%] right-[6.5%] h-px section-glow-line opacity-70" />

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
                <div className="w-14 h-14 rounded-2xl border border-slate-200 bg-white/80 backdrop-blur-md flex items-center justify-center text-sm font-bold text-slate-900 mb-6 shadow-[0_10px_30px_rgba(15,23,42,0.06)] mx-auto lg:mx-0 relative z-10">
                  {number}
                </div>

                <div className="text-center lg:text-left">
                  <h3 className="text-[17px] font-semibold text-slate-900 tracking-tight mb-3">
                    {title}
                  </h3>

                  <p className="text-sm text-slate-600 leading-relaxed mb-4">
                    {description}
                  </p>

                  <span className="inline-flex items-center gap-1.5 text-[11px] font-semibold tracking-[0.15em] uppercase text-slate-500 bg-white border border-slate-200 px-3 py-1.5 rounded-full shadow-sm">
                    <span className="w-1.5 h-1.5 bg-blue-500 rounded-full shadow-[0_0_8px_rgba(59,130,246,0.5)]" />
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
          className="mt-20 rounded-3xl border border-slate-200 bg-white/80 p-10 md:p-14 flex flex-col md:flex-row items-center justify-between gap-8 text-center md:text-left backdrop-blur-2xl shadow-[0_20px_60px_rgba(15,23,42,0.06)]"
        >
          <div>
            <h3 className="text-2xl md:text-3xl font-bold text-slate-900 tracking-tight mb-1">
              Ready to get started?
            </h3>

            <p className="text-slate-600 text-sm max-w-md">
              Tell us about your project and we&apos;ll schedule a free
              30-minute strategy call.
            </p>
          </div>

          <a
            href="#contact"
            onClick={(e) => handleHashClick(e, "#contact")}
            className="inline-flex items-center justify-center px-8 py-3.5 text-sm font-semibold text-white rounded-full bg-gradient-to-r from-blue-600 to-cyan-500 hover:opacity-95 active:scale-[0.98] transition-all whitespace-nowrap shrink-0 shadow-[0_10px_30px_rgba(59,130,246,0.22)]"
          >
            Book a free call →
          </a>
        </motion.div>
      </div>

      <div className="section-glow-line mx-auto max-w-5xl mt-1 opacity-70" />
    </section>
  );
}