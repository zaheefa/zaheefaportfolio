import { motion } from 'framer-motion';
import { useInView } from '../hooks/useInView';
import {
  TrendingUp, Palette, Code2, Calendar,
  Users, Search, Globe, BarChart2,
} from 'lucide-react';

const SKILLS = [
  {
    icon: TrendingUp,
    title: 'Digital Marketing',
    desc: 'SEO, social media strategy, email campaigns, and audience growth tactics.',
    color: 'from-cyan-400 to-blue-500',
    glow: 'group-hover:shadow-[0_0_30px_rgba(34,211,238,0.25)]',
    level: 78,
  },
  {
    icon: Palette,
    title: 'Graphic Design',
    desc: 'Visual content creation, brand identity, and creative layout design.',
    color: 'from-pink-400 to-rose-500',
    glow: 'group-hover:shadow-[0_0_30px_rgba(236,72,153,0.25)]',
    level: 72,
  },
  {
    icon: Code2,
    title: 'Web Development',
    desc: 'Building responsive interfaces with HTML, CSS, JavaScript and React.',
    color: 'from-blue-400 to-cyan-500',
    glow: 'group-hover:shadow-[0_0_30px_rgba(59,130,246,0.25)]',
    level: 65,
  },
  {
    icon: Calendar,
    title: 'Content Planning',
    desc: 'Editorial calendars, scheduling strategies, and content workflow management.',
    color: 'from-emerald-400 to-teal-500',
    glow: 'group-hover:shadow-[0_0_30px_rgba(52,211,153,0.25)]',
    level: 80,
  },
  {
    icon: Users,
    title: 'Communication',
    desc: 'Strong interpersonal skills, presentation, and stakeholder management.',
    color: 'from-amber-400 to-orange-500',
    glow: 'group-hover:shadow-[0_0_30px_rgba(251,191,36,0.25)]',
    level: 90,
  },
  {
    icon: Search,
    title: 'SEO & Analytics',
    desc: 'Keyword research, on-page optimization, and performance tracking.',
    color: 'from-violet-400 to-blue-500',
    glow: 'group-hover:shadow-[0_0_30px_rgba(139,92,246,0.25)]',
    level: 70,
  },
  {
    icon: Globe,
    title: 'Social Media',
    desc: 'Platform management, community building, and engagement strategies.',
    color: 'from-sky-400 to-blue-500',
    glow: 'group-hover:shadow-[0_0_30px_rgba(56,189,248,0.25)]',
    level: 82,
  },
  {
    icon: BarChart2,
    title: 'Data & Reporting',
    desc: 'Campaign performance analysis, metrics reporting, and insight extraction.',
    color: 'from-teal-400 to-cyan-500',
    glow: 'group-hover:shadow-[0_0_30px_rgba(45,212,191,0.25)]',
    level: 68,
  },
];

export default function Skills() {
  const { ref, inView } = useInView(0.1);

  return (
    <section id="skills" className="relative py-24 sm:py-32">
      <div className="absolute bottom-0 left-0 w-72 h-72 bg-cyan-500/10 rounded-full blur-[80px] pointer-events-none" />

      <div ref={ref} className="max-w-6xl mx-auto px-4 sm:px-6">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <span className="text-cyan-400 text-sm font-semibold tracking-widest uppercase mb-3 block">
            What I Do
          </span>
          <h2 className="text-4xl sm:text-5xl font-bold text-white">Skills & Expertise</h2>
          <p className="mt-4 text-white/50 max-w-xl mx-auto">
            A growing toolkit built through hands-on learning and real-world practice.
          </p>
        </motion.div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {SKILLS.map((skill, i) => (
            <motion.div
              key={skill.title}
              initial={{ opacity: 0, y: 40 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.5, delay: i * 0.07 }}
              className={`group relative cursor-default ${skill.glow} transition-all duration-300`}
            >
              <div className={`absolute -inset-0.5 bg-gradient-to-br ${skill.color} rounded-2xl blur-sm opacity-0 group-hover:opacity-30 transition-opacity duration-300`} />
              <div className="relative backdrop-blur-sm bg-white/5 border border-white/10 rounded-2xl p-6 h-full hover:border-white/20 transition-all duration-300 group-hover:-translate-y-1">
                <div className={`w-12 h-12 rounded-xl bg-gradient-to-br ${skill.color} bg-opacity-20 flex items-center justify-center mb-4 group-hover:scale-110 transition-transform duration-300`}>
                  <skill.icon size={22} className="text-white" />
                </div>
                <h3 className="font-bold text-white mb-2 text-base">{skill.title}</h3>
                <p className="text-white/50 text-sm leading-relaxed mb-4">{skill.desc}</p>

                <div className="mt-auto">
                  <div className="flex justify-between text-xs text-white/40 mb-1.5">
                    <span>Proficiency</span>
                    <span>{skill.level}%</span>
                  </div>
                  <div className="h-1.5 rounded-full bg-white/10 overflow-hidden">
                    <motion.div
                      className={`h-full rounded-full bg-gradient-to-r ${skill.color}`}
                      initial={{ width: 0 }}
                      animate={inView ? { width: `${skill.level}%` } : {}}
                      transition={{ duration: 1, delay: 0.5 + i * 0.06, ease: 'easeOut' }}
                    />
                  </div>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
