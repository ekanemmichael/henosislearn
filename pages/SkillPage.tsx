import React, { useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import { ArrowLeft, Play, CheckCircle, Clock, Star, Download, ExternalLink, BookOpen } from 'lucide-react';
import VideoPlayer from '../components/VideoPlayer';
import { skills } from '../data/skills';
import { useUser } from '../context/UserContext';
import { usePayment } from '../context/PaymentContext';
import { PAYMENT_PLANS } from '../types/payment';
import PaymentModal from '../components/PaymentModal';

const SkillPage = () => {
  const { skillId } = useParams();
  const { user, updateProgress } = useUser();
  const { canGetCertificate } = usePayment();
  const [activeVideo, setActiveVideo] = useState(0);
  const [showCertificateModal, setShowCertificateModal] = useState(false);

  const skill = skills.find(s => s.id === skillId);
  const certificatePlan = PAYMENT_PLANS.find(plan => plan.id === 'certificate')!;

  if (!skill) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center">
          <h1 className="text-2xl font-bold text-white mb-4">Skill not found</h1>
          <Link to="/skills" className="text-purple-400 hover:text-purple-300">
            ← Back to Skills
          </Link>
        </div>
      </div>
    );
  }

  const progress = user.progress[skillId] || { completed: [], currentLesson: 0 };
  const completedLessons = progress.completed.length;
  const totalLessons = skill.lessons.length;
  const progressPercentage = (completedLessons / totalLessons) * 100;

  const handleLessonComplete = (lessonIndex: number) => {
    updateProgress(skillId!, lessonIndex);
  };

  const isSkillCompleted = completedLessons === totalLessons;
  const canPurchaseCertificate = canGetCertificate(skillId!);

  return (
    <div className="min-h-screen py-8 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="mb-8">
          <Link
            to="/skills"
            className="inline-flex items-center gap-2 text-purple-400 hover:text-purple-300 mb-4"
          >
            <ArrowLeft className="w-4 h-4" />
            Back to Skills
          </Link>
          
          <div className="bg-gray-800/50 border border-purple-900/20 rounded-lg p-8">
            <div className="flex flex-col lg:flex-row gap-8">
              <div className="flex-1">
                <div className="flex items-center gap-4 mb-4">
                  <div className="text-4xl">{skill.icon}</div>
                  <div>
                    <h1 className="text-3xl font-bold text-white">{skill.title}</h1>
                    <p className="text-gray-400">{skill.category}</p>
                  </div>
                </div>
                
                <p className="text-lg text-gray-300 mb-6">{skill.description}</p>
                
                <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-6">
                  <div className="text-center">
                    <div className="text-2xl font-bold text-purple-400">{skill.difficulty}</div>
                    <div className="text-sm text-gray-400">Difficulty</div>
                  </div>
                  <div className="text-center">
                    <div className="text-2xl font-bold text-yellow-400">{skill.duration}</div>
                    <div className="text-sm text-gray-400">Duration</div>
                  </div>
                  <div className="text-center">
                    <div className="text-2xl font-bold text-green-400">{totalLessons}</div>
                    <div className="text-sm text-gray-400">Lessons</div>
                  </div>
                  <div className="text-center">
                    <div className="text-2xl font-bold text-yellow-400">⭐ {skill.rating}</div>
                    <div className="text-sm text-gray-400">Rating</div>
                  </div>
                </div>

                {/* Progress Bar */}
                <div className="mb-6">
                  <div className="flex justify-between items-center mb-2">
                    <span className="text-sm font-medium text-gray-300">Progress</span>
                    <span className="text-sm text-gray-400">{completedLessons}/{totalLessons} lessons</span>
                  </div>
                  <div className="w-full bg-gray-700 rounded-full h-2">
                    <div
                      className="bg-gradient-to-r from-purple-500 to-yellow-400 h-2 rounded-full transition-all duration-300"
                      style={{ width: `${progressPercentage}%` }}
                    ></div>
                  </div>
                  <div className="text-sm text-gray-400 mt-1">{Math.round(progressPercentage)}% complete</div>
                </div>

                {/* Certificate Section */}
                {isSkillCompleted && (
                  <div className="mt-6 p-4 bg-gradient-to-r from-yellow-600/20 to-yellow-500/20 border border-yellow-500/30 rounded-lg">
                    <h3 className="text-lg font-semibold text-yellow-400 mb-2">🎉 Congratulations!</h3>
                    <p className="text-gray-300 mb-4">You've completed this course! Get your professional certificate.</p>
                    {canPurchaseCertificate ? (
                      <button
                        onClick={() => setShowCertificateModal(true)}
                        className="bg-yellow-500 hover:bg-yellow-600 text-gray-900 px-6 py-2 rounded-lg font-semibold transition-colors"
                      >
                        Get Certificate - ₦{certificatePlan.price.toLocaleString()}
                      </button>
                    ) : (
                      <div className="flex items-center gap-2 text-green-400">
                        <CheckCircle className="w-5 h-5" />
                        <span>Certificate purchased!</span>
                      </div>
                    )}
                  </div>
                )}
              </div>

              {/* Tools & Resources */}
              <div className="lg:w-80">
                <div className="bg-gray-900/50 p-6 rounded-lg">
                  <h3 className="text-lg font-semibold text-white mb-4">Tools You'll Use</h3>
                  <div className="space-y-2 mb-6">
                    {skill.tools.map((tool, index) => (
                      <div key={index} className="flex items-center gap-2">
                        <ExternalLink className="w-4 h-4 text-purple-400" />
                        <span className="text-gray-300">{tool}</span>
                      </div>
                    ))}
                  </div>
                  
                  <h3 className="text-lg font-semibold text-white mb-4">Learning Goals</h3>
                  <div className="space-y-2 mb-6">
                    {skill.learningGoals.map((goal, index) => (
                      <div key={index} className="flex items-start gap-2">
                        <CheckCircle className="w-4 h-4 text-green-400 mt-0.5 flex-shrink-0" />
                        <span className="text-gray-300 text-sm">{goal}</span>
                      </div>
                    ))}
                  </div>

                  <button className="w-full bg-gradient-to-r from-purple-600 to-purple-700 hover:from-purple-700 hover:to-purple-800 text-white py-3 rounded-lg font-semibold transition-all duration-300 flex items-center justify-center gap-2">
                    <Download className="w-4 h-4" />
                    Download Resources
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Video Player & Lessons */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Video Player */}
          <div className="lg:col-span-2">
            <div className="bg-gray-800/50 border border-purple-900/20 rounded-lg overflow-hidden">
              <VideoPlayer 
                videoId={skill.lessons[activeVideo]?.videoId || ''}
                title={skill.lessons[activeVideo]?.title || ''}
              />
              
              <div className="p-6">
                <h2 className="text-2xl font-bold text-white mb-2">
                  {skill.lessons[activeVideo]?.title}
                </h2>
                <p className="text-gray-400 mb-4">
                  {skill.lessons[activeVideo]?.description}
                </p>
                
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-4">
                    <div className="flex items-center gap-2">
                      <Clock className="w-4 h-4 text-gray-400" />
                      <span className="text-gray-400">{skill.lessons[activeVideo]?.duration}</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <BookOpen className="w-4 h-4 text-gray-400" />
                      <span className="text-gray-400">Lesson {activeVideo + 1} of {totalLessons}</span>
                    </div>
                  </div>
                  
                  {!progress.completed.includes(activeVideo) && (
                    <button
                      onClick={() => handleLessonComplete(activeVideo)}
                      className="bg-green-600 hover:bg-green-700 text-white px-4 py-2 rounded-lg transition-colors flex items-center gap-2"
                    >
                      <CheckCircle className="w-4 h-4" />
                      Mark Complete
                    </button>
                  )}
                </div>
              </div>
            </div>
          </div>

          {/* Lesson List */}
          <div className="lg:col-span-1">
            <div className="bg-gray-800/50 border border-purple-900/20 rounded-lg p-6">
              <h3 className="text-xl font-semibold text-white mb-4">Course Content</h3>
              <div className="space-y-2">
                {skill.lessons.map((lesson, index) => (
                  <button
                    key={index}
                    onClick={() => setActiveVideo(index)}
                    className={`w-full text-left p-4 rounded-lg transition-all duration-200 ${
                      activeVideo === index
                        ? 'bg-purple-600/30 border border-purple-500'
                        : 'bg-gray-700/30 hover:bg-gray-700/50'
                    }`}
                  >
                    <div className="flex items-start gap-3">
                      <div className="flex-shrink-0 mt-1">
                        {progress.completed.includes(index) ? (
                          <CheckCircle className="w-5 h-5 text-green-400" />
                        ) : (
                          <div className={`w-5 h-5 rounded-full border-2 ${
                            activeVideo === index ? 'border-purple-400' : 'border-gray-400'
                          }`} />
                        )}
                      </div>
                      <div className="flex-1">
                        <h4 className="font-medium text-white text-sm mb-1">
                          {lesson.title}
                        </h4>
                        <p className="text-xs text-gray-400">{lesson.duration}</p>
                      </div>
                    </div>
                  </button>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>

      <PaymentModal
        isOpen={showCertificateModal}
        onClose={() => setShowCertificateModal(false)}
        plan={certificatePlan}
        skillTitle={skill.title}
      />
    </div>
  );
};

export default SkillPage;