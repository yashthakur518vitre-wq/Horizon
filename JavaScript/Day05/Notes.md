# JavaScript Functions — Complete Notes

## Part 1: Understanding the Fundamentals of Functions

### 1. What Is a Function?

A **function is a reusable block of code designed to perform a particular task.**

Imagine you have to make a sandwich several times.

Instead of writing the instructions every time:

1. Take two slices of bread.
2. Add cheese.
3. Add vegetables.
4. Close the sandwich.

You can write these instructions once and give them a name: `makeSandwich()`.

Whenever you need a sandwich, you simply call that function.

In JavaScript:

- The recipe represents the **function**.
- The ingredients represent the **arguments**.
- The placeholders in the recipe represent the **parameters**.
- The finished sandwich represents the **return value**.

### 2. Why Do We Need Functions?

The main purpose of functions is code reusability.

Consider this code:

```javascript
console.log(10 + 20);
console.log(30 + 40);
console.log(50 + 60);
```

Suppose you need to perform the same operation hundreds of times. Repeating the logic would make your code unnecessarily long.

Instead, write a function:

```javascript
function add(a, b) {
    return a + b;
}

console.log(add(10, 20));
console.log(add(30, 40));
console.log(add(50, 60));
```

Now the logic is written only once.

This follows the **DRY Principle**:

**D — Don't Repeat Yourself.**

The purpose is to avoid unnecessary duplication and make code easier to maintain.

### 3. The Three Main Parts of a Function

A function generally involves three important things:

**1. Function Declaration / Definition**

Writing the function and specifying what it should do.

**2. Function Calling / Invocation**

Executing the function.

**3. Parameters and Return Values**

Passing information into the function and receiving a result from it.

### 4. Basic Function Syntax

```javascript
// Function declaration
function greet(name) {

    // Function body
    const message = `Hello, ${name}!`;

    // Returning the result
    return message;
}

// Function call
const greeting = greet("Alice");

console.log(greeting);
```

Output:

```text
Hello, Alice!
```

Let's understand the terminology:

| Term | Meaning | Example |
|---|---|---|
| `function` | Keyword used to declare a function | `function greet()` |
| Function name | Identifier used to refer to the function | `greet` |
| Parameter | Placeholder for incoming data | `name` |
| Argument | Actual value passed during a call | `"Alice"` |
| Function body | Statements executed when called | Code inside `{}` |
| `return` | Sends a result back to the caller | `return message` |

### 5. Parameter vs Argument

These two terms are often confused.

**Parameter:** A variable written in the function definition that receives an input.

**Argument:** The actual value supplied when calling the function.

Example:

```javascript
function multiply(a, b) {
    return a * b;
}

multiply(5, 10);
```

Here:

- `a` and `b` are parameters.
- `5` and `10` are arguments.

Think of parameters as empty containers and arguments as the actual values placed inside those containers.

### 6. Understanding the `return` Keyword

The `return` keyword sends a value from a function back to the place where the function was called.

Example:

```javascript
function square(number) {
    return number * number;
}

const result = square(5);

console.log(result);
```

Output:

```text
25
```

The returned value can be stored, used in calculations, or passed to another function.

```javascript
function add(a, b) {
    return a + b;
}

const result = add(10, 20) * 2;

console.log(result); // 60
```

#### What Happens If We Do Not Use `return`?

```javascript
function greet() {
    console.log("Hello!");
}

const result = greet();

console.log(result);
```

Output:

```text
Hello!
undefined
```

Why?

The function prints `"Hello!"`, but it does not return an explicit value.

A function that completes without returning a value returns `undefined`.

#### `console.log()` vs `return`

These are not the same thing.

| `console.log()` | `return` |
|---|---|
| Displays information in the console | Sends a value back to the caller |
| Does not automatically provide that displayed value as the function result | Determines the function's returned value |
| Can be used multiple times | Function execution ends when `return` is executed |

Example:

```javascript
function first() {
    console.log(100);
}

function second() {
    return 100;
}

let a = first();
let b = second();

console.log(a);
console.log(b);
```

Output:

```text
100
undefined
100
```

#### Important: `return` Stops Function Execution

```javascript
function test() {
    console.log("First");

    return 100;

    console.log("Second");
}

console.log(test());
```

Output:

```text
First
100
```

The statement after `return` is never executed because the function has already returned.

---

## Part 2: Different Ways to Create Functions

JavaScript provides several ways to define functions. The three fundamental forms you should understand first are:

1. Function Declaration
2. Function Expression
3. Arrow Function

### 1. Function Declaration

This is the traditional way to define a function.

Syntax:

```javascript
function functionName(parameters) {
    // Statements
}
```

Example:

```javascript
function add(a, b) {
    return a + b;
}

console.log(add(10, 20));
```

Output:

```text
30
```

#### Important Feature: Hoisting

Function declarations are initialized during declaration instantiation.

Therefore, you can call a function declaration before its written position in the same scope.

Example:

```javascript
console.log(add(10, 20));

function add(a, b) {
    return a + b;
}
```

Output:

```text
30
```

Why does this work?

JavaScript establishes the function declaration before executing the relevant statements.

This is connected to the concept of **hoisting**.

Remember: Function declarations are available before their written position, but that does not mean JavaScript physically moves their source code.

### 2. Function Expression

A function expression is a function created as part of an expression.

It is commonly assigned to a variable.

Example:

```javascript
const subtract = function(a, b) {
    return a - b;
};

console.log(subtract(20, 10));
```

Output:

```text
10
```

Here:

- `subtract` is the variable holding the function.
- `function(a, b)` creates the function.
- The function does not have an explicitly written name.

This is called an **anonymous function expression**.

#### Important Feature: Variable Initialization Rules Apply

Unlike a function declaration, the function is not available through its variable before the variable has been initialized.

Example:

```javascript
subtract(20, 10);

const subtract = function(a, b) {
    return a - b;
};
```

Output:

```text
ReferenceError: Cannot access 'subtract' before initialization
```

Why?

The `const` binding is in its Temporal Dead Zone before its declaration executes.

Now consider `var`:

```javascript
subtract(20, 10);

var subtract = function(a, b) {
    return a - b;
};
```

Output:

```text
TypeError: subtract is not a function
```

Why?

The `var` binding is initialized to `undefined` before execution. When JavaScript reaches the first line, it attempts to call `undefined` as a function.

**Remember:** A function expression assigned to a variable follows that variable's hoisting and initialization rules.

### 3. Arrow Functions (ES6)

Arrow functions provide a shorter syntax for writing function expressions.

They were introduced in ECMAScript 2015 (ES6).

Example:

```javascript
// Function expression
const multiply = function(a, b) {
    return a * b;
};

// Arrow function
const multiplyArrow = (a, b) => {
    return a * b;
};
```

Both perform the same operation.

Output:

```javascript
console.log(multiply(5, 4));      // 20
console.log(multiplyArrow(5, 4)); // 20
```

### Arrow Function Syntax Rules

#### Rule 1: Normal Arrow Function

```javascript
const add = (a, b) => {
    return a + b;
};
```

- Parameters are written inside parentheses.
- `=>` separates parameters from the function body.
- Curly braces contain the function body.

#### Rule 2: Implicit Return

When an arrow function contains only one expression, you can remove the curly braces and `return`.

```javascript
const add = (a, b) => a + b;

console.log(add(10, 20));
```

Output:

```text
30
```

This is called an **implicit return**.

The expression's result is automatically returned.

Compare:

```javascript
// Explicit return
const square1 = x => {
    return x * x;
};

// Implicit return
const square2 = x => x * x;
```

Both return the same result.

#### Rule 3: Single Parameter

If an arrow function has exactly one parameter, its parentheses can be omitted.

```javascript
const square = x => x * x;

console.log(square(5));
```

Output:

```text
25
```

However, parentheses are still valid:

```javascript
const square = (x) => x * x;
```

#### Rule 4: Zero Parameters

If there are no parameters, parentheses are required.

```javascript
const greet = () => "Hello!";

console.log(greet());
```

Output:

```text
Hello!
```

#### Rule 5: Multiple Parameters

When there are multiple parameters, parentheses are required.

```javascript
const add = (a, b, c) => a + b + c;
```

#### Rule 6: Returning an Object

This is a common mistake.

Incorrect:

```javascript
const createUser = name => {
    name: name
};
```

This is interpreted as a function body. The braces are not treated as an object literal being returned.

Correct:

```javascript
const createUser = name => ({
    name: name
});

console.log(createUser("Alex"));
```

Output:

```text
{ name: 'Alex' }
```

Why do we need parentheses?

The parentheses tell JavaScript that the expression inside them is an object literal to be returned.

---

## Part 3: Important Differences Between Function Types

| Feature | Function Declaration | Function Expression | Arrow Function |
|---|---|---|---|
| Syntax | `function greet() {}` | `const greet = function() {}` | `const greet = () => {}` |
| Function name | Normally named | Can be anonymous or named | Usually assigned to a variable |
| Hoisting | Initialized with function | Depends on variable declaration | Depends on variable declaration |
| Own `this` | Yes | Yes | No |
| Own `arguments` object | Yes | Yes | No |
| Can be used with `new` | Yes, if constructible | Yes, if constructible | No |
| Own `prototype` property | Yes | Yes, for ordinary constructible function expressions | No |

### An Important Difference: Arrow Function and `this`

Arrow functions do not create their own `this`.

Instead, they capture `this` from their surrounding lexical environment.

A normal function gets its `this` value based on how it is called.

Example:

```javascript
const person = {
    name: "Alex",

    regularFunction: function() {
        console.log(this.name);
    },

    arrowFunction: () => {
        console.log(this.name);
    }
};

person.regularFunction();
person.arrowFunction();
```

The regular method accesses `person.name`, so it prints:

```text
Alex
```

The arrow function does not get `this` from the `person` object. It uses the surrounding `this`, so the second result depends on the surrounding execution environment.

This is why arrow functions are usually not suitable as object methods when you need `this` to refer to the object.

### Arrow Functions Cannot Be Constructors

Normal constructible functions can be used with `new`:

```javascript
function Person(name) {
    this.name = name;
}

const user = new Person("Alex");

console.log(user.name);
```

Output:

```text
Alex
```

Arrow functions cannot be used as constructors:

```javascript
const Person = name => {
    this.name = name;
};

const user = new Person("Alex");
```

This produces a `TypeError`.

**Important:** Arrow functions are not simply shorter replacements for every normal function. Their different `this`, `arguments`, and constructor behavior matters.

---

## Part 4: Advanced Parameter Concepts

### 1. Default Parameters

Default parameters allow you to provide a value that is used when an argument is missing or its value is `undefined`.

Example:

```javascript
function greet(name = "Guest") {
    return `Hello, ${name}!`;
}

console.log(greet("Alice"));
console.log(greet());
```

Output:

```text
Hello, Alice!
Hello, Guest!
```

Why?

When the function is called without an argument, the parameter uses its default value.

#### Important: Default Values Apply to `undefined`, Not `null`

```javascript
function greet(name = "Guest") {
    console.log(`Hello, ${name}!`);
}

greet();
greet(undefined);
greet(null);
```

Output:

```text
Hello, Guest!
Hello, Guest!
Hello, null!
```

The default parameter is used when the argument is `undefined`.

`null` is an actual value, so it does not trigger the default.

#### Default Parameters Can Use Earlier Parameters

```javascript
function calculate(a, b = a * 2) {
    return a + b;
}

console.log(calculate(5));
```

Output:

```text
15
```

Here, `b` gets the default value `10`, calculated using `a`.

### 2. Rest Parameters (`...`)

Rest parameters allow a function to accept a variable number of arguments.

They collect the remaining arguments into a real JavaScript array.

Think of it as putting all the remaining ingredients into one bag.

Example:

```javascript
function sumAll(...numbers) {
    let total = 0;

    for (const number of numbers) {
        total += number;
    }

    return total;
}

console.log(sumAll(1, 2));
console.log(sumAll(1, 2, 3, 4, 5));
console.log(sumAll(10));
```

Output:

```text
3
15
10
```

Inside the function:

```javascript
sumAll(1, 2, 3, 4, 5);
```

The `numbers` parameter contains:

```javascript
[1, 2, 3, 4, 5]
```

#### Mixing Normal and Rest Parameters

```javascript
function introduce(greeting, ...names) {
    console.log(greeting);
    console.log(names);
}

introduce("Hello", "Alice", "Bob", "Charlie");
```

Output:

```text
Hello
[ 'Alice', 'Bob', 'Charlie' ]
```

- `greeting` receives the first argument.
- `names` collects all remaining arguments into an array.

#### Important Rules

1. A function can have only one rest parameter.
2. A rest parameter must be the last parameter.
3. The rest parameter is always an array.

Invalid:

```javascript
function example(...numbers, last) {
    // Invalid syntax
}
```

Valid:

```javascript
function example(first, ...numbers) {
    // Valid
}
```

---

## Part 5: Scope — Where Do Variables Live?

### 1. What Is Scope?

**Scope determines where a variable can be accessed in a JavaScript program.**

Think of scope as the boundary within which a variable exists.

JavaScript has three particularly important kinds of scope:

1. Global Scope
2. Function Scope
3. Block Scope

### 2. Global Scope

A variable declared outside functions and blocks can be accessible throughout its applicable global environment.

Example:

```javascript
let globalVar = "I am global";

function showMessage() {
    console.log(globalVar);
}

showMessage();

console.log(globalVar);
```

Output:

```text
I am global
I am global
```

The function can access the variable because it was declared outside the function.

### 3. Function Scope

Variables declared inside a function are accessible within that function and its nested scopes.

Example:

```javascript
function myFunction() {
    let localVar = "I am local";

    console.log(localVar);
}

myFunction();
```

Output:

```text
I am local
```

Trying to access the variable outside the function:

```javascript
function myFunction() {
    let localVar = "I am local";
}

myFunction();

console.log(localVar);
```

Output:

```text
ReferenceError: localVar is not defined
```

The variable belongs to the function's local scope.

### 4. Block Scope

A block is a section of code enclosed in curly braces `{}`.

Variables declared with `let` and `const` are block-scoped.

Example:

```javascript
{
    let a = 10;
    const b = 20;
}

console.log(a);
console.log(b);
```

Both statements produce a `ReferenceError` because `a` and `b` exist only inside the block.

#### Difference Between `var`, `let`, and `const`

```javascript
{
    var a = 10;
    let b = 20;
    const c = 30;
}

console.log(a); // 10
console.log(b); // ReferenceError
console.log(c); // ReferenceError
```

Why?

- `var` is function-scoped, not block-scoped.
- `let` is block-scoped.
- `const` is block-scoped.

### 5. Lexical Scope

Lexical scope means that variable accessibility is determined by where functions and blocks are written in the source code.

An inner function can access variables from its outer scope.

Example:

```javascript
const globalMessage = "Global";

function outer() {
    const outerMessage = "Outer";

    function inner() {
        const innerMessage = "Inner";

        console.log(globalMessage);
        console.log(outerMessage);
        console.log(innerMessage);
    }

    inner();
}

outer();
```

Output:

```text
Global
Outer
Inner
```

The inner function can access its own variables and the variables in its outer lexical environments.

However, the outer function cannot directly access variables declared only inside the inner function.

### 6. Closure: A Function Remembering Its Surrounding Environment

A closure occurs when a function retains access to variables from its surrounding lexical environment, even after the outer function has finished executing.

Example:

```javascript
function counter() {
    let count = 0;

    return function() {
        count++;
        console.log(count);
    };
}

const increment = counter();

increment();
increment();
increment();
```

Output:

```text
1
2
3
```

Why does this work?

1. `counter()` creates a local variable named `count`.
2. It returns an inner function.
3. The inner function still has access to `count`.
4. Each call increments the same retained variable.

Normally, local variables are no longer needed once a function returns. However, the closure keeps the required lexical environment reachable.

**Hinglish Explanation:**

Closure ko aise samjho: ek inner function apne outer function ke variables ko yaad rakh sakta hai, even after outer function execute hokar finish ho gaya ho.

Ye concept callbacks, event listeners, private state aur many JavaScript applications mein kaafi useful hai.

---

# Part 6: Rest vs Spread — Same Syntax, Different Purposes

Both Rest and Spread use the same three dots:

```javascript
...
```

However, their purposes are different.

| Operator | Purpose |
|---|---|
| Spread | Expands or unpacks elements/properties |
| Rest | Collects remaining elements/arguments/properties |

Think of it like a suitcase:

- **Spread:** Taking items out of a suitcase and spreading them individually.
- **Rest:** Gathering remaining items and putting them into one suitcase.

The exact purpose depends on where the `...` appears.

---

## 1. Spread Operator

The Spread operator expands values from an iterable or object into another syntactic context.

### A. Spread with Arrays

Example:

```javascript
const numbers = [1, 2, 3];

console.log(...numbers);
console.log(numbers);
```

Output:

```text
1 2 3
[1, 2, 3]
```

The first statement expands the array into separate arguments to `console.log()`.

The second statement passes the array itself.

### B. Combining Arrays

```javascript
const first = [1, 2, 3];

const second = [4, 5, 6];

const combined = [...first, ...second];

console.log(combined);
```

Output:

```text
[1, 2, 3, 4, 5, 6]
```

### C. Copying an Array

```javascript
const original = [10, 20, 30];

const copy = [...original];

console.log(copy);
```

Output:

```text
[10, 20, 30]
```

This creates a new array, but remember that it is only a shallow copy.

If the array contains nested objects, those objects are still shared between the original and copied arrays.

### D. Passing Array Elements as Function Arguments

```javascript
function add(a, b, c) {
    return a + b + c;
}

const numbers = [10, 20, 30];

console.log(add(...numbers));
```

Output:

```text
60
```

The spread operator expands the array into individual arguments.

Conceptually:

```javascript
add(...numbers);
```

Behaves like:

```javascript
add(10, 20, 30);
```

---

## 2. Spread with Objects

The object spread syntax copies an object's own enumerable properties into a new object.

Example:

```javascript
const person = {
    name: "Alice",
    age: 25
};

const updatedPerson = {
    ...person,
    city: "New York"
};

console.log(updatedPerson);
```

Output:

```text
{
    name: "Alice",
    age: 25,
    city: "New York"
}
```

### Overwriting Properties

```javascript
const person = {
    name: "Alice",
    age: 25
};

const olderPerson = {
    ...person,
    age: 30
};

console.log(olderPerson);
```

Output:

```text
{
    name: "Alice",
    age: 30
}
```

The property appearing later takes precedence when the same key occurs more than once.

Compare:

```javascript
const first = {
    age: 25,
    ...{ age: 30 }
};

console.log(first.age); // 30
```

```javascript
const second = {
    ...{ age: 30 },
    age: 25
};

console.log(second.age); // 25
```

**Important:** Object spread creates a shallow copy. Nested objects are not independently cloned.

---

## 3. Rest Operator

The Rest operator gathers remaining values into one variable.

### A. Rest in Function Parameters

```javascript
function sum(...numbers) {
    console.log(numbers);

    return numbers.reduce((total, num) => total + num, 0);
}

console.log(sum(1, 2, 3, 4, 5));
```

Output:

```text
[1, 2, 3, 4, 5]
15
```

All arguments are collected into the array `numbers`.

### B. Rest with Normal Parameters

```javascript
function introduce(greeting, ...names) {
    console.log(greeting);
    console.log(names);
}

introduce("Hello", "Alice", "Bob", "Charlie");
```

Output:

```text
Hello
[ 'Alice', 'Bob', 'Charlie' ]
```

### C. Rest in Array Destructuring

```javascript
const numbers = [1, 2, 3, 4, 5];

const [first, second, ...others] = numbers;

console.log(first);
console.log(second);
console.log(others);
```

Output:

```text
1
2
[3, 4, 5]
```

Here, `...others` collects the remaining elements into a new array.

### D. Rest in Object Destructuring

```javascript
const person = {
    name: "Alice",
    age: 25,
    city: "New York",
    country: "USA"
};

const { name, ...otherInfo } = person;

console.log(name);
console.log(otherInfo);
```

Output:

```text
Alice

{
    age: 25,
    city: "New York",
    country: "USA"
}
```

The `name` property is extracted, and the remaining enumerable properties are collected into a new object.

---

## 4. Spread vs Rest — Side-by-Side Comparison

```javascript
// SPREAD: Expanding an array
const arr = [1, 2, 3];

console.log(...arr);

// REST: Collecting arguments
function example(...params) {
    console.log(params);
}

example(1, 2, 3);
```

Output:

```text
1 2 3
[1, 2, 3]
```

| Situation | Use |
|---|---|
| Array literal: `[...arr]` | Spread |
| Object literal: `{...obj}` | Spread |
| Function call: `fn(...arr)` | Spread |
| Function parameters: `function fn(...args)` | Rest |
| Array destructuring: `[first, ...rest]` | Rest |
| Object destructuring: `{name, ...rest}` | Rest |

### A Better Way to Remember

Do not rely only on whether `...` appears on the left or right side of an assignment.

Instead, ask:

- Is it expanding an existing iterable or object's properties? That is Spread.
- Is it collecting the remaining values into one binding? That is Rest.

---

## 5. Real-World Example: Rest and Spread Together

```javascript
function logDetails(name, age, ...hobbies) {

    // Rest collects remaining arguments
    console.log(`${name} is ${age} years old`);

    console.log("Hobbies:", hobbies);
}

const person = [
    "Alice",
    25,
    "Reading",
    "Coding",
    "Hiking"
];

// Spread expands the array into arguments
logDetails(...person);
```

Output:

```text
Alice is 25 years old
Hobbies: [ 'Reading', 'Coding', 'Hiking' ]
```

Execution:

1. `...person` expands the array into separate arguments.
2. `name` receives `"Alice"`.
3. `age` receives `25`.
4. `...hobbies` collects all remaining arguments into an array.

---

# Part 7: Arrow Functions In Depth

## 1. Why Do We Use Arrow Functions?

Arrow functions provide a compact syntax for writing function expressions.

They are especially useful for:

- Small calculations.
- Array methods.
- Callback functions.
- Returning simple values.
- Functions that should inherit `this` from their surrounding scope.

However, arrow functions are not always a replacement for normal functions because their behavior differs.

## 2. Converting a Normal Function into an Arrow Function

Start with a normal function expression:

```javascript
const add = function(a, b) {
    return a + b;
};
```

**Step 1: Replace `function` with `=>`.**

```javascript
const add = (a, b) => {
    return a + b;
};
```

**Step 2: Remove braces and `return` if the function has only one expression.**

```javascript
const add = (a, b) => a + b;
```

All three versions perform the same calculation.

## 3. Arrow Functions with Array Methods

Arrow functions are extremely common when working with arrays.

Example using `map()`:

```javascript
const numbers = [1, 2, 3, 4];

const squares = numbers.map(num => num * num);

console.log(squares);
```

Output:

```text
[1, 4, 9, 16]
```

The `map()` method calls the supplied function for each element and returns a new array containing the callback results.

Example using `filter()`:

```javascript
const numbers = [1, 2, 3, 4, 5, 6];

const evenNumbers = numbers.filter(num => num % 2 === 0);

console.log(evenNumbers);
```

Output:

```text
[2, 4, 6]
```

Example using `reduce()`:

```javascript
const numbers = [10, 20, 30];

const total = numbers.reduce(
    (sum, num) => sum + num,
    0
);

console.log(total);
```

Output:

```text
60
```

---

# Part 8: Callback Functions

## 1. What Is a Callback Function?

A **callback function is a function passed as an argument to another function so that the receiving function can invoke it.**

Example:

```javascript
function greet() {
    console.log("Hello!");
}

function execute(callback) {
    callback();
}

execute(greet);
```

Output:

```text
Hello!
```

Let's understand what happened:

1. We created a function named `greet`.
2. We passed `greet` as an argument to `execute`.
3. The parameter `callback` received the function.
4. `callback()` invoked the received function.

Therefore, `greet` is a callback function.

### Important: Why Don't We Write Parentheses When Passing a Callback?

Look at these two statements:

```javascript
execute(greet);
```

```javascript
execute(greet());
```

They do different things.

**Without parentheses:**

```javascript
execute(greet);
```

We pass the function itself.

The receiving function can decide when to execute it.

**With parentheses:**

```javascript
execute(greet());
```

We execute `greet` immediately and pass its return value to `execute`.

Example:

```javascript
function greet() {
    console.log("Hello!");
    return 100;
}

function execute(callback) {
    console.log(callback);
}

execute(greet);
```

Output:

```text
[Function: greet]
```

But:

```javascript
execute(greet());
```

Output:

```text
Hello!
100
```

The second version calls `greet()` immediately, so the value `100` is passed to `execute`.

This distinction is extremely important when working with callbacks and event listeners.

## 2. What Is a Higher-Order Function?

A **higher-order function** is a function that either:

1. Accepts another function as an argument, or
2. Returns a function as its result.

Example:

```javascript
function execute(callback) {
    callback();
}

function greet() {
    console.log("Hello!");
}

execute(greet);
```

Here, `execute` is a higher-order function because it accepts another function.

Another example:

```javascript
function createMultiplier(multiplier) {

    return function(number) {
        return number * multiplier;
    };
}

const double = createMultiplier(2);

console.log(double(5));
```

Output:

```text
10
```

Here, `createMultiplier` is a higher-order function because it returns another function.

## 3. Synchronous Callbacks

A synchronous callback is executed immediately as part of the current flow of execution.

Example:

```javascript
function greet(name) {
    console.log(`Hello, ${name}`);
}

function processUser(callback) {
    console.log("Processing user...");

    callback("Alex");

    console.log("Processing complete");
}

processUser(greet);
```

Output:

```text
Processing user...
Hello, Alex
Processing complete
```

Notice that `greet` executes before `processUser` finishes.

### Callback with `forEach()`

```javascript
const numbers = [1, 2, 3];

numbers.forEach(function(num) {
    console.log(num);
});
```

Output:

```text
1
2
3
```

The function passed to `forEach()` is a callback.

This callback is executed synchronously for each array element.

## 4. Asynchronous Callbacks

An asynchronous callback is a function that is scheduled to execute later, after an asynchronous operation reaches the relevant completion point.

Examples include:

- `setTimeout()`
- Event listeners.
- Some file-system APIs.
- Network requests using callback-based APIs.

Let's understand this using the pizza analogy.

### The Pizza Analogy

Imagine you order a pizza.

1. You place the order.
2. The restaurant starts preparing the pizza.
3. You do not stand at the counter waiting for the pizza.
4. You go home and continue your work.
5. When the pizza is ready, you receive a notification.

The notification represents the callback.

The important idea is that you provide instructions for what should happen after the task completes.

### Code Example

```javascript
function pickUpPizza() {
    console.log("Pizza is ready!");
    console.log("Going to pick it up.");
}

function orderPizza(callback) {

    console.log("Placing the pizza order...");

    setTimeout(() => {

        console.log("Pizza is cooked!");

        callback();

    }, 2000);

}

orderPizza(pickUpPizza);

console.log("I'm at home, coding.");
```

Expected output:

```text
Placing the pizza order...
I'm at home, coding.
Pizza is cooked!
Pizza is ready!
Going to pick it up.
```

The last three lines appear after approximately two seconds.

### Step-by-Step Execution

**Step 1:**

```javascript
orderPizza(pickUpPizza);
```

We call `orderPizza` and pass `pickUpPizza` as a callback.

**Step 2:**

```javascript
console.log("Placing the pizza order...");
```

This executes immediately.

**Step 3:**

```javascript
setTimeout(() => {
    console.log("Pizza is cooked!");
    callback();
}, 2000);
```

The timer is scheduled. Its callback will be eligible to run after approximately two seconds.

JavaScript continues executing the remaining synchronous code rather than waiting for the timer.

**Step 4:**

```javascript
console.log("I'm at home, coding.");
```

This executes immediately.

**Step 5:**

When the timer expires, the scheduled callback can execute when the JavaScript event loop allows it.

Inside that callback:

```javascript
console.log("Pizza is cooked!");
callback();
```

The `pickUpPizza` function is invoked.

### Important: Does `setTimeout()` Guarantee Exact Timing?

No.

```javascript
setTimeout(callback, 2000);
```

means the callback is eligible to execute after approximately two seconds.

It does not guarantee execution at exactly two seconds. The callback may run later if the JavaScript thread is busy or other work is ahead of it.

Also, `setTimeout()` does not itself create a new JavaScript thread. The JavaScript runtime and event loop manage the scheduling of callbacks.

---

## 5. Synchronous vs Asynchronous Callbacks

| Synchronous Callback | Asynchronous Callback |
|---|---|
| Executes during the current operation | Executes later through scheduling |
| Part of the immediate execution flow | Runs when the relevant asynchronous task is ready and scheduled |
| Example: `forEach()` | Example: `setTimeout()` |
| The receiving function invokes it immediately | The callback may be invoked after an asynchronous operation |

**Remember:** A callback is not automatically asynchronous.

It can be synchronous or asynchronous depending on how the receiving function uses it.

---

# Part 9: Common Mistakes and Important Concepts

### Mistake 1: Confusing Parameters and Arguments

```javascript
function add(a, b) {
    return a + b;
}

add(10, 20);
```

- `a` and `b` are parameters.
- `10` and `20` are arguments.

### Mistake 2: Thinking `console.log()` Returns a Value

```javascript
function test() {
    console.log(100);
}

const result = test();

console.log(result);
```

Output:

```text
100
undefined
```

Printing something is not the same as returning it.

### Mistake 3: Thinking All Functions Are Hoisted in the Same Way

```javascript
greet();

const greet = () => {
    console.log("Hello");
};
```

This causes a `ReferenceError` because the `const` binding has not been initialized.

### Mistake 4: Forgetting the Parentheses Around an Implicitly Returned Object

Incorrect:

```javascript
const createUser = name => {
    name: name
};
```

Correct:

```javascript
const createUser = name => ({
    name: name
});
```

### Mistake 5: Thinking Rest and Spread Are Two Different Operators

They use the same syntax, `...`.

Their purpose is determined by context.

### Mistake 6: Assuming Every Callback Is Asynchronous

```javascript
[1, 2, 3].forEach(num => console.log(num));
```

This is a synchronous callback.

### Mistake 7: Confusing a Function Reference with a Function Call

```javascript
setTimeout(greet, 1000);
```

Passes a function reference.

```javascript
setTimeout(greet(), 1000);
```

Calls the function immediately and passes its return value to `setTimeout`.

---

# Part 10: Practice Questions

Try solving these questions without running the code first. Focus on understanding the execution order.

## Section A: Function Fundamentals

**Q1. Predict the output.**

```javascript
function add(a, b) {
    return a + b;
}

console.log(add(10, 20));
```

**Q2. What is the difference between the output of these two functions?**

```javascript
function first() {
    console.log(100);
}

function second() {
    return 100;
}

console.log(first());
console.log(second());
```

**Q3. What will happen?**

```javascript
function test() {
    return 10;

    console.log("Hello");
}

console.log(test());
```

## Section B: Function Types and Hoisting

**Q4. Predict the output.**

```javascript
greet();

function greet() {
    console.log("Hello");
}
```

**Q5. What error occurs and why?**

```javascript
greet();

const greet = function() {
    console.log("Hello");
};
```

**Q6. What will happen here?**

```javascript
greet();

var greet = function() {
    console.log("Hello");
};
```

**Q7. Convert this function expression into an arrow function using implicit return.**

```javascript
const multiply = function(a, b) {
    return a * b;
};
```

## Section C: Parameters and Rest

**Q8. Predict the output.**

```javascript
function greet(name = "Guest") {
    console.log(name);
}

greet();
greet("Alex");
greet(undefined);
greet(null);
```

**Q9. Predict the output.**

```javascript
function sum(...numbers) {
    console.log(numbers);
}

sum(10, 20, 30);
```

**Q10. Write a function that accepts any number of arguments and returns their average using Rest Parameters.**

## Section D: Scope and Closures

**Q11. What happens here?**

```javascript
function test() {
    let a = 10;
}

test();

console.log(a);
```

**Q12. Predict the output.**

```javascript
var a = 10;

function test() {
    var a = 20;

    console.log(a);
}

test();

console.log(a);
```

**Q13. Predict the output.**

```javascript
function outer() {
    let count = 0;

    function inner() {
        count++;
        console.log(count);
    }

    return inner;
}

const counter = outer();

counter();
counter();
counter();
```

Explain why the value of `count` is retained.

## Section E: Rest and Spread

**Q14. Predict the output.**

```javascript
const arr = [1, 2, 3];

const copy = [...arr];

copy.push(4);

console.log(arr);
console.log(copy);
```

**Q15. Predict the output.**

```javascript
const numbers = [1, 2, 3];

function add(a, b, c) {
    return a + b + c;
}

console.log(add(...numbers));
```

**Q16. Identify which use of `...` is Rest and which is Spread.**

```javascript
function test(a, ...rest) {
    console.log(rest);
}

const numbers = [10, 20, 30];

test(...numbers);
```

**Q17. What is the output?**

```javascript
const person = {
    name: "Alex",
    age: 20
};

const updatedPerson = {
    ...person,
    age: 25,
    city: "Delhi"
};

console.log(updatedPerson);
```

## Section F: Callback Functions

**Q18. Predict the output.**

```javascript
function greet() {
    console.log("Hello");
}

function execute(callback) {
    console.log("Start");

    callback();

    console.log("End");
}

execute(greet);
```

**Q19. What is the difference between these two statements?**

```javascript
execute(greet);
```

```javascript
execute(greet());
```

**Q20. Predict the output order.**

```javascript
console.log("A");

setTimeout(() => {
    console.log("B");
}, 0);

console.log("C");
```

**Q21. Write a function named `calculate` that accepts two numbers and a callback. The callback should decide whether to add, subtract, or multiply the numbers.**

Example:

```javascript
calculate(10, 5, add);
calculate(10, 5, subtract);
calculate(10, 5, multiply);
```

---

# Final Revision Sheet

| Concept | Remember This |
|---|---|
| Function | Reusable block of code |
| Parameter | Placeholder in the function definition |
| Argument | Actual value passed to the function |
| Return | Sends a value back and exits the function |
| Function Declaration | Initialized during declaration instantiation |
| Function Expression | Function created as an expression |
| Arrow Function | Concise function expression with lexical `this` |
| Default Parameter | Used when the argument is `undefined` |
| Rest Parameter | Collects remaining arguments into an array |
| Spread Operator | Expands iterable values or object properties |
| Global Scope | Access within the relevant global environment |
| Function Scope | Variables accessible within their function |
| Block Scope | Variables accessible within their block |
| Lexical Scope | Access determined by where code is written |
| Closure | Function retains access to its surrounding lexical environment |
| Callback | Function passed to another function |
| Higher-Order Function | Accepts or returns another function |
| Synchronous Callback | Executes during the immediate operation |
| Asynchronous Callback | Scheduled to execute later |

## The Mental Model

When studying functions, remember this sequence:

```text
                 FUNCTION
                     |
          +----------+----------+
          |          |          |
          v          v          v
      Definition   Inputs     Output
          |      Parameters   Return
          |      Arguments
          |
          v
       Invocation
          |
          v
    Function Executes
          |
          v
     Function Returns
          |
          v
   Caller Receives Result
```

Once you understand functions, parameters, return values, scope, and callbacks, many other JavaScript concepts become easier to learn.

In particular, array methods, asynchronous JavaScript, event handling, promises, and APIs build heavily on these fundamentals.