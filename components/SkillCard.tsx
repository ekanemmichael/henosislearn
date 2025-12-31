import React from 'react';
import { Link } from 'react-router-dom';
import { Clock, Star, Play, Users } from 'lucide-react';
import { Skill } from '../data/skills';

interface SkillCardProps {
  skill: Skill;
}

const SkillCard: React.FC<SkillCardProps> = ({ skill }) => {
  return (
    <Link to={`/skill/${skill.id}`} className="group">
      <div className="bg-dark/50 border border-teal/20 rounded-lg overflow-hidden hover:border-teal/50 transition-all duration-300 transform hover:scale-105 hover:shadow-2xl">
        {/* Card Header */}
        <div className="relative p-6 bg-gradient-to-br from-accent-red/10 to-dark/50">
          <div className="flex items-center justify-between mb-4">
            <div className="text-3xl">{skill.icon}</div>
            <div className="flex items-center gap-1 text-teal">
              <Star className="w-4 h-4 fill-current" />
              <span className="text-sm font-medium">{skill.rating}</span>
            </div>
          </div>
          
          <h3 className="text-xl font-bold text-white mb-2 group-hover:text-teal transition-colors">
            {skill.title}
          </h3>
          
          <p className="text-gray-400 text-sm line-clamp-2">
            {skill.description}
          </p>
        </div>

        {/* Card Body */}
        <div className="p-6">
          <div className="flex items-center justify-between mb-4">
            <span className={`px-2 py-1 rounded-full text-xs font-medium ${
              skill.difficulty === 'Beginner' 
                ? 'bg-green-500/20 text-green-400' 
                : skill.difficulty === 'Intermediate'
                ? 'bg-yellow-500/20 text-yellow-400'
                : 'bg-red-500/20 text-red-400'
            }`}>
              {skill.difficulty}
            </span>
            <span className="text-xs text-gray-400 bg-gray-700/50 px-2 py-1 rounded">
              {skill.category}
            </span>
          </div>

          <div className="flex items-center justify-between text-sm text-gray-400 mb-4">
            <div className="flex items-center gap-1">
              <Clock className="w-4 h-4" />
              <span>{skill.duration}</span>
            </div>
            <div className="flex items-center gap-1">
              <Play className="w-4 h-4" />
              <span>{skill.lessons.length} lessons</span>
            </div>
          </div>

          {/* Progress Bar (if user has started) */}
          <div className="mb-4">
            <div className="w-full bg-gray-700 rounded-full h-1.5">
              <div
                className="bg-gradient-to-r from-accent-red to-teal h-1.5 rounded-full"
                style={{ width: '0%' }} // This would be dynamic based on user progress
              ></div>
            </div>
          </div>

          <button className="w-full bg-gradient-to-r from-accent-red to-teal hover:from-accent-red/90 hover:to-teal/90 text-white py-2 rounded-lg font-medium transition-all duration-300 flex items-center justify-center gap-2">
            <Play className="w-4 h-4" />
            Start Learning
          </button>
        </div>
      </div>
    </Link>
  );
};

export default SkillCard;