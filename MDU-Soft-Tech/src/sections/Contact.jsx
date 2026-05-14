import { useState } from "react";
import { motion } from "framer-motion";
import emailjs from "@emailjs/browser";
import { Send, Mail, Phone, MapPin, CheckCircle } from "lucide-react";

const contactInfo = [
  { icon: Mail, label: "Email", value: "mdusofttech@gmail.com" },
  { icon: Phone, label: "Phone", value: "+91 809839696" },
  { icon: MapPin, label: "Location", value: "India, Tamil Nadu, Madurai" },
];

// const budgetOptions = [
//   '< $10k',
//   '$10k–$50k',
//   '$50k–$150k',
//   '$150k+',
//   'Not sure yet',
// ];

const inputClass =
  "w-full px-4 py-3 text-sm rounded-xl text-slate-900 placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-400/40 transition-all bg-white border border-slate-200 shadow-sm";

export default function Contact() {
  const [form, setForm] = useState({
    name: "",
    email: "",
    company: "",
    phone: "",
    message: "",
  });

  const [submitted, setSubmitted] = useState(false);
  const [loading, setLoading] = useState(false);

  const handleChange = (e) =>
    setForm({ ...form, [e.target.name]: e.target.value });

  const handleSubmit = async (e) => {
    e.preventDefault();

    setLoading(true);

    try {
      const templateParams = {
        from_name: form.name,
        from_email: form.email,
        company: form.company,
        // budget: form.budget,
        message: form.message,
      };

      await emailjs.send(
        import.meta.env.VITE_EMAIL_SERVICE_ID,
        import.meta.env.VITE_EMAIL_TEMPLATE_ID,
        templateParams,
        import.meta.env.VITE_EMAIL_PUBLIC_KEY,
      );

      setLoading(false);
      setSubmitted(true);

      setForm({
        name: "",
        email: "",
        company: "",
        message: "",
      });
    } catch (error) {
      console.log(error);

      setLoading(false);

      alert("Failed to send message");
    }
  };

  return (
    <section
      id="contact"
      className="relative py-16 md:py-20 bg-gradient-to-b from-white via-slate-50 to-[#f8fbff] overflow-hidden"
    >
      {/* Background Glow */}
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_top,rgba(59,130,246,0.08),transparent_40%)]" />

      <div className="pointer-events-none absolute top-1/2 right-0 h-[480px] w-[480px] translate-x-1/3 -translate-y-1/2 rounded-full bg-blue-400/10 blur-[130px]" />

      <div className="section-container relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.65 }}
          className="text-center max-w-2xl mx-auto mb-10"
        >
          <p className="section-label justify-center">Get in touch</p>

          <h2 className="section-title mb-4">
            Start your next <span className="text-slate-400">chapter.</span>
          </h2>

          <p className="section-subtitle text-center mx-auto">
            Tell us about your vision. We&apos;ll get back to you within one
            business day.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-5 gap-8 max-w-5xl mx-auto">
          <motion.div
            initial={{ opacity: 0, x: -18 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-60px" }}
            transition={{ duration: 0.55 }}
            className="lg:col-span-2 flex flex-col justify-between"
          >
            <div>
              <h3 className="text-xl font-semibold text-slate-900 mb-2 tracking-tight">
                Let&apos;s talk
              </h3>

              <p className="text-sm text-slate-600 leading-relaxed mb-8">
                Whether you have a fully scoped project or just an idea —
                we&apos;d love to hear it. Our team is here to help.
              </p>

              <div className="space-y-5">
                {contactInfo.map(({ icon: Icon, label, value }) => (
                  <div key={label} className="flex items-center gap-3.5">
                    <div className="w-10 h-10 rounded-xl border border-slate-200 bg-white flex items-center justify-center shadow-sm flex-shrink-0">
                      <Icon
                        size={15}
                        className="text-blue-600"
                        strokeWidth={1.8}
                      />
                    </div>

                    <div>
                      <p className="text-[10px] font-semibold tracking-[0.15em] uppercase text-slate-500">
                        {label}
                      </p>

                      <p className="text-sm font-medium text-slate-900">
                        {value}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            <div className="mt-10 rounded-2xl border border-slate-200 bg-white/80 p-5 backdrop-blur-md shadow-[0_10px_30px_rgba(15,23,42,0.05)]">
              <p className="text-sm text-slate-600 leading-relaxed italic mb-4">
                &quot;MDU Soft Tech delivered our platform 2 weeks ahead of
                schedule. The quality of code and design exceeded every
                expectation.&quot;
              </p>

              <div className="flex items-center gap-3">
                <div className="w-9 h-9 rounded-full bg-gradient-to-br from-blue-200 to-cyan-200 border border-slate-200" />

                <div>
                  <p className="text-xs font-semibold text-slate-900">
                    Your information is secure and never shared.
                  </p>

                  <p className="text-[11px] text-slate-500">
                    Trusted by founders & teams building the future.
                  </p>
                </div>
              </div>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 18 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-60px" }}
            transition={{ duration: 0.55, delay: 0.06 }}
            className="lg:col-span-3"
          >
            <div className="rounded-3xl border border-slate-200 bg-white/80 p-8 backdrop-blur-2xl shadow-[0_20px_60px_rgba(15,23,42,0.06)]">
              {submitted ? (
                <motion.div
                  initial={{ opacity: 0, scale: 0.96 }}
                  animate={{ opacity: 1, scale: 1 }}
                  className="flex flex-col items-center justify-center h-full py-12 text-center gap-4"
                >
                  <div className="w-14 h-14 rounded-full border border-emerald-200 bg-emerald-50 flex items-center justify-center mb-2">
                    <CheckCircle
                      size={26}
                      className="text-emerald-500"
                      strokeWidth={1.8}
                    />
                  </div>

                  <h4 className="text-xl font-semibold text-slate-900">
                    Message sent!
                  </h4>

                  <p className="text-sm text-slate-500 max-w-xs">
                    Thanks for reaching out. We&apos;ll be in touch within one
                    business day.
                  </p>

                  <button
                    type="button"
                    onClick={() => {
                      setSubmitted(false);

                      setForm({
                        name: "",
                        email: "",
                        company: "",
                        message: "",
                      });
                    }}
                    className="mt-2 text-sm font-medium text-slate-500 hover:text-slate-900 transition-colors"
                  >
                    Send another →
                  </button>
                </motion.div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-5">
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label className="text-xs font-semibold text-slate-500 tracking-wide mb-1.5 block">
                        Full name *
                      </label>

                      <input
                        type="text"
                        name="name"
                        required
                        value={form.name}
                        onChange={handleChange}
                        placeholder="Your Name"
                        className={inputClass}
                      />
                    </div>

                    <div>
                      <label className="text-xs font-semibold text-slate-500 tracking-wide mb-1.5 block">
                        Work email *
                      </label>

                      <input
                        type="email"
                        name="email"
                        required
                        value={form.email}
                        onChange={handleChange}
                        placeholder="abc@company.com"
                        className={inputClass}
                      />
                    </div>
                  </div>

                  <div>
                    <label className="text-xs font-semibold text-slate-500 tracking-wide mb-1.5 block">
                      Company
                    </label>

                    <input
                      type="text"
                      name="company"
                      value={form.company}
                      onChange={handleChange}
                      placeholder="Company Name Optional"
                      className={inputClass}
                    />
                  </div>
                  {/* 
                  <div>
                    <label className="text-xs font-semibold text-slate-500 tracking-wide mb-2 block">
                      Budget range
                    </label>

                    <div className="flex flex-wrap gap-2">
                      {budgetOptions.map((opt) => (
                        <button
                          key={opt}
                          type="button"
                          onClick={() =>
                            setForm({ ...form, budget: opt })
                          }
                          className={`px-3.5 py-1.5 rounded-full text-xs font-semibold transition-all border ${
                            form.budget === opt
                              ? 'bg-gradient-to-r from-blue-600 to-cyan-500 text-white border-transparent shadow-[0_8px_24px_rgba(59,130,246,0.22)]'
                              : 'bg-white text-slate-600 border-slate-200 hover:border-blue-300'
                          }`}
                        >
                          {opt}
                        </button>
                      ))}
                    </div>
                  </div> */}

                  <div>
                    <label className="text-xs font-semibold text-slate-500 tracking-wide mb-1.5 block">
                      Phone (optional)
                    </label>
                    <input
                      type="tel"
                      name="phone"
                      value={form.phone}
                      onChange={handleChange}
                      placeholder="Your Mobile Number "
                      className={inputClass}
                    />
                  </div>

                  <div>
                    <label className="text-xs font-semibold text-slate-500 tracking-wide mb-1.5 block">
                      Tell us about your project *
                    </label>

                    <textarea
                      name="message"
                      required
                      rows={4}
                      value={form.message}
                      onChange={handleChange}
                      placeholder="Describe your project, goals, and timeline..."
                      className={`${inputClass} resize-none`}
                    />
                  </div>

                  <button
                    type="submit"
                    disabled={loading}
                    className="btn-primary w-full py-3.5 text-sm disabled:opacity-60 disabled:cursor-not-allowed justify-center"
                  >
                    {loading ? (
                      <span className="flex items-center justify-center gap-2">
                        <svg
                          className="animate-spin h-4 w-4"
                          viewBox="0 0 24 24"
                          fill="none"
                        >
                          <circle
                            className="opacity-25"
                            cx="12"
                            cy="12"
                            r="10"
                            stroke="currentColor"
                            strokeWidth="4"
                          />

                          <path
                            className="opacity-75"
                            fill="currentColor"
                            d="M4 12a8 8 0 018-8v4l3-3-3-3v4a8 8 0 100 16v-4l-3 3 3 3v-4a8 8 0 01-8-8z"
                          />
                        </svg>
                        Sending…
                      </span>
                    ) : (
                      <span className="flex items-center justify-center gap-2">
                        Send message
                        <Send size={14} strokeWidth={2} />
                      </span>
                    )}
                  </button>

                  <p className="text-[11px] text-slate-500 text-center">
                    We typically respond within 24 hours. No spam, ever.
                  </p>
                </form>
              )}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
