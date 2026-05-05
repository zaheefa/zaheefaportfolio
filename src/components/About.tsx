import { motion } from 'framer-motion';
import { useInView } from '../hooks/useInView';
import { Target, BookOpen, Rocket, Award } from 'lucide-react';

const HIGHLIGHTS = [
  { icon: Target, label: 'Focused', desc: 'Goal-oriented approach to every task' },
  { icon: BookOpen, label: 'Learning', desc: 'Advanced digital marketing & web dev' },
  { icon: Rocket, label: 'Growing', desc: 'Consistency and execution every day' },
  { icon: Award, label: 'Experienced', desc: '6 months professional work experience' },
];

export default function About() {
  const { ref, inView } = useInView(0.15);

  return (
    <section id="about" className="relative py-24 sm:py-32">
      <div className="absolute top-0 right-0 w-72 h-72 bg-pink-500/10 rounded-full blur-[80px] pointer-events-none" />

      <div ref={ref} className="max-w-6xl mx-auto px-4 sm:px-6">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <span className="text-cyan-400 text-sm font-semibold tracking-widest uppercase mb-3 block">
            Who I Am
          </span>
          <h2 className="text-4xl sm:text-5xl font-bold text-white">About Me</h2>
        </motion.div>

        <div className="grid lg:grid-cols-2 gap-12 items-center">
          <motion.div
            initial={{ opacity: 0, x: -40 }}
            animate={inView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.7, delay: 0.2 }}
          >
            <div className="relative">
              <div className="absolute -inset-1 bg-gradient-to-r from-cyan-500/20 to-blue-500/20 rounded-2xl blur-sm" />
              <div className="relative backdrop-blur-sm bg-white/5 border border-white/10 rounded-2xl p-8">
                <p className="text-white/70 leading-loose text-base mb-5">
                  I'm a motivated and disciplined individual with a passion for digital marketing and
                  web development. I believe in the power of consistency, focused execution, and
                  continuous learning as the foundation for long-term growth.
                </p>
                <p className="text-white/70 leading-loose text-base mb-5">
                  Currently advancing my skills in digital marketing strategies, I bring a creative
                  mindset and analytical thinking to everything I work on. My background as an Office
                  Assistant has given me strong communication skills and the ability to work effectively
                  in team environments.
                </p>
                <p className="text-white/70 leading-loose text-base">
                  I'm on a journey to build a career at the intersection of creativity and technology —
                  where great marketing meets great design and development.
                </p>

                <div className="mt-8 flex flex-wrap gap-2">
                  {['Digital Marketing', 'Graphic Design', 'React', 'Tailwind CSS', 'Content Strategy'].map((tag) => (
                    <span
                      key={tag}
                      className="px-3 py-1 rounded-full text-xs font-medium bg-cyan-400/10 text-cyan-400 border border-cyan-400/20"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          </motion.div>

          <div className="grid grid-cols-2 gap-4">
            {HIGHLIGHTS.map((item, i) => (
              <motion.div
                key={item.label}
                initial={{ opacity: 0, y: 30 }}
                animate={inView ? { opacity: 1, y: 0 } : {}}
                transition={{ duration: 0.5, delay: 0.3 + i * 0.1 }}
                className="group relative"
              >
                <div className="absolute -inset-0.5 bg-gradient-to-br from-cyan-500/20 to-blue-500/20 rounded-xl blur-sm opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                <div className="relative backdrop-blur-sm bg-white/5 border border-white/10 rounded-xl p-6 hover:border-cyan-400/30 transition-all duration-300 h-full">
                  <div className="w-10 h-10 rounded-lg bg-gradient-to-br from-cyan-400/20 to-blue-600/20 flex items-center justify-center mb-4">
                    <item.icon size={20} className="text-cyan-400" />
                  </div>
                  <h3 className="font-bold text-white mb-1">{item.label}</h3>
                  <p className="text-white/50 text-sm leading-relaxed">{item.desc}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
