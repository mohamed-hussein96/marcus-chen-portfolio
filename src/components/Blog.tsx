import { Calendar, ArrowRight } from 'lucide-react';

interface BlogPost {
  id: number;
  title: string;
  excerpt: string;
  date: string;
  readTime: string;
  tags: string[];
  slug: string;
}

const posts: BlogPost[] = [
  {
    id: 1,
    title: 'Building Scalable APIs with Node.js and PostgreSQL',
    excerpt: 'Learn best practices for designing and implementing high-performance REST APIs that can handle millions of requests.',
    date: 'Jan 15, 2024',
    readTime: '8 min read',
    tags: ['Node.js', 'PostgreSQL', 'API Design'],
    slug: 'scalable-apis-nodejs',
  },
  {
    id: 2,
    title: 'React Performance Optimization Techniques',
    excerpt: 'Deep dive into React optimization strategies including memoization, code splitting, and lazy loading.',
    date: 'Jan 8, 2024',
    readTime: '12 min read',
    tags: ['React', 'Performance', 'JavaScript'],
    slug: 'react-optimization',
  },
  {
    id: 3,
    title: 'Docker for Full-Stack Development',
    excerpt: 'A comprehensive guide to containerizing your full-stack applications and setting up development environments.',
    date: 'Dec 28, 2023',
    readTime: '10 min read',
    tags: ['Docker', 'DevOps', 'Development'],
    slug: 'docker-fullstack',
  },
  {
    id: 4,
    title: 'TypeScript Advanced Types Explained',
    excerpt: 'Master advanced TypeScript concepts like generics, conditional types, and utility types for better type safety.',
    date: 'Dec 20, 2023',
    readTime: '15 min read',
    tags: ['TypeScript', 'Programming'],
    slug: 'typescript-advanced',
  },
  {
    id: 5,
    title: 'GraphQL vs REST: When to Use Each',
    excerpt: 'Comparing GraphQL and REST APIs, their trade-offs, and guidance on choosing the right approach for your project.',
    date: 'Dec 12, 2023',
    readTime: '9 min read',
    tags: ['GraphQL', 'REST', 'Architecture'],
    slug: 'graphql-vs-rest',
  },
  {
    id: 6,
    title: 'Open Source Contribution Guide',
    excerpt: 'Everything you need to know about contributing to open source projects and making your first pull request.',
    date: 'Dec 5, 2023',
    readTime: '7 min read',
    tags: ['Open Source', 'Git', 'Community'],
    slug: 'open-source-guide',
  },
];

export default function Blog() {
  return (
    <section id="blog" className="py-20 px-4 bg-black">
      <div className="max-w-6xl mx-auto">
        {/* Section Title */}
        <div className="mb-16">
          <h2 className="text-4xl md:text-5xl font-bold mb-4">Latest Articles</h2>
          <div className="w-16 h-1 bg-neon-green"></div>
        </div>

        {/* Blog Posts Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {posts.map((post) => (
            <article
              key={post.id}
              className="group bg-gray-900 rounded-lg border border-gray-800 p-6 hover:border-neon-green transition-all duration-300 hover:shadow-lg hover:shadow-neon-green/20 flex flex-col"
            >
              {/* Post Header */}
              <h3 className="text-xl font-bold mb-3 group-hover:text-neon-green transition-colors line-clamp-2">
                {post.title}
              </h3>

              {/* Meta Information */}
              <div className="flex items-center gap-4 text-sm text-slate-gray mb-4">
                <div className="flex items-center gap-1">
                  <Calendar size={16} />
                  {post.date}
                </div>
                <span>•</span>
                <span>{post.readTime}</span>
              </div>

              {/* Excerpt */}
              <p className="text-slate-gray text-sm mb-6 flex-grow line-clamp-3">
                {post.excerpt}
              </p>

              {/* Tags */}
              <div className="flex flex-wrap gap-2 mb-6">
                {post.tags.map((tag) => (
                  <span
                    key={tag}
                    className="px-3 py-1 bg-gray-800 text-neon-green text-xs rounded-full font-mono border border-gray-700 group-hover:border-neon-green transition-colors"
                  >
                    {tag}
                  </span>
                ))}
              </div>

              {/* Read More Link */}
              <a
                href={`/blog/${post.slug}`}
                className="inline-flex items-center gap-2 text-neon-green font-medium hover:gap-3 transition-all"
              >
                Read Article
                <ArrowRight size={18} />
              </a>
            </article>
          ))}
        </div>

        {/* View All Button */}
        <div className="mt-12 text-center">
          <a
            href="/blog"
            className="inline-flex items-center gap-2 px-8 py-3 border-2 border-neon-green text-neon-green font-bold rounded-lg hover:bg-neon-green hover:text-black transition-all duration-300"
          >
            View All Articles
            <ArrowRight size={20} />
          </a>
        </div>
      </div>
    </section>
  );
}
