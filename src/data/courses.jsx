import { 
  Terminal, FileJson2, Layout, Database, 
  Code2, User, Play, Copy, X, 
  MessageSquare, BookOpen, Headphones, BrainCircuit,
  Settings, CheckCircle, ChevronRight, Activity, Award
} from 'lucide-react';

export const courses = [
  {
    id: 'python',
    title: 'Python',
    icon: <Terminal size={24} />,
    color: '#3B82F6',
    colorLight: '#60A5FA',
    tagline: 'Most popular, beginner-friendly, AI/ML ecosystem',
    description: 'Master Python from basics to advanced concepts. Build real projects with the most versatile programming language.',
    modules: [
      { name: 'Python Basics', topics: ['Variables', 'Data Types', 'Operators', 'Strings', 'Lists', 'Tuples', 'Dictionaries', 'Sets'] },
      { name: 'Control Flow', topics: ['If/Else', 'For Loops', 'While Loops', 'Break/Continue', 'Match/Case'] },
      { name: 'Functions', topics: ['Defining Functions', 'Arguments', 'Return Values', 'Lambda', 'Scope', 'Recursion'] },
      { name: 'Object-Oriented', topics: ['Classes', 'Objects', 'Inheritance', 'Polymorphism', 'Encapsulation', 'Magic Methods'] },
      { name: 'File Handling', topics: ['Read/Write Files', 'CSV', 'JSON', 'Error Handling (Try/Except)'] },
      { name: 'Modules & Libraries', topics: ['Import', 'Pip', 'Virtual Environments', 'Requests', 'Pandas Basics'] },
      { name: 'Projects', topics: ['Calculator', 'To-Do App', 'Web Scraper', 'API Client'] }
    ]
  },
  {
    id: 'javascript',
    title: 'JavaScript',
    icon: <FileJson2 size={24} />,
    color: '#EAB308',
    colorLight: '#FACC15',
    tagline: 'Web development standard, high demand',
    description: 'Learn JavaScript from fundamentals to modern ES6+ features. Build interactive web applications.',
    modules: [
      { name: 'JS Basics', topics: ['Variables (var/let/const)', 'Data Types', 'Operators', 'Type Conversion'] },
      { name: 'Functions', topics: ['Function Declarations', 'Arrow Functions', 'Callbacks', 'Closures', 'Hoisting'] },
      { name: 'Objects & Arrays', topics: ['Object Literals', 'Array Methods', 'Destructuring', 'Spread/Rest'] },
      { name: 'DOM Manipulation', topics: ['Selecting Elements', 'Events', 'Event Listeners', 'Creating/Modifying Elements'] },
      { name: 'Asynchronous JS', topics: ['Callbacks', 'Promises', 'Async/Await', 'Fetch API', 'Error Handling'] },
      { name: 'ES6+ Features', topics: ['Template Literals', 'Modules', 'Classes', 'Optional Chaining', 'Nullish Coalescing'] },
      { name: 'Projects', topics: ['Interactive Form', 'Weather App', 'To-Do List', 'Quiz Game'] }
    ]
  },
  {
    id: 'html-css',
    title: 'HTML & CSS',
    icon: <Layout size={24} />,
    color: '#F97316',
    colorLight: '#FB923C',
    tagline: 'Entry point for web development, visual learners',
    description: 'Build beautiful, responsive websites from scratch. Master modern HTML5 and CSS3.',
    modules: [
      { name: 'HTML Fundamentals', topics: ['Structure', 'Headings', 'Paragraphs', 'Links', 'Images', 'Lists', 'Tables', 'Forms'] },
      { name: 'HTML5 Semantic', topics: ['Header', 'Nav', 'Main', 'Article', 'Section', 'Footer', 'Accessibility'] },
      { name: 'CSS Basics', topics: ['Selectors', 'Colors', 'Typography', 'Box Model', 'Margin/Padding'] },
      { name: 'CSS Layout', topics: ['Flexbox', 'Grid', 'Positioning', 'Responsive Design', 'Media Queries'] },
      { name: 'CSS Advanced', topics: ['Animations', 'Transitions', 'Variables', 'Gradients', 'Shadows'] },
      { name: 'CSS Frameworks', topics: ['Tailwind CSS Introduction'] },
      { name: 'Projects', topics: ['Portfolio Website', 'Landing Page', 'Responsive Navigation'] }
    ]
  },
  {
    id: 'react',
    title: 'React',
    icon: <Code2 size={24} />,
    color: '#06B6D4',
    colorLight: '#22D3EE',
    tagline: 'Most in-demand frontend framework',
    description: 'Build modern, scalable web applications with React. Learn hooks, state management, and more.',
    modules: [
      { name: 'React Basics', topics: ['JSX', 'Components', 'Props', 'State (useState)'] },
      { name: 'Hooks', topics: ['useEffect', 'useContext', 'useRef', 'useReducer', 'Custom Hooks'] },
      { name: 'Component Patterns', topics: ['Conditional Rendering', 'Lists & Keys', 'Lifting State', 'Composition'] },
      { name: 'State Management', topics: ['Context API', 'Redux Toolkit Introduction'] },
      { name: 'Routing', topics: ['React Router', 'Navigation', 'Protected Routes'] },
      { name: 'API Integration', topics: ['Fetch Data', 'Loading States', 'Error Handling', 'Form Handling'] },
      { name: 'Projects', topics: ['E-commerce Cart', 'Blog App', 'Task Manager'] }
    ]
  },
  {
    id: 'sql',
    title: 'SQL & Databases',
    icon: <Database size={24} />,
    color: '#8B5CF6',
    colorLight: '#A78BFA',
    tagline: 'Critical for backend, enterprise demand',
    description: 'Master database design and SQL queries. From basic CRUD to advanced joins and optimization.',
    modules: [
      { name: 'SQL Basics', topics: ['SELECT', 'WHERE', 'ORDER BY', 'LIMIT', 'Aggregate Functions'] },
      { name: 'Joins', topics: ['INNER JOIN', 'LEFT JOIN', 'RIGHT JOIN', 'FULL JOIN', 'Self Join'] },
      { name: 'Advanced SQL', topics: ['Subqueries', 'CTEs', 'Window Functions', 'GROUP BY', 'HAVING'] },
      { name: 'Database Design', topics: ['Normalization', 'Primary Keys', 'Foreign Keys', 'Indexes'] },
      { name: 'NoSQL Intro', topics: ['MongoDB Basics', 'Documents', 'Collections'] },
      { name: 'Projects', topics: ['Library Management System', 'E-commerce Database'] }
    ]
  }
];

export const stats = [
  { label: 'Active Learners', value: '50K+' },
  { label: 'Tutorials', value: '500+' },
  { label: 'Code Examples', value: '2,000+' },
  { label: 'AI Sessions', value: '100K+' }
];

export const features = [
  { icon: <BrainCircuit size={28} />, title: 'AI-Powered Learning', desc: 'Ask Monarch AI any coding question and get instant, accurate explanations with code examples.' },
  { icon: <Headphones size={28} />, title: 'Listen & Learn', desc: 'Audio sessions covering end-to-end concepts. Learn on-the-go with comprehensive topic walkthroughs.' },
  { icon: <Code2 size={28} />, title: 'Interactive Code Editor', desc: 'Write, run, and test code directly in your browser with our built-in code playground.' },
  { icon: <Activity size={28} />, title: 'Progress Tracking', desc: 'Track your learning journey with visual progress indicators and achievement badges.' },
  { icon: <Award size={28} />, title: 'Real Projects', desc: 'Build portfolio-worthy projects with step-by-step guidance from beginner to advanced.' },
  { icon: <Play size={28} />, title: 'Daily Challenges', desc: 'Sharpen your skills with daily coding challenges tailored to your level.' }
];

export const testimonials = [
  { name: 'Sarah Chen', role: 'Software Engineer @ Google', text: 'Monarch AI transformed how I learn. The AI sessions are incredibly detailed and the interactive examples are game-changing.', avatar: 'SC' },
  { name: 'James Rodriguez', role: 'Full Stack Developer', text: 'Best programming tutorial platform I\'ve used. The AI assistant actually understands context and gives relevant help.', avatar: 'JR' },
  { name: 'Priya Sharma', role: 'Data Scientist', text: 'The Python and SQL tracks are phenomenal. Went from beginner to landing my dream job in 6 months.', avatar: 'PS' }
];
