import React from 'react';
import { User, Award, TrendingUp, BookOpen, Clock, CheckCircle } from 'lucide-react';
import { useUser } from '../context/UserContext';
import { skills } from '../data/skills';

const Profile = () => {
  const { user } = useUser();

  const completedSkills = Object.keys(user.progress).filter(skillId => {
    const skill = skills.find(s => s.id === skillId);
    const progress = user.progress[skillId];
    return skill && progress.completed.length === skill.lessons.length;
  });

  const inProgressSkills = Object.keys(user.progress).filter(skillId => {
    const skill = skills.find(s => s.id === skillId);
    const progress = user.progress[skillId];
    return skill && progress.completed.length > 0 && progress.completed.length < skill.lessons.length;
  });

  const totalLessonsCompleted = Object.values(user.progress).reduce(
    (total, progress) => total + progress.completed.length,
    0
  );

  const totalTimeSpent = Math.floor(totalLessonsCompleted * 15); // Assume 15 min per lesson

  return (
    <div className="min-h-screen py-8 px-4 sm:px-6 lg:px-8">
      <div className="max-w-6xl mx-auto">
        {/* Profile Header */}
        <div className="bg-gradient-to-r from-purple-600 to-purple-800 rounded-lg p-8 mb-8">
          <div className="flex flex-col md:flex-row items-center gap-6">
            <div className="w-24 h-24 bg-gray-700 rounded-full flex items-center justify-center">
              <User className="w-12 h-12 text-gray-300" />
            </div>
            <div className="text-center md:text-left">
              <h1 className="text-3xl font-bold text-white mb-2">{user.name}</h1>
              <p className="text-purple-100 mb-4">Digital Skills Learner</p>
              <div className="flex flex-wrap gap-4 justify-center md:justify-start">
                <div className="bg-white/20 px-4 py-2 rounded-lg">
                  <div className="text-lg font-bold text-white">{completedSkills.length}</div>
                  <div className="text-xs text-purple-100">Skills Mastered</div>
                </div>
                <div className="bg-white/20 px-4 py-2 rounded-lg">
                  <div className="text-lg font-bold text-white">{totalLessonsCompleted}</div>
                  <div className="text-xs text-purple-100">Lessons Completed</div>
                </div>
                <div className="bg-white/20 px-4 py-2 rounded-lg">
                  <div className="text-lg font-bold text-white">{totalTimeSpent}h</div>
                  <div className="text-xs text-purple-100">Time Spent</div>
                </div>
              </div>
            </div>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Progress Overview */}
          <div className="lg:col-span-2 space-y-6">
            {/* Current Progress */}
            <div className="bg-gray-800/50 border border-purple-900/20 rounded-lg p-6">
              <h2 className="text-2xl font-bold text-white mb-6 flex items-center gap-2">
                <TrendingUp className="w-6 h-6 text-purple-400" />
                Learning Progress
              </h2>

              {inProgressSkills.length > 0 ? (
                <div className="space-y-4">
                  {inProgressSkills.map(skillId => {
                    const skill = skills.find(s => s.id === skillId);
                    const progress = user.progress[skillId];
                    const progressPercentage = (progress.completed.length / skill!.lessons.length) * 100;

                    return (
                      <div key={skillId} className="bg-gray-700/30 p-4 rounded-lg">
                        <div className="flex items-center gap-3 mb-3">
                          <div className="text-2xl">{skill!.icon}</div>
                          <div>
                            <h3 className="font-semibold text-white">{skill!.title}</h3>
                            <p className="text-sm text-gray-400">
                              {progress.completed.length} of {skill!.lessons.length} lessons completed
                            </p>
                          </div>
                        </div>
                        <div className="w-full bg-gray-600 rounded-full h-2">
                          <div
                            className="bg-gradient-to-r from-purple-500 to-yellow-400 h-2 rounded-full"
                            style={{ width: `${progressPercentage}%` }}
                          ></div>
                        </div>
                        <div className="text-sm text-gray-400 mt-1">
                          {Math.round(progressPercentage)}% complete
                        </div>
                      </div>
                    );
                  })}
                </div>
              ) : (
                <div className="text-center py-8">
                  <BookOpen className="w-12 h-12 text-gray-400 mx-auto mb-4" />
                  <p className="text-gray-400">No skills in progress. Start learning today!</p>
                </div>
              )}
            </div>

            {/* Completed Skills */}
            <div className="bg-gray-800/50 border border-purple-900/20 rounded-lg p-6">
              <h2 className="text-2xl font-bold text-white mb-6 flex items-center gap-2">
                <Award className="w-6 h-6 text-yellow-400" />
                Completed Skills
              </h2>

              {completedSkills.length > 0 ? (
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  {completedSkills.map(skillId => {
                    const skill = skills.find(s => s.id === skillId);
                    return (
                      <div key={skillId} className="bg-gray-700/30 p-4 rounded-lg border border-green-500/30">
                        <div className="flex items-center gap-3">
                          <div className="text-2xl">{skill!.icon}</div>
                          <div>
                            <h3 className="font-semibold text-white">{skill!.title}</h3>
                            <p className="text-sm text-green-400">✓ Completed</p>
                          </div>
                        </div>
                      </div>
                    );
                  })}
                </div>
              ) : (
                <div className="text-center py-8">
                  <Award className="w-12 h-12 text-gray-400 mx-auto mb-4" />
                  <p className="text-gray-400">Complete your first skill to earn achievements!</p>
                </div>
              )}
            </div>
          </div>

          {/* Sidebar */}
          <div className="space-y-6">
            {/* Recent Activity */}
            <div className="bg-gray-800/50 border border-purple-900/20 rounded-lg p-6">
              <h3 className="text-lg font-bold text-white mb-4 flex items-center gap-2">
                <Clock className="w-5 h-5 text-purple-400" />
                Recent Activity
              </h3>
              <div className="space-y-3">
                {Object.entries(user.progress).slice(0, 5).map(([skillId, progress]) => {
                  const skill = skills.find(s => s.id === skillId);
                  const lastLesson = progress.completed[progress.completed.length - 1];
                  
                  return (
                    <div key={skillId} className="flex items-center gap-3">
                      <CheckCircle className="w-4 h-4 text-green-400" />
                      <div>
                        <p className="text-sm text-white">
                          Completed lesson in {skill?.title}
                        </p>
                        <p className="text-xs text-gray-400">2 hours ago</p>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>

            {/* Learning Streak */}
            <div className="bg-gray-800/50 border border-purple-900/20 rounded-lg p-6">
              <h3 className="text-lg font-bold text-white mb-4">Learning Streak</h3>
              <div className="text-center">
                <div className="text-4xl font-bold text-yellow-400 mb-2">🔥 7</div>
                <p className="text-gray-400">Days in a row</p>
              </div>
            </div>

            {/* Recommended Skills */}
            <div className="bg-gray-800/50 border border-purple-900/20 rounded-lg p-6">
              <h3 className="text-lg font-bold text-white mb-4">Recommended for You</h3>
              <div className="space-y-3">
                {skills.slice(0, 3).map(skill => (
                  <div key={skill.id} className="flex items-center gap-3 p-3 bg-gray-700/30 rounded-lg hover:bg-gray-700/50 transition-colors cursor-pointer">
                    <div className="text-lg">{skill.icon}</div>
                    <div>
                      <p className="text-sm font-medium text-white">{skill.title}</p>
                      <p className="text-xs text-gray-400">{skill.difficulty}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Profile;