import React, { useState } from 'react';
import { Search, Filter, Grid2x2 as Grid, List } from 'lucide-react';
import SkillCard from '../components/SkillCard';
import { skills } from '../data/skills';

const SkillsExplorer = () => {
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('All');
  const [viewMode, setViewMode] = useState<'grid' | 'list'>('grid');

  const categories = ['All', 'Technical', 'Creative', 'Business', 'Personal Development'];

  const filteredSkills = skills.filter(skill => {
    const matchesSearch = skill.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         skill.description.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesCategory = selectedCategory === 'All' || skill.category === selectedCategory;
    return matchesSearch && matchesCategory;
  });

  return (
    <div className="min-h-screen py-8 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="text-center mb-12">
          <h1 className="text-4xl font-bold mb-4">
            Explore
            <span className="bg-gradient-to-r from-accent-red to-teal bg-clip-text text-transparent"> Skills</span>
          </h1>
          <p className="text-xl text-gray-300 max-w-2xl mx-auto">
            Discover curated learning paths designed to help you master the most in-demand digital skills
          </p>
        </div>

        {/* Filters */}
        <div className="bg-dark/50 p-6 rounded-lg border border-teal/20 mb-8">
          <div className="flex flex-col lg:flex-row gap-4 items-center justify-between">
            {/* Search */}
            <div className="relative flex-1 max-w-md">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-5 h-5" />
              <input
                type="text"
                placeholder="Search skills..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="w-full pl-10 pr-4 py-3 bg-gray-700 border border-gray-600 rounded-lg focus:outline-none focus:ring-2 focus:ring-teal text-white placeholder-gray-400"
              />
            </div>

            {/* Category Filter */}
            <div className="flex items-center gap-2">
              <Filter className="w-5 h-5 text-gray-400" />
              <select
                value={selectedCategory}
                onChange={(e) => setSelectedCategory(e.target.value)}
                className="bg-gray-700 border border-gray-600 rounded-lg px-4 py-3 text-white focus:outline-none focus:ring-2 focus:ring-teal"
              >
                {categories.map(category => (
                  <option key={category} value={category}>{category}</option>
                ))}
              </select>
            </div>

            {/* View Mode Toggle */}
            <div className="flex items-center bg-gray-700 rounded-lg p-1">
              <button
                onClick={() => setViewMode('grid')}
                className={`p-2 rounded-md transition-colors ${
                  viewMode === 'grid' 
                    ? 'bg-teal text-white'
                    : 'text-gray-400 hover:text-white'
                }`}
              >
                <Grid className="w-5 h-5" />
              </button>
              <button
                onClick={() => setViewMode('list')}
                className={`p-2 rounded-md transition-colors ${
                  viewMode === 'list' 
                    ? 'bg-teal text-white'
                    : 'text-gray-400 hover:text-white'
                }`}
              >
                <List className="w-5 h-5" />
              </button>
            </div>
          </div>
        </div>

        {/* Results Count */}
        <div className="mb-6">
          <p className="text-gray-400">
            Showing {filteredSkills.length} of {skills.length} skills
          </p>
        </div>

        {/* Skills Grid/List */}
        {viewMode === 'grid' ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
            {filteredSkills.map((skill) => (
              <SkillCard key={skill.id} skill={skill} />
            ))}
          </div>
        ) : (
          <div className="space-y-4">
            {filteredSkills.map((skill) => (
              <div
                key={skill.id}
                className="bg-dark/50 border border-teal/20 rounded-lg p-6 hover:border-teal/50 transition-all duration-300"
              >
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-4">
                    <div className="text-3xl">{skill.icon}</div>
                    <div>
                      <h3 className="text-xl font-semibold text-white mb-1">{skill.title}</h3>
                      <p className="text-gray-400">{skill.description}</p>
                      <div className="flex items-center gap-4 mt-2">
                        <span className="text-sm text-teal">{skill.difficulty}</span>
                        <span className="text-sm text-gray-500">{skill.duration}</span>
                        <span className="text-sm text-teal">⭐ {skill.rating}</span>
                      </div>
                    </div>
                  </div>
                  <button className="bg-gradient-to-r from-accent-red to-teal hover:from-accent-red/90 hover:to-teal/90 text-white px-6 py-2 rounded-lg font-medium transition-all duration-300">
                    Start Learning
                  </button>
                </div>
              </div>
            ))}
          </div>
        )}

        {/* No Results */}
        {filteredSkills.length === 0 && (
          <div className="text-center py-12">
            <div className="text-6xl mb-4">🔍</div>
            <h3 className="text-2xl font-semibold text-gray-300 mb-2">No skills found</h3>
            <p className="text-gray-400">Try adjusting your search or filter criteria</p>
          </div>
        )}
      </div>
    </div>
  );
};

export default SkillsExplorer;