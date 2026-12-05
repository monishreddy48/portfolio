import React, { useState } from 'react';
import { 
  Layers, 
  Code2, 
  Globe, 
  Database, 
  Brain, 
  Wrench, 
  Search
} from 'lucide-react';
import { PORTFOLIO_DATA } from '../data/portfolioData';

export const Skills: React.FC = () => {
  const { skills } = PORTFOLIO_DATA;
  const [activeCategory, setActiveCategory] = useState<string>('All');
  const [searchQuery, setSearchQuery] = useState<string>('');

  const categoryIcons: Record<string, React.ElementType> = {
    'Programming Languages': Code2,
    'Web Development': Globe,
    'Databases': Database,
    'AI & Machine Learning': Brain,
    'Tools & Frameworks': Wrench,
  };

  const categories = ['All', ...skills.map(c => c.title)];

  const filteredCategories = skills.filter(cat => {
    if (activeCategory !== 'All' && cat.title !== activeCategory) {
      return false;
    }
    return true;
  }).map(cat => {
    const matchingSkills = cat.skills.filter(s => 
      s.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      s.description.toLowerCase().includes(searchQuery.toLowerCase())
    );
    return { ...cat, skills: matchingSkills };
  }).filter(cat => cat.skills.length > 0);

  return (
    <section id="skills" className="py-24 sm:py-32 bg-[#FAF8F5] border-t border-[#E5E0D5] relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-8">
        
        {/* Section Header */}
        <div className="max-w-2xl mb-12 text-left">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white border border-[#E4DFD5] text-[11px] font-mono uppercase tracking-wider text-zinc-600 mb-4">
            <Layers className="w-3.5 h-3.5 text-[#F59E0B]" />
            <span>03 &bull; Technical Competencies</span>
          </div>
          <h2 className="font-serif text-3xl sm:text-4xl md:text-5xl font-bold text-[#18181B] tracking-tight">
            Tools, languages &amp; frameworks I work with.
          </h2>
          <p className="mt-4 text-sm sm:text-base text-zinc-600">
            A practical toolkit cultivated through coursework, hands-on software development, and AI engineering experiments.
          </p>
        </div>

        {/* Filter Controls and Search Bar */}
        <div className="flex flex-col md:flex-row items-stretch md:items-center justify-between gap-4 mb-10 pb-6 border-b border-[#E5E0D5]">
          
          {/* Category Tabs */}
          <div className="flex flex-wrap items-center gap-2">
            {categories.map((catName) => (
              <button
                key={catName}
                onClick={() => setActiveCategory(catName)}
                className={`px-4 py-2 rounded-full text-xs font-semibold tracking-wide transition-all ${
                  activeCategory === catName
                    ? 'bg-[#18181B] text-white shadow-sm'
                    : 'bg-white border border-[#E4DFD5] text-zinc-600 hover:text-zinc-950 hover:border-zinc-400'
                }`}
              >
                {catName}
              </button>
            ))}
          </div>

          {/* Quick Search */}
          <div className="relative w-full md:w-64">
            <Search className="w-4 h-4 text-zinc-400 absolute left-3 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              placeholder="Search skill (e.g. Python, OpenCV)..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full pl-9 pr-4 py-2 text-xs rounded-full bg-white border border-[#E4DFD5] focus:outline-none focus:border-[#F59E0B] focus:ring-1 focus:ring-[#F59E0B] text-zinc-800 placeholder:text-zinc-400 shadow-2xs"
            />
          </div>

        </div>

        {/* Categorized Skills Grid */}
        <div className="space-y-10">
          {filteredCategories.map((category) => {
            const IconComp = categoryIcons[category.title] || Code2;
            return (
              <div key={category.title} className="text-left">
                {/* Category Header */}
                <div className="flex items-center gap-3 mb-4">
                  <div className="w-8 h-8 rounded-lg bg-white border border-[#E5E0D5] flex items-center justify-center text-[#F59E0B]">
                    <IconComp className="w-4 h-4" />
                  </div>
                  <div>
                    <h3 className="font-serif text-lg font-bold text-zinc-900">
                      {category.title}
                    </h3>
                    <p className="text-xs text-zinc-500 font-sans">
                      {category.description}
                    </p>
                  </div>
                </div>

                {/* Skills Cards Grid */}
                <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-3.5">
                  {category.skills.map((skill) => (
                    <div
                      key={skill.name}
                      className="p-4 rounded-2xl bg-white border border-[#E5E0D5] hover:border-[#F59E0B]/60 hover:shadow-md transition-all group relative flex flex-col justify-between"
                    >
                      <div>
                        <div className="flex items-center justify-between mb-2">
                          <span className="font-serif text-sm font-bold text-zinc-900 group-hover:text-[#F59E0B] transition-colors">
                            {skill.name}
                          </span>
                          <span className="w-1.5 h-1.5 rounded-full bg-zinc-300 group-hover:bg-[#F59E0B] transition-colors" />
                        </div>
                        <p className="text-[11px] text-zinc-500 leading-relaxed font-sans">
                          {skill.description}
                        </p>
                      </div>

                      <div className="mt-3 pt-2.5 border-t border-zinc-100 flex items-center justify-between text-[10px] font-mono text-zinc-400">
                        <span>Hands-on Application</span>
                        <span className="text-[#F59E0B] font-semibold">Active</span>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            );
          })}

          {filteredCategories.length === 0 && (
            <div className="py-12 text-center text-zinc-500 bg-white rounded-2xl border border-[#E5E0D5]">
              <p className="text-sm font-medium">No skills found matching "{searchQuery}".</p>
              <button 
                onClick={() => { setSearchQuery(''); setActiveCategory('All'); }}
                className="mt-2 text-xs text-[#F59E0B] font-semibold underline underline-offset-4"
              >
                Reset filters
              </button>
            </div>
          )}
        </div>

        {/* Ethical Transparency Note */}
        <div className="mt-12 p-4 rounded-xl bg-white/70 border border-[#E5E0D5] max-w-xl text-left">
          <p className="text-xs text-zinc-500">
            <strong className="text-zinc-800">Transparency statement:</strong> Skill cards represent active coursework, personal implementation repositories, and ongoing student projects without inflated percentage meters or unsubstantiated seniority claims.
          </p>
        </div>

      </div>
    </section>
  );
};
