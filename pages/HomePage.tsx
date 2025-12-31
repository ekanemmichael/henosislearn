import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, Star, Users, BookOpen, Target, Play, TrendingUp } from 'lucide-react';
import SkillCard from '../components/SkillCard';
import { skills } from '../data/skills';

const HomePage = () => {
  const featuredSkills = skills.slice(0, 6);

  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section className="relative py-20 px-4 sm:px-6 lg:px-8">
        <div className="absolute inset-0 bg-gradient-to-br from-accent-red/10 via-dark to-black"></div>
        <div className="relative max-w-7xl mx-auto text-center">
          <h1 className="text-4xl md:text-6xl font-bold mb-6">
            Master Digital Skills with
            <span className="block bg-gradient-to-r from-accent-red to-teal bg-clip-text text-transparent">
              AI-Powered Learning
            </span>
          </h1>
          <p className="text-xl md:text-2xl text-gray-300 mb-8 max-w-3xl mx-auto">
            Unlock your potential with curated courses, expert guidance, and personalized AI assistance. 
            Start your journey to digital mastery today.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
            <Link
              to="/skills"
              className="bg-gradient-to-r from-accent-red to-teal hover:from-accent-red/90 hover:to-teal/90 text-white px-8 py-4 rounded-lg font-semibold text-lg transition-all duration-300 transform hover:scale-105 shadow-lg flex items-center gap-2"
            >
              Start Learning <ArrowRight className="w-5 h-5" />
            </Link>
            <button className="border border-teal text-teal hover:bg-teal hover:text-white px-8 py-4 rounded-lg font-semibold text-lg transition-all duration-300 flex items-center gap-2">
              <Play className="w-5 h-5" />
              Watch Demo
            </button>
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="py-16 px-4 sm:px-6 lg:px-8 bg-gray-800/50">
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8 text-center">
            <div className="bg-dark/50 p-6 rounded-lg border border-teal/20">
              <BookOpen className="w-8 h-8 text-teal mx-auto mb-2" />
              <div className="text-3xl font-bold text-white">20+</div>
              <div className="text-gray-400">Skills Available</div>
            </div>
            <div className="bg-dark/50 p-6 rounded-lg border border-teal/20">
              <Users className="w-8 h-8 text-teal mx-auto mb-2" />
              <div className="text-3xl font-bold text-white">10K+</div>
              <div className="text-gray-400">Active Learners</div>
            </div>
            <div className="bg-dark/50 p-6 rounded-lg border border-teal/20">
              <Target className="w-8 h-8 text-teal mx-auto mb-2" />
              <div className="text-3xl font-bold text-white">100+</div>
              <div className="text-gray-400">Video Tutorials</div>
            </div>
            <div className="bg-dark/50 p-6 rounded-lg border border-teal/20">
              <TrendingUp className="w-8 h-8 text-teal mx-auto mb-2" />
              <div className="text-3xl font-bold text-white">95%</div>
              <div className="text-gray-400">Success Rate</div>
            </div>
          </div>
        </div>
      </section>

      {/* Featured Skills Section */}
      <section className="py-20 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold mb-4">
              Popular Skills to 
              <span className="bg-gradient-to-r from-purple-400 to-yellow-400 bg-clip-text text-transparent"> Master</span>
            </h2>
            <p className="text-xl text-gray-300 max-w-2xl mx-auto">
              Start with these trending skills that are in high demand in today's digital economy
            </p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 mb-12">
            {featuredSkills.map((skill) => (
              <SkillCard key={skill.id} skill={skill} />
            ))}
          </div>
          
          <div className="text-center">
            <Link
              to="/skills"
              className="inline-flex items-center gap-2 bg-gradient-to-r from-accent-red to-teal hover:from-accent-red/90 hover:to-teal/90 text-white px-8 py-3 rounded-lg font-semibold transition-all duration-300 transform hover:scale-105"
            >
              View All Skills <ArrowRight className="w-5 h-5" />
            </Link>
          </div>
        </div>
      </section>

      {/* AI Assistant Feature */}
      <section className="py-20 px-4 sm:px-6 lg:px-8 bg-gradient-to-r from-accent-red/10 to-dark/50">
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div>
              <h2 className="text-3xl md:text-4xl font-bold mb-6">
                Meet Your AI Learning
                <span className="block bg-gradient-to-r from-accent-red to-teal bg-clip-text text-transparent">
                  Companion
                </span>
              </h2>
              <p className="text-xl text-gray-300 mb-8">
                Get personalized guidance, instant answers, and smart recommendations. 
                Our AI assistant adapts to your learning style and helps you achieve your goals faster.
              </p>
              <div className="space-y-4">
                <div className="flex items-center gap-3">
                  <Star className="w-6 h-6 text-teal" />
                  <span className="text-gray-300">Personalized learning paths</span>
                </div>
                <div className="flex items-center gap-3">
                  <Star className="w-6 h-6 text-teal" />
                  <span className="text-gray-300">24/7 instant support</span>
                </div>
                <div className="flex items-center gap-3">
                  <Star className="w-6 h-6 text-teal" />
                  <span className="text-gray-300">Smart skill recommendations</span>
                </div>
              </div>
            </div>
            <div className="bg-dark/70 p-8 rounded-2xl border border-teal/20 backdrop-blur-sm">
              <div className="bg-gray-900 p-6 rounded-lg">
                <div className="flex items-center gap-3 mb-4">
                  <img 
                    src="/henosis-removebg-preview.png" 
                    alt="Henosis AI" 
                    className="w-8 h-8 object-contain"
                  />
                  <span className="text-gray-300">Henosis AI Guide</span>
                </div>
                <div className="space-y-3">
                  <div className="bg-accent-red/20 p-3 rounded-lg">
                    <p className="text-sm text-gray-300">
                      "Hi! I see you're interested in web development. Would you like me to create a personalized learning path starting with HTML basics?"
                    </p>
                  </div>
                  <div className="bg-gray-700/50 p-3 rounded-lg ml-8">
                    <p className="text-sm text-gray-300">
                      "Yes, that sounds perfect!"
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 px-4 sm:px-6 lg:px-8 bg-gradient-to-r from-accent-red to-teal">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="text-3xl md:text-4xl font-bold text-white mb-6">
            Ready to Transform Your Future?
          </h2>
          <p className="text-xl text-purple-100 mb-8">
            Join thousands of learners who are already building successful digital careers
          </p>
          <Link
            to="/skills"
            className="inline-flex items-center gap-2 bg-white hover:bg-light text-dark px-8 py-4 rounded-lg font-bold text-lg transition-all duration-300 transform hover:scale-105 shadow-lg"
          >
            Start Your Journey <ArrowRight className="w-5 h-5" />
          </Link>
        </div>
      </section>
    </div>
  );
};

export default HomePage;