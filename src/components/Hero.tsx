import { Github, Linkedin, Mail, ExternalLink } from 'lucide-react';

export default function Hero() {
  return (
    <section className="min-h-screen flex items-center justify-center px-4 py-20 bg-black">
      <div className="max-w-4xl mx-auto text-center">
        {/* Name */}
        <h1 className="text-6xl md:text-7xl font-bold mb-4 tracking-tight">
          Marcus Chen
        </h1>
        
        {/* Tagline with neon effect */}
        <p className="text-xl md:text-2xl mb-8 text-slate-gray">
          Full-Stack Developer | Open-Source Enthusiast | Technical Writer
        </p>

        {/* Tech Stack Icons */}
        <div className="flex flex-wrap justify-center gap-4 mb-12">
          <div className="flex items-center gap-2 px-4 py-2 bg-gray-900 rounded-lg border border-gray-800 hover:border-neon-green transition-colors">
            <span className="text-neon-green font-mono">React</span>
          </div>
          <div className="flex items-center gap-2 px-4 py-2 bg-gray-900 rounded-lg border border-gray-800 hover:border-neon-green transition-colors">
            <span className="text-neon-green font-mono">TypeScript</span>
          </div>
          <div className="flex items-center gap-2 px-4 py-2 bg-gray-900 rounded-lg border border-gray-800 hover:border-neon-green transition-colors">
            <span className="text-neon-green font-mono">Node.js</span>
          </div>
          <div className="flex items-center gap-2 px-4 py-2 bg-gray-900 rounded-lg border border-gray-800 hover:border-neon-green transition-colors">
            <span className="text-neon-green font-mono">PostgreSQL</span>
          </div>
          <div className="flex items-center gap-2 px-4 py-2 bg-gray-900 rounded-lg border border-gray-800 hover:border-neon-green transition-colors">
            <span className="text-neon-green font-mono">AWS</span>
          </div>
        </div>

        {/* CTA Buttons */}
        <div className="flex flex-col sm:flex-row gap-4 justify-center mb-12">
          <a
            href="#projects"
            className="px-8 py-3 bg-neon-green text-black font-bold rounded-lg hover:shadow-lg hover:shadow-neon-green transition-all duration-300 flex items-center justify-center gap-2"
          >
            View My Work
            <ExternalLink size={20} />
          </a>
          <a
            href="#contact"
            className="px-8 py-3 border-2 border-neon-green text-neon-green font-bold rounded-lg hover:bg-neon-green hover:text-black transition-all duration-300"
          >
            Get In Touch
          </a>
        </div>

        {/* Social Links */}
        <div className="flex justify-center gap-6">
          <a
            href="https://github.com"
            target="_blank"
            rel="noopener noreferrer"
            className="text-slate-gray hover:text-neon-green transition-colors"
            aria-label="GitHub"
          >
            <Github size={28} />
          </a>
          <a
            href="https://linkedin.com"
            target="_blank"
            rel="noopener noreferrer"
            className="text-slate-gray hover:text-neon-green transition-colors"
            aria-label="LinkedIn"
          >
            <Linkedin size={28} />
          </a>
          <a
            href="mailto:marcus@example.com"
            className="text-slate-gray hover:text-neon-green transition-colors"
            aria-label="Email"
          >
            <Mail size={28} />
          </a>
        </div>
      </div>
    </section>
  );
}
