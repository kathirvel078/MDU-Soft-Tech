import { motion } from "framer-motion";
import { ArrowUpRight } from "lucide-react";
import { useNavigation } from "../context/NavigationContext";

const projects = [
  {
    title: "Fintech Dashboard",
    category: "Web Application",
    tags: ["React", "Node.js", "MongoDB"],
    image:
      "https://images.unsplash.com/photo-1551288049-bebda4e38f71?auto=format&fit=crop&q=80&w=1200",
    description:
      "Real-time portfolio management and analytics platform serving 50,000+ daily active users.",
    metrics: "↑ 3.4× faster than legacy system",
    span: "lg:col-span-1",
  },
  {
    title: "E-Commerce Platform",
    category: "Retail & Commerce",
    tags: ["Next.js", "Stripe", "Shopify"],
    image:
      "https://images.unsplash.com/photo-1460925895917-afdab827c52f?auto=format&fit=crop&q=80&w=1200",
    description:
      "Headless commerce solution delivering sub-second page loads and 40% higher conversion.",
    metrics: "↑ 40% conversion rate",
    span: "lg:col-span-1",
  },
  {
    title: "Healthcare SaaS",
    category: "Enterprise SaaS",
    tags: ["React Native", "AWS", "HIPAA"],
    image:
      "https://images.unsplash.com/photo-1576091160399-112ba8d25d1d?auto=format&fit=crop&q=80&w=1200",
    description:
      "HIPAA-compliant patient management system deployed across 120+ clinics nationwide.",
    metrics: "100+ clinic deployments",
    span: "lg:col-span-1",
  },
];

export default function Projects() {
  const { handleHashClick } = useNavigation();

  return (
    <section
      id="projects"
      className="relative py-16 md:py-20 bg-gradient-to-b from-white via-slate-50 to-[#f8fbff] overflow-hidden"
    >
      {/* Background Glow */}
      <div className="pointer-events-none absolute top-0 right-0 h-[420px] w-[420px] rounded-full bg-blue-400/10 blur-[120px]" />

      <div className="section-container relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{
            duration: 0.65,
            ease: [0.25, 0.1, 0.25, 1],
          }}
          className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-14"
        >
          <div>
            <p className="section-label">Selected work</p>

            <h2 className="section-title">
              Projects that <span className="text-slate-400">define us.</span>
            </h2>
          </div>

          <a
            href="#contact"
            onClick={(e) => handleHashClick(e, "#contact")}
            className="inline-flex items-center gap-1.5 text-sm font-medium text-slate-500 hover:text-slate-900 transition-colors group shrink-0"
          >
            Start a similar build
            <ArrowUpRight
              size={15}
              className="group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform text-blue-500"
            />
          </a>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-5">
          {projects.map(
            (
              { title, category, tags, image, description, metrics, span },
              i,
            ) => (
              <motion.article
                key={title}
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-60px" }}
                transition={{
                  duration: 0.55,
                  delay: i * 0.08,
                  ease: [0.25, 0.1, 0.25, 1],
                }}
                className={`group cursor-pointer ${span}`}
              >
                <div className="relative overflow-hidden rounded-2xl bg-white shadow-[0_10px_40px_rgba(15,23,42,0.06)] mb-5 aspect-[16/10]">
                  {" "}
                  <img
                    src={image}
                    alt={title}
                    className="w-full h-full object-cover transition-transform duration-200 ease-out group-hover:scale-[1.04]"
                  />
                  {/* <div className="absolute inset-0 bg-gradient-to-t from-white/90 via-white/10 to-transparent opacity-70 group-hover:opacity-90 transition-opacity duration-300" /> */}
                  <div className="absolute top-4 right-4 w-9 h-9 bg-white/80 backdrop-blur-md border border-slate-200 rounded-full flex items-center justify-center opacity-0 group-hover:opacity-100 translate-y-1 group-hover:translate-y-0 transition-all duration-300">
                    {" "}
                    <ArrowUpRight size={15} className="text-slate-900" />
                  </div>
                </div>

                <div className="px-1">
                  <div className="flex items-center justify-between mb-2 gap-2 flex-wrap">
                    <span className="text-xs font-semibold tracking-[0.15em] uppercase text-slate-500">
                      {category}
                    </span>

                    <div className="flex gap-1.5 flex-wrap justify-end">
                      {tags.map((tag) => (
                        <span
                          key={tag}
                          className="text-[10px] font-medium text-slate-700 bg-slate-100 border border-slate-200 px-2 py-0.5 rounded-full"
                        >
                          {tag}
                        </span>
                      ))}
                    </div>
                  </div>

                  <h3 className="text-xl font-semibold text-slate-900 mb-2 tracking-tight group-hover:text-blue-600 transition-colors">
                    {title}
                  </h3>

                  <p className="text-sm text-slate-600 leading-relaxed mb-3">
                    {description}
                  </p>

                  <p className="text-xs font-semibold text-blue-600">
                    {metrics}
                  </p>
                </div>
              </motion.article>
            ),
          )}
        </div>
      </div>
    </section>
  );
}
