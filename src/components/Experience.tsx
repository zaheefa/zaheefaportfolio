import { motion } from 'framer-motion';
import { useInView } from '../hooks/useInView';
import { Briefcase, Calendar, MapPin, CheckCircle2 } from 'lucide-react';

const RESPONSIBILITIES = [
  'Managed day-to-day administrative tasks and office operations',
  'Coordinated communication between departments and external clients',
  'Maintained accurate records, filing systems, and documentation',
  'Assisted in scheduling meetings, preparing reports, and data entry',
  'Supported team members with correspondence and project coordination',
  'Demonstrated reliability and professionalism in a corporate environment',
];

export default function Experience() {
  const { ref, inView } = useInView(0.15);

  return (
    <section id="experience" className="relative py-24 sm:py-32">
      <div className="absolute top-1/2 right-0 w-80 h-80 bg-blue-500/10 rounded-full blur-[80px] pointer-events-none" />

      <div ref={ref} className="max-w-4xl mx-auto px-4 sm:px-6">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <span className="text-cyan-400 text-sm font-semibold tracking-widest uppercase mb-3 block">
            Work History
          </span>
          <h2 className="text-4xl sm:text-5xl font-bold text-white">Experience</h2>
        </motion.div>

        <div className="relative">
          {/* Timeline line */}
          <div className="absolute left-4 sm:left-8 top-0 bottom-0 w-px bg-gradient-to-b from-cyan-400/40 via-blue-500/20 to-transparent" />

          <motion.div
            initial={{ opacity: 0, x: -30 }}
            animate={inView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.7, delay: 0.2 }}
            className="relative pl-12 sm:pl-20"
          >
            {/* Timeline dot */}
            <div className="absolute left-2.5 sm:left-6 top-6 w-4 h-4 rounded-full bg-gradient-to-br from-cyan-400 to-blue-500 shadow-[0_0_12px_rgba(34,211,238,0.6)]" />

            <div className="relative group">
              <div className="absolute -inset-0.5 bg-gradient-to-r from-cyan-500/20 to-blue-500/20 rounded-2xl blur-sm opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
              <div className="relative backdrop-blur-sm bg-white/5 border border-white/10 rounded-2xl p-8 hover:border-white/20 transition-all duration-300">
                <div className="flex flex-col sm:flex-row sm:items-start sm:justify-between gap-4 mb-6">
                  <div>
                    <div className="flex items-center gap-3 mb-2">
                      <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-cyan-400/20 to-blue-600/20 flex items-center justify-center">
                        <Briefcase size={18} className="text-cyan-400" />
                      </div>
                      <div>
                        <h3 className="text-xl font-bold text-white">Office Assistant</h3>
                        <p className="text-cyan-400 font-semibold text-sm">RCS PVRT LTD CO.</p>
                      </div>
                    </div>
                  </div>
                  <div className="flex flex-col gap-2">
                    <div className="flex items-center gap-2 text-white/50 text-sm">
                      <Calendar size={13} />
                      <span>6 Months</span>
                    </div>
                    <div className="flex items-center gap-2 text-white/50 text-sm">
                      <MapPin size={13} />
                      <span>On-site</span>
                    </div>
                    <span className="self-start px-2.5 py-1 rounded-full text-xs font-medium bg-emerald-400/10 text-emerald-400 border border-emerald-400/20">
                      Full Time
                    </span>
                  </div>
                </div>

                <p className="text-white/60 leading-relaxed mb-6">
                  Served as a key administrative support member, handling a wide range of
                  office operations and ensuring smooth day-to-day business activities within
                  a professional corporate setting.
                </p>

                <h4 className="text-white/80 font-semibold text-sm uppercase tracking-wider mb-4">
                  Key Responsibilities
                </h4>
                <ul className="grid sm:grid-cols-2 gap-2.5">
                  {RESPONSIBILITIES.map((item, i) => (
                    <motion.li
                      key={i}
                      initial={{ opacity: 0, x: -15 }}
                      animate={inView ? { opacity: 1, x: 0 } : {}}
                      transition={{ duration: 0.4, delay: 0.5 + i * 0.07 }}
                      className="flex items-start gap-2.5 text-sm text-white/60"
                    >
                      <CheckCircle2 size={14} className="text-cyan-400 mt-0.5 flex-shrink-0" />
                      {item}
                    </motion.li>
                  ))}
                </ul>

                <div className="mt-6 flex flex-wrap gap-2">
                  {['Office Management', 'Communication', 'Data Entry', 'Scheduling', 'Teamwork'].map((tag) => (
                    <span
                      key={tag}
                      className="px-3 py-1 rounded-full text-xs font-medium bg-white/5 text-white/50 border border-white/10"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
