export interface Lesson {
  title: string;
  description: string;
  duration: string;
  videoId: string; // YouTube video ID
}

export interface Skill {
  id: string;
  title: string;
  description: string;
  icon: string;
  category: string;
  difficulty: 'Beginner' | 'Intermediate' | 'Advanced';
  duration: string;
  rating: number;
  tools: string[];
  learningGoals: string[];
  lessons: Lesson[];
}

export const skills: Skill[] = [
  {
    id: 'web-development',
    title: 'Web Development',
    description: 'Learn to build responsive websites with HTML, CSS, and JavaScript',
    icon: '💻',
    category: 'Technical',
    difficulty: 'Beginner',
    duration: '6 weeks',
    rating: 4.9,
    tools: ['VS Code', 'Chrome DevTools', 'Git', 'GitHub'],
    learningGoals: [
      'Create responsive websites from scratch',
      'Master HTML structure and semantics',
      'Style with modern CSS and Flexbox/Grid',
      'Add interactivity with JavaScript',
      'Deploy projects to the web'
    ],
    lessons: [
      { 
        title: 'HTML Crash Course', 
        description: 'Complete HTML tutorial covering all the basics', 
        duration: '20 min',
        videoId: 'UB1O30fR-EE'
      },
      { 
        title: 'CSS Complete Course', 
        description: 'Learn CSS from scratch with practical examples', 
        duration: '25 min',
        videoId: 'yfoY53QXEnI'
      },
      { 
        title: 'Responsive Design', 
        description: 'Make websites work on all devices', 
        duration: '30 min',
        videoId: 'srvUrASNdxk'
      },
      { 
        title: 'JavaScript Full Course', 
        description: 'Learn JavaScript programming fundamentals', 
        duration: '35 min',
        videoId: 'PkZNo7MFNFg'
      },
      { 
        title: 'Build a Portfolio Website', 
        description: 'Build your first complete website', 
        duration: '45 min',
        videoId: 'xV7S8BhIeBo'
      }
    ]
  },
  {
    id: 'content-creation',
    title: 'Content Creation',
    description: 'Master the art of creating engaging content for social media and beyond',
    icon: '🎨',
    category: 'Creative',
    difficulty: 'Beginner',
    duration: '4 weeks',
    rating: 4.8,
    tools: ['Canva', 'Adobe Creative Suite', 'Figma', 'Notion'],
    learningGoals: [
      'Develop content strategy and planning',
      'Create visually appealing graphics',
      'Write compelling copy and captions',
      'Understand audience engagement',
      'Build a content calendar'
    ],
    lessons: [
      { 
        title: 'Content Marketing Masterclass', 
        description: 'How to create a winning content strategy', 
        duration: '18 min',
        videoId: 'B_2_1R4Qo8k'
      },
      { 
        title: 'Design Principles', 
        description: 'Essential design principles for beginners', 
        duration: '22 min',
        videoId: 'ZbrzdMaumNk'
      },
      { 
        title: 'Social Media Content', 
        description: 'Create engaging social media content', 
        duration: '15 min',
        videoId: 'gcqiQ2OJeKs'
      },
      { 
        title: 'Content Planning', 
        description: 'Plan and organize your content effectively', 
        duration: '20 min',
        videoId: 'SW3AC_v_eTk'
      },
      { 
        title: 'Measuring Success', 
        description: 'Track and measure content performance', 
        duration: '25 min',
        videoId: 'WsgrSxCmMbM'
      }
    ]
  },
  {
    id: 'video-editing',
    title: 'Video Editing',
    description: 'Edit professional videos using industry-standard tools and techniques',
    icon: '🎬',
    category: 'Creative',
    difficulty: 'Intermediate',
    duration: '5 weeks',
    rating: 4.7,
    tools: ['DaVinci Resolve', 'Adobe Premiere Pro', 'CapCut', 'Audacity'],
    learningGoals: [
      'Master video editing fundamentals',
      'Learn color grading and correction',
      'Add professional transitions and effects',
      'Sync audio and video perfectly',
      'Export optimized videos for different platforms'
    ],
    lessons: [
      { 
        title: 'Video Editing Basics', 
        description: 'Complete guide to video editing basics', 
        duration: '30 min',
        videoId: 'Lv1fv1Ea75E'
      },
      { 
        title: 'DaVinci Resolve Guide', 
        description: 'Free professional video editing software', 
        duration: '25 min',
        videoId: '63Ln33O4p4c'
      },
      { 
        title: 'Advanced Transitions', 
        description: 'Create smooth transitions between clips', 
        duration: '28 min',
        videoId: 'RjqiJ-_Tg3g'
      },
      { 
        title: 'Color Correction', 
        description: 'Improve your video colors and mood', 
        duration: '35 min',
        videoId: 'hOnxQxXEI4M'
      },
      { 
        title: 'Audio Enhancement', 
        description: 'Clean up and enhance video audio', 
        duration: '22 min',
        videoId: 'DAU0Ggn5pzc'
      },
      { 
        title: 'Export Optimization', 
        description: 'Export videos for different platforms', 
        duration: '20 min',
        videoId: 'qu-AK0Hv0b4'
      }
    ]
  },
  {
    id: 'graphic-design',
    title: 'Graphic Design',
    description: 'Create stunning visual designs for print and digital media',
    icon: '🎯',
    category: 'Creative',
    difficulty: 'Beginner',
    duration: '4 weeks',
    rating: 4.8,
    tools: ['Canva', 'Figma', 'Adobe Illustrator', 'Adobe Photoshop'],
    learningGoals: [
      'Understand design principles and theory',
      'Master typography and color theory',
      'Create logos and brand identity',
      'Design for both print and digital',
      'Build a professional portfolio'
    ],
    lessons: [
      { 
        title: 'Design Principles', 
        description: 'Learn the principles of good design', 
        duration: '25 min',
        videoId: 'YiLUYf4HDh4'
      },
      { 
        title: 'Typography Guide', 
        description: 'Choose and use fonts effectively', 
        duration: '20 min',
        videoId: 'sByzHoiYFX0'
      },
      { 
        title: 'Color Psychology', 
        description: 'Create harmonious color palettes', 
        duration: '18 min',
        videoId: '_2LLXnUdUIc'
      },
      { 
        title: 'Logo Creation', 
        description: 'Create memorable brand identities', 
        duration: '30 min',
        videoId: 'zOPA0NaeTBk'
      },
      { 
        title: 'Visual Composition', 
        description: 'Arrange elements beautifully', 
        duration: '22 min',
        videoId: 'a5KYlHNKQB8'
      }
    ]
  },
  {
    id: 'public-speaking',
    title: 'Public Speaking',
    description: 'Overcome fear and become a confident, persuasive speaker',
    icon: '🎤',
    category: 'Personal Development',
    difficulty: 'Beginner',
    duration: '3 weeks',
    rating: 4.6,
    tools: ['Zoom', 'PowerPoint', 'Teleprompter Apps', 'Voice Recorder'],
    learningGoals: [
      'Overcome speaking anxiety and build confidence',
      'Structure compelling presentations',
      'Master vocal delivery and body language',
      'Engage and connect with your audience',
      'Handle Q&A sessions professionally'
    ],
    lessons: [
      { 
        title: 'Confidence Building', 
        description: 'Build confidence and reduce nerves', 
        duration: '22 min',
        videoId: 'Unzc731iCUY'
      },
      { 
        title: 'Speech Organization', 
        description: 'Organize your ideas effectively', 
        duration: '25 min',
        videoId: 'w82a1FT5o88'
      },
      { 
        title: 'Voice Training', 
        description: 'Improve your voice and delivery', 
        duration: '20 min',
        videoId: 'XX2EFKDiVzk'
      },
      { 
        title: 'Non-Verbal Communication', 
        description: 'Use gestures and posture effectively', 
        duration: '18 min',
        videoId: 'F6Nrx4PGXR8'
      },
      { 
        title: 'Engaging Your Audience', 
        description: 'Connect with your listeners', 
        duration: '28 min',
        videoId: 'eIho2S0ZahI'
      }
    ]
  },
  {
    id: 'seo-digital-marketing',
    title: 'SEO & Digital Marketing',
    description: 'Drive traffic and grow your online presence with proven strategies',
    icon: '📈',
    category: 'Business',
    difficulty: 'Intermediate',
    duration: '6 weeks',
    rating: 4.7,
    tools: ['Google Analytics', 'Google Search Console', 'SEMrush', 'Ahrefs'],
    learningGoals: [
      'Understand search engine optimization',
      'Conduct keyword research effectively',
      'Optimize websites for search rankings',
      'Create and execute marketing campaigns',
      'Analyze and improve performance metrics'
    ],
    lessons: [
      { 
        title: 'SEO Basics', 
        description: 'Learn how search engines work', 
        duration: '30 min',
        videoId: 'xsVTqzratPs'
      },
      { 
        title: 'Keyword Strategy', 
        description: 'Find the right keywords to target', 
        duration: '25 min',
        videoId: 'DvwS7cV9GmQ'
      },
      { 
        title: 'Website Optimization', 
        description: 'Optimize your website content', 
        duration: '28 min',
        videoId: 'LTJvdGcb7Fs'
      },
      { 
        title: 'Authority Building', 
        description: 'Build authority through backlinks', 
        duration: '32 min',
        videoId: 'TKOtdyuBOUQ'
      },
      { 
        title: 'Performance Tracking', 
        description: 'Track and measure your success', 
        duration: '22 min',
        videoId: 'gBeMELnKzgQ'
      }
    ]
  },
  {
    id: 'blogging-writing',
    title: 'Blogging & Writing',
    description: 'Create compelling content that engages readers and builds audiences',
    icon: '✍️',
    category: 'Creative',
    difficulty: 'Beginner',
    duration: '4 weeks',
    rating: 4.5,
    tools: ['WordPress', 'Medium', 'Grammarly', 'Hemingway Editor'],
    learningGoals: [
      'Develop your unique writing voice',
      'Structure engaging blog posts',
      'Research and fact-check content',
      'Optimize content for SEO',
      'Build and engage an audience'
    ],
    lessons: [
      { 
        title: 'Finding Your Voice', 
        description: 'Develop your unique writing style', 
        duration: '20 min',
        videoId: 'SW3AC_v_eTk'
      },
      { 
        title: 'Blog Post Structure', 
        description: 'Organize content for maximum impact', 
        duration: '25 min',
        videoId: 'yQq1-_ujXnM'
      },
      { 
        title: 'Research and Fact-Checking', 
        description: 'Create credible, accurate content', 
        duration: '22 min',
        videoId: 'LTJvdGcb7Fs'
      },
      { 
        title: 'SEO for Writers', 
        description: 'Make your content discoverable', 
        duration: '28 min',
        videoId: 'xsVTqzratPs'
      },
      { 
        title: 'Building an Audience', 
        description: 'Grow your readership organically', 
        duration: '30 min',
        videoId: 'gcqiQ2OJeKs'
      }
    ]
  },
  {
    id: 'affiliate-marketing',
    title: 'Affiliate Marketing',
    description: 'Learn to earn commissions by promoting products and services online',
    icon: '💰',
    category: 'Business',
    difficulty: 'Intermediate',
    duration: '5 weeks',
    rating: 4.4,
    tools: ['Amazon Associates', 'ClickBank', 'ShareASale', 'Google Analytics'],
    learningGoals: [
      'Understand affiliate marketing fundamentals',
      'Choose profitable niches and products',
      'Create converting content and reviews',
      'Build trust with your audience',
      'Scale your affiliate income'
    ],
    lessons: [
      { 
        title: 'Affiliate Marketing Basics', 
        description: 'Learn the fundamentals of affiliate marketing', 
        duration: '25 min',
        videoId: 'TKOtdyuBOUQ'
      },
      { 
        title: 'Choosing Products', 
        description: 'Select profitable affiliate products', 
        duration: '22 min',
        videoId: 'Ev0QQi-XcpY'
      },
      { 
        title: 'Content Creation', 
        description: 'Create content that converts', 
        duration: '30 min',
        videoId: 'VjF4aKkCJOY'
      },
      { 
        title: 'Traffic Generation', 
        description: 'Drive targeted traffic to your offers', 
        duration: '28 min',
        videoId: 'gcqiQ2OJeKs'
      },
      { 
        title: 'Scaling Your Business', 
        description: 'Grow your affiliate income', 
        duration: '35 min',
        videoId: 'xsVTqzratPs'
      }
    ]
  },
  {
    id: 'resume-cv-writing',
    title: 'Resume/CV Writing',
    description: 'Craft professional resumes that land interviews and job offers',
    icon: '📄',
    category: 'Personal Development',
    difficulty: 'Beginner',
    duration: '2 weeks',
    rating: 4.6,
    tools: ['Canva', 'Google Docs', 'LinkedIn', 'ATS Checkers'],
    learningGoals: [
      'Write compelling professional summaries',
      'Highlight achievements effectively',
      'Format resumes for ATS systems',
      'Tailor resumes for specific jobs',
      'Create a standout LinkedIn profile'
    ],
    lessons: [
      { 
        title: 'Resume Fundamentals', 
        description: 'Learn the basics of effective resume writing', 
        duration: '20 min',
        videoId: 'yYHQl5eWfy8'
      },
      { 
        title: 'Professional Summary', 
        description: 'Write a compelling opening statement', 
        duration: '15 min',
        videoId: 'GyjzOKdaioU'
      },
      { 
        title: 'Achievement-Based Content', 
        description: 'Highlight your accomplishments', 
        duration: '25 min',
        videoId: 'xQd3Cl8hOCY'
      },
      { 
        title: 'ATS Optimization', 
        description: 'Make your resume system-friendly', 
        duration: '18 min',
        videoId: 'KukmClH1KoA'
      },
      { 
        title: 'LinkedIn Profile', 
        description: 'Create a professional online presence', 
        duration: '22 min',
        videoId: 'Tt08KmFfIYQ'
      }
    ]
  },
  {
    id: 'freelancing-gig-economy',
    title: 'Freelancing & Gig Economy',
    description: 'Build a successful freelance career and master the gig economy',
    icon: '🚀',
    category: 'Business',
    difficulty: 'Intermediate',
    duration: '4 weeks',
    rating: 4.5,
    tools: ['Upwork', 'Fiverr', 'Freelancer', 'PayPal', 'QuickBooks'],
    learningGoals: [
      'Set up profitable freelance profiles',
      'Price your services competitively',
      'Find and win quality clients',
      'Manage projects and deadlines',
      'Scale your freelance business'
    ],
    lessons: [
      { 
        title: 'Getting Started Freelancing', 
        description: 'Set up your freelance foundation', 
        duration: '25 min',
        videoId: 'RKXZ7t_RiOI'
      },
      { 
        title: 'Profile Optimization', 
        description: 'Create profiles that attract clients', 
        duration: '20 min',
        videoId: 'fxYjaoNFqr8'
      },
      { 
        title: 'Pricing Strategies', 
        description: 'Price your services for profit', 
        duration: '22 min',
        videoId: 'yYHQl5eWfy8'
      },
      { 
        title: 'Client Communication', 
        description: 'Build strong client relationships', 
        duration: '18 min',
        videoId: 'VjF4aKkCJOY'
      },
      { 
        title: 'Scaling Your Business', 
        description: 'Grow beyond solo freelancing', 
        duration: '30 min',
        videoId: 'gcqiQ2OJeKs'
      }
    ]
  },
  {
    id: 'ui-ux-basics',
    title: 'UI/UX Design Basics',
    description: 'Design user-friendly interfaces and exceptional user experiences',
    icon: '🎨',
    category: 'Technical',
    difficulty: 'Intermediate',
    duration: '5 weeks',
    rating: 4.8,
    tools: ['Figma', 'Adobe XD', 'Sketch', 'InVision', 'Principle'],
    learningGoals: [
      'Understand user-centered design principles',
      'Create wireframes and prototypes',
      'Design intuitive user interfaces',
      'Conduct user research and testing',
      'Build a design portfolio'
    ],
    lessons: [
      { 
        title: 'UX Design Principles', 
        description: 'Learn user-centered design fundamentals', 
        duration: '28 min',
        videoId: 'YiLUYf4HDh4'
      },
      { 
        title: 'User Research', 
        description: 'Understand your users deeply', 
        duration: '25 min',
        videoId: 'qpH7-KFWZRI'
      },
      { 
        title: 'Wireframing', 
        description: 'Plan your interface layouts', 
        duration: '22 min',
        videoId: 'KWZGCCrmxC8'
      },
      { 
        title: 'UI Design', 
        description: 'Create beautiful user interfaces', 
        duration: '30 min',
        videoId: 'v8JJpDvEWeQ'
      },
      { 
        title: 'Prototyping', 
        description: 'Bring your designs to life', 
        duration: '26 min',
        videoId: 'Ovj4hFxko7c'
      },
      { 
        title: 'User Testing', 
        description: 'Validate your design decisions', 
        duration: '24 min',
        videoId: 'Qq3OiHQ-HCU'
      }
    ]
  },
  {
    id: 'excel-beginners',
    title: 'Excel for Beginners',
    description: 'Master spreadsheets for data analysis and business productivity',
    icon: '📊',
    category: 'Business',
    difficulty: 'Beginner',
    duration: '3 weeks',
    rating: 4.4,
    tools: ['Microsoft Excel', 'Google Sheets', 'LibreOffice Calc'],
    learningGoals: [
      'Navigate Excel interface confidently',
      'Create and format professional spreadsheets',
      'Use formulas and functions effectively',
      'Create charts and visualizations',
      'Analyze data with pivot tables'
    ],
    lessons: [
      { 
        title: 'Excel Interface', 
        description: 'Get familiar with Excel basics', 
        duration: '20 min',
        videoId: 'Uil9G7DdNOI'
      },
      { 
        title: 'Data Entry and Formatting', 
        description: 'Input and style your data', 
        duration: '25 min',
        videoId: 'FgpKxVWJ-gE'
      },
      { 
        title: 'Formulas and Functions', 
        description: 'Automate calculations', 
        duration: '30 min',
        videoId: 'DAU0Ggn5pzc'
      },
      { 
        title: 'Charts and Graphs', 
        description: 'Visualize your data', 
        duration: '22 min',
        videoId: 'qu-AK0Hv0b4'
      },
      { 
        title: 'Pivot Tables', 
        description: 'Analyze large datasets', 
        duration: '28 min',
        videoId: 'rwbho0CgEAE'
      }
    ]
  },
  {
    id: 'data-analysis-basics',
    title: 'Data Analysis Basics',
    description: 'Learn to analyze data and extract meaningful insights',
    icon: '📈',
    category: 'Technical',
    difficulty: 'Intermediate',
    duration: '6 weeks',
    rating: 4.7,
    tools: ['Excel', 'Google Analytics', 'Tableau', 'Python', 'R'],
    learningGoals: [
      'Understand data types and sources',
      'Clean and prepare data for analysis',
      'Perform statistical analysis',
      'Create meaningful visualizations',
      'Present insights effectively'
    ],
    lessons: [
      { 
        title: 'Data Fundamentals', 
        description: 'Understand different types of data', 
        duration: '25 min',
        videoId: 'bDhvCp3_lYw'
      },
      { 
        title: 'Data Cleaning', 
        description: 'Prepare data for analysis', 
        duration: '30 min',
        videoId: 'xxpc-HPKN28'
      },
      { 
        title: 'Statistical Basics', 
        description: 'Learn essential statistics', 
        duration: '28 min',
        videoId: 'DAU0Ggn5pzc'
      },
      { 
        title: 'Data Visualization', 
        description: 'Create compelling charts', 
        duration: '26 min',
        videoId: 'gBeMELnKzgQ'
      },
      { 
        title: 'Insights and Reporting', 
        description: 'Present your findings', 
        duration: '22 min',
        videoId: 'zRwmY_Q9244'
      }
    ]
  },
  {
    id: 'intro-coding',
    title: 'Intro to Coding',
    description: 'Start your programming journey with beginner-friendly languages',
    icon: '💻',
    category: 'Technical',
    difficulty: 'Beginner',
    duration: '5 weeks',
    rating: 4.8,
    tools: ['Scratch', 'Python', 'VS Code', 'Replit'],
    learningGoals: [
      'Understand programming fundamentals',
      'Learn logical thinking and problem-solving',
      'Write your first programs',
      'Understand variables and functions',
      'Build simple applications'
    ],
    lessons: [
      { 
        title: 'Programming Concepts', 
        description: 'Learn what programming is all about', 
        duration: '22 min',
        videoId: 'jXUZaf5D12A'
      },
      { 
        title: 'Visual Programming', 
        description: 'Start coding with Scratch', 
        duration: '25 min',
        videoId: 'kqtD5dpn9C8'
      },
      { 
        title: 'Python Basics', 
        description: 'Your first text-based programming', 
        duration: '30 min',
        videoId: 'pWuLOmcrvVs'
      },
      { 
        title: 'Variables and Functions', 
        description: 'Store and manipulate data', 
        duration: '28 min',
        videoId: 'DLn3jOsNRVE'
      },
      { 
        title: 'First Project', 
        description: 'Build a simple application', 
        duration: '35 min',
        videoId: 'zOjov-2OZ0E'
      }
    ]
  },
  {
    id: 'personal-finance',
    title: 'Personal Finance & Budgeting',
    description: 'Take control of your finances and build wealth systematically',
    icon: '💳',
    category: 'Personal Development',
    difficulty: 'Beginner',
    duration: '4 weeks',
    rating: 4.6,
    tools: ['Mint', 'YNAB', 'Personal Capital', 'Excel', 'Mobile Banking Apps'],
    learningGoals: [
      'Create and maintain a budget',
      'Track expenses effectively',
      'Build an emergency fund',
      'Understand investment basics',
      'Plan for financial goals'
    ],
    lessons: [
      { 
        title: 'Budgeting Fundamentals', 
        description: 'Create your first budget', 
        duration: '25 min',
        videoId: 'HQzoZfc3GwQ'
      },
      { 
        title: 'Expense Tracking', 
        description: 'Monitor where your money goes', 
        duration: '20 min',
        videoId: 'eFtsLUsOGzA'
      },
      { 
        title: 'Emergency Fund', 
        description: 'Build financial security', 
        duration: '18 min',
        videoId: 'gFQNPmLKj1k'
      },
      { 
        title: 'Investment Basics', 
        description: 'Start growing your wealth', 
        duration: '28 min',
        videoId: 'TgHdz_lE3CM'
      },
      { 
        title: 'Financial Goal Setting', 
        description: 'Plan for your future', 
        duration: '22 min',
        videoId: 'sVKQn2I4HDM'
      }
    ]
  },
  {
    id: 'branding-storytelling',
    title: 'Branding & Storytelling',
    description: 'Create compelling brand narratives that resonate with audiences',
    icon: '📖',
    category: 'Creative',
    difficulty: 'Intermediate',
    duration: '4 weeks',
    rating: 4.7,
    tools: ['Canva', 'Adobe Creative Suite', 'Brand Board Tools', 'Social Media Platforms'],
    learningGoals: [
      'Develop a unique brand identity',
      'Craft compelling brand stories',
      'Create consistent visual branding',
      'Build emotional connections with audiences',
      'Apply storytelling across all channels'
    ],
    lessons: [
      { 
        title: 'Brand Foundation', 
        description: 'Define your brand\'s core identity', 
        duration: '26 min',
        videoId: 'Nj-hdQMa3uA'
      },
      { 
        title: 'Storytelling Principles', 
        description: 'Learn the art of compelling narratives', 
        duration: '24 min',
        videoId: 'YiLUYf4HDh4'
      },
      { 
        title: 'Visual Identity', 
        description: 'Create consistent brand visuals', 
        duration: '28 min',
        videoId: 'gcqiQ2OJeKs'
      },
      { 
        title: 'Brand Voice', 
        description: 'Develop your unique communication style', 
        duration: '22 min',
        videoId: 'VjF4aKkCJOY'
      },
      { 
        title: 'Brand Implementation', 
        description: 'Apply your brand across all touchpoints', 
        duration: '25 min',
        videoId: 'izhWmVPVCuM'
      }
    ]
  },
  {
    id: 'project-management',
    title: 'Project Management',
    description: 'Lead projects successfully using modern tools and methodologies',
    icon: '📋',
    category: 'Business',
    difficulty: 'Intermediate',
    duration: '5 weeks',
    rating: 4.5,
    tools: ['Trello', 'Notion', 'Asana', 'Monday.com', 'Microsoft Project'],
    learningGoals: [
      'Master project planning and execution',
      'Use project management tools effectively',
      'Manage teams and stakeholders',
      'Handle project risks and changes',
      'Deliver projects on time and budget'
    ],
    lessons: [
      { 
        title: 'Project Management Basics', 
        description: 'Learn fundamental PM concepts', 
        duration: '28 min',
        videoId: 'p1ULj1lP_GU'
      },
      { 
        title: 'Project Planning', 
        description: 'Create comprehensive project plans', 
        duration: '30 min',
        videoId: 'gcqiQ2OJeKs'
      },
      { 
        title: 'Team Management', 
        description: 'Lead and motivate project teams', 
        duration: '25 min',
        videoId: 'F3PiYOqfIvs'
      },
      { 
        title: 'Risk Management', 
        description: 'Identify and mitigate project risks', 
        duration: '22 min',
        videoId: 'gBeMELnKzgQ'
      },
      { 
        title: 'Project Delivery', 
        description: 'Successfully close out projects', 
        duration: '26 min',
        videoId: 'ZKDIHL4tf_0'
      }
    ]
  },
  {
    id: 'social-media-management',
    title: 'Social Media Management',
    description: 'Build and manage engaging social media presence across platforms',
    icon: '📱',
    category: 'Business',
    difficulty: 'Beginner',
    duration: '4 weeks',
    rating: 4.6,
    tools: ['Hootsuite', 'Buffer', 'Later', 'Canva', 'Analytics Tools'],
    learningGoals: [
      'Develop platform-specific strategies',
      'Create engaging content calendars',
      'Grow followers organically',
      'Analyze social media metrics',
      'Manage brand reputation online'
    ],
    lessons: [
      { 
        title: 'Platform Strategy', 
        description: 'Choose and optimize the right platforms', 
        duration: '24 min',
        videoId: 'X_cGKQBVJFk'
      },
      { 
        title: 'Content Planning', 
        description: 'Create strategic content calendars', 
        duration: '26 min',
        videoId: 'gcqiQ2OJeKs'
      },
      { 
        title: 'Community Building', 
        description: 'Grow and engage your audience', 
        duration: '22 min',
        videoId: 'nrYGbbZgjVs'
      },
      { 
        title: 'Social Media Analytics', 
        description: 'Measure and improve performance', 
        duration: '20 min',
        videoId: 'VjF4aKkCJOY'
      },
      { 
        title: 'Crisis Management', 
        description: 'Handle negative feedback professionally', 
        duration: '18 min',
        videoId: 'gBeMELnKzgQ'
      }
    ]
  },
  {
    id: 'email-marketing',
    title: 'Email Marketing',
    description: 'Build email lists and create campaigns that drive conversions',
    icon: '📧',
    category: 'Business',
    difficulty: 'Intermediate',
    duration: '4 weeks',
    rating: 4.4,
    tools: ['Mailchimp', 'ConvertKit', 'Constant Contact', 'Canva', 'Analytics Tools'],
    learningGoals: [
      'Build targeted email lists',
      'Design compelling email campaigns',
      'Write subject lines that get opened',
      'Automate email sequences',
      'Track and optimize performance'
    ],
    lessons: [
      { 
        title: 'Email Marketing Fundamentals', 
        description: 'Learn the basics of email marketing', 
        duration: '22 min',
        videoId: 'VjF4aKkCJOY'
      },
      { 
        title: 'List Building', 
        description: 'Grow your email subscriber base', 
        duration: '25 min',
        videoId: 'YiLUYf4HDh4'
      },
      { 
        title: 'Campaign Design', 
        description: 'Create visually appealing emails', 
        duration: '28 min',
        videoId: 'ZKDIHL4tf_0'
      },
      { 
        title: 'Email Automation', 
        description: 'Set up automated email sequences', 
        duration: '30 min',
        videoId: 'gBeMELnKzgQ'
      },
      { 
        title: 'Performance Optimization', 
        description: 'Improve open and click rates', 
        duration: '24 min',
        videoId: 'gTGAiAEj05k'
      }
    ]
  },
  {
    id: 'canva-mastery',
    title: 'Canva Mastery',
    description: 'Create professional designs easily with Canva\'s powerful features',
    icon: '🎨',
    category: 'Creative',
    difficulty: 'Beginner',
    duration: '3 weeks',
    rating: 4.8,
    tools: ['Canva Pro', 'Canva Apps', 'Brand Kit', 'Magic Resize'],
    learningGoals: [
      'Master Canva\'s interface and tools',
      'Create professional marketing materials',
      'Design social media graphics',
      'Build brand consistency',
      'Use advanced Canva features'
    ],
    lessons: [
      { 
        title: 'Canva Basics', 
        description: 'Get started with Canva fundamentals', 
        duration: '20 min',
        videoId: 'YiLUYf4HDh4'
      },
      { 
        title: 'Design Templates', 
        description: 'Customize templates professionally', 
        duration: '22 min',
        videoId: 'izhWmVPVCuM'
      },
      { 
        title: 'Brand Kit Setup', 
        description: 'Create consistent brand designs', 
        duration: '18 min',
        videoId: 'a5KYlHNKQB8'
      },
      { 
        title: 'Advanced Features', 
        description: 'Use Canva Pro tools effectively', 
        duration: '25 min',
        videoId: 'YqQx75OPRa0'
      },
      { 
        title: 'Design Projects', 
        description: 'Create a complete design portfolio', 
        duration: '30 min',
        videoId: 'pZOP3DPHyiU'
      }
    ]
  }
];