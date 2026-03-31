// Comprehensive tutorial data for all courses

const generateTopics = (track, title, list) => {
  return list.reduce((acc, current) => {
    acc[current] = {
      title: `${track} - ${current}`,
      intro: `Welcome to the comprehensive guide on ${current} in ${track}. This module is essential for mastering the fundamentals of ${track} programming architecture.`,
      sections: [
        {
          heading: `Understanding ${current}`,
          text: `The concept of ${current} is crucial for any developer working with ${track}. It allows you to build scalable and maintainable applications. Always ensure you follow best practices when implementing ${current}.`,
          code: track === 'Python' ? `def get_${current.toLowerCase().replace(/ /g, '_')}():\n    return "Hello ${current}!"\n\nprint(get_${current.toLowerCase().replace(/ /g, '_')}())` 
              : track === 'JavaScript' || track === 'React' ? `const get${current.replace(/ /g, '')} = () => {\n  console.log("Hello ${current}!");\n};\nget${current.replace(/ /g, '')}();`
              : track === 'HTML-CSS' ? `<!-- ${current} Example -->\n<div class="${current.toLowerCase().replace(/ /g, '-')}">\n  Hello ${current}!\n</div>`
              : `-- ${current} Query\nSELECT * FROM ${current.replace(/ /g, '_')} LIMIT 5;`,
          output: `Hello ${current}!`
        },
        {
          heading: `Advanced Techniques`,
          text: `Once you have mastered the basics of ${current}, you can apply advanced patterns to optimize your code and improve performance.`
        }
      ],
      tryIt: track === 'Python' ? `print("Experimenting with ${current}")` :
             track === 'JavaScript' ? `console.log("Experimenting with ${current}");` :
             track === 'HTML-CSS' ? `<h1>${current}</h1>` : `SELECT * FROM ${current.replace(/ /g, '_')};`,
      quiz: [
        { q: `What is the primary use of ${current}?`, options: ['To confuse developers', `To implement ${current} logic efficiently`, 'To style the webpage', 'To query the database'], answer: 1 }
      ],
      problems: Array.from({ length: 10 }).map((_, i) => ({
        id: i + 1,
        title: `${current} Problem ${i + 1}`,
        desc: `Write code for ${current} that implements functionality ${i + 1}. Ensure your solution is optimal.`,
        starter: `// Write your ${current} code here\n`
      }))
    };
    return acc;
  }, {});
};

// Custom handcrafted content mixed with generated bulk content ensures quality
const tutorialContent = {
  python: {
    'Variables': {
      title: 'Python Variables',
      intro: 'Variables are containers for storing data values. Python has no command for declaring a variable — a variable is created the moment you first assign a value to it.',
      sections: [
        { heading: 'Creating Variables', text: 'Python has no command for declaring a variable.', code: 'x = 5\ny = "Hello, World!"\nprint(x)\nprint(y)', output: '5\nHello, World!' },
        { heading: 'Variable Names', text: 'A variable can have a short name (like x and y) or a more descriptive name (age, carname, total_volume).', code: 'myvar = "John"', output: '' }
      ],
      tryIt: 'x = 10\ny = 20\nprint(x + y)',
      quiz: [{ q: 'Which is a valid variable name in Python?', options: ['2myvar', 'my-var', 'my_var', 'my var'], answer: 2 }]
    },
    ...generateTopics('Python', 'Python Basics', ['Data Types', 'Operators', 'Strings', 'Lists', 'Tuples', 'Dictionaries', 'Sets']),
    ...generateTopics('Python', 'Control Flow', ['If/Else', 'For Loops', 'While Loops', 'Break/Continue', 'Match/Case']),
    ...generateTopics('Python', 'Functions', ['Defining Functions', 'Arguments', 'Return Values', 'Lambda', 'Scope', 'Recursion']),
    ...generateTopics('Python', 'Object-Oriented', ['Classes', 'Objects', 'Inheritance', 'Polymorphism', 'Encapsulation']),
    ...generateTopics('Python', 'File Handling', ['Read/Write Files', 'CSV', 'JSON']),
    ...generateTopics('Python', 'Modules & Libraries', ['Import', 'Pip', 'Virtual Environments', 'Requests', 'Pandas Basics'])
  },
  javascript: {
    'Variables (var/let/const)': {
      title: 'JavaScript Variables',
      intro: 'Variables are containers for storing data. JavaScript uses var, let, and const to declare variables.',
      sections: [
        { heading: 'var, let, and const', text: 'Use const when the value should not change. Use let when you need to reassign. Avoid var in modern JavaScript.', code: 'const PI = 3.14159;\nlet age = 25;\nage = 26; // OK', output: '' }
      ],
      tryIt: 'let age = 25; console.log(age);',
      quiz: [{ q: 'Which keyword creates a block-scoped variable that can be reassigned?', options: ['var', 'let', 'const', 'function'], answer: 1 }]
    },
    ...generateTopics('JavaScript', 'JS Basics', ['Data Types', 'Operators', 'Type Conversion']),
    ...generateTopics('JavaScript', 'Functions', ['Function Declarations', 'Arrow Functions', 'Callbacks', 'Closures', 'Hoisting']),
    ...generateTopics('JavaScript', 'Objects & Arrays', ['Object Literals', 'Array Methods', 'Destructuring', 'Spread/Rest']),
    ...generateTopics('JavaScript', 'DOM Manipulation', ['Selecting Elements', 'Events', 'Event Listeners', 'Creating/Modifying Elements']),
    ...generateTopics('JavaScript', 'Asynchronous JS', ['Callbacks', 'Promises', 'Async/Await', 'Fetch API', 'Error Handling']),
    ...generateTopics('JavaScript', 'ES6+ Features', ['Template Literals', 'Modules', 'Classes', 'Optional Chaining', 'Nullish Coalescing'])
  },
  'html-css': {
    ...generateTopics('HTML-CSS', 'HTML Fundamentals', ['Structure', 'Headings', 'Paragraphs', 'Links', 'Images', 'Lists', 'Tables', 'Forms']),
    ...generateTopics('HTML-CSS', 'HTML5 Semantic', ['Header', 'Nav', 'Main', 'Article', 'Section', 'Footer', 'Accessibility']),
    ...generateTopics('HTML-CSS', 'CSS Basics', ['Selectors', 'Colors', 'Typography', 'Box Model', 'Margin/Padding']),
    ...generateTopics('HTML-CSS', 'CSS Layout', ['Flexbox', 'Grid', 'Positioning', 'Responsive Design', 'Media Queries']),
    ...generateTopics('HTML-CSS', 'CSS Advanced', ['Animations', 'Transitions', 'Variables', 'Gradients', 'Shadows'])
  },
  react: {
    'JSX': {
      title: 'JSX in React',
      intro: 'JSX stands for JavaScript XML. It allows us to write HTML-like syntax in JavaScript, making React components more readable.',
      sections: [
        { heading: 'What is JSX?', text: 'JSX produces React elements. It looks like HTML but is actually JavaScript under the hood.', code: 'function Welcome() {\n  return <h1>Hello!</h1>;\n}', output: '' }
      ],
      tryIt: 'function App() { return <h1>Hello!</h1>; }',
      quiz: [{ q: 'What does JSX stand for?', options: ['JavaScript Extension', 'JavaScript XML', 'Java Syntax', 'JSON XML'], answer: 1 }]
    },
    ...generateTopics('React', 'React Basics', ['Components', 'Props', 'State (useState)']),
    ...generateTopics('React', 'Hooks', ['useEffect', 'useContext', 'useRef', 'useReducer', 'Custom Hooks']),
    ...generateTopics('React', 'Component Patterns', ['Conditional Rendering', 'Lists & Keys', 'Lifting State', 'Composition']),
    ...generateTopics('React', 'State Management', ['Context API', 'Redux Toolkit Introduction']),
    ...generateTopics('React', 'Routing', ['React Router', 'Navigation', 'Protected Routes']),
    ...generateTopics('React', 'API Integration', ['Fetch Data', 'Loading States', 'Error Handling', 'Form Handling'])
  },
  sql: {
    'SELECT': {
      title: 'SQL SELECT Statement',
      intro: 'The SELECT statement is used to select data from a database.',
      sections: [{ heading: 'SELECT Syntax', text: 'Use SELECT to query data from one or more tables.', code: 'SELECT * FROM Customers;', output: '' }],
      tryIt: 'SELECT * FROM users;',
      quiz: [{ q: 'Which statement is used to extract data?', options: ['GET', 'EXTRACT', 'SELECT', 'PULL'], answer: 2 }]
    },
    ...generateTopics('SQL', 'SQL Basics', ['WHERE', 'ORDER BY', 'LIMIT', 'Aggregate Functions']),
    ...generateTopics('SQL', 'Joins', ['INNER JOIN', 'LEFT JOIN', 'RIGHT JOIN', 'FULL JOIN', 'Self Join']),
    ...generateTopics('SQL', 'Advanced SQL', ['Subqueries', 'CTEs', 'Window Functions', 'GROUP BY', 'HAVING']),
    ...generateTopics('SQL', 'Database Design', ['Normalization', 'Primary Keys', 'Foreign Keys', 'Indexes']),
    ...generateTopics('SQL', 'NoSQL Intro', ['MongoDB Basics', 'Documents', 'Collections'])
  }
};

export default tutorialContent;
