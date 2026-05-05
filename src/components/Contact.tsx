import { useState } from 'react';
import { motion } from 'framer-motion';
import { useInView } from '../hooks/useInView';
import { Mail, Phone, MapPin, Send, CheckCircle } from 'lucide-react';

interface FormState {
  name: string;
  email: string;
  subject: string;
  message: string;
}

interface Errors {
  name?: string;
  email?: string;
  subject?: string;
  message?: string;
}

function validate(form: FormState): Errors {
  const errors: Errors = {};
  if (!form.name.trim()) errors.name = 'Name is required';
  if (!form.email.trim()) errors.email = 'Email is required';
  else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email)) errors.email = 'Invalid email address';
  if (!form.subject.trim()) errors.subject = 'Subject is required';
  if (!form.message.trim()) errors.message = 'Message is required';
  else if (form.message.trim().length < 20) errors.message = 'Message must be at least 20 characters';
  return errors;
}

const CONTACT_INFO = [
  { icon: Mail, label: 'Email', value: 'zaheefa@example.com', href: 'mailto:zaheefa@example.com' },
  { icon: Phone, label: 'Phone', value: '+1 (555) 000-0000', href: 'tel:+15550000000' },
  { icon: MapPin, label: 'Location', value: 'Available Worldwide', href: '#' },
];

export default function Contact() {
  const { ref, inView } = useInView(0.1);
  const [form, setForm] = useState<FormState>({ name: '', email: '', subject: '', message: '' });
  const [errors, setErrors] = useState<Errors>({});
  const [submitted, setSubmitted] = useState(false);
  const [loading, setLoading] = useState(false);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));
    if (errors[name as keyof Errors]) {
      setErrors((prev) => ({ ...prev, [name]: undefined }));
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    const errs = validate(form);
    if (Object.keys(errs).length > 0) {
      setErrors(errs);
      return;
    }
    setLoading(true);
    await new Promise((res) => setTimeout(res, 1200));
    setLoading(false);
    setSubmitted(true);
  };

  return (
    <section id="contact" className="relative py-24 sm:py-32">
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-96 h-96 bg-blue-500/10 rounded-full blur-[100px] pointer-events-none" />

      <div ref={ref} className="max-w-6xl mx-auto px-4 sm:px-6">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <span className="text-cyan-400 text-sm font-semibold tracking-widest uppercase mb-3 block">
            Get In Touch
          </span>
          <h2 className="text-4xl sm:text-5xl font-bold text-white">Contact Me</h2>
          <p className="mt-4 text-white/50 max-w-xl mx-auto">
            Have a project in mind or just want to connect? I'd love to hear from you.
          </p>
        </motion.div>

        <div className="grid lg:grid-cols-5 gap-10">
          {/* Contact info */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            animate={inView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="lg:col-span-2 flex flex-col gap-5"
          >
            {CONTACT_INFO.map((item, i) => (
              <motion.a
                key={item.label}
                href={item.href}
                initial={{ opacity: 0, y: 20 }}
                animate={inView ? { opacity: 1, y: 0 } : {}}
                transition={{ duration: 0.5, delay: 0.3 + i * 0.1 }}
                className="group flex items-center gap-4 p-5 rounded-2xl backdrop-blur-sm bg-white/5 border border-white/10 hover:border-cyan-400/30 hover:bg-white/8 transition-all duration-300"
              >
                <div className="w-11 h-11 rounded-xl bg-gradient-to-br from-cyan-400/20 to-blue-600/20 flex items-center justify-center group-hover:scale-110 transition-transform duration-300 flex-shrink-0">
                  <item.icon size={18} className="text-cyan-400" />
                </div>
                <div>
                  <p className="text-white/40 text-xs uppercase tracking-wider mb-0.5">{item.label}</p>
                  <p className="text-white font-medium text-sm">{item.value}</p>
                </div>
              </motion.a>
            ))}

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.5, delay: 0.6 }}
              className="p-5 rounded-2xl backdrop-blur-sm bg-gradient-to-br from-cyan-500/10 to-blue-600/10 border border-cyan-400/20 mt-2"
            >
              <p className="text-white/70 text-sm leading-relaxed">
                I'm currently open to freelance projects, internships, and full-time opportunities.
                Let's build something great together!
              </p>
            </motion.div>
          </motion.div>

          {/* Form */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            animate={inView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.6, delay: 0.3 }}
            className="lg:col-span-3"
          >
            <div className="relative">
              <div className="absolute -inset-0.5 bg-gradient-to-r from-cyan-500/20 to-blue-500/20 rounded-2xl blur-sm" />
              <div className="relative backdrop-blur-sm bg-white/5 border border-white/10 rounded-2xl p-8">
                {submitted ? (
                  <motion.div
                    initial={{ opacity: 0, scale: 0.9 }}
                    animate={{ opacity: 1, scale: 1 }}
                    className="flex flex-col items-center justify-center py-10 text-center"
                  >
                    <div className="w-16 h-16 rounded-full bg-emerald-400/15 flex items-center justify-center mb-4">
                      <CheckCircle size={32} className="text-emerald-400" />
                    </div>
                    <h3 className="text-xl font-bold text-white mb-2">Message Sent!</h3>
                    <p className="text-white/55">Thanks for reaching out. I'll get back to you soon.</p>
                    <button
                      onClick={() => { setSubmitted(false); setForm({ name: '', email: '', subject: '', message: '' }); }}
                      className="mt-6 px-6 py-2.5 rounded-lg text-sm font-semibold bg-white/5 text-white/70 border border-white/10 hover:bg-white/10 hover:text-white transition-all duration-200"
                    >
                      Send Another
                    </button>
                  </motion.div>
                ) : (
                  <form onSubmit={handleSubmit} className="flex flex-col gap-5" noValidate>
                    <div className="grid sm:grid-cols-2 gap-5">
                      <div>
                        <label className="block text-white/60 text-sm mb-2">Your Name</label>
                        <input
                          type="text"
                          name="name"
                          value={form.name}
                          onChange={handleChange}
                          placeholder="Zaheefa"
                          className={`w-full px-4 py-3 rounded-xl bg-white/5 border text-white placeholder:text-white/25 text-sm outline-none transition-all duration-200 focus:bg-white/8 focus:border-cyan-400/50 focus:shadow-[0_0_0_3px_rgba(34,211,238,0.08)] ${errors.name ? 'border-red-400/60' : 'border-white/10'}`}
                        />
                        {errors.name && <p className="mt-1.5 text-red-400 text-xs">{errors.name}</p>}
                      </div>
                      <div>
                        <label className="block text-white/60 text-sm mb-2">Email Address</label>
                        <input
                          type="email"
                          name="email"
                          value={form.email}
                          onChange={handleChange}
                          placeholder="you@example.com"
                          className={`w-full px-4 py-3 rounded-xl bg-white/5 border text-white placeholder:text-white/25 text-sm outline-none transition-all duration-200 focus:bg-white/8 focus:border-cyan-400/50 focus:shadow-[0_0_0_3px_rgba(34,211,238,0.08)] ${errors.email ? 'border-red-400/60' : 'border-white/10'}`}
                        />
                        {errors.email && <p className="mt-1.5 text-red-400 text-xs">{errors.email}</p>}
                      </div>
                    </div>

                    <div>
                      <label className="block text-white/60 text-sm mb-2">Subject</label>
                      <input
                        type="text"
                        name="subject"
                        value={form.subject}
                        onChange={handleChange}
                        placeholder="Let's work together"
                        className={`w-full px-4 py-3 rounded-xl bg-white/5 border text-white placeholder:text-white/25 text-sm outline-none transition-all duration-200 focus:bg-white/8 focus:border-cyan-400/50 focus:shadow-[0_0_0_3px_rgba(34,211,238,0.08)] ${errors.subject ? 'border-red-400/60' : 'border-white/10'}`}
                      />
                      {errors.subject && <p className="mt-1.5 text-red-400 text-xs">{errors.subject}</p>}
                    </div>

                    <div>
                      <label className="block text-white/60 text-sm mb-2">Message</label>
                      <textarea
                        name="message"
                        value={form.message}
                        onChange={handleChange}
                        rows={5}
                        placeholder="Tell me about your project or opportunity..."
                        className={`w-full px-4 py-3 rounded-xl bg-white/5 border text-white placeholder:text-white/25 text-sm outline-none transition-all duration-200 focus:bg-white/8 focus:border-cyan-400/50 focus:shadow-[0_0_0_3px_rgba(34,211,238,0.08)] resize-none ${errors.message ? 'border-red-400/60' : 'border-white/10'}`}
                      />
                      {errors.message && <p className="mt-1.5 text-red-400 text-xs">{errors.message}</p>}
                    </div>

                    <button
                      type="submit"
                      disabled={loading}
                      className="group relative flex items-center justify-center gap-3 py-3.5 rounded-xl font-semibold text-white overflow-hidden disabled:opacity-70 disabled:cursor-not-allowed"
                    >
                      <span className="absolute inset-0 bg-gradient-to-r from-cyan-500 to-blue-600 transition-all duration-300 group-hover:scale-105" />
                      <span className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-300 bg-gradient-to-r from-cyan-400 to-blue-500 blur-sm" />
                      <span className="relative z-10 flex items-center gap-2">
                        {loading ? (
                          <>
                            <div className="w-4 h-4 border-2 border-white/40 border-t-white rounded-full animate-spin" />
                            Sending...
                          </>
                        ) : (
                          <>
                            <Send size={16} />
                            Send Message
                          </>
                        )}
                      </span>
                    </button>
                  </form>
                )}
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
