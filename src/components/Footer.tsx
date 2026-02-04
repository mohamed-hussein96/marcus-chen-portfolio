import { Github, Linkedin, Twitter, Mail } from 'lucide-react';

export default function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-black border-t border-gray-800 py-12 px-4">
      <div className="max-w-6xl mx-auto">
        {/* Footer Content */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-8">
          {/* Brand */}
          <div>
            <h3 className="text-2xl font-bold mb-2">Marcus Chen</h3>
            <p className="text-slate-gray">Full-Stack Developer & Open Source Enthusiast</p>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="font-bold mb-4 text-neon-green">Quick Links</h4>
            <ul className="space-y-2">
              <li>
                <a href="#projects" className="text-slate-gray hover:text-neon-green transition-colors">
                  Projects
                </a>
              </li>
              <li>
                <a href="#skills" className="text-slate-gray hover:text-neon-green transition-colors">
                  Skills
                </a>
              </li>
              <li>
                <a href="#blog" className="text-slate-gray hover:text-neon-green transition-colors">
                  Blog
                </a>
              </li>
              <li>
                <a href="#contact" className="text-slate-gray hover:text-neon-green transition-colors">
                  Contact
                </a>
              </li>
            </ul>
          </div>

          {/* Social Links */}
          <div>
            <h4 className="font-bold mb-4 text-neon-green">Connect</h4>
            <div className="flex gap-4">
              <a
                href="https://github.com"
                target="_blank"
                rel="noopener noreferrer"
                className="w-10 h-10 bg-gray-900 rounded-lg flex items-center justify-center text-slate-gray hover:text-neon-green hover:border-neon-green border border-gray-800 transition-colors"
                aria-label="GitHub"
              >
                <Github size={20} />
              </a>
              <a
                href="https://linkedin.com"
                target="_blank"
                rel="noopener noreferrer"
                className="w-10 h-10 bg-gray-900 rounded-lg flex items-center justify-center text-slate-gray hover:text-neon-green hover:border-neon-green border border-gray-800 transition-colors"
                aria-label="LinkedIn"
              >
                <Linkedin size={20} />
              </a>
              <a
                href="https://twitter.com"
                target="_blank"
                rel="noopener noreferrer"
                className="w-10 h-10 bg-gray-900 rounded-lg flex items-center justify-center text-slate-gray hover:text-neon-green hover:border-neon-green border border-gray-800 transition-colors"
                aria-label="Twitter"
              >
                <Twitter size={20} />
              </a>
              <a
                href="mailto:marcus@example.com"
                className="w-10 h-10 bg-gray-900 rounded-lg flex items-center justify-center text-slate-gray hover:text-neon-green hover:border-neon-green border border-gray-800 transition-colors"
                aria-label="Email"
              >
                <Mail size={20} />
              </a>
            </div>
          </div>
        </div>

        {/* Divider */}
        <div className="border-t border-gray-800 pt-8">
          {/* Bottom Text */}
          <div className="flex flex-col md:flex-row justify-between items-center text-slate-gray text-sm">
            <p>&copy; {currentYear} Marcus Chen. All rights reserved.</p>
            <div className="flex gap-6 mt-4 md:mt-0">
              <a href="/privacy" className="hover:text-neon-green transition-colors">
                Privacy Policy
              </a>
              <a href="/terms" className="hover:text-neon-green transition-colors">
                Terms of Service
              </a>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}
