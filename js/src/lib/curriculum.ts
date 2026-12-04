// ------------------------------------------------------------------
// 3-Week JavaScript Sprint — curriculum data (daily plan v2)
// Audience: students who already know HTML & CSS (complete JS beginners)
// Format:  21 daily missions (W1D1 → W3D7) + weekly project + quiz
// ------------------------------------------------------------------

export interface Topic {
  id: string;
  title: string;
  minutes: number;
  detail: string;
}

export interface Exercise {
  id: string;
  title: string;
  difficulty: "Warm-up" | "Easy" | "Medium";
  prompt: string;
  hint: string;
  solution: string;
  solutionNote?: string;
}

export interface QuizQuestion {
  question: string;
  options: string[];
  answer: number;
  explanation: string;
}

export interface DocLink {
  label: string;
  url: string;
}

export interface DayTask {
  id: string;
  text: string; // English — the primary line
  ar: string; // full Arabic translation, rendered under the English line
}

export type DayKind = "study" | "build" | "ship";

export interface Day {
  id: string; // "w1d1"
  code: string; // "W1D1"
  day: number; // 1–7
  title: string;
  subtitle: string;
  minutes: number; // estimated focus time for the whole day
  kind: DayKind; // study day · build day · ship day
  tasks: DayTask[]; // the day's task list
  topics: Topic[];
  exercises: Exercise[];
  docs: DocLink[];
}

export interface Project {
  id: string;
  title: string;
  tagline: string;
  description: string;
  requirements: string[];
  hints: string[];
  stretch: string[];
  milestones?: { title: string; detail: string }[];
}

export interface Quiz {
  id: string;
  title: string;
  description: string;
  questions: QuizQuestion[];
}

export interface Week {
  id: string;
  number: number;
  theme: string;
  title: string;
  subtitle: string;
  outcome: string;
  accent: "gold" | "champagne" | "bronze";
  days: Day[];
  project: Project;
  quiz: Quiz;
}

// ---------- helper: build ids deterministically ----------
const withTopicIds = (dayId: string, topics: Omit<Topic, "id">[]): Topic[] =>
  topics.map((t, i) => ({ ...t, id: `${dayId}-t${i + 1}` }));

// tasks are given as [english, arabic] pairs
const withTaskIds = (dayId: string, tasks: [string, string][]): DayTask[] =>
  tasks.map(([text, ar], i) => ({ id: `${dayId}-task${i + 1}`, text, ar }));

const withExerciseIds = (dayId: string, exs: Omit<Exercise, "id">[]): Exercise[] =>
  exs.map((e, i) => ({ ...e, id: `${dayId}-e${i + 1}` }));

// =================================================================
//  WEEK 1 — JavaScript Language Core
// =================================================================
const week1: Week = {
  id: "w1",
  number: 1,
  theme: "JavaScript Language Core",
  title: "Learn the Language",
  subtitle:
    "Syntax, data, decisions, loops and functions — one focused mission every day, the JavaScript core every React developer needs.",
  outcome:
    "By the end of this week you can read any beginner JS snippet and write small logic-only programs from scratch.",
  accent: "gold",
  days: [
    {
      id: "w1d1",
      code: "W1D1",
      day: 1,
      title: "Hello, JavaScript",
      subtitle: "First script, the console & where JS runs",
      minutes: 45,
      kind: "study",
      tasks: withTaskIds("w1d1", [
        [
          "Create your sprint folder: index.html + script.js linked with defer",
          "أنشئ مجلد السبرينت الخاص بك: ملف index.html + ملف script.js مربوط بـ defer",
        ],
        [
          "Log 3 messages to the console and open DevTools (F12)",
          "اطبع 3 رسائل في الـ console وافتح أدوات المطوّرين DevTools بالضغط على F12",
        ],
        [
          "Write a comment block describing what you want from these 3 weeks",
          "اكتب كتلة تعليقات comment تصف ماذا تريد أن تحقّقه خلال هذه الأسابيع الثلاثة",
        ],
      ]),
      topics: withTopicIds("w1d1", [
        {
          title: "What JavaScript is — and where it runs",
          minutes: 10,
          detail:
            "The engine inside your browser (V8 in Chrome), Node.js on servers, and why JS powers roughly 98% of all websites. Dynamically typed, single-threaded, endlessly evolving.",
        },
        {
          title: "Connecting JS to your HTML",
          minutes: 10,
          detail:
            "The <script> tag: inline vs external files, why scripts go at the end of <body>, and the defer attribute.",
        },
        {
          title: "console.log & comments",
          minutes: 10,
          detail:
            "Your lifelong debugging friend — plus // and /* */ comments. Open DevTools with F12 and live-reload your first log.",
        },
      ]),
      exercises: [],
      docs: [
        { label: "MDN — JavaScript First Steps", url: "https://developer.mozilla.org/en-US/docs/Learn/JavaScript/First_steps" },
        { label: "W3Schools — JS Introduction", url: "https://www.w3schools.com/js/js_intro.asp" },
        { label: "roadmap.sh — JavaScript", url: "https://roadmap.sh/javascript" },
      ],
    },
    {
      id: "w1d2",
      code: "W1D2",
      day: 2,
      title: "Data & Variables",
      subtitle: "let, const and the 7 primitive types",
      minutes: 70,
      kind: "study",
      tasks: withTaskIds("w1d2", [
        [
          "Declare your developer profile with const / let (name, age, editor, isLearningJS)",
          "عرّف ملفك الشخصي كمطوّر باستخدام const و let — الاسم والعمر والمحرر المفضّل وقيمة isLearningJS",
        ],
        [
          "Predict each typeof result on paper, then verify in the console",
          "توقّع نتيجة كل typeof على الورق أولًا، ثم تحقّق منها في الـ console",
        ],
      ]),
      topics: withTopicIds("w1d2", [
        {
          title: "Variables — let, const (and legacy var)",
          minutes: 20,
          detail:
            "Declaring and reassigning, naming rules (camelCase), const by default / let when the value changes — and why var is history.",
        },
        {
          title: "Data types — 7 primitives, then objects & arrays",
          minutes: 20,
          detail:
            "string, number, boolean, null, undefined, symbol, bigint — then objects {} and arrays []. The typeof operator, and the famous typeof null === \"object\" quirk.",
        },
      ]),
      exercises: withExerciseIds("w1d2", [
        {
          title: "My Developer Profile",
          difficulty: "Warm-up",
          prompt:
            "Create variables for your name, age, favorite editor and a boolean isLearningJS = true. Print one clean summary sentence to the console.",
          hint: "Try string concatenation with + first, then rebuild it with a template literal: `My name is ${name}...`",
          solution: `const name = "Sarah";
const age = 21;
const isLearningJS = true;
const favoriteEditor = "VS Code";

console.log(
  \`\${name} (\${age}) — coding in \${favoriteEditor}. Learning JS: \${isLearningJS}.\`
);`,
          solutionNote:
            "Template literals (backticks + ${}) are the modern standard — you will type them constantly in React.",
        },
      ]),
      docs: [
        { label: "W3Schools — JS Variables", url: "https://www.w3schools.com/js/js_variables.asp" },
        { label: "W3Schools — JS Data Types", url: "https://www.w3schools.com/js/js_datatypes.asp" },
      ],
    },
    {
      id: "w1d3",
      code: "W1D3",
      day: 3,
      title: "Operators & Coercion",
      subtitle: 'math, logic — and why "5" + 2 === "52"',
      minutes: 80,
      kind: "study",
      tasks: withTaskIds("w1d3", [
        [
          "Compute a small shopping total using + % and ** operators",
          "احسب مجموع مشتريات بسيطًا باستخدام المعاملات + و % و **",
        ],
        [
          "Write every coercion guess down BEFORE running it — that is the exercise",
          "اكتب توقّعاتك لكل عملية coercion قبل تشغيلها — التمرين كلّه في هذه الخطوة",
        ],
      ]),
      topics: withTopicIds("w1d3", [
        {
          title: "Operators — arithmetic, comparison, logical",
          minutes: 15,
          detail:
            "+ - * / % **, increments, == vs === (always use ===), && || ! and short-circuit evaluation.",
        },
        {
          title: "Type coercion — why \"5\" + 2 === \"52\"",
          minutes: 10,
          detail:
            "Implicit conversion between types and the explicit tools: Number(), String(), Boolean().",
        },
      ]),
      exercises: withExerciseIds("w1d3", [
        {
          title: "Temperature Converter",
          difficulty: "Easy",
          prompt:
            "Store a temperature in Celsius, convert it to Fahrenheit (F = C × 9/5 + 32) and print both. Then go the other way: a Fahrenheit value back to Celsius.",
          hint: "F = C * 9 / 5 + 32 and C = (F - 32) * 5 / 9 — × and ÷ become * and /.",
          solution: `const celsius = 30;
const fahrenheit = celsius * 9 / 5 + 32;
console.log(\`\${celsius}°C = \${fahrenheit}°F\`);

const f = 86;
const c = (f - 32) * 5 / 9;
console.log(\`\${f}°F = \${c.toFixed(1)}°C\`);`,
          solutionNote: ".toFixed(1) rounds to one decimal — perfect for temperatures.",
        },
        {
          title: "Coercion Detective",
          difficulty: "Medium",
          prompt:
            'Predict these BEFORE running them, then verify in the console: "5" + 3, "5" - 3, "5" == 5, "5" === 5, typeof null, 1 + true. Write your guesses down first — that is the exercise.',
          hint: "+ prefers strings, - forces numbers, == converts, === compares type AND value.",
          solution: `"5" + 3    // "53"   → string wins with +
"5" - 3    // 2      → minus forces numbers
"5" == 5   // true   → loose equality converts
"5" === 5  // false  → different types, strict
typeof null // "object" → a historic JS bug, kept forever
1 + true   // 2      → true becomes 1`,
          solutionNote: "Rule of thumb for life: always compare with ===.",
        },
      ]),
      docs: [
        { label: "W3Schools — JS Operators", url: "https://www.w3schools.com/js/js_operators.asp" },
        { label: "MDN — Equality comparisons", url: "https://developer.mozilla.org/en-US/docs/Web/JavaScript/Equality_comparisons_and_sameness" },
      ],
    },
    {
      id: "w1d4",
      code: "W1D4",
      day: 4,
      title: "Making Decisions",
      subtitle: "truthy & falsy, if/else, switch and the ternary",
      minutes: 60,
      kind: "study",
      tasks: withTaskIds("w1d4", [
        [
          "Write a tiny traffic-light function: color in → action out",
          "اكتب دالة صغيرة لإشارة المرور: تستقبل اللون وتُرجع التصرف المناسب",
        ],
        [
          "Rebuild one if/else chain as a one-line ternary",
          "أعد بناء سلسلة if/else واحدة بالـ ternary في سطر واحد",
        ],
      ]),
      topics: withTopicIds("w1d4", [
        {
          title: "Conditionals — if / else if / else",
          minutes: 20,
          detail:
            "Truthy and falsy values (0, \"\", null, undefined and NaN are falsy — everything else is truthy), plus nesting conditions.",
        },
        {
          title: "switch & the ternary operator",
          minutes: 15,
          detail:
            "condition ? a : b — the one-liner you will meet inside JSX on day one of React.",
        },
      ]),
      exercises: withExerciseIds("w1d4", [
        {
          title: "Grade Classifier",
          difficulty: "Medium",
          prompt:
            'Write a function grade(score) that returns "A" for ≥ 90, "B" for ≥ 80, "C" for ≥ 70, "D" for ≥ 60 and "F" below. Test with 95, 72 and 58.',
          hint: "if / else if chains check top-down and stop at the first match — exactly what you need.",
          solution: `function grade(score) {
  if (score >= 90) return "A";
  else if (score >= 80) return "B";
  else if (score >= 70) return "C";
  else if (score >= 60) return "D";
  return "F";
}

console.log(grade(95)); // "A"
console.log(grade(72)); // "C"
console.log(grade(58)); // "F"`,
          solutionNote: "A function stops the moment it hits return — the final F needs no else.",
        },
      ]),
      docs: [
        { label: "W3Schools — JS Conditions", url: "https://www.w3schools.com/js/js_if_else.asp" },
        { label: "MDN — Making decisions in code", url: "https://developer.mozilla.org/en-US/docs/Learn/JavaScript/Building_blocks/conditionals" },
      ],
    },
    {
      id: "w1d5",
      code: "W1D5",
      day: 5,
      title: "Loops",
      subtitle: "for, while, break & continue",
      minutes: 50,
      kind: "study",
      tasks: withTaskIds("w1d5", [
        [
          "Rewrite FizzBuzz with a while loop instead of for",
          "أعد كتابة FizzBuzz بحلقة while بدلًا من for",
        ],
        [
          "Print only even numbers 0–20 using continue",
          "اطبع الأرقام الزوجية فقط من 0 إلى 20 باستخدام continue",
        ],
      ]),
      topics: withTopicIds("w1d5", [
        {
          title: "Loops — for, while, break & continue",
          minutes: 25,
          detail:
            "The classic for with let i = 0, while for open-ended repetition, and exiting early.",
        },
      ]),
      exercises: withExerciseIds("w1d5", [
        {
          title: "FizzBuzz",
          difficulty: "Easy",
          prompt:
            'Print numbers 1–100. For multiples of 3 print "Fizz", for 5 print "Buzz", for both "FizzBuzz". The classic interview warm-up.',
          hint: "Check the combined case first — if (i % 15 === 0). Order matters.",
          solution: `for (let i = 1; i <= 100; i++) {
  if (i % 15 === 0) console.log("FizzBuzz");
  else if (i % 3 === 0) console.log("Fizz");
  else if (i % 5 === 0) console.log("Buzz");
  else console.log(i);
}`,
        },
      ]),
      docs: [
        { label: "W3Schools — JS Loops", url: "https://www.w3schools.com/js/js_loop_for.asp" },
        { label: "javascript.info — Loops", url: "https://javascript.info/while-for" },
      ],
    },
    {
      id: "w1d6",
      code: "W1D6",
      day: 6,
      title: "Functions & Scope",
      subtitle: "declarations, arrow functions and where variables live",
      minutes: 85,
      kind: "study",
      tasks: withTaskIds("w1d6", [
        [
          "Convert one declared function into an arrow function",
          "حوّل دالة معرّفة بطريقة عادية إلى دالة arrow function",
        ],
        [
          "Guess which variables stay visible inside a nested block — then test it",
          "خمّن أيّ المتغيرات تبقى مرئية داخل block متداخل — ثم اختبر توقّعك",
        ],
      ]),
      topics: withTopicIds("w1d6", [
        {
          title: "Functions — declaration, parameters, return",
          minutes: 25,
          detail:
            "The DRY principle, parameters vs arguments, default parameters — and why a function with no return gives undefined.",
        },
        {
          title: "Arrow functions",
          minutes: 15,
          detail:
            "const double = (n) => n * 2 — implicit returns, and why array methods demand them.",
        },
        {
          title: "Scope — global, function & block",
          minutes: 15,
          detail:
            "Where variables live, why { } blocks create boundaries, and the closure trap everyone meets once.",
        },
      ]),
      exercises: withExerciseIds("w1d6", [
        {
          title: "Password Strength Checker",
          difficulty: "Medium",
          prompt:
            'Write an arrow function checkPassword(pw) that returns "weak" if it is under 8 characters, "medium" if it contains any digit (loop with Number() — no regex yet), and "strong" at 12+ characters.',
          hint: "Loop over pw with for...of; if Number(ch) is not NaN, the char is a digit.",
          solution: `const checkPassword = (pw) => {
  if (pw.length >= 12) return "strong";
  if (pw.length < 8) return "weak";

  for (const ch of pw) {
    if (!isNaN(Number(ch))) return "medium";
  }
  return "weak";
};`,
          solutionNote: "isNaN(Number(ch)) is false when ch is a digit — a handy trick before regex.",
        },
      ]),
      docs: [
        { label: "MDN — Functions Guide", url: "https://developer.mozilla.org/en-US/docs/Web/JavaScript/Guide/Functions" },
        { label: "javascript.info — Functions", url: "https://javascript.info/function-basics" },
      ],
    },
    {
      id: "w1d7",
      code: "W1D7",
      day: 7,
      title: "Ship Day — Number Detective",
      subtitle: "build the project, pass the quiz, wrap the week",
      minutes: 120,
      kind: "ship",
      tasks: withTaskIds("w1d7", [
        [
          "Build Number Detective — tick the milestones in the project card below",
          "ابنِ مشروع Number Detective — وعلّم المراحل milestones في بطاقة المشروع بالأسفل",
        ],
        [
          "Pass the Week 1 quiz on the Quizzes page (target: 4/6 or better)",
          "اجتز اختبار الأسبوع الأول من صفحة الاختبارات — الهدف: 4/6 أو أعلى",
        ],
        [
          "Re-read the weakest topic your quiz exposed — fix it before Week 2",
          "أعد قراءة أضعف موضوع كشفه الاختبار — وعالجه قبل بدء الأسبوع الثاني",
        ],
      ]),
      topics: [],
      exercises: [],
      docs: [
        { label: "MDN — Math.random()", url: "https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Math/random" },
      ],
    },
  ],
  project: {
    id: "w1-project",
    title: "Number Detective",
    tagline: "A guessing game that secretly drills everything from Week 1",
    description:
      "The computer picks a secret number between 1 and 100. The player guesses through prompt(), gets \"too high / too low\" hints, and the game ends with the attempt count. It looks tiny — but it combines variables, Math.random, loops, conditionals and functions: your first real program.",
    requirements: [
      "Generate a secret number with Math.floor(Math.random() * 100) + 1",
      "Loop while the guess is wrong, reading guesses with prompt() and Number()",
      'Compare and answer "too high", "too low" or "correct!"',
      "Count attempts and show the number when the player wins",
      "Bonus: offer a replay, or difficulty levels (easy = 10 guesses, hard = 5)",
    ],
    hints: [
      "while (guess !== secret) is the whole engine — update guess inside the loop or you build an infinite one.",
      "Wrap the game in a function play() so replay becomes a one-line call.",
      "Math.random() gives 0.0–0.999... so Math.floor(x * 100) + 1 covers 1–100.",
    ],
    stretch: ["Replay round", "Difficulty levels (5 / 10 / 20 guesses allowed)", "High-score stored between rounds"],
  },
  quiz: {
    id: "w1-quiz",
    title: "Week 1 Checkpoint",
    description: "6 questions · 10 minutes · under 4/6 means re-read the weakest topic.",
    questions: [
      {
        question: "Which declaration should you use for a value you never reassign?",
        options: ["var", "let", "const", "static"],
        answer: 2,
        explanation: "const by default — let only when the value must change. var belongs to the past.",
      },
      {
        question: 'What does typeof "42" return?',
        options: ['"number"', '"string"', '"integer"', "undefined"],
        answer: 1,
        explanation: "A quoted value is a string, no matter what is inside. typeof returns the type name as a string.",
      },
      {
        question: '"10" + 5 evaluates to…',
        options: ["15", '"105"', "NaN", "an error"],
        answer: 1,
        explanation: '+ with a string concatenates → "105". "10" - 5 would be 5, because - forces numbers.',
      },
      {
        question: "=== differs from == because it…",
        options: ["is faster", "also compares types, not just values", "works only with numbers", "compares memory addresses"],
        answer: 1,
        explanation: 'Strict equality: no type conversion. "5" === 5 is false while "5" == 5 is true. Prefer === always.',
      },
      {
        question: "A function with no return statement returns…",
        options: ["null", "0", "undefined", "NaN"],
        answer: 2,
        explanation: "undefined — the classic interview answer. null is a value you assign on purpose; missing returns are undefined.",
      },
      {
        question: "for (let i = 0; i < 3; i++) runs its body…",
        options: ["2 times", "3 times", "4 times", "infinitely"],
        answer: 1,
        explanation: "i = 0, 1, 2 → 3 runs. The check happens before each iteration; when i becomes 3 the loop stops.",
      },
    ],
  },
};

// =================================================================
//  WEEK 2 — The DOM: Make Pages Alive
// =================================================================
const week2: Week = {
  id: "w2",
  number: 2,
  theme: "The DOM & Real Interactivity",
  title: "Make Your Pages Alive",
  subtitle:
    "Select, change and react — plus arrays, objects and ES6 tools. Seven daily missions ending in a real to-do app.",
  outcome:
    "By the end of this week you ship a working TaskFlow app: real events, real state, and data that survives a refresh.",
  accent: "champagne",
  days: [
    {
      id: "w2d1",
      code: "W2D1",
      day: 1,
      title: "Meet the DOM",
      subtitle: "the live tree & selecting elements",
      minutes: 45,
      kind: "study",
      tasks: withTaskIds("w2d1", [
        [
          "Build a practice page with 5 elements: an id, a class, a tag, a nested pair, a form input",
          "ابنِ صفحة تدريب بها 5 عناصر: عنصر بـ id، وعنصر بـ class، ووسم مباشر، وزوج متداخل، وحقل input داخل نموذج form",
        ],
        [
          "Select all 5 with querySelector / querySelectorAll and log each result",
          "حدّد العناصر الخمسة كلها باستخدام querySelector / querySelectorAll واطبع كل نتيجة",
        ],
        [
          "Prove they are live objects — log the textContent of one",
          "أثبت أنها كائنات حيّة — اطبع قيمة textContent لأحدها",
        ],
      ]),
      topics: withTopicIds("w2d1", [
        {
          title: "What the DOM actually is",
          minutes: 10,
          detail:
            "The browser turns your HTML into a live tree of objects that JavaScript can read and rewrite. document is the entry point.",
        },
        {
          title: "Selecting elements — querySelector & friends",
          minutes: 20,
          detail:
            'document.querySelector("#id" | ".class" | "tag") → the first match; querySelectorAll → every match as a NodeList you can forEach.',
        },
      ]),
      exercises: [],
      docs: [
        { label: "MDN — Manipulating documents", url: "https://developer.mozilla.org/en-US/docs/Learn/JavaScript/Client-side_web_APIs/Manipulating_documents" },
        { label: "W3Schools — JS DOM Introduction", url: "https://www.w3schools.com/js/js_htmldom.asp" },
      ],
    },
    {
      id: "w2d2",
      code: "W2D2",
      day: 2,
      title: "Change the Page",
      subtitle: "textContent, value & classList",
      minutes: 60,
      kind: "study",
      tasks: withTaskIds("w2d2", [
        [
          "Rewrite a heading's text from JS on a button click",
          "أعد كتابة نص عنوان heading من الـ JavaScript عند الضغط على زر",
        ],
        [
          "Toggle a CSS class through classList — let your CSS do the styling",
          "بدّل كلاس CSS عبر classList — ودَع ملف الـ CSS يتولّى التنسيق",
        ],
      ]),
      topics: withTopicIds("w2d2", [
        {
          title: "Changing things — textContent, value & classList",
          minutes: 25,
          detail:
            "textContent for safe text, .value for inputs, classList.add / remove / toggle to style through CSS classes instead of inline styles.",
        },
      ]),
      exercises: withExerciseIds("w2d2", [
        {
          title: "Color Flipper",
          difficulty: "Easy",
          prompt:
            "A button that cycles the page background through an array of 5 hex colors on every click — no CSS animation, pure JS.",
          hint: "Keep an index variable outside the listener and increment it with % colors.length.",
          solution: `const colors = ["#f9fafb", "#fef3c7", "#d1fae5", "#fce7f3", "#e0e7ff"];
let i = 0;

document.querySelector("#flip").addEventListener("click", () => {
  i = (i + 1) % colors.length;
  document.body.style.background = colors[i];
});`,
          solutionNote: "i = (i + 1) % length is the eternal cycle-an-array idiom — remember it.",
        },
      ]),
      docs: [
        { label: "W3Schools — JS HTML DOM Methods", url: "https://www.w3schools.com/js/js_htmldom_methods.asp" },
      ],
    },
    {
      id: "w2d3",
      code: "W2D3",
      day: 3,
      title: "Events & Forms",
      subtitle: "addEventListener and the event object",
      minutes: 70,
      kind: "study",
      tasks: withTaskIds("w2d3", [
        [
          "Log e.target and e.key on a keypress — inspect what actually arrives",
          "اطبع e.target و e.key عند الضغط على أي مفتاح — وافحص ما يصل فعلًا إلى الحدث",
        ],
        [
          "Stop a form submit from reloading the page with one line",
          "امنع إعادة تحميل الصفحة عند إرسال النموذج form بسطر واحد فقط",
        ],
      ]),
      topics: withTopicIds("w2d3", [
        {
          title: "Listening — addEventListener",
          minutes: 25,
          detail:
            "click, input, submit, keydown — naming the handler function instead of writing it inline, and what removing a listener means.",
        },
        {
          title: "The event object & forms",
          minutes: 20,
          detail:
            "e.target, e.key, and e.preventDefault() — the single line that stops a form submit from reloading your page.",
        },
      ]),
      exercises: withExerciseIds("w2d3", [
        {
          title: "Dark Mode Toggle",
          difficulty: "Medium",
          prompt:
            'A button that toggles a "dark-mode" class on <body> and swaps its own label between "Switch to dark" and "Switch to light". Your CSS skills style what the class triggers.',
          hint: "One listener, two actions: classList.toggle on body + update button.textContent.",
          solution: `const btn = document.querySelector("#theme");

btn.addEventListener("click", () => {
  const dark = document.body.classList.toggle("dark-mode");
  btn.textContent = dark ? "Switch to light" : "Switch to dark";
});`,
          solutionNote: "classList.toggle returns true when the class was added — perfect feedback for label switching.",
        },
      ]),
      docs: [
        { label: "MDN — addEventListener", url: "https://developer.mozilla.org/en-US/docs/Web/API/EventTarget/addEventListener" },
        { label: "javascript.info — Introduction to events", url: "https://javascript.info/introduction-browser-events" },
      ],
    },
    {
      id: "w2d4",
      code: "W2D4",
      day: 4,
      title: "Lab — Live Character Counter",
      subtitle: "build along: select → listen → update",
      minutes: 55,
      kind: "study",
      tasks: withTaskIds("w2d4", [
        [
          "Build the counter following the topic walkthrough",
          "ابنِ العدّاد باتباع الشرح الموجود في مواضيع اليوم",
        ],
        [
          "Rebuild it alone from a blank file — no peeking",
          "أعد بناءه بنفسك من ملف فارغ — دون النظر إلى الكود السابق",
        ],
      ]),
      topics: withTopicIds("w2d4", [
        {
          title: "Build along: live character counter",
          minutes: 25,
          detail:
            "A textarea, a counter, and a warning color under 10 remaining characters — your first three-way wiring: select → listen → update.",
        },
      ]),
      exercises: withExerciseIds("w2d4", [
        {
          title: "Live Character Counter",
          difficulty: "Medium",
          prompt:
            "A textarea with a \"X characters left\" counter that updates on every keystroke and turns red when fewer than 10 remain.",
          hint: "Listen for input, read box.value.length, update a span. Remaining = 140 - length.",
          solution: `const box = document.querySelector("#bio");
const out = document.querySelector("#count");

box.addEventListener("input", () => {
  const left = 140 - box.value.length;
  out.textContent = \`\${left} characters left\`;
  out.classList.toggle("text-red-500", left < 10);
});`,
          solutionNote: "classList.toggle(class, force) adds or removes based on the boolean — cleaner than if/else.",
        },
      ]),
      docs: [
        { label: "MDN — The event object", url: "https://developer.mozilla.org/en-US/docs/Learn/JavaScript/Building_blocks/Events" },
      ],
    },
    {
      id: "w2d5",
      code: "W2D5",
      day: 5,
      title: "Arrays & the Big Three",
      subtitle: "essentials, map, filter, find — and reduce",
      minutes: 105,
      kind: "study",
      tasks: withTaskIds("w2d5", [
        [
          "Chain filter + map on a list of 5 things you actually care about",
          "سلسل filter + map على قائمة من 5 أشياء تهتم بها فعلًا",
        ],
        [
          "Explain reduce out loud in one sentence — the interview classic",
          "اشرح reduce بصوت مسموع في جملة واحدة — سؤال المقابلات الكلاسيكي",
        ],
      ]),
      topics: withTopicIds("w2d5", [
        {
          title: "Array essentials",
          minutes: 15,
          detail:
            "Indexing from 0, length, push/pop/shift/unshift, includes, indexOf — the data structure behind all app state.",
        },
        {
          title: "map, filter & find",
          minutes: 25,
          detail:
            "map transforms every item into a new array, filter keeps the matching ones, find grabs the first hit. No manual loops — React's daily bread.",
        },
        {
          title: "reduce — the sum machine",
          minutes: 15,
          detail:
            "Collapsing an array into one value: totals, tallies, the deepest array method — and the most-asked in interviews.",
        },
      ]),
      exercises: withExerciseIds("w2d5", [
        {
          title: "Store Filters",
          difficulty: "Easy",
          prompt:
            'Given an array products = [{ id, name, price } × 4] — build (1) the names of all products under $50, and (2) the product with id 3.',
          hint: "products.filter(p => p.price < 50).map(p => p.name) — chain them; each returns a fresh array.",
          solution: `const products = [
  { id: 1, name: "Keyboard", price: 40 },
  { id: 2, name: "Mouse", price: 25 },
  { id: 3, name: "Monitor", price: 180 },
  { id: 4, name: "Cable", price: 8 },
];

const cheap = products.filter((p) => p.price < 50).map((p) => p.name);
const monitor = products.find((p) => p.id === 3);

console.log(cheap);   // ["Keyboard", "Mouse", "Cable"]
console.log(monitor); // the Monitor object`,
          solutionNote: "Chaining works because each method returns a new array — the fluent style React lives on.",
        },
        {
          title: "Cart Total",
          difficulty: "Medium",
          prompt:
            "Sum a cart array with reduce, then reuse reduce to count how many items cost more than $50.",
          hint: "cart.reduce((sum, item) => sum + item.price, 0) — the 0 is the starting accumulator.",
          solution: `const cart = [
  { name: "Book", price: 12 },
  { name: "Lamp", price: 45 },
  { name: "Chair", price: 90 },
];

const total = cart.reduce((sum, item) => sum + item.price, 0);
const expensive = cart.reduce(
  (count, item) => count + (item.price > 50 ? 1 : 0),
  0
);

console.log(total, expensive); // 147 1`,
          solutionNote: "reduce can build anything — numbers here, objects, even other arrays.",
        },
      ]),
      docs: [
        { label: "javascript.info — Array methods", url: "https://javascript.info/array-methods" },
        { label: "MDN — Array reference", url: "https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Array" },
      ],
    },
    {
      id: "w2d6",
      code: "W2D6",
      day: 6,
      title: "Objects & Storage",
      subtitle: "records, destructuring, spread, localStorage",
      minutes: 90,
      kind: "study",
      tasks: withTaskIds("w2d6", [
        [
          "Destructure one object into variables, then spread it into a copy",
          "فكّ كائنًا واحدًا إلى متغيرات باستخدام destructuring، ثم انسخه باستخدام spread",
        ],
        [
          "Save a value to localStorage and reload the page — prove it survived",
          "احفظ قيمة في localStorage ثم أعد تحميل الصفحة — وأثبت أنها بقيت محفوظة",
        ],
      ]),
      topics: withTopicIds("w2d6", [
        {
          title: "Objects as records",
          minutes: 20,
          detail:
            "{ key: value } everywhere: properties, methods, nested objects and arrays of objects — the exact shape of every API response you will ever fetch.",
        },
        {
          title: "Destructuring, spread & template literals",
          minutes: 15,
          detail:
            "const { name, price } = product, [...old, newItem], `${name}: ${price}` — the trio you will type every single day in React.",
        },
        {
          title: "localStorage — memory that survives",
          minutes: 20,
          detail:
            "localStorage.setItem/getItem store strings only — so JSON.stringify to save, JSON.parse to read back. This is how to-do apps remember.",
        },
      ]),
      exercises: withExerciseIds("w2d6", [
        {
          title: "Persistence Proof",
          difficulty: "Medium",
          prompt:
            'Save an array of 3 favorite movies to localStorage, read it back with JSON.parse and log the second movie. Refresh the browser — it must still be there.',
          hint: 'localStorage.setItem("movies", JSON.stringify(movies)) — and getItem returns a string that needs parsing.',
          solution: `const movies = ["Inception", "Arrival", "Coco"];
localStorage.setItem("movies", JSON.stringify(movies));

const back = JSON.parse(localStorage.getItem("movies"));
console.log(back[1]); // "Arrival" — alive after refresh`,
          solutionNote: "Store as string, read as JSON — the two-line ritual behind every offline-capable app.",
        },
      ]),
      docs: [
        { label: "MDN — Using the Web Storage API", url: "https://developer.mozilla.org/en-US/docs/Web/API/Web_Storage_API/Using_the_Web_Storage_API" },
        { label: "javascript.info — Objects", url: "https://javascript.info/object" },
      ],
    },
    {
      id: "w2d7",
      code: "W2D7",
      day: 7,
      title: "Ship Day — TaskFlow",
      subtitle: "the to-do app + the quiz",
      minutes: 150,
      kind: "ship",
      tasks: withTaskIds("w2d7", [
        [
          "Build TaskFlow — tick the requirements in the project card below",
          "ابنِ تطبيق TaskFlow — وعلّم المتطلبات في بطاقة المشروع بالأسفل",
        ],
        [
          "Refresh the page: prove every task survived localStorage",
          "أعد تحميل الصفحة: أثبت أن كل مهمة بقيت محفوظة في localStorage",
        ],
        [
          "Pass the Week 2 quiz on the Quizzes page (target: 4/6 or better)",
          "اجتز اختبار الأسبوع الثاني من صفحة الاختبارات — الهدف: 4/6 أو أعلى",
        ],
      ]),
      topics: [],
      exercises: [],
      docs: [
        { label: "javascript.info — LocalStorage", url: "https://javascript.info/localstorage" },
      ],
    },
  ],
  project: {
    id: "w2-project",
    title: "TaskFlow — a Real To-Do App",
    tagline: "Your first real app: state, events and persistence",
    description:
      "The classic app every developer builds once — because it quietly trains the exact muscle React demands: one array of state, rendered to the page, changed only through functions. Use your own CSS: minimal and clean beats fancy and broken.",
    requirements: [
      "An input + Add button; pressing Enter also adds the task",
      "Tasks live in an array: { id: Date.now(), text, done: false }",
      "One render() function that redraws the whole list from the array",
      "Click a task to toggle done (line-through); an X button deletes it",
      'Filters: All / Active / Completed — plus an "N tasks left" counter',
      "Persist to localStorage — refresh and everything is still there",
    ],
    hints: [
      "Re-render everything on every change: clear the <ul>, forEach the array, create elements. Brute force is fine this week.",
      "A form submit + e.preventDefault() gives you the Enter key for free.",
      "The Completed filter is just todos.filter(t => t.done) — you practiced it in W2D5.",
      "Save after every mutation (JSON.stringify), read + parse once at boot.",
    ],
    stretch: ["Edit a task inline", 'A "Clear completed" button', "Due dates with a date input", "Reorder with drag & drop"],
  },
  quiz: {
    id: "w2-quiz",
    title: "Week 2 Checkpoint",
    description: "6 questions · 10 minutes · under 4/6 means re-read the weakest topic.",
    questions: [
      {
        question: 'document.querySelector(".item") selects…',
        options: [
          "all elements with class item",
          "the first element with class item",
          "the element with id item",
          "the last element with class item",
        ],
        answer: 1,
        explanation: "querySelector → the first match only; querySelectorAll → all of them as a NodeList.",
      },
      {
        question: ".map() returns…",
        options: ["the first matching item", "a single value", "a new array of the same length", "true or false"],
        answer: 2,
        explanation: "One output per input, always the same length. filter keeps some and drops others; reduce collapses to one value.",
      },
      {
        question: "Which one collapses an array into a single value?",
        options: ["forEach", "map", "find", "reduce"],
        answer: 3,
        explanation: "reduce folds the array into an accumulator — totals, counts, any aggregate.",
      },
      {
        question: "[...todos, newTodo] produces…",
        options: [
          "a new array with newTodo appended",
          "the same array mutated in place",
          "a syntax error",
          "an object",
        ],
        answer: 0,
        explanation: "Spread copies into a brand-new array — the immutable update pattern React state is built on.",
      },
      {
        question: "To keep data after a page refresh you use…",
        options: ["a global variable", "localStorage + JSON", "console.log", "prompt()"],
        answer: 1,
        explanation: "localStorage persists per-origin and stores strings only — JSON.stringify to save, JSON.parse to load.",
      },
      {
        question: 'element.addEventListener("input", fn) fires when…',
        options: [
          "the form is submitted",
          "the element loses focus",
          "the value changes in real time",
          "the page loads",
        ],
        answer: 2,
        explanation: "input fires on every keystroke; change waits until you leave the field; submit needs a <form>.",
      },
    ],
  },
};

// =================================================================
//  WEEK 3 — Async, APIs & the Final Project
// =================================================================
const week3: Week = {
  id: "w3",
  number: 3,
  theme: "Async JS & Real-World Data",
  title: "Async, APIs & Ship a Real App",
  subtitle:
    "Promises, async/await and fetch — three weeks of daily missions ending with a live Weather Dashboard built on a real API.",
  outcome:
    "By the end of this week you fetch live data from a real API, handle loading and errors like a professional — and know exactly what to learn next on the road to React.",
  accent: "bronze",
  days: [
    {
      id: "w3d1",
      code: "W3D1",
      day: 1,
      title: "Why Async Exists",
      subtitle: "the event loop, callbacks → promises",
      minutes: 55,
      kind: "study",
      tasks: withTaskIds("w3d1", [
        [
          "Predict setTimeout vs sync code order on paper — then verify",
          "توقّع على الورق ترتيب تنفيذ setTimeout مقابل الكود المتزامن sync — ثم تحقّق",
        ],
        [
          "Chain two .then() calls and read the flow out loud",
          "سلسل استدعاءين .then() واقرأ تدفّق التنفيذ بصوت مسموع",
        ],
      ]),
      topics: withTopicIds("w3d1", [
        {
          title: "Why async exists — the event loop",
          minutes: 15,
          detail:
            "JS runs one thing at a time; the waiting (network, timers) happens around your code. setTimeout shows the order: sync code first, then the queue.",
        },
        {
          title: "Callbacks → Promises",
          minutes: 25,
          detail:
            "The old nested-callback pyramid of doom and its fix: a Promise — an object for a value that arrives later, with .then() and .catch().",
        },
      ]),
      exercises: [],
      docs: [
        { label: "javascript.info — Event loop", url: "https://javascript.info/event-loop" },
        { label: "MDN — Promises", url: "https://developer.mozilla.org/en-US/docs/Web/JavaScript/Guide/Using_promises" },
      ],
    },
    {
      id: "w3d2",
      code: "W3D2",
      day: 2,
      title: "async / await & fetch",
      subtitle: "reading real APIs in modern syntax",
      minutes: 90,
      kind: "study",
      tasks: withTaskIds("w3d2", [
        [
          "Await two fetches in a row and log both JSON bodies",
          "استخدم await مع طلبَي fetch متتاليين واطبع جسمي JSON للطلبين",
        ],
        [
          "Read one real API's docs before fetching it — the habit that saves hours",
          "اقرأ مستندات API حقيقي قبل الطلب منه — عادّة توفّر عليك ساعات من الأخطاء",
        ],
      ]),
      topics: withTopicIds("w3d2", [
        {
          title: "async / await",
          minutes: 20,
          detail:
            "The modern syntax that reads like sync code: async function, await fetch(...), and awaiting res.json().",
        },
        {
          title: "fetch() & JSON",
          minutes: 25,
          detail:
            "The browser's built-in HTTP client: fetch(url) → Response → res.json() → real objects. GET requests and reading any API's docs.",
        },
      ]),
      exercises: withExerciseIds("w3d2", [
        {
          title: "GitHub Profile Card",
          difficulty: "Medium",
          prompt:
            "Fetch https://api.github.com/users/defunkt (any username works) and render the name, bio and avatar (img with .avatar_url) into the page.",
          hint: "const res = await fetch(url); const data = await res.json(); — two awaits, then data.name, data.bio, data.avatar_url.",
          solution: `async function loadUser(username) {
  const res = await fetch(\`https://api.github.com/users/\${username}\`);
  const user = await res.json();

  document.querySelector("#name").textContent = user.name;
  document.querySelector("#bio").textContent = user.bio;
  document.querySelector("#avatar").src = user.avatar_url;
}

loadUser("defunkt");`,
          solutionNote: "res.json() is also async — that second await is the classic beginner miss.",
        },
      ]),
      docs: [
        { label: "MDN — Using Fetch", url: "https://developer.mozilla.org/en-US/docs/Web/API/Fetch_API/Using_Fetch" },
        { label: "javascript.info — Fetch", url: "https://javascript.info/fetch" },
      ],
    },
    {
      id: "w3d3",
      code: "W3D3",
      day: 3,
      title: "Errors & Loading States",
      subtitle: "try/catch, res.ok, friendly failures",
      minutes: 80,
      kind: "study",
      tasks: withTaskIds("w3d3", [
        [
          "Fetch a 404 and a dead domain — show a different message per failure",
          "أرسل طلبًا لصفحة 404 ولنطاق ميّت — وأظهر رسالة مختلفة لكل نوع من الفشل",
        ],
        [
          "Add a loading state to one fetch: text while it loads, data when it lands",
          "أضف حالة تحميل إلى أحد الطلبات: نص أثناء التحميل، والبيانات عند وصولها",
        ],
      ]),
      topics: withTopicIds("w3d3", [
        {
          title: "try/catch + loading states",
          minutes: 35,
          detail:
            "try { await ... } catch (err) around every fetch; a spinner while it loads; a human message when it fails — the difference between a toy and a product.",
        },
      ]),
      exercises: withExerciseIds("w3d3", [
        {
          title: "One-Click Fact",
          difficulty: "Easy",
          prompt:
            "A button that fetches https://api.chucknorris.io/jokes/random and displays its value field — every click, a new one.",
          hint: "data.value is the joke text — put the listener on the button, not on window.",
          solution: `document.querySelector("#new-fact").addEventListener("click", async () => {
  const res = await fetch("https://api.chucknorris.io/jokes/random");
  const { value } = await res.json();   // destructuring in the wild
  document.querySelector("#fact").textContent = value;
});`,
          solutionNote: "Destructured straight from the parsed JSON — Week 2 tools meet Week 3 reality.",
        },
        {
          title: "Error Hunt",
          difficulty: "Medium",
          prompt:
            "Deliberately fetch a 404 user (https://api.github.com/users/this-user-cannot-exist-xyz) and a dead domain — show one friendly message per failure type (not found vs network error), never a crashed white page.",
          hint: "res.ok is false for 404s (fetch does NOT throw!) — check it manually; network failures throw and land in catch.",
          solution: `async function safeFetch(url) {
  try {
    const res = await fetch(url);
    if (!res.ok) throw new Error(\`HTTP \${res.status}\`);
    return await res.json();
  } catch (err) {
    console.warn("Request failed:", err.message);
    return null;   // caller shows a friendly message
  }
}`,
          solutionNote: "fetch only rejects on network failure — an HTTP 404 is a successful fetch you must check with res.ok. Interview gold.",
        },
      ]),
      docs: [
        { label: "MDN — async function", url: "https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Statements/async_function" },
        { label: "javascript.info — Error handling", url: "https://javascript.info/error-handling" },
      ],
    },
    {
      id: "w3d4",
      code: "W3D4",
      day: 4,
      title: "Architect Before You Code",
      subtitle: "sketch the states, skeleton & city search",
      minutes: 60,
      kind: "study",
      tasks: withTaskIds("w3d4", [
        [
          "Sketch the 4 app states on paper: idle → loading → loaded → error",
          "ارسم على الورق حالات التطبيق الأربع: خامل ← تحميل ← تم التحميل ← خطأ",
        ],
        [
          "Build the static skeleton in HTML/CSS: form, cards, containers",
          "ابنِ الهيكل الثابت بالـ HTML/CSS: نموذج form، وبطاقات، وحاويات",
        ],
        [
          "Wire the search form — log the geocoding latitude/longitude (milestone 1 below)",
          "اربط نموذج البحث — واطبع خط العرض وخط الطول من الـ geocoding — المرحلة 1 بالأسفل",
        ],
      ]),
      topics: withTopicIds("w3d4", [
        {
          title: "Architect before you code",
          minutes: 15,
          detail:
            "Sketch the states (idle, loading, loaded, error) and the functions (loadWeather, renderWeather) on paper first — 15 minutes of thinking saves an hour of debugging.",
        },
      ]),
      exercises: withExerciseIds("w3d4", [
        {
          title: "Purify One Function",
          difficulty: "Medium",
          prompt:
            "Take any function from a past project that mixes logic and DOM changes, and split it: one pure function that transforms data (weather code → label) and one that renders. Test the pure one with 3 fake inputs.",
          hint: "A pure function: same input → same output, no DOM, no fetch, no localStorage inside.",
          solution: `// pure — testable with zero browser
const describeWeather = (code) => {
  if (code === 0) return "Clear sky";
  if (code <= 3) return "Cloudy";
  if (code >= 51 && code <= 67) return "Rainy";
  return "Other";
};

console.log(describeWeather(0), describeWeather(2), describeWeather(61));`,
          solutionNote: "Pure functions are why React is testable — same input, same output, always.",
        },
      ]),
      docs: [
        { label: "Open-Meteo — free weather API", url: "https://open-meteo.com/en/docs" },
      ],
    },
    {
      id: "w3d5",
      code: "W3D5",
      day: 5,
      title: "Build Day — Current Weather",
      subtitle: "the card, the condition, the 5-day row",
      minutes: 90,
      kind: "build",
      tasks: withTaskIds("w3d5", [
        [
          "Wire the current-weather fetch: temperature, wind & condition into the card",
          "اربط طلب الطقس الحالي: درجة الحرارة والرياح والحالة داخل البطاقة",
        ],
        [
          "Loop data.daily.time into the 5-day forecast row (milestones 2–3 below)",
          "لفّ على data.daily.time لبناء صف التنبؤات لـ 5 أيام — المرحلتان 2 و 3 بالأسفل",
        ],
        [
          "Test with 3 cities — Cairo, Tokyo, London",
          "اختبر بثلاث مدن — القاهرة وطوكيو ولندن",
        ],
      ]),
      topics: withTopicIds("w3d5", [
        {
          title: "Build: the Weather Dashboard",
          minutes: 75,
          detail:
            "The guided milestones below — this day is the app itself. Open-Meteo is free and needs no API key.",
        },
      ]),
      exercises: [],
      docs: [
        { label: "Open-Meteo — Geocoding API", url: "https://open-meteo.com/en/docs/geocoding-api" },
      ],
    },
    {
      id: "w3d6",
      code: "W3D6",
      day: 6,
      title: "Build Day — Memory & Polish",
      subtitle: "localStorage, loading & error states, your CSS",
      minutes: 90,
      kind: "build",
      tasks: withTaskIds("w3d6", [
        [
          "Save the last city — auto-load it on the next visit (milestone 4 below)",
          "احفظ آخر مدينة — وحمّلها تلقائيًا في الزيارة القادمة — المرحلة 4 بالأسفل",
        ],
        [
          "Add loading & error states — friendly, never a white page (milestone 5)",
          "أضف حالتَي التحميل والخطأ — رسائل ودّية، ولا صفحة بيضاء أبدًا — المرحلة 5",
        ],
        [
          "Run the code review checklist over your own files",
          "طبّق قائمة مراجعة الكود code review على ملفاتك بنفسك",
        ],
        [
          "Polish with your CSS — this is the app you show people",
          "لمّس التطبيق بلمسات الـ CSS الخاصة بك — فهذا هو التطبيق الذي ستعرضه على الناس",
        ],
      ]),
      topics: withTopicIds("w3d6", [
        {
          title: "Code review checklist",
          minutes: 10,
          detail:
            "Name functions after verbs, keep them small, no copy-pasted blocks — read your own code as if a stranger wrote it.",
        },
      ]),
      exercises: [],
      docs: [
        { label: "MDN — Styling with CSS", url: "https://developer.mozilla.org/en-US/docs/Learn/CSS/Styling_text" },
      ],
    },
    {
      id: "w3d7",
      code: "W3D7",
      day: 7,
      title: "Ship & the Road to React",
      subtitle: "modules, npm, next steps + the final quiz",
      minutes: 75,
      kind: "ship",
      tasks: withTaskIds("w3d7", [
        [
          "Split the dashboard into api.js + app.js with import/export",
          "قسّم لوحة الطقس إلى api.js + app.js باستخدام import/export",
        ],
        [
          "Pass the Week 3 quiz — the final checkpoint of the sprint",
          "اجتز اختبار الأسبوع الثالث — نقطة التحقق الأخيرة في السبرينت",
        ],
        [
          "Bookmark roadmap.sh/react — that is your next sprint",
          "احفظ roadmap.sh/react في المفضلة — فهو سبرينتك القادم",
        ],
      ]),
      topics: withTopicIds("w3d7", [
        {
          title: "What's next — modules, npm & React thinking",
          minutes: 20,
          detail:
            "ES modules (import/export), npm init, Vite for instant dev servers — and components as functions that return UI. You are 100% ready for React after this.",
        },
      ]),
      exercises: withExerciseIds("w3d7", [
        {
          title: "Modularize",
          difficulty: "Medium",
          prompt:
            'Split your Weather Dashboard into two files — api.js (fetch functions) and app.js (DOM logic) — linked with <script type="module"> and import/export.',
          hint: 'export async function getWeather(...) in api.js; import { getWeather } from "./api.js" in app.js.',
          solution: `// api.js
export async function getWeather(lat, lon) {
  const res = await fetch(
    \`https://api.open-meteo.com/v1/forecast?latitude=\${lat}&longitude=\${lon}&current=temperature_2m\`
  );
  if (!res.ok) throw new Error("Weather request failed");
  return res.json();
}

// app.js
import { getWeather } from "./api.js";
const data = await getWeather(30.04, 31.24);   // Cairo`,
          solutionNote: "Modules are the exact mental model React components use — files that import and export behavior.",
        },
      ]),
      docs: [
        { label: "MDN — ES Modules", url: "https://developer.mozilla.org/en-US/docs/Web/JavaScript/Guide/Modules" },
        { label: "roadmap.sh — React", url: "https://roadmap.sh/react" },
      ],
    },
  ],
  project: {
    id: "w3-project",
    title: "Weather Dashboard",
    tagline: "The final boss: live data, states and persistence — your portfolio piece",
    description:
      "A real app on a real API — Open-Meteo, free and key-less. Search any city, show current conditions plus a 5-day outlook, remember the last city, and handle loading and errors with actual UI. This is the project you show people.",
    requirements: [
      "Search a city → the geocoding API returns its latitude / longitude",
      "Fetch current weather: temperature, wind speed, condition name",
      "Show a 5-day forecast: daily max & min",
      "Remember the last city in localStorage and load it on the next visit",
      "A loading state while fetching, and a friendly error when the city is not found",
    ],
    hints: [
      'Geocoding: https://geocoding-api.open-meteo.com/v1/search?name=Cairo&count=1 → results[0].latitude / .longitude / .name',
      "Forecast: https://api.open-meteo.com/v1/forecast?latitude=${lat}&longitude=${lon}&current=temperature_2m,wind_speed_10m&daily=temperature_2m_max,temperature_2m_min&forecast_days=5",
      "The response is JSON-shaped already: data.current.temperature_2m, data.daily.time[] (array of dates).",
      "Weather codes: 0 clear, 1–3 clouds, 51–67 rain, 71–77 snow — write a small mapping function, exactly like the W3D4 exercise.",
      'Guard everything: zero geocoding results → show "City not found — check the spelling?"',
    ],
    stretch: [
      "Unit toggle °C / °F",
      "Browser Geolocation API as a second search mode",
      "Background theme that changes with the weather",
      "An icon per condition",
    ],
    milestones: [
      {
        title: "Skeleton & search",
        detail: "A form with a city input; on submit, log the latitude/longitude from the geocoding API. e.preventDefault() + two awaits.",
      },
      {
        title: "Current weather card",
        detail: "Temperature in big type, condition name, wind speed. Map the weather code with your describeWeather() function.",
      },
      {
        title: "5-day forecast row",
        detail: "Loop data.daily.time; one small card per day with date, max and min. This is map() in disguise — you may use it.",
      },
      {
        title: "Memory",
        detail: "Save the last successful city to localStorage; on page load, fetch it automatically.",
      },
      {
        title: "States & polish",
        detail: "Loading spinner while fetching; error card for not-found; a try-another button. Then: your CSS skills — make it gorgeous.",
      },
    ],
  },
  quiz: {
    id: "w3-quiz",
    title: "Week 3 Checkpoint",
    description: "6 questions · 10 minutes · under 4/6 means re-read the weakest topic.",
    questions: [
      {
        question: "fetch(url) immediately returns…",
        options: ["the parsed JSON", "a Promise", "a Response object", "undefined"],
        answer: 1,
        explanation: "A Promise that resolves to a Response — the JSON needs a second await: res.json().",
      },
      {
        question: "await may appear only inside…",
        options: ["any function", "async functions (or top-level modules)", "loops", "try blocks"],
        answer: 1,
        explanation: "async/await are a pair — the async keyword unlocks await inside that function.",
      },
      {
        question: "res.json() returns…",
        options: ["plain JSON text", "a Promise resolving to the parsed object", "null on failure", "a FormData object"],
        answer: 1,
        explanation: "Reading the body is itself asynchronous — await it.",
      },
      {
        question: "try { await fetch(url) } catch (err) {} catches…",
        options: ["HTTP 404 responses", "network failures and thrown errors", "slow responses", "JSON syntax errors only"],
        answer: 1,
        explanation: "fetch only rejects on network-level failure. A 404 still resolves — check res.ok yourself.",
      },
      {
        question: "Every async function returns…",
        options: ["its raw value", "a Promise wrapping that value", "undefined", "a Response"],
        answer: 1,
        explanation: "Even return 2 inside async gives a Promise resolving to 2 — that is why you can await other async functions.",
      },
      {
        question: "setTimeout(fn, 0) scheduled while sync code is still running — fn runs…",
        options: ["first", "after the sync code finishes", "never", "in parallel with it"],
        answer: 1,
        explanation: "The event loop drains the call stack first — sync code always completes before timers fire.",
      },
    ],
  },
};

export const WEEKS: Week[] = [week1, week2, week3];

// ---------- day helpers ----------
export const sprintDays = (): Day[] => WEEKS.flatMap((w) => w.days);
export const TOTAL_DAYS = sprintDays().length; // 21

// ---------- resources ----------
export const RESOURCES: { name: string; url: string; description: string; tag: string }[] = [
  {
    name: "roadmap.sh — JavaScript",
    url: "https://roadmap.sh/javascript",
    description: "The full JavaScript skill tree. Bookmark it and tick boxes as you grow beyond this sprint.",
    tag: "Roadmap",
  },
  {
    name: "MDN JavaScript",
    url: "https://developer.mozilla.org/en-US/docs/Web/JavaScript",
    description: "The reference. When a tutorial confuses you, MDN tells the truth — it is the source everyone else copies.",
    tag: "Reference",
  },
  {
    name: "W3Schools — JavaScript",
    url: "https://www.w3schools.com/js/",
    description: "Fast, simple tutorials with a live Tryit editor under every concept. Great for a 5-minute re-check.",
    tag: "Tutorial",
  },
  {
    name: "javascript.info",
    url: "https://javascript.info/",
    description: "The Modern JavaScript Tutorial — deeper than W3Schools, friendlier than MDN. The sweet spot for weeks 2–3.",
    tag: "Course",
  },
  {
    name: "Frontend Mentor",
    url: "https://www.frontendmentor.io/",
    description: "Real design challenges (free tier) to sharpen JS + CSS together after the sprint ends.",
    tag: "Practice",
  },
  {
    name: "Open-Meteo",
    url: "https://open-meteo.com/en/docs",
    description: "The free, key-less weather API powering your final project — plus its geocoding endpoint.",
    tag: "API",
  },
];

// ---------- the sprint rules ----------
export const RULES: { title: string; detail: string; icon: string }[] = [
  {
    title: "Code along, never copy-paste",
    detail:
      "Type every line yourself. Reading feels like learning; typing IS learning. Break it on purpose, read the error, fix it.",
    icon: "keyboard",
  },
  {
    title: "One focused block, every day",
    detail:
      "21 daily missions of 45–90 minutes, W1D1 to W3D7. A daily hour you never skip beats a heroic Sunday you keep postponing — the streak is the teacher.",
    icon: "clock",
  },
  {
    title: "Stuck? 20 minutes, then the hint",
    detail:
      "Struggle builds skill; drowning kills it. After 20 minutes open the hint. The solution is the last resort — and only after you tried.",
    icon: "lightbulb",
  },
  {
    title: "Ship the weekly project",
    detail:
      "Ugly-but-working beats pretty-but-broken. The project is the point — daily missions exist to make it possible.",
    icon: "rocket",
  },
  {
    title: "Pass the quiz before moving on",
    detail:
      "6 questions, 10 minutes. Under 4/6? Re-read the weakest topic of that week before starting the next week.",
    icon: "target",
  },
  {
    title: "Checkboxes are your dopamine",
    detail:
      "Tick every topic, task and milestone as you finish it — watching the progress bar climb is the whole game.",
    icon: "check",
  },
];

// ---------- trackable-id helpers ----------
export const dayTrackableIds = (d: Day): string[] => [
  ...d.topics.map((t) => t.id),
  ...d.tasks.map((t) => t.id),
  ...d.exercises.map((e) => e.id),
];

export const weekTrackableIds = (w: Week): string[] => [
  ...w.days.flatMap(dayTrackableIds),
  w.quiz.id,
  w.project.id,
  ...(w.project.milestones ?? []).map((_, i) => `${w.project.id}-m${i + 1}`),
];

export const allTrackableIds = (): string[] => WEEKS.flatMap(weekTrackableIds);

export const TOTAL_CHECKPOINTS = allTrackableIds().length;

// ---------- plan / quizzes split ----------
// The plan page tracks topics, daily tasks, exercises, projects and milestones;
// the quizzes page tracks the 3 weekly quizzes on its own.
export const weekPlanIds = (w: Week): string[] => [
  ...w.days.flatMap(dayTrackableIds),
  w.project.id,
  ...(w.project.milestones ?? []).map((_, i) => `${w.project.id}-m${i + 1}`),
];

export const QUIZ_IDS: string[] = WEEKS.map((w) => w.quiz.id);

export const PLAN_CHECKPOINTS = WEEKS.reduce((n, w) => n + weekPlanIds(w).length, 0);
