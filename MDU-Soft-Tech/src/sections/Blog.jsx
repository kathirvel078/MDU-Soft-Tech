import { motion } from 'framer-motion';
import { ArrowUpRight, Clock } from 'lucide-react';
import { useNavigation } from '../context/NavigationContext';

const posts = [
  {
    category: 'Engineering',
    categoryClass: 'text-sky-300 bg-sky-500/10 border border-sky-400/20',
    title: 'Building scalable architectures for modern web applications',
    excerpt:
      'How we architect distributed systems that handle millions of requests while remaining maintainable and cost-efficient.',
    date: 'May 08, 2026',
    readTime: '5 min read',
    image: 'https://images.unsplash.com/photo-1555066931-4365d14bab8c?auto=format&fit=crop&q=80&w=800',
    featured: true,
  },
  {
    category: 'Design',
    categoryClass: 'text-violet-300 bg-violet-500/10 border border-violet-400/20',
    title: 'The principles of premium minimal UI design',
    excerpt:
      'A deep dive into the design language of the world\'s most admired products and what we can learn from them.',
    date: 'May 04, 2026',
    readTime: '4 min read',
    image: 'https://images.unsplash.com/photo-1545235617-9465d2a55698?auto=format&fit=crop&q=80&w=800',
    featured: false,
  },
  {
    category: 'Business',
    categoryClass: 'text-emerald-300 bg-emerald-500/10 border border-emerald-400/20',
    title: 'Why digital transformation is no longer optional',
    excerpt:
      'Businesses that resist modernization face existential risk. Here\'s a pragmatic guide to getting started.',
    date: 'Apr 29, 2026',
    readTime: '6 min read',
    image: 'https://images.unsplash.com/photo-1504868584819-f8e8b4b6d7e3?auto=format&fit=crop&q=80&w=800',
    featured: false,
  },
];

export default function Blog() {
  const { handleHashClick } = useNavigation();

  return (
    <section id="blog" className="relative py-28 md:py-32 bg-[#030712] overflow-hidden">
      <div className="pointer-events-none absolute bottom-0 left-1/4 h-[380px] w-[380px] rounded-full bg-violet-600/10 blur-[110px]" />

      <div className="section-container relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-80px' }}
          transition={{ duration: 0.65, ease: [0.25, 0.1, 0.25, 1] }}
          className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-14"
        >
          <div>
            <p className="section-label">From the team</p>
            <h2 className="section-title">
              Latest <span className="text-slate-500">insights.</span>
            </h2>
          </div>
          <a
            href="#contact"
            onClick={(e) => handleHashClick(e, '#contact')}
            className="inline-flex items-center gap-1.5 text-sm font-medium text-slate-400 hover:text-white transition-colors group shrink-0"
          >
            Request a topic
            <ArrowUpRight
              size={15}
              className="group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform text-sky-400"
            />
          </a>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-5 gap-5">
          {posts
            .filter((p) => p.featured)
            .map((post, i) => (
              <motion.article
                key={post.title}
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-60px' }}
                transition={{ duration: 0.55, delay: i * 0.06 }}
                className="lg:col-span-3 group cursor-pointer"
              >
                <div className="relative overflow-hidden rounded-2xl border border-white/[0.07] shadow-apple mb-5 aspect-[16/10] bg-white/[0.02]">
                  <img
                    src={post.image}
                    alt={post.title}
                    className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-[1.03]"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#030712]/90 via-transparent to-transparent" />
                </div>
                <div className="px-1">
                  <span
                    className={`inline-block text-[10px] font-semibold tracking-[0.15em] uppercase px-2.5 py-1 rounded-full mb-3 ${post.categoryClass}`}
                  >
                    {post.category}
                  </span>
                  <h3 className="text-2xl font-semibold text-white tracking-tight mb-2 group-hover:text-sky-200 transition-colors leading-snug">
                    {post.title}
                  </h3>
                  <p className="text-sm text-slate-400 leading-relaxed mb-4">{post.excerpt}</p>
                  <div className="flex items-center gap-2 text-xs text-slate-500 font-medium">
                    <Clock size={11} />
                    <span>{post.readTime}</span>
                    <span>·</span>
                    <span>{post.date}</span>
                  </div>
                </div>
              </motion.article>
            ))}

          <div className="lg:col-span-2 flex flex-col gap-5">
            {posts
              .filter((p) => !p.featured)
              .map((post, i) => (
                <motion.article
                  key={post.title}
                  initial={{ opacity: 0, y: 24 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, margin: '-60px' }}
                  transition={{ duration: 0.55, delay: (i + 1) * 0.06 }}
                  className="group cursor-pointer flex gap-4 rounded-2xl border border-white/[0.07] bg-white/[0.03] p-5 backdrop-blur-md shadow-apple hover:border-sky-400/25 hover:shadow-glow transition-all duration-300"
                >
                  <div className="w-24 h-24 rounded-xl overflow-hidden flex-shrink-0 border border-white/[0.06]">
                    <img
                      src={post.image}
                      alt={post.title}
                      className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                    />
                  </div>
                  <div className="flex flex-col justify-between min-w-0">
                    <div>
                      <span
                        className={`inline-block text-[9px] font-semibold tracking-[0.15em] uppercase px-2 py-0.5 rounded-full mb-2 ${post.categoryClass}`}
                      >
                        {post.category}
                      </span>
                      <h3 className="text-sm font-semibold text-white leading-snug group-hover:text-sky-200 transition-colors line-clamp-2">
                        {post.title}
                      </h3>
                    </div>
                    <div className="flex items-center gap-1.5 text-[11px] text-slate-500 font-medium mt-2">
                      <Clock size={10} />
                      <span>{post.readTime}</span>
                      <span>·</span>
                      <span>{post.date}</span>
                    </div>
                  </div>
                </motion.article>
              ))}
          </div>
        </div>
      </div>
    </section>
  );
}
