interface Skill {
  name: string;
  proficiency: number; // 1-5
  category: string;
}

const skills: Skill[] = [
  // Frontend
  { name: 'React', proficiency: 5, category: 'Frontend' },
  { name: 'TypeScript', proficiency: 5, category: 'Frontend' },
  { name: 'Tailwind CSS', proficiency: 5, category: 'Frontend' },
  { name: 'Next.js', proficiency: 4, category: 'Frontend' },
  { name: 'Vue.js', proficiency: 3, category: 'Frontend' },

  // Backend
  { name: 'Node.js', proficiency: 5, category: 'Backend' },
  { name: 'Express.js', proficiency: 5, category: 'Backend' },
  { name: 'PostgreSQL', proficiency: 5, category: 'Backend' },
  { name: 'MongoDB', proficiency: 4, category: 'Backend' },
  { name: 'GraphQL', proficiency: 4, category: 'Backend' },

  // DevOps & Tools
  { name: 'Docker', proficiency: 4, category: 'DevOps' },
  { name: 'AWS', proficiency: 4, category: 'DevOps' },
  { name: 'Git', proficiency: 5, category: 'DevOps' },
  { name: 'CI/CD', proficiency: 4, category: 'DevOps' },
  { name: 'Linux', proficiency: 4, category: 'DevOps' },

  // Other
  { name: 'Python', proficiency: 4, category: 'Other' },
  { name: 'REST APIs', proficiency: 5, category: 'Other' },
  { name: 'Testing', proficiency: 4, category: 'Other' },
  { name: 'Agile', proficiency: 4, category: 'Other' },
];

const categories = Array.from(new Set(skills.map((s) => s.category)));

const getProficiencyColor = (level: number) => {
  switch (level) {
    case 5:
      return 'bg-neon-green';
    case 4:
      return 'bg-green-500';
    case 3:
      return 'bg-green-400';
    default:
      return 'bg-gray-600';
  }
};

const getProficiencyLabel = (level: number) => {
  const labels = ['', 'Beginner', 'Intermediate', 'Advanced', 'Expert', 'Master'];
  return labels[level];
};

export default function Skills() {
  return (
    <section id="skills" className="py-20 px-4 bg-gray-950">
      <div className="max-w-6xl mx-auto">
        {/* Section Title */}
        <div className="mb-16">
          <h2 className="text-4xl md:text-5xl font-bold mb-4">Technical Skills</h2>
          <div className="w-16 h-1 bg-neon-green"></div>
        </div>

        {/* Skills by Category */}
        <div className="space-y-12">
          {categories.map((category) => {
            const categorySkills = skills.filter((s) => s.category === category);
            return (
              <div key={category}>
                <h3 className="text-2xl font-bold mb-6 text-neon-green">{category}</h3>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  {categorySkills.map((skill) => (
                    <div key={skill.name} className="space-y-2">
                      <div className="flex justify-between items-center">
                        <span className="font-medium text-white">{skill.name}</span>
                        <span className="text-xs text-slate-gray">
                          {getProficiencyLabel(skill.proficiency)}
                        </span>
                      </div>
                      <div className="w-full bg-gray-800 rounded-full h-2 overflow-hidden">
                        <div
                          className={`h-full ${getProficiencyColor(skill.proficiency)} transition-all duration-500`}
                          style={{ width: `${(skill.proficiency / 5) * 100}%` }}
                        ></div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            );
          })}
        </div>

        {/* Proficiency Legend */}
        <div className="mt-16 pt-12 border-t border-gray-800">
          <h4 className="text-lg font-bold mb-6">Proficiency Levels</h4>
          <div className="grid grid-cols-2 md:grid-cols-5 gap-4">
            {[1, 2, 3, 4, 5].map((level) => (
              <div key={level} className="flex items-center gap-3">
                <div className={`w-4 h-4 rounded-full ${getProficiencyColor(level)}`}></div>
                <span className="text-sm text-slate-gray">{getProficiencyLabel(level)}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
