// ============================================================
// lessons.js - All lesson content for TypeScript Mastery
// ============================================================

const escapeHtml = (value) =>
  String(value)
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;");

const codeBlock = (lang, code) => `
  <div class="code-block">
    <div class="code-block-header"><span class="code-lang">${lang}</span><button class="code-copy-btn" onclick="copyCode(this)">Copy</button></div>
    <pre>${escapeHtml(code.trim())}</pre>
  </div>
`;

const callout = (type, title, body) => `
  <div class="callout callout-${type}">
    <div class="callout-title">${title}</div>
    <p>${body}</p>
  </div>
`;

const challenge = (icon, label, difficulty, body, moduleIndex, lessonIndex) => `
  <div class="challenge">
    <div class="challenge-header">
      <div class="challenge-icon">${icon}</div>
      <span class="challenge-label">${label}</span>
      <span class="challenge-difficulty diff-${difficulty.toLowerCase()}">${difficulty}</span>
    </div>
    <div class="challenge-body">${body}</div>
    <div class="challenge-footer">
      <span style="font-size:12px;color:var(--text-muted);">Practice in your editor</span>
      <button class="btn-quiz" onclick="openQuiz(${moduleIndex},${lessonIndex})">Test Your Knowledge &rsaquo;</button>
    </div>
  </div>
`;

const lesson = ({ moduleLabel, lessonLabel, title, accent, intro, sections, challengeHtml, quiz }) => ({
  title,
  content: `
    <div class="lesson-module-tag">${moduleLabel} · ${lessonLabel}</div>
    <h1 class="lesson-title">${title.replace(accent, `<span>${accent}</span>`)}</h1>
    <p class="lesson-intro">${intro}</p>
    ${sections.join("")}
    ${challengeHtml}
  `,
  quiz
});

const LESSONS = [
  {
    moduleTitle: "Module 1 — Foundations",
    lessons: [
      lesson({
        moduleLabel: "Module 01",
        lessonLabel: "Lesson 01",
        title: "Setting Up TypeScript",
        accent: "TypeScript",
        intro: "Before we write a single type, we need a proper environment. This lesson walks you through installing TypeScript, initialising a project, and understanding <code>tsconfig.json</code> - the file that controls how TypeScript thinks about your code.",
        sections: [
          `<div class="lesson-section"><h2 class="section-heading">What is TypeScript?</h2><p class="section-text">TypeScript is a <strong>statically typed superset of JavaScript</strong>. Every valid JavaScript file is also valid TypeScript - TypeScript adds a type layer that is checked at compile time, then erased into plain JavaScript.</p>${callout("info", "Key Insight", "TypeScript types are erased at runtime. They are a development-time tool, not something your users ever see.")}</div>`,
          `<div class="lesson-section"><h2 class="section-heading">Install and Create a Project</h2><p class="section-text">Install Node.js, then create a new project and add TypeScript plus ts-node.</p>${codeBlock("bash", `
node --version
npm --version
mkdir ts-mastery && cd ts-mastery
npm init -y
npm install --save-dev typescript ts-node
npx tsc --init
`)}</div>`,
          `<div class="lesson-section"><h2 class="section-heading">Recommended tsconfig.json</h2><p class="section-text">The <code>strict</code> flag is the most important switch in your config. It enables TypeScript's best safety checks.</p>${codeBlock("json", `
{
  "compilerOptions": {
    "target": "ES2020",
    "module": "commonjs",
    "strict": true,
    "outDir": "./dist",
    "rootDir": "./src",
    "esModuleInterop": true,
    "skipLibCheck": true,
    "forceConsistentCasingInFileNames": true,
    "noUncheckedIndexedAccess": true,
    "noImplicitReturns": true,
    "noFallthroughCasesInSwitch": true
  },
  "include": ["src/**/*"],
  "exclude": ["node_modules", "dist"]
}
`)}</div>`,
          `<div class="lesson-section"><h2 class="section-heading">Run Your First File</h2>${codeBlock("typescript", `
// src/index.ts
const greeting: string = "Hello, TypeScript!";
console.log(greeting);
`)}${codeBlock("bash", `
npx ts-node src/index.ts
npx tsc
node dist/index.js
`)}</div>`
        ],
        challengeHtml: challenge("🚀", "Mini Project - Environment Setup", "Easy", `<p>Set up a TypeScript project from scratch. Declare typed variables for your name, age, and student status; write <code>introduce(name: string, age: number): string</code>; compile with <code>npx tsc</code>.</p>`, 0, 0),
        quiz: {
          question: "Which compiler option enables stricter null checks, noImplicitAny, and several other safety features all at once?",
          options: ["noImplicitAny", "strictNullChecks", "strict", "esModuleInterop"],
          answer: 2,
          explanation: "The `strict` flag is an umbrella option that activates a family of strict type-checking behaviours. Always set it to true while learning and in production code."
        }
      }),
      lesson({
        moduleLabel: "Module 01",
        lessonLabel: "Lesson 02",
        title: "The Static Typing Mindset",
        accent: "Mindset",
        intro: "The biggest shift when learning TypeScript is not syntax - it is thinking in types. You build a model of your data before the code runs.",
        sections: [
          `<div class="lesson-section"><h2 class="section-heading">Dynamic vs Static Typing</h2>${codeBlock("javascript", `
let user = "Alice";
user = 42;
user = null;
user.toUpperCase(); // runtime crash
`)}${codeBlock("typescript", `
let user: string = "Alice";
user = 42;  // Error
user = null; // Error with strictNullChecks
`)}</div>`,
          `<div class="lesson-section"><h2 class="section-heading">Why This Matters</h2><ul class="tips-list"><li><strong>Bugs caught early</strong> - type errors show up in your editor.</li><li><strong>Self-documenting code</strong> - function signatures explain valid inputs and outputs.</li><li><strong>Refactoring confidence</strong> - change a shape and TypeScript finds affected code.</li><li><strong>IDE superpowers</strong> - autocomplete and rename work because TypeScript understands your program.</li></ul></div>`,
          `<div class="lesson-section"><h2 class="section-heading">Think in Shapes</h2>${codeBlock("typescript", `
interface User {
  id: number;
  name: string;
  email: string;
  role: "admin" | "editor" | "viewer";
}

function getUser(id: number): Promise<User> {
  // TypeScript guarantees what goes in and what comes out.
}
`)}${callout("success", "Senior Engineer Tip", "Start features by designing input and output shapes first. This type-driven habit makes implementation calmer and safer.")}</div>`
        ],
        challengeHtml: challenge("🧠", "Thinking Exercise", "Easy", `<p>Define interfaces for <strong>BlogPost</strong>, <strong>Product</strong>, and a generic <strong>ApiResponse</strong>. Focus only on data shapes.</p>`, 0, 1),
        quiz: {
          question: "What is the primary benefit of static typing in TypeScript compared to JavaScript's dynamic typing?",
          options: ["TypeScript runs faster at runtime", "Type errors are caught before code runs", "TypeScript prevents all runtime errors", "Static typing makes code shorter"],
          answer: 1,
          explanation: "TypeScript catches type-related bugs at compile time. Types are erased, so they do not make runtime JavaScript faster."
        }
      }),
      lesson({
        moduleLabel: "Module 01",
        lessonLabel: "Lesson 03",
        title: "Type Inference",
        accent: "Inference",
        intro: "You do not always need to write types. TypeScript can infer them by reading your code. The skill is knowing where inference helps and where explicit annotations are clearer.",
        sections: [
          `<div class="lesson-section"><h2 class="section-heading">How Inference Works</h2>${codeBlock("typescript", `
let name = "Alice";        // string
let age = 30;              // number
let isActive = true;       // boolean
let scores = [90, 85, 92]; // number[]

let x: number = 5;
let y = 5; // TypeScript already knows this is a number
`)}</div>`,
          `<div class="lesson-section"><h2 class="section-heading">Return Type Inference</h2>${codeBlock("typescript", `
function greet(name: string) {
  return "Hello, " + name + "!";
}

const double = (n: number) => n * 2;
`)}</div>`,
          `<div class="lesson-section"><h2 class="section-heading">Annotate at Boundaries</h2>${callout("success", "Let inference work for", "Local variables with obvious initial values and simple internal return types.")}${callout("warn", "Annotate explicitly when", "Writing function parameters, public APIs, and variables declared before they receive a meaningful value.")}${codeBlock("typescript", `
let result: User | null = null;
result = await fetchData();

function process(data: UserInput): ProcessedResult {
  // ...
}
`)}</div>`,
          `<div class="lesson-section"><h2 class="section-heading">const vs let Literal Inference</h2>${codeBlock("typescript", `
let status = "active";   // string
const exact = "active";  // "active"

function setStatus(s: "active" | "inactive") {}
setStatus(exact); // works
`)}</div>`
        ],
        challengeHtml: challenge("🔬", "Inference Challenge", "Easy", `<p>Predict the inferred types for <code>const pi = 3.14</code>, <code>let message = "Hello"</code>, arrays, objects, arrow functions, and <code>let unset;</code>.</p>`, 0, 2),
        quiz: {
          question: "What type does TypeScript infer for `let status = 'active'` compared to `const status = 'active'`?",
          options: ["Both infer the exact literal", "`let` infers string; `const` infers the literal \"active\"", "Both infer string", "`const` infers string; `let` infers any"],
          answer: 1,
          explanation: "`let` widens because it can be reassigned. `const` narrows to the exact literal value."
        }
      }),
      lesson({
        moduleLabel: "Module 01",
        lessonLabel: "Lesson 04",
        title: "Primitives & Literal Types",
        accent: "Literal Types",
        intro: "TypeScript's type system starts with primitive types, then lets you get more precise with literal types: types that represent exact values.",
        sections: [
          `<div class="lesson-section"><h2 class="section-heading">Primitive Types</h2>${codeBlock("typescript", `
let str: string = "hello";
let num: number = 42;
let big: bigint = 9007199254740991n;
let bool: boolean = true;
let sym: symbol = Symbol("id");
let nothing: null = null;
let undef: undefined = undefined;

let nums: number[] = [1, 2, 3];
let point: [number, number] = [10, 20];
`)}</div>`,
          `<div class="lesson-section"><h2 class="section-heading">Exact Values as Types</h2>${codeBlock("typescript", `
type Direction = "north" | "south" | "east" | "west";

function move(dir: Direction) {
  console.log("Moving " + dir);
}

move("north");
move("left"); // Error

type DiceRoll = 1 | 2 | 3 | 4 | 5 | 6;
`)}</div>`,
          `<div class="lesson-section"><h2 class="section-heading">Real-World Status Types</h2>${codeBlock("typescript", `
type OrderStatus =
  | "pending"
  | "processing"
  | "shipped"
  | "delivered"
  | "cancelled";

interface Order {
  id: string;
  status: OrderStatus;
  total: number;
}
`)}</div>`
        ],
        challengeHtml: challenge("🎯", "Literal Types Challenge", "Easy", `<p>Build a traffic light system with <code>"red" | "yellow" | "green"</code> and a numeric <code>SpeedLimit</code> union.</p>`, 0, 3),
        quiz: {
          question: "What is a tuple in TypeScript?",
          options: ["An array that can only contain numbers", "A fixed-length array where each position has a known type", "An array that cannot be modified", "A special object with named properties"],
          answer: 1,
          explanation: "A tuple is a fixed-length array where each position has a specific type, such as `[string, number]`."
        }
      }),
      lesson({
        moduleLabel: "Module 01",
        lessonLabel: "Lesson 05",
        title: "Typing Functions Properly",
        accent: "Properly",
        intro: "Functions are the backbone of programs. TypeScript lets you precisely describe what a function accepts and what it returns.",
        sections: [
          `<div class="lesson-section"><h2 class="section-heading">Basic Signatures</h2>${codeBlock("typescript", `
function add(a: number, b: number): number {
  return a + b;
}

const multiply = (a: number, b: number): number => a * b;

function logMessage(msg: string): void {
  console.log(msg);
}

function greet(name: string, greeting?: string): string {
  return (greeting ?? "Hello") + ", " + name + "!";
}
`)}</div>`,
          `<div class="lesson-section"><h2 class="section-heading">Function Type Signatures</h2>${codeBlock("typescript", `
type Transformer = (input: string) => string;
type Predicate<T> = (value: T) => boolean;

function transform(items: string[], fn: Transformer): string[] {
  return items.map(fn);
}
`)}</div>`,
          `<div class="lesson-section"><h2 class="section-heading">Rest Parameters and Overloads</h2>${codeBlock("typescript", `
function sum(...numbers: number[]): number {
  return numbers.reduce((acc, n) => acc + n, 0);
}

function format(value: string): string;
function format(value: number): string;
function format(value: string | number): string {
  return typeof value === "number" ? value.toFixed(2) : value.trim();
}
`)}</div>`
        ],
        challengeHtml: challenge("⚙️", "Mini Project - Calculator", "Medium", `<p>Create an <code>Operation</code> union, a typed <code>calculate</code> function, and a higher-order <code>applyTwice</code> helper.</p>`, 0, 4),
        quiz: {
          question: "What does the `void` return type mean?",
          options: ["The function returns null", "The function returns undefined only", "The return value should not be used", "The function never returns"],
          answer: 2,
          explanation: "`void` means the function is used for side effects and callers should not rely on its return value."
        }
      }),
      lesson({
        moduleLabel: "Module 01",
        lessonLabel: "Lesson 06",
        title: "Type Narrowing",
        accent: "Narrowing",
        intro: "Type narrowing is how TypeScript refines a broad type to a more specific one inside conditionals.",
        sections: [
          `<div class="lesson-section"><h2 class="section-heading">typeof Narrowing</h2>${codeBlock("typescript", `
function processInput(input: string | number) {
  if (typeof input === "string") {
    return input.toUpperCase();
  }

  return input.toFixed(2);
}
`)}</div>`,
          `<div class="lesson-section"><h2 class="section-heading">instanceof and in</h2>${codeBlock("typescript", `
function logError(error: Error | string) {
  if (error instanceof Error) {
    console.log(error.message);
  } else {
    console.log(error);
  }
}

interface Cat { meow(): void }
interface Dog { bark(): void }

function makeNoise(animal: Cat | Dog) {
  if ("meow" in animal) animal.meow();
  else animal.bark();
}
`)}</div>`,
          `<div class="lesson-section"><h2 class="section-heading">Null and Equality Narrowing</h2>${codeBlock("typescript", `
function printLength(text: string | null | undefined) {
  if (text == null) return;
  console.log(text.length);
}
`)}</div>`
        ],
        challengeHtml: challenge("🔍", "Narrowing Challenge", "Medium", `<p>Write <code>formatValue(value: string | number | boolean | null | undefined): string</code> using narrowing only.</p>`, 0, 5),
        quiz: {
          question: "Inside `if (typeof x === 'string')`, what does TypeScript know?",
          options: ["x could still be any type", "x is narrowed to string", "x is string | undefined", "TypeScript errors on union types"],
          answer: 1,
          explanation: "TypeScript's control flow analysis narrows `x` to `string` in that block."
        }
      }),
      lesson({
        moduleLabel: "Module 01",
        lessonLabel: "Lesson 07",
        title: "any vs unknown vs never",
        accent: "vs never",
        intro: "These special types are often misunderstood. <code>any</code> disables safety, <code>unknown</code> preserves it, and <code>never</code> represents impossible values.",
        sections: [
          `<div class="lesson-section"><h2 class="section-heading">any - The Escape Hatch</h2>${callout("danger", "Danger Zone", "<code>any</code> turns off type checking for that value and can spread through your code.")}${codeBlock("typescript", `
let danger: any = "hello";
danger.nonExistentMethod(); // no compile error, runtime crash
let name: string = danger;  // any leaks into typed code
`)}</div>`,
          `<div class="lesson-section"><h2 class="section-heading">unknown - The Safe Alternative</h2>${codeBlock("typescript", `
let safe: unknown = "hello";

if (typeof safe === "string") {
  safe.toUpperCase();
}

async function fetchData(url: string): Promise<unknown> {
  const res = await fetch(url);
  return res.json();
}
`)}</div>`,
          `<div class="lesson-section"><h2 class="section-heading">never - The Impossible Type</h2>${codeBlock("typescript", `
function throwError(msg: string): never {
  throw new Error(msg);
}

type Shape = "circle" | "square" | "triangle";

function getArea(shape: Shape, size: number): number {
  switch (shape) {
    case "circle": return Math.PI * size ** 2;
    case "square": return size ** 2;
    case "triangle": return 0.5 * size * size;
    default:
      const _exhaustive: never = shape;
      return _exhaustive;
  }
}
`)}</div>`,
          `<table class="compare-table"><tr><th>Type</th><th>Can assign any value?</th><th>Can use without narrowing?</th><th>Use case</th></tr><tr><td><code>any</code></td><td>Yes</td><td>Yes, unsafe</td><td>Last resort</td></tr><tr><td><code>unknown</code></td><td>Yes</td><td>No</td><td>External data</td></tr><tr><td><code>never</code></td><td>No</td><td>N/A</td><td>Exhaustiveness</td></tr></table>`
        ],
        challengeHtml: challenge("🧨", "Safe JSON Parser", "Medium", `<p>Write <code>safeParseJSON</code>, an <code>isUser</code> guard, and an <code>assertNever</code> utility.</p>`, 0, 6),
        quiz: {
          question: "You receive API data and do not know its shape. Which type should you use?",
          options: ["any", "object", "unknown", "never"],
          answer: 2,
          explanation: "`unknown` accepts anything but forces narrowing before use, preserving type safety."
        }
      })
    ]
  },
  {
    moduleTitle: "Module 2 — Object Modeling",
    lessons: [
      makeObjectLesson(1, 0, "Interface vs Type Alias", "Type Alias", "Both interface and type can describe object shapes, but each has strengths.", "E-Commerce Data Model", "Which can only be expressed with a type alias?", ["An object shape", "A union like string | number", "An extended interface", "Optional properties"], 1),
      makeObjectLesson(1, 1, "Optional & Readonly Properties", "Readonly", "Optional and readonly modifiers model data that may be missing or must not change after creation.", "Immutable Config System", "What is the difference between `bio || 'default'` and `bio ?? 'default'`?", ["They are identical", "`||` falls back for any falsy value; `??` only for null/undefined", "`??` is older syntax", "`||` is always safer"], 1),
      makeObjectLesson(1, 2, "Index Signatures", "Signatures", "Index signatures describe objects with dynamic keys, like dictionaries, caches, and lookup tables.", "In-Memory Cache", "Which utility type is a cleaner dictionary/map alternative?", ["Map<K, V>", "Dict<K, V>", "Record<K, V>", "Index<K, V>"], 2),
      makeObjectLesson(1, 3, "Nested Models", "Models", "Real data is nested. Orders contain customers, posts contain authors, and comments contain replies.", "Blog System Data Model", "How do you safely access `user?: { address?: { city: string } }`?", ["user.address.city", "user && user.address && user.address.city", "user?.address?.city", "(user as any).address.city"], 2),
      makeObjectLesson(1, 4, "Utility Types", "Types", "Utility types transform existing types instead of forcing you to redefine every variation by hand.", "Utility Types Workshop", "Which utility type is best for update/PATCH payloads?", ["Required<User>", "Partial<User>", "Readonly<User>", "Pick<User, 'id'>"], 1)
    ]
  },
  {
    moduleTitle: "Module 3 — Advanced Types",
    lessons: [
      makeAdvancedLesson(2, 0, "Unions & Intersections", "Intersections", "Unions mean one of several types. Intersections mean all combined.", "Entity Traits System", "Given `type C = A & B`, what must be true?", ["It satisfies either A or B", "It satisfies both A and B", "It is exactly A", "It must be a class"], 1),
      makeAdvancedLesson(2, 1, "Discriminated Unions", "Unions", "Discriminated unions model state with a shared literal property that identifies each case.", "Notification System", "What makes a union discriminated?", ["Only primitives", "A shared literal property uniquely identifies each member", "More than two members", "Use with switch only"], 1),
      makeAdvancedLesson(2, 2, "Type Guards & Custom Predicates", "Predicates", "Custom predicates let you create reusable narrowing functions for runtime checks.", "Runtime Validation Library", "What does `pet is Cat` mean?", ["The function returns a Cat", "Syntax error", "When true, TypeScript narrows pet to Cat", "The function returns pet typed as Cat"], 2),
      makeAdvancedLesson(2, 3, "Generics Deep Dive", "Deep Dive", "Generics are type-level parameters for reusable, type-safe functions, classes, and types.", "Generic Data Structures", "In `identity<T>(x: T): T`, what is T?", ["any", "A type parameter inferred from the argument", "A class", "A truthy constraint"], 1),
      makeAdvancedLesson(2, 4, "Generic Constraints", "Constraints", "Constraints let you say that a generic can be flexible but must have certain properties.", "Type-Safe Object Utilities", "What does `K extends keyof T` mean?", ["K is a subclass", "K is one of T's property names", "K extends string", "K and T share an interface"], 1),
      makeAdvancedLesson(2, 5, "Conditional Types", "Types", "Conditional types are type-level if/else expressions powered by generics and inference.", "Type Transformer Library", "What does `T extends Promise<infer U> ? U : T` do?", ["Wraps T in a Promise", "Removes type info", "Extracts a Promise's resolved value type", "Checks runtime promises"], 2)
    ]
  },
  {
    moduleTitle: "Module 4 — Backend Modeling",
    lessons: [
      makeBackendLesson(3, 0, "Data Transfer Objects (DTOs)", "Objects", "DTOs define the data that crosses boundaries between requests, services, databases, and responses.", "Product Service DTOs", "Why use separate DTOs instead of domain entities everywhere?", ["They run faster", "They separate internal data from API/layer contracts", "TypeScript requires them", "REST requires them"], 1),
      makeBackendLesson(3, 1, "API Response Typing", "Typing", "Untyped API calls are a common runtime failure source. Response wrappers make success and failure explicit.", "HTTP Client Builder", "Why is `response.json()` effectively `any`?", ["Network data could be anything", "TypeScript does not support async", "It is always object", "TypeScript knows URL shapes"], 0),
      makeBackendLesson(3, 2, "Repository Pattern", "Pattern", "Repositories abstract data access behind typed interfaces, making business logic easier to test.", "Full Repository Implementation", "Why code against a repository interface?", ["It is faster", "You can swap implementations without changing business logic", "TypeScript requires it", "It prevents all SQL injection"], 1),
      makeBackendLesson(3, 3, "Error Modeling", "Modeling", "Typed errors give failures the same clarity and safety as successful values.", "Typed Error System", "What is the advantage of `Result<T, E>`?", ["Always faster", "Exceptions cannot be used", "Errors become part of the function signature", "Prevents all bugs"], 2),
      makeBackendLesson(3, 4, "Environment Variable Typing", "Typing", "Environment variables are strings or undefined by default. Validate them at startup.", "Config Validation System", "What is `process.env.PORT` typed as by default?", ["number", "string | undefined", "string", "unsupported"], 1)
    ]
  },
  {
    moduleTitle: "Module 5 — Frontend Architecture",
    lessons: [
      makeFrontendLesson(4, 0, "React Props Typing", "Typing", "Typed React components are self-documenting and make invalid prop combinations visible in your editor.", "Component Library Typing", "What is the difference between ReactNode and ReactElement?", ["Identical", "ReactElement is broader", "ReactNode is broader and accepts strings, numbers, null, arrays, and elements", "ReactNode is deprecated"], 2),
      makeFrontendLesson(4, 1, "Component Generics", "Generics", "Generic React components let tables, lists, selects, and forms stay type-safe for any data shape.", "Generic Table Component", "Why use generics in reusable UI components?", ["To avoid CSS", "To preserve the row/value type across props and callbacks", "To make runtime faster", "To disable inference"], 1),
      makeFrontendLesson(4, 2, "Form Typing", "Typing", "Typed forms connect field names, values, validation results, and submit handlers into one coherent contract.", "Typed Form System", "What should a typed form submit handler receive?", ["any", "The validated form value shape", "HTMLElement only", "A string map only"], 1),
      makeFrontendLesson(4, 3, "State Modeling", "Modeling", "Frontend state is safest when impossible states are impossible to represent.", "Async State Machine", "Which type models loading/success/error best?", ["boolean flags only", "A discriminated union", "any", "string arrays"], 1),
      makeFrontendLesson(4, 4, "API Hooks Typing", "Typing", "Typed hooks keep request parameters, response data, loading state, and errors aligned.", "Typed API Hooks", "What should a typed API hook expose?", ["Only data", "data, error, loading status, and typed refetch/mutate functions", "Only any", "DOM events"], 1)
    ]
  },
  {
    moduleTitle: "Module 6 — Expert Level",
    lessons: [
      makeExpertLesson(5, 0, "Mapped Types", "Types", "Mapped types transform every property in an object type.", "Deep Utility Types", "What does a mapped type iterate over?", ["Runtime values", "Keys of a type", "CSS selectors", "Modules"], 1),
      makeExpertLesson(5, 1, "Template Literal Types", "Types", "Template literal types build string types from other string types.", "Event Name Builder", "What can template literal types model?", ["Only numbers", "Structured string patterns", "Runtime templates only", "Arrays"], 1),
      makeExpertLesson(5, 2, "The infer Keyword", "Keyword", "<code>infer</code> captures a type inside a conditional type.", "Type Extraction Toolkit", "Where is `infer` used?", ["Inside conditional types", "Only classes", "Only runtime code", "Only JSX"], 0),
      makeExpertLesson(5, 3, "Type Transformations", "Transformations", "Advanced types can derive API contracts, event maps, DTOs, and validators from source models.", "Domain Type Pipeline", "Why derive types from source models?", ["To duplicate more code", "To reduce drift between related contracts", "To remove tests", "To run faster"], 1),
      makeExpertLesson(5, 4, "Library-Quality Typing", "Typing", "Library-quality types prioritize inference, clear errors, stable public APIs, and predictable constraints.", "Polished Public API", "What is a sign of good library typing?", ["Consumers must annotate everything", "Useful inference and helpful constraints", "Everything is any", "No generics"], 1)
    ]
  }
];

function makeObjectLesson(moduleIndex, lessonIndex, title, accent, intro, challengeTitle, question, options, answer) {
  const examples = {
    0: `
interface User { id: number; name: string; email: string }
interface AdminUser extends User { permissions: string[] }
type Id = string | number;
type Coordinate = [number, number];
`,
    1: `
interface UserProfile {
  id: number;
  username: string;
  bio?: string;
  readonly createdAt: Date;
}

const bio = user.bio ?? "No bio provided";
`,
    2: `
interface StringDict {
  [key: string]: string;
}

type RolePermissions = Record<"admin" | "editor" | "viewer", string[]>;
`,
    3: `
interface Address { street: string; city: string; country: string }
interface ContactInfo { email: string; phone?: string; address: Address }
interface Customer { id: string; name: string; contact: ContactInfo }

const city = customer.contact.address.city;
`,
    4: `
interface User { id: number; name: string; email: string; password: string }

type UpdateUserDto = Partial<User>;
type PublicUser = Pick<User, "id" | "name">;
type UserWithoutPassword = Omit<User, "password">;
type UserById = Record<number, User>;
`
  };
  return lesson({
    moduleLabel: "Module 02",
    lessonLabel: `Lesson 0${lessonIndex + 1}`,
    title,
    accent,
    intro,
    sections: [
      `<div class="lesson-section"><h2 class="section-heading">Core Pattern</h2><p class="section-text">${intro}</p>${codeBlock("typescript", examples[lessonIndex])}</div>`,
      `<div class="lesson-section"><h2 class="section-heading">When It Matters</h2><p class="section-text">Object modeling is where TypeScript starts feeling like architecture. Good models turn vague data into clear contracts and prevent accidental invalid states.</p></div>`
    ],
    challengeHtml: challenge("🏗️", challengeTitle, "Medium", `<p>Use this lesson's pattern to model a realistic domain and write one or two functions that consume your model.</p>`, moduleIndex, lessonIndex),
    quiz: { question, options, answer, explanation: "This answer matches the central TypeScript modeling rule covered in the lesson." }
  });
}

function makeAdvancedLesson(moduleIndex, lessonIndex, title, accent, intro, challengeTitle, question, options, answer) {
  const examples = [
    `type Id = string | number;\ntype Audited = Timestamped & SoftDeletable;`,
    `type LoadingState =\n  | { type: "idle" }\n  | { type: "loading" }\n  | { type: "success"; data: User[] }\n  | { type: "error"; message: string };`,
    `function isUser(data: unknown): data is User {\n  return typeof data === "object" && data !== null && "id" in data;\n}`,
    `function first<T>(arr: T[]): T | undefined {\n  return arr[0];\n}\n\nclass Stack<T> { private items: T[] = []; }`,
    `function getProperty<T, K extends keyof T>(obj: T, key: K): T[K] {\n  return obj[key];\n}`,
    `type Unwrap<T> = T extends Promise<infer U> ? U : T;`
  ];
  return lesson({
    moduleLabel: "Module 03",
    lessonLabel: `Lesson 0${lessonIndex + 1}`,
    title,
    accent,
    intro,
    sections: [
      `<div class="lesson-section"><h2 class="section-heading">The Pattern</h2><p class="section-text">${intro}</p>${codeBlock("typescript", examples[lessonIndex])}</div>`,
      `<div class="lesson-section"><h2 class="section-heading">Senior-Level Use</h2><p class="section-text">These tools help you model real program states, build reusable utilities, validate unknown data, and keep broad abstractions type-safe without falling back to <code>any</code>.</p></div>`
    ],
    challengeHtml: challenge("🧬", challengeTitle, lessonIndex > 1 ? "Hard" : "Medium", `<p>Build the challenge using the pattern above, then intentionally add an invalid value to see TypeScript reject it.</p>`, moduleIndex, lessonIndex),
    quiz: { question, options, answer, explanation: "This is the key rule that makes the advanced type pattern useful in real TypeScript code." }
  });
}

function makeBackendLesson(moduleIndex, lessonIndex, title, accent, intro, challengeTitle, question, options, answer) {
  const examples = [
    `type UserResponseDto = Omit<User, "passwordHash">;\ntype CreateUserDto = Pick<User, "email"> & { password: string };`,
    `type ApiResponse<T> =\n  | { success: true; data: T }\n  | { success: false; error: { code: string; message: string } };`,
    `interface Repository<T, TId = string> {\n  findById(id: TId): Promise<T | null>;\n  findAll(): Promise<T[]>;\n}`,
    `type Result<T, E extends Error = Error> =\n  | { ok: true; value: T }\n  | { ok: false; error: E };`,
    `interface EnvConfig {\n  NODE_ENV: "development" | "production" | "test";\n  PORT: number;\n  DATABASE_URL: string;\n}`
  ];
  return lesson({
    moduleLabel: "Module 04",
    lessonLabel: `Lesson 0${lessonIndex + 1}`,
    title,
    accent,
    intro,
    sections: [
      `<div class="lesson-section"><h2 class="section-heading">Backend Contract</h2><p class="section-text">${intro}</p>${codeBlock("typescript", examples[lessonIndex])}</div>`,
      `<div class="lesson-section"><h2 class="section-heading">Production Habit</h2><p class="section-text">The goal is to make boundaries explicit: requests, responses, repositories, errors, and config should have types that tell future maintainers exactly what is allowed.</p></div>`
    ],
    challengeHtml: challenge("🗃️", challengeTitle, lessonIndex > 1 ? "Hard" : "Medium", `<p>Design the complete typed backend shape and write a small service or helper that uses it.</p>`, moduleIndex, lessonIndex),
    quiz: { question, options, answer, explanation: "This is the backend TypeScript habit that keeps runtime behavior aligned with compile-time contracts." }
  });
}

function makeFrontendLesson(moduleIndex, lessonIndex, title, accent, intro, challengeTitle, question, options, answer) {
  const examples = [
    `interface ButtonProps {\n  label: string;\n  variant?: "primary" | "secondary" | "danger";\n  onClick?: (event: MouseEvent<HTMLButtonElement>) => void;\n}`,
    `interface Column<T> {\n  key: keyof T;\n  header: string;\n  render?: (value: T[keyof T], row: T) => ReactNode;\n}`,
    `type FormErrors<T> = Partial<Record<keyof T, string>>;\ntype SubmitHandler<T> = (values: T) => void | Promise<void>;`,
    `type AsyncState<T> =\n  | { status: "idle" }\n  | { status: "loading" }\n  | { status: "success"; data: T }\n  | { status: "error"; error: Error };`,
    `interface UseApiResult<T> {\n  data: T | null;\n  error: Error | null;\n  status: "idle" | "loading" | "success" | "error";\n  refetch(): Promise<void>;\n}`
  ];
  return lesson({
    moduleLabel: "Module 05",
    lessonLabel: `Lesson 0${lessonIndex + 1}`,
    title,
    accent,
    intro,
    sections: [
      `<div class="lesson-section"><h2 class="section-heading">Frontend Pattern</h2><p class="section-text">${intro}</p>${codeBlock("typescript", examples[lessonIndex])}</div>`,
      `<div class="lesson-section"><h2 class="section-heading">Ergonomic UI Types</h2><p class="section-text">Good frontend types should help consumers use components correctly with minimal annotation. Let inference do as much of the work as possible.</p></div>`
    ],
    challengeHtml: challenge("⚛️", challengeTitle, lessonIndex < 2 ? "Hard" : "Medium", `<p>Build a typed UI primitive or hook that preserves values and callbacks without falling back to <code>any</code>.</p>`, moduleIndex, lessonIndex),
    quiz: { question, options, answer, explanation: "This is the core frontend typing principle for this lesson." }
  });
}

function makeExpertLesson(moduleIndex, lessonIndex, title, accent, intro, challengeTitle, question, options, answer) {
  const examples = [
    `type ReadonlyFields<T> = { readonly [K in keyof T]: T[K] };`,
    `type EventName<K extends string> = \`\${K}Changed\`;`,
    `type ArrayItem<T> = T extends Array<infer U> ? U : never;`,
    `type ApiDto<T> = Readonly<Partial<Omit<T, "internal">>>;`,
    `type Config<TOptions> = TOptions & { debug?: boolean };`
  ];
  return lesson({
    moduleLabel: "Module 06",
    lessonLabel: `Lesson 0${lessonIndex + 1}`,
    title,
    accent,
    intro,
    sections: [
      `<div class="lesson-section"><h2 class="section-heading">Expert Pattern</h2><p class="section-text">${intro}</p>${codeBlock("typescript", examples[lessonIndex])}</div>`,
      `<div class="lesson-section"><h2 class="section-heading">Design Goal</h2><p class="section-text">Advanced types are best when they remove duplication and improve API clarity. They should make code easier to use, not harder to understand.</p></div>`
    ],
    challengeHtml: challenge("🛠️", challengeTitle, "Hard", `<p>Use this type-level pattern to derive a reusable utility, then test it with multiple input shapes.</p>`, moduleIndex, lessonIndex),
    quiz: { question, options, answer, explanation: "This answer captures the practical reason to use this expert-level type feature." }
  });
}
