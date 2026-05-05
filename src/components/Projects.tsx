import { motion } from 'framer-motion';
import { useInView } from '../hooks/useInView';
import { ExternalLink, Github, Sparkles } from 'lucide-react';

const PROJECTS = [
  {
    title: 'Digital Marketing Dashboard',
    desc: 'A comprehensive analytics dashboard for tracking social media performance, campaign metrics, and audience insights in real time.',
    tags: ['React', 'Tailwind CSS', 'Chart.js', 'SEO'],
    image: 'https://images.pexels.com/photos/265087/pexels-photo-265087.jpeg?auto=compress&cs=tinysrgb&w=800',
    gradient: 'from-cyan-500/20 to-blue-600/20',
    border: 'hover:border-cyan-400/30',
  },
  {
    title: 'Brand Identity Design',
    desc: 'A complete brand identity system including logo design, color palette, typography guidelines, and marketing collateral.',
    tags: ['Graphic Design', 'Branding', 'Typography', 'Figma'],
    image: 'https://images.pexels.com/photos/196645/pexels-photo-196645.jpeg?auto=compress&cs=tinysrgb&w=800',
    gradient: 'from-pink-500/20 to-rose-600/20',
    border: 'hover:border-pink-400/30',
  },
  {
    title: 'Content Strategy Plan',
    desc: 'A data-driven content calendar and strategy framework for growing an e-commerce brand\'s social media presence.',
    tags: ['Content Strategy', 'Social Media', 'Analytics', 'Planning'],
    image: 'https://images.pexels.com/photos/905163/pexels-photo-905163.jpeg?auto=compress&cs=tinysrgb&w=800',
    gradient: 'from-emerald-500/20 to-teal-600/20',
    border: 'hover:border-emerald-400/30',
  },
  {
    title: 'Portfolio Website',
    desc: 'A modern, animated personal portfolio built with React and Framer Motion to showcase skills and experience.',
    tags: ['React', 'Framer Motion', 'Tailwind', 'TypeScript'],
    image: 'https://images.pexels.com/photos/1779487/pexels-photo-1779487.jpeg?auto=compress&cs=tinysrgb&w=800',
    gradient: 'from-blue-500/20 to-sky-600/20',
    border: 'hover:border-blue-400/30',
  },
  {
    title: 'Social Media Campaign',
    desc: 'End-to-end social media campaign including creative assets, copy, scheduling, and performance tracking.',
    tags: ['Social Media', 'Copywriting', 'Design', 'Analytics'],
    image: 'https://images.pexels.com/photos/607812/pexels-photo-607812.jpeg?auto=compress&cs=tinysrgb&w=800',
    gradient: 'from-amber-500/20 to-orange-600/20',
    border: 'hover:border-amber-400/30',
  },
  {
    title: 'E-Commerce Landing Page',
    desc: 'A high-converting product landing page with compelling copy, visual hierarchy, and optimized call-to-actions.',
    tags: ['HTML', 'CSS', 'JavaScript', 'Conversion'],
    image: 'https://images.pexels.com/photos/230544/pexels-photo-230544.jpeg?auto=compress&cs=tinysrgb&w=800',
    gradient: 'from-violet-500/20 to-blue-600/20',
    border: 'hover:border-violet-400/30',
  },
];

export default function Projects() {
  const { ref, inView } = useInView(0.05);

  return (
    <section id="projects" className="relative py-24 sm:py-32">
      <div className="absolute top-1/3 left-0 w-72 h-72 bg-pink-500/10 rounded-full blur-[80px] pointer-events-none" />
      <div className="absolute bottom-0 right-0 w-80 h-80 bg-cyan-500/8 rounded-full blur-[100px] pointer-events-none" />

      <div ref={ref} className="max-w-6xl mx-auto px-4 sm:px-6">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <span className="text-cyan-400 text-sm font-semibold tracking-widest uppercase mb-3 block">
            My Work
          </span>
          <h2 className="text-4xl sm:text-5xl font-bold text-white">Projects</h2>
          <p className="mt-4 text-white/50 max-w-xl mx-auto">
            A collection of projects showcasing my skills across marketing, design, and development.
          </p>
        </motion.div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {PROJECTS.map((project, i) => (
            <motion.div
              key={project.title}
              initial={{ opacity: 0, y: 40 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.5, delay: i * 0.08 }}
              className={`group relative backdrop-blur-sm bg-white/5 border border-white/10 ${project.border} rounded-2xl overflow-hidden hover:-translate-y-2 transition-all duration-400`}
            >
              <div className="relative h-48 overflow-hidden">
                <img
                  src={project.image}
                  alt={project.title}
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                />
                <div className={`absolute inset-0 bg-gradient-to-t ${project.gradient} via-transparent`} />
                <div className="absolute inset-0 bg-gradient-to-t from-gray-950/80 to-transparent" />
                <div className="absolute top-3 right-3 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                  <div className="flex items-center gap-1 px-2 py-1 rounded-full bg-black/60 backdrop-blur-sm text-xs text-white/80">
                    <Sparkles size={10} />
                    Project
                  </div>
                </div>
              </div>

              <div className="p-6">
                <h3 className="font-bold text-white text-lg mb-2 group-hover:text-cyan-300 transition-colors duration-300">
                  {project.title}
                </h3>
                <p className="text-white/55 text-sm leading-relaxed mb-4">{project.desc}</p>

                <div className="flex flex-wrap gap-1.5 mb-5">
                  {project.tags.map((tag) => (
                    <span
                      key={tag}
                      className="px-2 py-0.5 rounded-md text-xs font-medium bg-white/5 text-white/50 border border-white/10"
                    >
                      {tag}
                    </span>
                  ))}
                </div>

                <div className="flex gap-3">
                  <button className="flex-1 flex items-center justify-center gap-2 py-2 rounded-lg text-sm font-semibold bg-gradient-to-r from-cyan-500/20 to-blue-600/20 text-cyan-400 border border-cyan-400/20 hover:from-cyan-500/30 hover:to-blue-600/30 hover:border-cyan-400/40 hover:shadow-[0_0_15px_rgba(34,211,238,0.2)] transition-all duration-200">
                    <ExternalLink size={13} />
                    Live Demo
                  </button>
                  <button className="flex-1 flex items-center justify-center gap-2 py-2 rounded-lg text-sm font-semibold bg-white/5 text-white/60 border border-white/10 hover:bg-white/10 hover:text-white hover:border-white/20 transition-all duration-200">
                    <Github size={13} />
                    GitHub
                  </button>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
