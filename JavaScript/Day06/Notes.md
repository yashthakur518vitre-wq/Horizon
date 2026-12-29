# JavaScript Execution Context, Call Stack, Memory Heap & Hoisting

## Part 1: How Does JavaScript Actually Execute?

### 1. The Fundamental Problem: Computers Don't Understand JavaScript Directly

When we write JavaScript:

```javascript
const name = "Alex";
console.log(name);
```

We understand what this code means, but the computer's processor (CPU) does not directly understand JavaScript syntax.

At the lowest level, processors execute machine instructions represented using binary data (1s and 0s).

So, how does JavaScript code become executable?

The answer is the **JavaScript Engine**.

### 2. What Is a JavaScript Engine?

A JavaScript Engine is a program responsible for interpreting, compiling, and executing JavaScript code.

Some popular JavaScript engines are:

| Engine | Used in |
|---|---|
| V8 | Google Chrome, Node.js |
| SpiderMonkey | Mozilla Firefox |
| JavaScriptCore | Safari |

**Example: V8**

V8 is Google's open-source JavaScript engine. It converts JavaScript into executable instructions and optimizes code while it runs.

A simplified execution pipeline looks like this:

```text
JavaScript Source Code
        |
        v
      Parsing
        |
        v
   Abstract Syntax Tree
        |
        v
Compilation / Bytecode
        |
        v
     Execution
        |
        v
 Optimized Machine Code
 (when beneficial)
```

**Important:** Modern engines don't necessarily follow one simple, fixed compilation pipeline. V8 uses multiple execution and optimization techniques, including interpreting bytecode and compiling frequently executed code into optimized machine code.

---

### 3. Two Important Memory Areas

To understand JavaScript execution, we first need to understand two important memory areas.

#### A. Memory Heap

The Memory Heap is a region of memory used for dynamically allocated data.

For example:

```javascript
const person = {
    name: "Alex",
    age: 22
};

const numbers = [10, 20, 30];
```

Objects and arrays are allocated in memory managed by the engine.

Think of the Heap as a warehouse where dynamically allocated data can live.

**Hinglish Explanation:**

Heap ko ek warehouse samjho. Jab hum object ya array banate hain, toh engine uske liye memory manage karta hai. Variables un values ko access karne ke liye references hold kar sakte hain.

#### B. Call Stack

The Call Stack is a data structure that manages the execution of function calls.

It follows the **LIFO principle**:

- Last In
- First Out

Imagine a stack of plates. You place a new plate on top, and you remove the topmost plate first.

The Call Stack works similarly.

Example:

```javascript
function first() {
    second();
}

function second() {
    third();
}

function third() {
    console.log("Hello JavaScript");
}

first();
```

Execution flow:

```text
first() is called
        |
        v
second() is called
        |
        v
third() is called
        |
        v
console.log() executes
```

Conceptual Call Stack while `third()` is running:

```text
        TOP
+------------------+
| third()          |
+------------------+
| second()         |
+------------------+
| first()          |
+------------------+
| Global Context   |
+------------------+
```

Once `third()` finishes, it is removed from the stack. Then `second()` finishes, followed by `first()`.

**Hinglish Explanation:**

Call Stack ek stack of functions ki tarah kaam karta hai. Jo function sabse last mein call hua hai, woh sabse pehle complete hoga.

---

## Part 2: Execution Context

### 1. What Is an Execution Context?

An Execution Context is the environment in which JavaScript code is evaluated and executed.

It keeps track of information required to execute code, such as:

- Variables and their values.
- Function declarations and references.
- The current scope and access to outer scopes.
- The value of `this`.

Think of an Execution Context as a workspace created by JavaScript to execute a particular piece of code.

### 2. Types of Execution Contexts

JavaScript commonly uses three categories when explaining execution contexts.

| Type | Purpose |
|---|---|
| Global Execution Context | Created for the global script environment |
| Function Execution Context | Created when a function is invoked |
| Eval Execution Context | Associated with code executed using `eval()` |

For normal JavaScript development, focus mainly on the first two.

#### A. Global Execution Context (GEC)

When a JavaScript script starts executing, a Global Execution Context is established.

Example:

```javascript
const name = "Alex";

function greet() {
    console.log("Hello");
}

console.log(name);
```

The global environment makes `name` and `greet` available to the global code.

In a browser, the global `this` generally refers to the global object in a classic script. In an ES module, top-level `this` is `undefined`.

#### B. Function Execution Context (FEC)

Whenever a function is invoked, a new Function Execution Context is created.

Example:

```javascript
function greet(name) {
    const message = `Hello, ${name}`;
    console.log(message);
}

greet("Alex");
greet("Bob");
```

Each invocation gets its own local execution environment.

Conceptually:

```text
greet("Alex")
    |
    +-- name = "Alex"
    +-- message = "Hello, Alex"

greet("Bob")
    |
    +-- name = "Bob"
    +-- message = "Hello, Bob"
```

Even though the same function is used, each call has its own parameters and local variables.

---

### 3. The Two Phases of Execution

A useful teaching model for understanding execution contexts is to divide their setup and execution into two phases.

#### Phase 1: Creation / Preparation

Before the code in an execution context runs, the engine establishes the required bindings and execution environment.

It handles things such as:

- Creating bindings for declarations.
- Initializing `var` bindings with `undefined`.
- Creating function declaration bindings.
- Creating lexical bindings for `let` and `const`, which remain uninitialized until their declarations are evaluated.
- Establishing scope relationships.

#### Phase 2: Execution

The engine executes the code.

It:

- Assigns values.
- Evaluates expressions.
- Calls functions.
- Executes conditions and loops.
- Returns values from functions.

**Important clarification:** The two-phase explanation is a simplified conceptual model. It is useful for learning hoisting, but JavaScript engines do not necessarily perform a literal first pass that stores every variable in a simple memory table.

**Hinglish Explanation:**

Creation phase mein JavaScript execution ke liye environment prepare karta hai. Execution phase mein actual instructions perform hoti hain.

Ek simple example:

```javascript
var score = 50;

function displayScore() {
    console.log(score);
}

displayScore();
```

Conceptually:

1. JavaScript establishes the global binding for `score`.
2. It establishes the function declaration.
3. Execution begins.
4. `score` receives `50`.
5. `displayScore()` is invoked.
6. The function accesses `score` through its outer lexical environment.

---

## Part 3: Complete Execution Walkthrough

Let's understand the interaction between execution contexts, the Call Stack, and variables using a complete example.

### Our Code

```javascript
var score = 50;

const playerName = "Alex";

function calculateBonus(currentScore) {
    var bonus = currentScore / 10;
    return bonus;
}

var finalScore = score + calculateBonus(score);

console.log(finalScore);
```

Expected output:

```text
55
```

### Step 1: Global Execution Context Is Established

JavaScript establishes the Global Execution Context.

Conceptually, its bindings look like this:

| Binding | Initial state |
|---|---|
| `score` | `undefined` |
| `playerName` | Uninitialized |
| `calculateBonus` | Function available |
| `finalScore` | `undefined` |

The function declaration is available before the execution reaches its textual position.

The `const` binding exists, but cannot be accessed before initialization.

### Step 2: Global Code Starts Executing

```javascript
var score = 50;
```

The variable receives the value `50`.

```javascript
const playerName = "Alex";
```

The binding is initialized with `"Alex"`. Its Temporal Dead Zone ends.

The function declaration is already established.

Next:

```javascript
var finalScore = score + calculateBonus(score);
```

JavaScript evaluates the expression.

First, it reads `score`, which is `50`.

Then it needs to invoke:

```javascript
calculateBonus(50);
```

The global execution is suspended while the function executes.

### Step 3: Function Execution Context Is Created

JavaScript creates a new Function Execution Context for this invocation.

The parameter receives its argument:

```javascript
currentScore = 50;
```

The local variable `bonus` is established.

Conceptually:

```text
Function Execution Context

currentScore = 50
bonus        = undefined
```

Now the function executes:

```javascript
var bonus = currentScore / 10;
```

Calculation:

```text
50 / 10 = 5
```

The local environment becomes:

```text
currentScore = 50
bonus        = 5
```

### Step 4: Function Returns

```javascript
return bonus;
```

The function returns `5`.

Its execution context is removed from the Call Stack.

The local environment is no longer needed by this invocation. Memory can be reclaimed when no longer reachable.

**Important:** Avoid thinking that all local variables are necessarily destroyed instantly. JavaScript uses garbage collection, and data can remain alive if something still references it, such as a closure.

### Step 5: Global Execution Resumes

The previous expression now becomes:

```javascript
var finalScore = 50 + 5;
```

Therefore:

```javascript
finalScore = 55;
```

Finally:

```javascript
console.log(finalScore);
```

Output:

```text
55
```

The script completes.

### Complete Call Stack Visualization

During the execution of `calculateBonus()`:

```text
            TOP
+---------------------------+
| calculateBonus()          |
| currentScore = 50         |
| bonus = 5                 |
+---------------------------+
| Global Execution Context  |
| score = 50                |
| playerName = "Alex"       |
| finalScore = undefined    |
+---------------------------+
```

After the function returns:

```text
            TOP
+---------------------------+
| Global Execution Context  |
| score = 50                |
| playerName = "Alex"       |
| finalScore = 55           |
+---------------------------+
```

### What Should You Understand From This Example?

1. A function invocation creates a new execution context.
2. Each function call has its own parameters and local environment.
3. The Call Stack manages the order of function execution.
4. When a function returns, execution resumes from the suspended caller.
5. Functions can access variables in their outer lexical environments.

---

## Part 4: Understanding Hoisting

### 1. The Common Misconception

You might have heard:

> Hoisting is when JavaScript moves all variable and function declarations to the top of their scope.

This explanation is misleading.

JavaScript does not physically rearrange your source code.

Hoisting describes the observable behavior that results from how JavaScript establishes bindings before executing the relevant statements.

### 2. The Real Concept

Hoisting means that certain declarations can be accessed before their position in the source code, but their behavior depends on the declaration type.

Let's understand each type.

### A. Function Declaration: Fully Available

```javascript
console.log(greet());

function greet() {
    return "Hello!";
}
```

Output:

```text
Hello!
```

Why does this work?

A function declaration is instantiated before the code executes, so the function can be called before its textual declaration.

### B. `var`: Initialized With `undefined`

```javascript
console.log(name);

var name = "Alice";

console.log(name);
```

Output:

```text
undefined
Alice
```

Conceptually, the code behaves as though the binding was established before execution:

```javascript
var name;

console.log(name);

name = "Alice";

console.log(name);
```

Notice that only the declaration is established early. The assignment still happens at its original execution position.

### C. `let` and `const`: Temporal Dead Zone

```javascript
console.log(score);

let score = 100;
```

Output:

```text
ReferenceError: Cannot access 'score' before initialization
```

Why?

The binding exists, but it is uninitialized until the declaration is evaluated.

The period between entering the scope and initializing the binding is called the **Temporal Dead Zone (TDZ)**.

Example:

```javascript
{
    // TDZ begins for score.

    // console.log(score); // ReferenceError

    let score = 100;

    // TDZ ends.

    console.log(score); // 100
}
```

The same TDZ concept applies to `const`.

### 3. The Teacher and Classroom Analogy

Imagine a teacher entering a classroom.

The teacher first has a list of students who belong to the class.

However, each student has a different status.

| JavaScript declaration | Classroom analogy |
|---|---|
| Function declaration | Student is already present and ready |
| `var` | Student has a reserved desk, but no assigned value yet |
| `let` / `const` | Student is registered, but cannot be accessed until initialization |

This analogy helps explain why the declarations behave differently.

**Hinglish Explanation:**

JavaScript ko pehle se pata hota hai ki scope mein kaunse variables aur functions declare hone wale hain.

Lekin iska matlab yeh nahi ki har variable immediately use ho sakta hai.

- `var` ko initially `undefined` milta hai.
- `let` aur `const` uninitialized rehte hain.
- Function declaration ko pehle se function value mil jaati hai.

---

## Part 5: Hoisting Comparison Table

| Declaration | Hoisted? | Initial state | Can access before declaration? |
|---|---|---|---|
| Function declaration | Yes | Function available | Yes |
| `var` | Yes | `undefined` | Yes, returns `undefined` |
| `let` | Yes | Uninitialized | No, ReferenceError |
| `const` | Yes | Uninitialized | No, ReferenceError |
| Function expression assigned to `var` | Variable binding is hoisted | `undefined` | No, not callable yet |
| Function expression assigned to `let` / `const` | Variable binding is established | Uninitialized | No, ReferenceError |

### Important: Function Expression vs Function Declaration

Consider:

```javascript
// Function declaration
sayHello();

function sayHello() {
    console.log("Hello");
}
```

This works.

Now consider:

```javascript
// Function expression
sayHello();

const sayHello = function () {
    console.log("Hello");
};
```

This produces a `ReferenceError` because `sayHello` is still in the TDZ.

Another example:

```javascript
sayHello();

var sayHello = function () {
    console.log("Hello");
};
```

This produces a `TypeError` because `sayHello` is `undefined` when the call is attempted.

**Remember:** The variable declaration is hoisted, not the function expression assigned to it.

---

## Part 6: Scope and Hoisting Together

Hoisting is closely related to scope.

Consider:

```javascript
var globalValue = 100;

function calculate() {
    var localValue = 50;

    console.log(globalValue);
    console.log(localValue);
}

calculate();
```

Output:

```text
100
50
```

The function can access the global variable because its lexical environment has access to the outer environment.

But the global scope cannot directly access `localValue`.

```javascript
console.log(localValue); // ReferenceError
```

### Block Scope Example

```javascript
{
    let age = 20;
    const name = "Alex";
    var city = "Delhi";
}

console.log(city); // Delhi

// console.log(age);  // ReferenceError
// console.log(name); // ReferenceError
```

Why?

- `let` and `const` are block-scoped.
- `var` is function-scoped, or global-script-scoped when declared outside a function, rather than block-scoped.

This is one reason modern JavaScript generally prefers `let` and `const`.

---

## Part 7: Common Mistakes and Important Clarifications

### 1. Hoisting Does Not Mean Assignment Happens Early

```javascript
console.log(x); // undefined

var x = 10;
```

The assignment `x = 10` does not happen during hoisting.

### 2. TDZ Is Not the Same as an Undeclared Variable

```javascript
console.log(a); // ReferenceError
```

Here, `a` has never been declared.

Compare:

```javascript
console.log(b); // ReferenceError

let b = 20;
```

Here, `b` is declared in the scope but has not yet been initialized.

Both can produce a `ReferenceError`, but for different reasons.

### 3. `const` Does Not Mean the Value Is Completely Immutable

```javascript
const user = {
    name: "Alex"
};

user.name = "Bob"; // Allowed

console.log(user.name); // Bob

// user = {}; // TypeError
```

`const` prevents reassignment of the binding, not modification of an object referenced by it.

### 4. Not Every Function Call Is a JavaScript Function Execution Context You Need to Model Manually

Native functions, built-ins, and engine internals may have implementation details that differ from a simplified FEC diagram. Use the Call Stack model to understand ordinary execution flow rather than assuming every internal operation maps to an identical JavaScript frame.

---

## Part 8: Quick Revision Notes

### JavaScript Engine

- Executes JavaScript code.
- V8 is used by Chrome and Node.js.
- Engines use parsing, interpretation, compilation, and optimization.

### Memory Heap

- Used for dynamically allocated data.
- Objects and arrays are commonly allocated here.
- Memory is managed by the JavaScript engine and garbage collector.

### Call Stack

- Manages function execution.
- Follows LIFO.
- Tracks the active call sequence.

### Execution Context

- Environment in which JavaScript code executes.
- Includes bindings, scope information, and `this`.
- Main types to learn: Global and Function Execution Context.

### Hoisting

- Describes declaration behavior before execution reaches the declaration.
- Function declarations are available before their source position.
- `var` is initialized to `undefined`.
- `let` and `const` remain uninitialized during the TDZ.

---

## Part 9: Practice Questions

Try answering these without running the code first.

### Level 1: Basic Understanding

**Q1.** What is a JavaScript Engine?

**Q2.** What is the difference between the Memory Heap and the Call Stack?

**Q3.** What does LIFO mean?

**Q4.** What is an Execution Context?

**Q5.** What is hoisting?

### Level 2: Predict the Output

**Q6.**

```javascript
console.log(a);

var a = 10;

console.log(a);
```

**Q7.**

```javascript
console.log(b);

let b = 20;
```

**Q8.**

```javascript
greet();

function greet() {
    console.log("Welcome");
}
```

**Q9.**

```javascript
var x = 10;

function test() {
    var x = 20;
    console.log(x);
}

test();
console.log(x);
```

**Q10.**

```javascript
var result = calculate();

function calculate() {
    return 10 + 20;
}

console.log(result);
```

### Level 3: Tricky Questions

**Q11.**

```javascript
console.log(a);

var a = function () {
    return "Hello";
};

console.log(a());
```

What happens, and why?

**Q12.**

```javascript
let x = 10;

{
    console.log(x);
    let x = 20;
}
```

Why does this produce a `ReferenceError` even though an outer `x` exists?

**Q13.**

```javascript
var a = 10;

function outer() {
    var a = 20;

    function inner() {
        console.log(a);
    }

    inner();
}

outer();
```

Predict the output and explain how scope lookup works.

**Q14.**

```javascript
function first() {
    console.log("First");

    second();

    console.log("First End");
}

function second() {
    console.log("Second");
}

first();
```

Draw the Call Stack at the moment `second()` is executing.

**Q15.**

```javascript
console.log(typeof value);

let value = 100;
```

Does this print `"undefined"` or throw an error? Explain.

---

## Final Mental Model

Remember these five ideas:

1. **JavaScript Engine:** Executes your JavaScript.
2. **Memory Heap:** Manages dynamically allocated data.
3. **Call Stack:** Keeps track of function execution.
4. **Execution Context:** Provides the environment in which code executes.
5. **Hoisting:** Explains why declarations behave differently before their source position is reached.

If you understand how these five concepts interact, you have built a strong foundation for learning closures, lexical scope, the event loop, callbacks, promises, and asynchronous JavaScript.