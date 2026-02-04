import { Github, ExternalLink } from 'lucide-react';

interface Project {
  id: number;
  title: string;
  description: string;
  tags: string[];
  liveUrl: string;
  repoUrl: string;
  image?: string;
}

const projects: Project[] = [
  {
    id: 1,
    title: 'E-Commerce Platform',
    description: 'Full-stack e-commerce solution with real-time inventory management, payment processing, and admin dashboard.',
    tags: ['React', 'Node.js', 'PostgreSQL', 'Stripe'],
    liveUrl: 'https://example.com',
    repoUrl: 'https://github.com/marcuschen/ecommerce',
  },
  {
    id: 2,
    title: 'Task Management App',
    description: 'Collaborative task management tool with real-time updates, team workspaces, and advanced filtering.',
    tags: ['React', 'Firebase', 'Tailwind CSS'],
    liveUrl: 'https://example.com',
    repoUrl: 'https://github.com/marcuschen/taskapp',
  },
  {
    id: 3,
    title: 'Analytics Dashboard',
    description: 'Data visualization dashboard with interactive charts, real-time metrics, and custom reporting.',
    tags: ['React', 'D3.js', 'Node.js', 'MongoDB'],
    liveUrl: 'https://example.com',
    repoUrl: 'https://github.com/marcuschen/analytics',
  },
  {
    id: 4,
    title: 'API Rate Limiter',
    description: 'Distributed rate limiting middleware with Redis backend, supporting multiple strategies.',
    tags: ['Node.js', 'Redis', 'TypeScript'],
    liveUrl: 'https://npm.js.org/package/rate-limiter',
    repoUrl: 'https://github.com/marcuschen/rate-limiter',
  },
  {
    id: 5,
    title: 'Social Media Feed',
    description: 'Real-time social media feed with infinite scroll, likes, comments, and user interactions.',
    tags: ['React', 'GraphQL', 'Node.js', 'PostgreSQL'],
    liveUrl: 'https://example.com',
    repoUrl: 'https://github.com/marcuschen/social-feed',
  },
  {
    id: 6,
    title: 'Machine Learning Pipeline',
    description: 'Automated ML pipeline for data processing, model training, and deployment with monitoring.',
    tags: ['Python', 'TensorFlow', 'Docker', 'AWS'],
    liveUrl: 'https://example.com',
    repoUrl: 'https://github.com/marcuschen/ml-pipeline',
  },
];

export default function Projects() {
  return (
    <section id="projects" className="py-20 px-4 bg-black">
      <div className="max-w-6xl mx-auto">
        {/* Section Title */}
        <div className="mb-16">
          <h2 className="text-4xl md:text-5xl font-bold mb-4">Featured Projects</h2>
          <div className="w-16 h-1 bg-neon-green"></div>
        </div>

        {/* Projects Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {projects.map((project) => (
            <div
              key={project.id}
              className="group bg-gray-900 rounded-lg border border-gray-800 p-6 hover:border-neon-green transition-all duration-300 hover:shadow-lg hover:shadow-neon-green/20"
            >
              {/* Project Header */}
              <h3 className="text-xl font-bold mb-3 group-hover:text-neon-green transition-colors">
                {project.title}
              </h3>

              {/* Description */}
              <p className="text-slate-gray text-sm mb-4 line-clamp-3">
                {project.description}
              </p>

              {/* Tags */}
              <div className="flex flex-wrap gap-2 mb-6">
                {project.tags.map((tag) => (
                  <span
                    key={tag}
                    className="px-3 py-1 bg-gray-800 text-neon-green text-xs rounded-full font-mono border border-gray-700 group-hover:border-neon-green transition-colors"
                  >
                    {tag}
                  </span>
                ))}
              </div>

              {/* Links */}
              <div className="flex gap-4 pt-4 border-t border-gray-800">
                <a
                  href={project.liveUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-2 text-slate-gray hover:text-neon-green transition-colors text-sm font-medium"
                >
                  <ExternalLink size={16} />
                  Live Demo
                </a>
                <a
                  href={project.repoUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-2 text-slate-gray hover:text-neon-green transition-colors text-sm font-medium"
                >
                  <Github size={16} />
                  Repository
                </a>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
