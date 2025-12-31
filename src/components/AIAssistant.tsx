import React, { useState, useRef, useEffect } from 'react';
import { X, Send, MessageCircle, Sparkles, Brain, Lightbulb, Target } from 'lucide-react';
import { skills } from '../data/skills';

interface Message {
  id: string;
  text: string;
  sender: 'user' | 'ai';
  timestamp: Date;
  suggestions?: string[];
}
  isOpen: boolean;
  onClose: () => void;
}

const AIAssistant: React.FC<AIAssistantProps> = ({ isOpen, onClose }) => {
  const [messages, setMessages] = useState<Message[]>([
    {
      id: '1',
      text: "Hi! I'm Henosis AI Guide, your intelligent learning companion. I can help you discover skills, create personalized learning paths, answer questions, and guide you through your educational journey. What would you like to explore today?",
      sender: 'ai',
      timestamp: new Date(),
      suggestions: [
        "Recommend a learning path for me",
        "What's trending in tech right now?",
        "How do I get started with coding?",
        "Help me choose between multiple skills"
      ]
    }
  ]);
  const [inputText, setInputText] = useState('');
  const [isTyping, setIsTyping] = useState(false);
  const messagesEndRef = useRef<HTMLDivElement>(null);

  const quickQuestions = [
    "Create a learning path for beginners",
    "What skills are best for freelancing?",
    "How long does it take to learn web development?",
    "Show me high-demand skills",
    "What tools do I need to start?",
    "Compare design vs development careers"
  ];

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages]);

  const generateAIResponse = (userMessage: string): { text: string; suggestions?: string[] } => {
    const lowerMessage = userMessage.toLowerCase();

    if (lowerMessage.includes('learning path') || lowerMessage.includes('roadmap') || lowerMessage.includes('where to start')) {
      return {
        text: "I'll create a personalized learning path for you! Based on current market trends and beginner-friendliness:\n\n🎯 Recommended Path:\n1. **Intro to Coding** (5 weeks) - Foundation\n2. **Web Development** (6 weeks) - Core skill\n3. **UI/UX Design Basics** (5 weeks) - Enhance your work\n4. **Freelancing & Gig Economy** (4 weeks) - Monetize\n\nThis path takes ~20 weeks and covers everything from basics to earning. Would you like details on any specific skill?",
        suggestions: ["Tell me about Web Development", "Skip to Freelancing tips", "Show alternative paths"]
      };
    }

    if (lowerMessage.includes('web development') || lowerMessage.includes('web dev') || lowerMessage.includes('website')) {
      const webDevSkill = skills.find(s => s.id === 'web-development');
      return {
        text: `Great choice! **Web Development** is one of the most in-demand skills.\n\n📚 Course includes:\n• ${webDevSkill?.lessons.length} video lessons\n• Duration: ${webDevSkill?.duration}\n• Difficulty: ${webDevSkill?.difficulty}\n• Rating: ${webDevSkill?.rating}⭐\n\n🎓 You'll learn:\n${webDevSkill?.learningGoals.slice(0, 3).map(g => `• ${g}`).join('\n')}\n\n🛠 Tools covered:\n${webDevSkill?.tools.join(', ')}\n\nReady to start building real websites?`,
        suggestions: ["Start Web Development course", "What's after Web Dev?", "Show me project examples"]
      };
    }

    if (lowerMessage.includes('video editing') || lowerMessage.includes('editing videos')) {
      const videoSkill = skills.find(s => s.id === 'video-editing');
      return {
        text: `Excellent! **Video Editing** is highly profitable.\n\n🎬 What you'll master:\n• Professional editing techniques\n• Color grading & correction\n• Audio enhancement\n• Platform-specific optimization\n\n💰 Income potential: $30-$150/hour\n\n🆓 Free tools to start:\n• DaVinci Resolve (professional grade)\n• CapCut (social media focus)\n\nThe course has ${videoSkill?.lessons.length} hands-on lessons. Want to dive in?`,
        suggestions: ["Start Video Editing course", "Compare editing software", "Show earning potential"]
      };
    }

    if (lowerMessage.includes('freelancing') || lowerMessage.includes('gig') || lowerMessage.includes('make money')) {
      return {
        text: "💼 **Freelancing** is a fantastic way to monetize your skills!\n\n🚀 Top freelance-friendly skills from our catalog:\n1. **Web Development** - $50-200/hour\n2. **Graphic Design** - $30-100/hour\n3. **Video Editing** - $30-150/hour\n4. **Content Creation** - $25-80/hour\n5. **Social Media Management** - $25-75/hour\n\n✨ Pro tip: Combine 2-3 skills to stand out! For example:\n• Web Dev + UI/UX Design = Premium rates\n• Video Editing + Content Creation = Full packages\n\nWant to learn my proven strategy for landing your first client?",
        suggestions: ["Best skill combinations", "How to find first clients", "Pricing strategies"]
      };
    }

    if (lowerMessage.includes('coding') || lowerMessage.includes('programming') || lowerMessage.includes('developer')) {
      return {
        text: "👨‍💻 Ready to become a coder? Here's my recommended journey:\n\n**Phase 1: Foundation (5 weeks)**\n→ Intro to Coding course\n• Learn programming logic with Scratch\n• Master Python basics\n• Build your first simple apps\n\n**Phase 2: Web Focus (6 weeks)**\n→ Web Development course\n• HTML/CSS mastery\n• JavaScript fundamentals\n• Responsive design\n• Real projects\n\n**Phase 3: Specialization**\nChoose your path:\n• Data Analysis (technical route)\n• UI/UX Design (creative route)\n\n💡 Average timeline to job-ready: 6-12 months with consistent practice!",
        suggestions: ["Start Intro to Coding", "What programming language first?", "Show me coding projects"]
      };
    }

    if (lowerMessage.includes('design') || lowerMessage.includes('graphic')) {
      return {
        text: "🎨 **Design** is perfect for visual creators!\n\n🎯 We offer two design paths:\n\n**1. Graphic Design** (Beginner, 4 weeks)\n• Logo creation\n• Brand identity\n• Print & digital design\n• Tools: Canva, Figma, Adobe\n\n**2. UI/UX Design** (Intermediate, 5 weeks)\n• User research\n• Wireframing & prototyping\n• Interface design\n• User testing\n\n💼 Career options:\n• Freelance designer: $30-100/hour\n• Brand designer: $50-150/hour\n• UI/UX designer: $60-200/hour\n\nWhich design path interests you more?",
        suggestions: ["Start Graphic Design", "Learn UI/UX instead", "Can I learn both?"]
      };
    }

    if (lowerMessage.includes('best') || lowerMessage.includes('recommend') || lowerMessage.includes('should i learn')) {
      const topSkills = [
        skills.find(s => s.id === 'web-development'),
        skills.find(s => s.id === 'video-editing'),
        skills.find(s => s.id === 'graphic-design'),
        skills.find(s => s.id === 'seo-digital-marketing')
      ].filter(Boolean);

      return {
        text: `📊 **Top 4 Most Valuable Skills Right Now:**\n\n${topSkills.map((skill, i) =>
          `${i + 1}. **${skill?.title}** (${skill?.difficulty})\n   ⭐ ${skill?.rating}/5 • ${skill?.duration}\n   💰 High demand • ${skill?.category}`
        ).join('\n\n')}\n\n🎯 My recommendation? Start with Web Development - it opens the most doors and you can begin earning within 3-4 months!`,
        suggestions: ["Why Web Development?", "Show all ${skills.length} skills", "Compare these 4 skills"]
      };
    }

    if (lowerMessage.includes('how long') || lowerMessage.includes('time') || lowerMessage.includes('duration')) {
      return {
        text: "⏱ **Realistic Learning Timelines:**\n\n**Beginner Skills** (3-4 weeks):\n• Personal Finance\n• Resume Writing\n• Canva Mastery\n\n**Intermediate Skills** (4-6 weeks):\n• Web Development\n• Content Creation\n• Graphic Design\n• Social Media Management\n\n**Advanced Skills** (6-8 weeks):\n• Video Editing\n• UI/UX Design\n• Data Analysis\n• SEO & Digital Marketing\n\n💡 But here's the truth: Mastery takes 6-12 months of consistent practice! Our courses give you the foundation, then you build through real projects.\n\nReady to commit to your first skill?",
        suggestions: ["Show beginner-friendly courses", "Create my learning schedule", "How to practice effectively"]
      };
    }

    if (lowerMessage.includes('tools') || lowerMessage.includes('software') || lowerMessage.includes('what do i need')) {
      return {
        text: "🛠 **Essential Tools by Skill:**\n\n**For Web Development:**\n• VS Code (free)\n• Chrome DevTools (free)\n• Git & GitHub (free)\n\n**For Design:**\n• Canva (free/pro)\n• Figma (free)\n• Adobe Creative Cloud ($55/mo)\n\n**For Video Editing:**\n• DaVinci Resolve (free!)\n• CapCut (free)\n• Premiere Pro ($21/mo)\n\n**For Content Creation:**\n• Canva (free/pro)\n• Notion (free)\n• Your smartphone!\n\n💡 Good news: You can start almost any skill with FREE tools! Upgrade only when you're earning.",
        suggestions: ["Best free alternatives", "Tool recommendations for beginners", "Show me learning resources"]
      };
    }

    return {
      text: "I'm here to help you succeed! 🚀\n\nI can assist with:\n• 🎯 Personalized learning path recommendations\n• 📚 Detailed course information\n• 💡 Career guidance and skill comparisons\n• 🛠 Tool and resource suggestions\n• 💰 Monetization strategies\n• ⏱ Time management and study tips\n\nWhat specific area would you like to explore?",
      suggestions: ["Create a learning path", "Compare skills", "Show earning potential", "Best tools to start"]
    };
  };

  const handleSendMessage = async () => {
    if (!inputText.trim()) return;

    const userMessage: Message = {
      id: Date.now().toString(),
      text: inputText,
      sender: 'user',
      timestamp: new Date()
    };

    setMessages(prev => [...prev, userMessage]);
    setInputText('');
    setIsTyping(true);

    setTimeout(() => {
      const response = generateAIResponse(inputText);
      const aiResponse: Message = {
        id: (Date.now() + 1).toString(),
        text: response.text,
        sender: 'ai',
        timestamp: new Date(),
        suggestions: response.suggestions
      };

      setMessages(prev => [...prev, aiResponse]);
      setIsTyping(false);
    }, 1500);
  };

  const handleQuickQuestion = (question: string) => {
    setInputText(question);
  };

  const handleSuggestion = (suggestion: string) => {
    setInputText(suggestion);
  };

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 bg-black/60 backdrop-blur-sm z-50 flex items-center justify-center p-4">
      <div className="bg-dark border border-teal/30 rounded-2xl w-full max-w-3xl h-[700px] flex flex-col overflow-hidden shadow-2xl">
        {/* Header */}
        <div className="bg-gradient-to-r from-accent-red to-teal p-6 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="bg-white/20 p-2 rounded-full backdrop-blur-sm">
              <Brain className="w-8 h-8 text-white" />
            </div>
            <div>
              <h2 className="text-xl font-bold text-white">Henosis AI Guide</h2>
              <p className="text-white/90 text-sm">Your intelligent learning companion</p>
            </div>
          </div>
          <button
            onClick={onClose}
            className="text-white hover:bg-white/20 p-2 rounded-full transition-colors"
          >
            <X className="w-6 h-6" />
          </button>
        </div>

        {/* Messages */}
        <div className="flex-1 overflow-y-auto p-6 space-y-4 bg-gradient-to-b from-dark to-black">
          {messages.map((message) => (
            <div key={message.id}>
              <div
                className={`flex ${message.sender === 'user' ? 'justify-end' : 'justify-start'}`}
              >
                <div
                  className={`max-w-[85%] p-4 rounded-2xl ${
                    message.sender === 'user'
                      ? 'bg-gradient-to-r from-accent-red to-teal text-white'
                      : 'bg-dark/70 text-gray-100 border border-teal/20'
                  }`}
                >
                  {message.sender === 'ai' && (
                    <div className="flex items-center gap-2 mb-2">
                      <Sparkles className="w-4 h-4 text-teal" />
                      <span className="text-xs text-gray-400 font-semibold">AI ASSISTANT</span>
                    </div>
                  )}
                  <p className="text-sm leading-relaxed whitespace-pre-line">{message.text}</p>
                </div>
              </div>

              {/* Suggestions */}
              {message.suggestions && message.suggestions.length > 0 && (
                <div className="flex justify-start mt-2 ml-2">
                  <div className="max-w-[85%] space-y-2">
                    <p className="text-xs text-gray-400 mb-1">Suggested actions:</p>
                    <div className="flex flex-wrap gap-2">
                      {message.suggestions.map((suggestion, index) => (
                        <button
                          key={index}
                          onClick={() => handleSuggestion(suggestion)}
                          className="text-xs px-3 py-1.5 bg-teal/10 hover:bg-teal/20 border border-teal/30 rounded-full text-teal transition-all duration-200"
                        >
                          {suggestion}
                        </button>
                      ))}
                    </div>
                  </div>
                </div>
              )}
            </div>
          ))}

          {isTyping && (
            <div className="flex justify-start">
              <div className="bg-dark/70 border border-teal/20 p-4 rounded-2xl">
                <div className="flex items-center gap-2">
                  <Brain className="w-5 h-5 text-teal animate-pulse" />
                  <div className="flex space-x-1">
                    <div className="w-2 h-2 bg-teal rounded-full animate-bounce"></div>
                    <div className="w-2 h-2 bg-teal rounded-full animate-bounce" style={{ animationDelay: '0.1s' }}></div>
                    <div className="w-2 h-2 bg-teal rounded-full animate-bounce" style={{ animationDelay: '0.2s' }}></div>
                  </div>
                </div>
              </div>
            </div>
          )}
          <div ref={messagesEndRef} />
        </div>

        {/* Quick Questions */}
        {messages.length === 1 && (
          <div className="px-6 pb-4 bg-gradient-to-b from-black to-dark">
            <p className="text-sm text-gray-400 mb-3 flex items-center gap-2">
              <Lightbulb className="w-4 h-4 text-teal" />
              Popular questions:
            </p>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
              {quickQuestions.map((question, index) => (
                <button
                  key={index}
                  onClick={() => handleQuickQuestion(question)}
                  className="text-left p-3 bg-dark/50 hover:bg-teal/10 border border-teal/20 hover:border-teal/50 rounded-lg text-sm text-gray-300 transition-all duration-200 hover:scale-105"
                >
                  <Target className="w-3 h-3 inline mr-2 text-teal" />
                  {question}
                </button>
              ))}
            </div>
          </div>
        )}

        {/* Input */}
        <div className="border-t border-teal/20 p-6 bg-dark">
          <div className="flex gap-3">
            <input
              type="text"
              value={inputText}
              onChange={(e) => setInputText(e.target.value)}
              onKeyPress={(e) => e.key === 'Enter' && handleSendMessage()}
              placeholder="Ask me anything about learning..."
              className="flex-1 bg-gray-700/50 border border-gray-600 rounded-lg px-4 py-3 text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-teal focus:border-transparent"
            />
            <button
              onClick={handleSendMessage}
              disabled={!inputText.trim()}
              className="bg-gradient-to-r from-accent-red to-teal hover:from-accent-red/90 hover:to-teal/90 disabled:opacity-50 disabled:cursor-not-allowed text-white p-3 rounded-lg transition-all duration-300"
            >
              <Send className="w-5 h-5" />
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default AIAssistant;
