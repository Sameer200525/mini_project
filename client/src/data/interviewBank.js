const baseMcqPool = [
  {
    prompt: 'A shopkeeper marks an item 40% above cost price and gives a 20% discount. What is the net profit percentage?',
    options: ['8%', '12%', '16%', '20%'],
    answer: '12%'
  },
  {
    prompt: 'The average of 4 consecutive even numbers is 27. What is the largest of them?',
    options: ['28', '30', '32', '34'],
    answer: '30'
  },
  {
    prompt: 'A cyclist covers 45 km in 3 hours. If speed increases by 25%, how far will he travel in 4 hours?',
    options: ['60 km', '75 km', '90 km', '100 km'],
    answer: '75 km'
  },
  {
    prompt: 'The sum of three consecutive odd numbers is 69. What is the middle number?',
    options: ['21', '23', '25', '27'],
    answer: '23'
  },
  {
    prompt: 'If 30% of a number is 48, what is 125% of that number?',
    options: ['160', '200', '240', '320'],
    answer: '200'
  },
  {
    prompt: 'A bag contains 5 red, 6 blue, and 9 green balls. If one ball is drawn at random, what is the probability it is not green?',
    options: ['5/20', '11/20', '14/20', '15/20'],
    answer: '11/20'
  },
  {
    prompt: 'The ratio of two numbers is 5:7. If their sum is 96, what is the larger number?',
    options: ['40', '48', '56', '64'],
    answer: '56'
  },
  {
    prompt: 'A man invests ₹8000 at 10% simple interest for 3 years. What is the total amount received?',
    options: ['₹10400', '₹10800', '₹11200', '₹11600'],
    answer: '₹10400'
  },
  {
    prompt: 'If 6 men can do a job in 8 days, how many days will 8 men take to do the same job?',
    options: ['4 days', '5 days', '6 days', '7 days'],
    answer: '6 days'
  },
  {
    prompt: 'What is the least number that must be added to 1234 to make it divisible by 7?',
    options: ['2', '3', '4', '5'],
    answer: '4'
  },
  {
    prompt: 'The HCF of 72 and 120 is:',
    options: ['12', '18', '24', '36'],
    answer: '24'
  },
  {
    prompt: 'The LCM of 12, 18, and 24 is:',
    options: ['48', '72', '96', '144'],
    answer: '72'
  },
  {
    prompt: 'If x : y = 3 : 4 and y : z = 2 : 5, then x : z = ?',
    options: ['3:10', '6:20', '3:5', '1:2'],
    answer: '3:10'
  },
  {
    prompt: 'The value of 17^2 - 13^2 is:',
    options: ['80', '96', '120', '144'],
    answer: '120'
  },
  {
    prompt: 'What is the area of a circle with radius 7 cm? (Use π = 22/7)',
    options: ['44 cm²', '77 cm²', '154 cm²', '308 cm²'],
    answer: '154 cm²'
  },
  {
    prompt: 'A sum of money doubles in 5 years at simple interest. What is the rate of interest?',
    options: ['10%', '15%', '20%', '25%'],
    answer: '20%'
  },
  {
    prompt: 'A student scored 72, 84, 90, and 66 in four tests. What is the average score?',
    options: ['76', '78', '80', '82'],
    answer: '78'
  },
  {
    prompt: 'If 2^x = 32, then x = ?',
    options: ['4', '5', '6', '7'],
    answer: '5'
  },
  {
    prompt: 'The perimeter of a square is 48 cm. What is its area?',
    options: ['96 cm²', '144 cm²', '196 cm²', '2304 cm²'],
    answer: '144 cm²'
  },
  {
    prompt: 'A train travels 360 km in 6 hours. What is its average speed?',
    options: ['50 km/h', '55 km/h', '60 km/h', '65 km/h'],
    answer: '60 km/h'
  },
  {
    prompt: 'If 3 is subtracted from twice a number and the result is 14, what is the number?',
    options: ['7', '8', '9', '10'],
    answer: '8'
  },
  {
    prompt: 'Which of the following numbers is prime?',
    options: ['49', '51', '53', '57'],
    answer: '53'
  },
  {
    prompt: 'Find the next term in the series: 3, 6, 12, 24, ___',
    options: ['36', '48', '56', '60'],
    answer: '48'
  },
  {
    prompt: 'If 15% of a number is 45, then the number is:',
    options: ['250', '300', '350', '400'],
    answer: '300'
  },
  {
    prompt: 'The value of 0.75 + 0.125 is:',
    options: ['0.8', '0.875', '0.9', '1.0'],
    answer: '0.875'
  }
];

const companyBlueprints = {
  Google: {
    roleProfiles: {
      'SDE Intern': {
        mcqs: [
          {
            prompt: 'Google often evaluates systems thinking through which concept?',
            options: ['Scalability', 'Compression', 'Encryption', 'Polymorphism'],
            answer: 'Scalability'
          },
          {
            prompt: 'A common Google-style coding question focuses on which topic?',
            options: ['Array and string manipulation', 'File system parsing', 'Graphics rendering', 'Compiler design'],
            answer: 'Array and string manipulation'
          },
          {
            prompt: 'For Google interviews, what is an important quality for problem solving?',
            options: ['Communication of trade-offs', 'Memoryless logic', 'Random guessing', 'Single-pass syntax'],
            answer: 'Communication of trade-offs'
          },
          {
            prompt: 'Which data structure is commonly used in Google-style designing of rate limiters?',
            options: ['Queue', 'Graph', 'Trie', 'Set'],
            answer: 'Queue'
          },
          {
            prompt: 'Google interview prep often emphasizes which of these?',
            options: ['Pattern recognition and optimization', 'Only syntax memorization', 'Only CSS knowledge', 'Only SQL joins'],
            answer: 'Pattern recognition and optimization'
          }
        ],
        dsaQuestions: [
          { title: 'Two Sum', difficulty: 'Easy', prompt: 'Given an array and target sum, return indices of two numbers that add up to the target.' },
          { title: 'Longest Substring Without Repeating Characters', difficulty: 'Medium', prompt: 'Find the length of the longest substring without duplicate characters.' },
          { title: 'Merge Intervals', difficulty: 'Medium', prompt: 'Merge overlapping intervals and return the merged list.' }
        ],
        hrPrompt: 'Tell me about a time you solved a hard problem under pressure and how you communicated your approach.'
      },
      'Software Engineer': {
        mcqs: [
          { prompt: 'Google often values which engineering trait most?', options: ['Reliability', 'Graphics', 'UI polish', 'Color theory'], answer: 'Reliability' },
          { prompt: 'Which is a classic Google-style distributed systems concept?', options: ['Consistency', 'HTML semantics', 'Layout design', 'Database normalization'], answer: 'Consistency' },
          { prompt: 'A strong answer in Google interviews usually includes which of these?', options: ['Trade-offs and complexity analysis', 'Only code syntax', 'No examples', 'No structure'], answer: 'Trade-offs and complexity analysis' },
          { prompt: 'Which data structure helps implement autocomplete?', options: ['Trie', 'Queue', 'Stack', 'Array'], answer: 'Trie' },
          { prompt: 'What important mindset is emphasized at Google?', options: ['Scale first', 'Ignore edge cases', 'Write no tests', 'Use only one language'], answer: 'Scale first' }
        ],
        dsaQuestions: [
          { title: 'Top K Frequent Elements', difficulty: 'Medium', prompt: 'Return the k most frequent elements from an array.' },
          { title: 'Number of Islands', difficulty: 'Medium', prompt: 'Count the number of islands in a binary grid.' },
          { title: 'Binary Tree Level Order Traversal', difficulty: 'Hard', prompt: 'Return the level-order traversal of a binary tree.' }
        ],
        hrPrompt: 'Describe a project where you had to balance speed, quality, and scale while working with a team.'
      }
    }
  },
  Microsoft: {
    roleProfiles: {
      'SDE Intern': {
        mcqs: [
          { prompt: 'Microsoft interviews often focus on which topic?', options: ['Problem solving with clarity', 'Animation', 'Accessibility audits', 'Branding'], answer: 'Problem solving with clarity' },
          { prompt: 'Which concept is important for Microsoft backend roles?', options: ['Concurrency', 'Typography', 'Illustration', 'Motion design'], answer: 'Concurrency' },
          { prompt: 'A strong Microsoft interview answer usually explains what?', options: ['Trade-offs and edge cases', 'No need for examples', 'Only pseudocode', 'Only API names'], answer: 'Trade-offs and edge cases' },
          { prompt: 'Which data structure helps build prefix search?', options: ['Trie', 'HashSet', 'LinkedList', 'Heap'], answer: 'Trie' },
          { prompt: 'Microsoft-style preparation values what?', options: ['Clear communication', 'Guessing fast', 'Ignoring constraints', 'Skipping complexity'], answer: 'Clear communication' }
        ],
        dsaQuestions: [
          { title: 'Valid Parentheses', difficulty: 'Easy', prompt: 'Determine if the input string of brackets is valid.' },
          { title: 'Find Minimum in Rotated Sorted Array', difficulty: 'Medium', prompt: 'Find the minimum element in a rotated sorted array.' },
          { title: 'Group Anagrams', difficulty: 'Medium', prompt: 'Group strings that are anagrams of each other.' }
        ],
        hrPrompt: 'Share a moment when you had to learn a new tool or technology quickly and how you adapted.'
      },
      'Software Engineer': {
        mcqs: [
          { prompt: 'Which architecture trait often matters in Microsoft roles?', options: ['Maintainability', 'Color contrast', 'Brand identity', 'Animation timing'], answer: 'Maintainability' },
          { prompt: 'What is a common topic in Microsoft systems interviews?', options: ['Caching and consistency', 'Logo design', 'Motion theory', 'Copywriting'], answer: 'Caching and consistency' },
          { prompt: 'For Microsoft, a strong answer should include what?', options: ['Reasoning with constraints', 'No validation', 'No test cases', 'Only one approach'], answer: 'Reasoning with constraints' },
          { prompt: 'Which problem type is common for Microsoft interviews?', options: ['String and array manipulation', 'Audio editing', 'Video compression', 'Typography'], answer: 'String and array manipulation' },
          { prompt: 'What is useful during a Microsoft interview?', options: ['Clarifying assumptions', 'Avoiding examples', 'Guessing the solution', 'Ignoring edge cases'], answer: 'Clarifying assumptions' }
        ],
        dsaQuestions: [
          { title: 'K Closest Points to Origin', difficulty: 'Medium', prompt: 'Return the k closest points to the origin from a list of points.' },
          { title: 'Course Schedule', difficulty: 'Medium', prompt: 'Determine if all courses can be completed given prerequisites.' },
          { title: 'Maximum Depth of Binary Tree', difficulty: 'Easy', prompt: 'Find the maximum depth of a binary tree.' }
        ],
        hrPrompt: 'Describe a time you handled a disagreement in a team and how you resolved it.'
      }
    }
  },
  Amazon: {
    roleProfiles: {
      'SDE Intern': {
        mcqs: [
          { prompt: 'Amazon interviews commonly emphasize which principle?', options: ['Customer obsession', 'Visual design', 'Typography', 'Animation'], answer: 'Customer obsession' },
          { prompt: 'A strong Amazon answer often begins with what?', options: ['Understanding the problem from the user perspective', 'Random assumptions', 'A guess at the API', 'A syntax snippet'], answer: 'Understanding the problem from the user perspective' },
          { prompt: 'Which topic appears frequently in Amazon coding interviews?', options: ['Arrays and hash maps', 'Color theory', 'CAD', 'Photoshop'], answer: 'Arrays and hash maps' },
          { prompt: 'What is an important Amazon leadership principle?', options: ['Ownership', 'Avoiding accountability', 'Minimal communication', 'Rigid planning'], answer: 'Ownership' },
          { prompt: 'Amazon-style preparation values which habit?', options: ['Thinking through trade-offs', 'Copying solutions', 'Ignoring constraints', 'Skipping review'], answer: 'Thinking through trade-offs' }
        ],
        dsaQuestions: [
          { title: 'Contains Duplicate', difficulty: 'Easy', prompt: 'Determine whether an array contains any duplicates.' },
          { title: 'Product of Array Except Self', difficulty: 'Medium', prompt: 'Return an array where each element is the product of all others except itself.' },
          { title: 'Top K Frequent Words', difficulty: 'Medium', prompt: 'Return the k most frequent words from a stream of strings.' }
        ],
        hrPrompt: 'Tell me about a time you took ownership of a project and delivered a result.'
      },
      'Software Engineer': {
        mcqs: [
          { prompt: 'Amazon values which mindset in engineering interviews?', options: ['Operational excellence', 'Visual hierarchy', 'Audio mixing', 'Static styling'], answer: 'Operational excellence' },
          { prompt: 'A common Amazon interview topic is which type of system design?', options: ['Scalable distributed systems', 'Print design', 'Typography systems', 'Motion systems'], answer: 'Scalable distributed systems' },
          { prompt: 'What should you highlight in Amazon behavioral answers?', options: ['Impact and ownership', 'Only technical jargon', 'No metrics', 'No reflection'], answer: 'Impact and ownership' },
          { prompt: 'Which structure is useful for designing a cache?', options: ['HashMap', 'Pyramid', 'Canvas', 'Audio graph'], answer: 'HashMap' },
          { prompt: 'What is a strong Amazon interview habit?', options: ['Asking clarifying questions', 'Producing code immediately', 'Ignoring constraints', 'Avoiding examples'], answer: 'Asking clarifying questions' }
        ],
        dsaQuestions: [
          { title: 'Three Sum', difficulty: 'Medium', prompt: 'Find all unique triplets that sum to zero.' },
          { title: 'Binary Search Tree Iterator', difficulty: 'Medium', prompt: 'Implement an iterator over a BST.' },
          { title: 'Longest Consecutive Sequence', difficulty: 'Medium', prompt: 'Find the length of the longest consecutive sequence in an unsorted array.' }
        ],
        hrPrompt: 'Describe a situation where you improved a process or product and the measurable impact.'
      }
    }
  },
  Meta: {
    roleProfiles: {
      'SDE Intern': {
        mcqs: [
          { prompt: 'Meta interviews often test which skill?', options: ['Product thinking', 'Logo creation', 'Color theory', '3D rendering'], answer: 'Product thinking' },
          { prompt: 'What is a strong Meta-style approach to interviews?', options: ['Reason about user impact', 'Avoid constraints', 'Guess the answer', 'Skip examples'], answer: 'Reason about user impact' },
          { prompt: 'Which topic often shows up in Meta coding rounds?', options: ['Graphs and trees', 'Branding', 'Layout systems', 'Typography'], answer: 'Graphs and trees' },
          { prompt: 'Why is communication important in Meta interviews?', options: ['To explain trade-offs to product teams', 'To reduce debugging', 'To avoid testing', 'To hide assumptions'], answer: 'To explain trade-offs to product teams' },
          { prompt: 'What is a common focus for Meta engineering prep?', options: ['Building scalable user-facing features', 'Styling static pages', 'Printing documents', 'Audio mixing'], answer: 'Building scalable user-facing features' }
        ],
        dsaQuestions: [
          { title: 'Find Duplicate Number', difficulty: 'Easy', prompt: 'Find the duplicate number in an array of size n+1 with values 1 to n.' },
          { title: 'Clone Graph', difficulty: 'Medium', prompt: 'Return a deep copy of a connected undirected graph.' },
          { title: 'Word Ladder', difficulty: 'Hard', prompt: 'Transform one word into another by changing one letter at a time.' }
        ],
        hrPrompt: 'Discuss a time you built something that improved a user experience or team process.'
      },
      'Software Engineer': {
        mcqs: [
          { prompt: 'Meta often evaluates which engineering quality?', options: ['Impact', 'Visual novelty', 'Typefaces', 'Branding consistency'], answer: 'Impact' },
          { prompt: 'What is common in Meta system design rounds?', options: ['Feed ranking and scale', 'Iconography', 'Wireframe layout', 'Typography'], answer: 'Feed ranking and scale' },
          { prompt: 'How should you approach a Meta behavioral answer?', options: ['Tie it to user impact and execution', 'Avoid specific metrics', 'Focus only on code', 'Skip the result'], answer: 'Tie it to user impact and execution' },
          { prompt: 'Which data structure is useful for social graph features?', options: ['Graph', 'Queue', 'Stack', 'Set'], answer: 'Graph' },
          { prompt: 'What is a useful Meta prep habit?', options: ['Discuss trade-offs clearly', 'Memorize syntax only', 'Ignore edge cases', 'Avoid code review'], answer: 'Discuss trade-offs clearly' }
        ],
        dsaQuestions: [
          { title: 'Serialize and Deserialize Binary Tree', difficulty: 'Hard', prompt: 'Implement serialization and deserialization for a binary tree.' },
          { title: 'Subarray Sum Equals K', difficulty: 'Medium', prompt: 'Find the number of subarrays whose sum is exactly k.' },
          { title: 'Kth Largest Element in an Array', difficulty: 'Medium', prompt: 'Find the kth largest element in an unsorted array.' }
        ],
        hrPrompt: 'Tell me about a product or feature you improved and the measurable outcome.'
      }
    }
  },
  Apple: {
    roleProfiles: {
      'SDE Intern': {
        mcqs: [
          { prompt: 'Apple interviews often value which quality?', options: ['Attention to detail', 'Visual noise', 'Rapid guesswork', 'Loose assumptions'], answer: 'Attention to detail' },
          { prompt: 'What is a common Apple coding focus?', options: ['Data structures and clean solutions', 'Only memory layout', 'Only typography', 'Only UI animation'], answer: 'Data structures and clean solutions' },
          { prompt: 'What should you highlight in Apple-style answers?', options: ['Precision and clarity', 'Guessing quickly', 'Broad generalities', 'Avoiding examples'], answer: 'Precision and clarity' },
          { prompt: 'Which concept is useful for systems thinking?', options: ['Performance optimization', 'Branding', 'Layout planning', 'Illustration'], answer: 'Performance optimization' },
          { prompt: 'Apple prep often rewards which habit?', options: ['Explaining your reasoning step by step', 'Skipping edge cases', 'Avoiding communication', 'Copying templates'], answer: 'Explaining your reasoning step by step' }
        ],
        dsaQuestions: [
          { title: 'Best Time to Buy and Sell Stock', difficulty: 'Easy', prompt: 'Find the maximum profit from a single transaction.' },
          { title: 'Palindrome Linked List', difficulty: 'Medium', prompt: 'Check whether a linked list is a palindrome.' },
          { title: 'Search in Rotated Sorted Array', difficulty: 'Medium', prompt: 'Search for a target in a rotated sorted array.' }
        ],
        hrPrompt: 'Describe a project where you focused on quality, user experience, and attention to detail.'
      },
      'Software Engineer': {
        mcqs: [
          { prompt: 'Apple engineering interviews often test which factor?', options: ['Thoughtful design', 'Color matching', 'Layout rhythm', 'Typography',], answer: 'Thoughtful design' },
          { prompt: 'What matters in an Apple systems answer?', options: ['Low-level performance and trade-offs', 'Only pretty UI', 'Marketing slogans', 'Shortcut syntax'], answer: 'Low-level performance and trade-offs' },
          { prompt: 'Which approach fits Apple behavioral prep?', options: ['Specific stories with impact', 'Generic claims', 'No examples', 'Over-verbosity'], answer: 'Specific stories with impact' },
          { prompt: 'Which data structure suits frequent lookups?', options: ['HashMap', 'LinkedList', 'Tree with no children', 'Queue'], answer: 'HashMap' },
          { prompt: 'What is a key Apple mindset?', options: ['Polish and clarity', 'Speed without structure', 'Overcomplication', 'Avoiding feedback'], answer: 'Polish and clarity' }
        ],
        dsaQuestions: [
          { title: 'Maximum Subarray', difficulty: 'Medium', prompt: 'Find the contiguous subarray with the largest sum.' },
          { title: 'Binary Tree Maximum Path Sum', difficulty: 'Hard', prompt: 'Find the maximum path sum in a binary tree.' },
          { title: 'Implement Trie', difficulty: 'Medium', prompt: 'Design and implement a trie data structure.' }
        ],
        hrPrompt: 'Share a story where your attention to detail improved a user experience or a product outcome.'
      }
    }
  }
};

function shuffleQuestions(items) {
  const copy = [...items];
  for (let i = copy.length - 1; i > 0; i -= 1) {
    const j = Math.floor(Math.random() * (i + 1));
    [copy[i], copy[j]] = [copy[j], copy[i]];
  }
  return copy;
}

export function selectCompanyInterview(companyName, role = 'SDE Intern') {
  const normalizedCompany = companyName?.trim() || 'Google';
  const blueprint = companyBlueprints[normalizedCompany] || companyBlueprints.Google;
  const profile = blueprint.roleProfiles[role] || blueprint.roleProfiles['SDE Intern'];
  const mathAptitudeMcqs = shuffleQuestions(baseMcqPool).slice(0, 25);

  return {
    company: normalizedCompany,
    role,
    mcqs: mathAptitudeMcqs,
    dsaQuestions: shuffleQuestions(profile.dsaQuestions).slice(0, 3),
    hrPrompt: profile.hrPrompt,
    summary: `${normalizedCompany} ${role} prep pack with 25 fresh math and aptitude MCQs, 3 DSA questions, and an HR round.`
  };
}
