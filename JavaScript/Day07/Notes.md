# JavaScript Scope, Closures & Higher-Order Functions

## Table of Contents

1. [Scope — What Can See What?](#1-scope--what-can-see-what)
2. [Types of Scope](#2-types-of-scope)
3. [Lexical Scope](#3-lexical-scope)
4. [Scope Chain](#4-scope-chain)
5. [Variable Shadowing](#5-variable-shadowing)
6. [Closures — Functions Remember Their Environment](#6-closures--functions-remember-their-environment)
7. [Practical Applications of Closures](#7-practical-applications-of-closures)
8. [Higher-Order Functions](#8-higher-order-functions)
9. [Common JavaScript Higher-Order Functions](#9-common-javascript-higher-order-functions)
10. [Common Mistakes](#10-common-mistakes)
11. [Quick Revision](#11-quick-revision)
12. [Practice Questions](#12-practice-questions)

---

# 1. Scope — What Can See What?

## What is Scope?

**Scope** refers to the region of a program where a variable or function is accessible.

In simple words, scope answers one important question:

> From where can I access a particular variable?

Think of scope like rooms in a house:

- Variables declared inside a room are accessible within that room.
- A person in an inner room can access things from the outer rooms.
- A person in an outer room cannot directly access things inside an inner room.

### Why do we need Scope?

Scope helps us:

1. Prevent unwanted access to variables.
2. Avoid naming conflicts.
3. Organize code into smaller sections.
4. Create private data.
5. Control the lifetime and accessibility of variables.

### Hinglish Explanation

Scope basically decide karta hai ki ek variable ko code ke kis part se access kar sakte hain.

Agar variable kisi function ke andar bana hai, toh normally us function ke bahar se access nahi kar sakte.

---

# 2. Types of Scope

JavaScript commonly uses three scope categories:

1. Global Scope
2. Function Scope
3. Block Scope

We also need to understand lexical scope, which explains how JavaScript determines the relationship between nested scopes.

## 2.1 Global Scope

A variable declared outside functions and blocks belongs to the surrounding global scope.

```js
const globalVar = "I'm global";

function someFunction() {
    console.log(globalVar);
}

someFunction();

console.log(globalVar);
```

**Output:**

```text
I'm global
I'm global
```

The variable `globalVar` can be accessed from both the global scope and the function inside it.

### Important Note

The meaning of a top-level variable depends on where the JavaScript code runs.

- In a traditional browser script, a top-level `var` may become a property of the global object (`window`).
- Top-level `let` and `const` do not become properties of `window`.
- In ES modules, top-level declarations are module-scoped rather than global-object properties.
- Node.js modules also have their own module-level scope.

Example in a traditional browser script:

```js
var score = 100;
let player = "Alex";

console.log(window.score);  // 100
console.log(window.player); // undefined
```

## 2.2 Function Scope

Variables declared inside a function are accessible within that function and its nested scopes.

```js
function myFunction() {
    const functionVar = "I'm inside a function";

    console.log(functionVar);
}

myFunction();

console.log(functionVar);
```

**Output:**

```text
I'm inside a function

ReferenceError: functionVar is not defined
```

The variable `functionVar` belongs to the function's scope.

### Important Difference

`var`, `let`, and `const` behave differently inside blocks, but all three are restricted by a function boundary when declared inside a function.

```js
function test() {
    var a = 10;
    let b = 20;
    const c = 30;

    console.log(a, b, c);
}

test();

// All three are inaccessible here.
```

## 2.3 Block Scope

A block is generally a section of code enclosed within curly braces `{}`.

Examples include:

- `if` statements
- `for` loops
- `while` loops
- Standalone blocks

Variables declared using `let` and `const` are block-scoped.

```js
if (true) {
    let blockVar = "Inside block";
    const anotherVar = "Also inside block";
    
    console.log(blockVar);
    console.log(anotherVar);
}

console.log(blockVar);    // ReferenceError
console.log(anotherVar);  // ReferenceError
```

However, `var` does not respect ordinary block scope.

```js
if (true) {
    var notBlockScoped = "I'm different!";
}

console.log(notBlockScoped);
```

**Output:**

```text
I'm different!
```

### Why does this happen?

Because `var` is function-scoped, not block-scoped.

If it is declared inside a function, its scope is the containing function. If it is declared outside a function in a traditional browser script, it belongs to the global script scope.

### Example: var vs let

```js
function testVar() {
    if (true) {
        var x = 10;
    }

    console.log(x);
}

function testLet() {
    if (true) {
        let y = 20;
    }

    console.log(y);
}

testVar(); // 10
testLet(); // ReferenceError
```

### Comparison Table

| Feature | `var` | `let` | `const` |
|---|---|---|---|
| Function-scoped | Yes | Yes | Yes |
| Block-scoped | No | Yes | Yes |
| Can be reassigned | Yes | Yes | No |
| Can be redeclared in same scope | Yes | No | No |
| Can be accessed before initialization | Returns `undefined` after declaration instantiation | No | No |
| Must be initialized during declaration | No | No | Yes (with some syntax-specific exceptions) |

**Recommendation:** Prefer `const` by default. Use `let` when reassignment is necessary. Avoid `var` in modern JavaScript unless you specifically need to understand or work with legacy code.

---

# 3. Lexical Scope

## What is Lexical Scope?

**Lexical scope means that a variable's accessibility is determined by where the code is written, not where a function is called.**

Consider this example:

```js
const name = "Global";

function outer() {
    const name = "Outer";

    function inner() {
        const name = "Inner";

        console.log(name);
    }

    inner();
}

outer();
```

**Output:**

```text
Inner
```

### Why does JavaScript print "Inner"?

Because JavaScript first searches for the variable in the current scope.

1. Current scope (`inner`) → Finds `"Inner"`.
2. It stops searching.
3. Outer and global scopes are not checked.

Now consider another example:

```js
const name = "Global";

function outer() {
    const name = "Outer";

    function inner() {
        console.log(name);
    }

    inner();
}

outer();
```

**Output:**

```text
Outer
```

This time, `inner()` does not have its own `name` variable.

Therefore, JavaScript looks in its outer lexical scope and finds `"Outer"`.

### Hinglish Explanation

JavaScript mein function ka scope uski location se decide hota hai, na ki usko call kahan se kiya gaya hai.

Matlab agar ek function kisi doosre function ke andar likha gaya hai, toh woh outer function ke variables ko access kar sakta hai.

Is concept ko lexical scoping kehte hain.

---

# 4. Scope Chain

## What is the Scope Chain?

The **scope chain** is the process JavaScript uses to search for a variable through the current scope and its outer lexical scopes.

Whenever JavaScript encounters a variable:

1. It checks the current scope.
2. If the variable is not found, it checks the outer scope.
3. It continues searching through outer scopes.
4. If it reaches the outermost scope without finding the variable, it throws a `ReferenceError` when the variable is accessed.

### Example

```js
const level1 = "Global";

function outer() {
    const level2 = "Outer";

    function middle() {
        const level3 = "Middle";

        function inner() {
            const level4 = "Inner";

            console.log(level4);
            console.log(level3);
            console.log(level2);
            console.log(level1);
        }

        inner();
    }

    middle();
}

outer();
```

**Output:**

```text
Inner
Middle
Outer
Global
```

### Visual Representation

```text
Global Scope
    |
    └── outer() Scope
            |
            └── middle() Scope
                    |
                    └── inner() Scope
```

When `inner()` searches for a variable:

```text
inner()
   |
   | Not found?
   v
middle()
   |
   | Not found?
   v
outer()
   |
   | Not found?
   v
Global Scope
   |
   | Still not found?
   v
ReferenceError
```

### Important: Scope Chain Works Outward, Not Inward

```js
function outer() {

    function inner() {
        const secret = "Hidden";
    }

    inner();

    console.log(secret);
}

outer();
```

**Output:**

```text
ReferenceError: secret is not defined
```

The outer function cannot access variables declared inside the inner function.

This is because the outer function's lexical environment does not contain the inner function's local variables.

---

# 5. Variable Shadowing

## What is Variable Shadowing?

Variable shadowing occurs when a variable declared in an inner scope has the same name as a variable in an outer scope.

The inner variable takes priority when accessed from that inner scope.

```js
const username = "Global User";

function showUser() {
    const username = "Local User";

    console.log(username);
}

showUser();

console.log(username);
```

**Output:**

```text
Local User
Global User
```

Inside `showUser()`, the local variable shadows the global variable.

Outside the function, the global variable remains accessible.

### Another Example

```js
let score = 100;

{
    let score = 200;

    console.log(score);
}

console.log(score);
```

**Output:**

```text
200
100
```

Both variables are different bindings because they belong to different lexical scopes.

### Important Rule

`let` and `const` allow shadowing in nested scopes, but you cannot declare another `let` or `const` with the same name in the same scope.

```js
let age = 20;

// let age = 21; // SyntaxError
```

---

# 6. Closures — Functions Remember Their Environment

## What is a Closure?

A **closure** is a function together with its access to the lexical environment in which it was created.

In simpler words:

> A closure allows a function to access variables from its outer scope, even after the outer function has finished executing.

This is one of the most important concepts in JavaScript.

## 6.1 Basic Closure Example

```js
function outer() {
    const message = "Hello from outer function";

    function inner() {
        console.log(message);
    }

    return inner;
}

const myFunction = outer();

myFunction();
```

**Output:**

```text
Hello from outer function
```

### But how does this work?

Let's understand the execution step by step.

**Step 1: Call `outer()`**

```js
const myFunction = outer();
```

JavaScript enters the `outer()` function.

**Step 2: Create the variable**

```js
const message = "Hello from outer function";
```

The variable `message` is created in the outer function's lexical environment.

**Step 3: Define `inner()`**

```js
function inner() {
    console.log(message);
}
```

The inner function is defined inside `outer()`.

Because of lexical scoping, it has access to the outer function's variables.

**Step 4: Return the inner function**

```js
return inner;
```

The function is returned, and `outer()` finishes executing.

**Step 5: Execute the returned function**

```js
myFunction();
```

Even though `outer()` has finished executing, `inner()` can still access `message`.

### Why wasn't `message` deleted?

Normally, when a function finishes executing, its local variables may become eligible for garbage collection.

However, in this case, the returned function still has access to the lexical environment containing `message`.

As long as that environment is reachable and needed, JavaScript must preserve the necessary bindings.

This is a closure.

### Hinglish Explanation

Imagine karo ek function ke andar doosra function bana hai.

Inner function apne outer function ke variables ko access kar sakta hai.

Ab agar outer function inner function ko return kar deta hai, toh outer function complete hone ke baad bhi inner function apne required outer variables ko access kar sakta hai.

Yahi closure ka core concept hai.

**Remember:** A closure is not simply a function that returns another function. A closure is about retaining access to the surrounding lexical environment.

---

# 7. Practical Applications of Closures

Closures are not just theoretical concepts. They are used in real-world JavaScript applications.

## 7.1 Creating Private Variables

Closures allow us to create variables that cannot be accessed directly from outside a function.

Consider a bank account.

```js
function createBankAccount(initialBalance) {

    let balance = initialBalance;

    return {

        deposit: function(amount) {
            if (amount <= 0) {
                return "Invalid amount";
            }

            balance += amount;
            return balance;
        },

        withdraw: function(amount) {
            if (amount <= 0) {
                return "Invalid amount";
            }

            if (amount > balance) {
                return "Insufficient funds";
            }

            balance -= amount;
            return balance;
        },

        getBalance: function() {
            return balance;
        }

    };
}

const myAccount = createBankAccount(100);

console.log(myAccount.getBalance()); // 100

console.log(myAccount.deposit(50));  // 150

console.log(myAccount.withdraw(30)); // 120

console.log(myAccount.balance);      // undefined
```

### Why does this work?

The returned object contains three methods:

- `deposit()`
- `withdraw()`
- `getBalance()`

All three methods are created inside `createBankAccount()`.

Therefore, all three methods can access the `balance` variable through their closures.

But external code cannot directly access that local variable.

### Important Detail

```js
myAccount.balance = 9999999;
```

This does not modify the original private `balance`.

It simply creates a separate public property named `balance` on the returned object.

```js
console.log(myAccount.balance);     // 9999999
console.log(myAccount.getBalance()); // 120
```

The original balance remains protected.

**Real-world use cases:**

- Account management
- Authentication-related state
- Private application data
- Encapsulation
- State management

Note: Closures provide encapsulation, but they are not a replacement for secure server-side authorization or protection of sensitive data.

## 7.2 Creating Multiple Independent Counters

```js
function createCounter() {

    let count = 0;

    return function() {
        count++;
        return count;
    };

}

const counter1 = createCounter();
const counter2 = createCounter();

console.log(counter1()); // 1
console.log(counter1()); // 2

console.log(counter2()); // 1
console.log(counter2()); // 2

console.log(counter1()); // 3
```

**Output:**

```text
1
2
1
2
3
```

### Why?

Every time `createCounter()` is called, a new execution creates a separate lexical environment.

Therefore:

- `counter1` remembers its own `count`.
- `counter2` remembers a different `count`.

They do not share the same variable.

## 7.3 Function Factories

A function factory is a function that creates and returns another function.

```js
function multiplier(factor) {

    return function(number) {
        return number * factor;
    };

}

const double = multiplier(2);
const triple = multiplier(3);

console.log(double(5)); // 10
console.log(triple(5)); // 15
```

Here:

- `multiplier(2)` creates a function that remembers `factor = 2`.
- `multiplier(3)` creates a function that remembers `factor = 3`.

This is useful when creating reusable functions with different configurations.

## 7.4 Closures with setTimeout

Closures are also useful in asynchronous programming.

```js
function greetAfterDelay(name) {

    setTimeout(function() {
        console.log(`Hello, ${name}!`);
    }, 2000);

}

greetAfterDelay("Alex");
```

**Output after approximately 2 seconds:**

```text
Hello, Alex!
```

The callback passed to `setTimeout()` retains access to the `name` variable even after `greetAfterDelay()` has finished executing.

---

# 8. Higher-Order Functions

## What is a Higher-Order Function?

A **Higher-Order Function (HOF)** is a function that does at least one of the following:

1. Takes another function as an argument.
2. Returns another function as its result.

That's the entire definition.

### Why is this possible in JavaScript?

Because JavaScript treats functions as **first-class citizens**.

This means functions can be:

- Stored in variables.
- Passed as arguments.
- Returned from other functions.
- Stored inside objects and arrays.

### Example: Function Stored in a Variable

```js
const greet = function() {
    console.log("Hello!");
};

greet();
```

### Example: Function Passed as an Argument

```js
function execute(callback) {
    callback();
}

function sayHello() {
    console.log("Hello!");
}

execute(sayHello);
```

**Output:**

```text
Hello!
```

### Example: Function Returned from Another Function

```js
function outer() {

    return function inner() {
        console.log("Inner function executed");
    };

}

const result = outer();

result();
```

**Output:**

```text
Inner function executed
```

Both examples below demonstrate higher-order functions:

- `execute()` takes a function as an argument.
- `outer()` returns a function.

### Hinglish Explanation

Normally hum functions ko numbers ya strings ki tarah values pass karne ke liye use kar sakte hain.

JavaScript mein functions bhi values ki tarah treat hote hain.

Isliye hum ek function ko doosre function mein pass kar sakte hain ya ek function se doosra function return kar sakte hain.

Aise functions ko higher-order functions kehte hain.

---

# 9. Common JavaScript Higher-Order Functions

JavaScript provides several built-in higher-order functions, especially for working with arrays.

Let's understand the most important ones.

## 9.1 map()

`map()` creates a new array by applying a callback function to every element of the original array.

### Syntax

```js
array.map(callback);
```

### Example

```js
const numbers = [1, 2, 3, 4, 5];

const doubled = numbers.map(function(num) {
    return num * 2;
});

console.log(doubled);
```

**Output:**

```text
[2, 4, 6, 8, 10]
```

### Dry Run

| Current element | Operation | Result |
|---|---|---|
| 1 | 1 × 2 | 2 |
| 2 | 2 × 2 | 4 |
| 3 | 3 × 2 | 6 |
| 4 | 4 × 2 | 8 |
| 5 | 5 × 2 | 10 |

### Important Points

- `map()` returns a new array.
- It processes each element.
- The returned values from the callback form the new array.
- It does not change the original array when used normally.

## 9.2 filter()

`filter()` creates a new array containing only those elements that satisfy a condition.

### Example

```js
const numbers = [1, 2, 3, 4, 5, 6];

const evenNumbers = numbers.filter(function(num) {
    return num % 2 === 0;
});

console.log(evenNumbers);
```

**Output:**

```text
[2, 4, 6]
```

### How does it work?

For every element:

- If the callback returns `true`, the element is included.
- If the callback returns `false`, the element is excluded.

## 9.3 reduce()

`reduce()` processes an array and combines its elements into a single accumulated result.

### Syntax

```js
array.reduce(callback, initialValue);
```

The callback receives:

1. `accumulator` — the accumulated result so far.
2. `currentValue` — the current array element.
3. `currentIndex` — the current index.
4. `array` — the original array.

### Example: Calculate Sum

```js
const numbers = [10, 20, 30, 40];

const sum = numbers.reduce(function(accumulator, currentValue) {
    return accumulator + currentValue;
}, 0);

console.log(sum);
```

**Output:**

```text
100
```

### Dry Run

| Step | Accumulator | Current Value | New Accumulator |
|---|---:|---:|---:|
| Initial | 0 | - | 0 |
| 1 | 0 | 10 | 10 |
| 2 | 10 | 20 | 30 |
| 3 | 30 | 30 | 60 |
| 4 | 60 | 40 | 100 |

Final result = `100`.

## 9.4 forEach()

`forEach()` executes a callback function once for every array element.

```js
const numbers = [1, 2, 3];

numbers.forEach(function(num) {
    console.log(num);
});
```

**Output:**

```text
1
2
3
```

### map() vs filter() vs reduce() vs forEach()

| Method | Purpose | Return value |
|---|---|---|
| `map()` | Transform elements | New array |
| `filter()` | Select elements | New array |
| `reduce()` | Accumulate values | Single accumulated result |
| `forEach()` | Perform an action for each element | `undefined` |

**Important:** `forEach()` does not return a new array, and returning a value from its callback does not make `forEach()` return that value.

---

# 10. Creating Our Own Higher-Order Functions

Understanding built-in methods is useful, but creating our own higher-order functions makes the concept much clearer.

## Example 1: repeat()

```js
function repeat(n, action) {

    for (let i = 0; i < n; i++) {
        action(i);
    }

}

repeat(3, function(i) {
    console.log("Iteration " + i);
});
```

**Output:**

```text
Iteration 0
Iteration 1
Iteration 2
```

### Explanation

- `repeat()` accepts two arguments.
- `n` specifies how many times the loop should execute.
- `action` receives a function.
- The function is executed on every iteration.

Therefore, `repeat()` is a higher-order function because it accepts another function.

## Example 2: Custom Calculator

```js
function calculate(a, b, operation) {
    return operation(a, b);
}

function add(x, y) {
    return x + y;
}

function multiply(x, y) {
    return x * y;
}

console.log(calculate(5, 3, add));      // 8
console.log(calculate(5, 3, multiply)); // 15
```

We can also use arrow functions:

```js
console.log(
    calculate(5, 3, (x, y) => x - y)
); // 2
```

### Why is this useful?

Instead of writing a separate calculator function for every operation, we create one reusable function and pass the required operation as an argument.

This makes code more flexible and reusable.

---

# 11. Closures vs Higher-Order Functions

These two concepts are related, but they are not the same.

| Feature | Closure | Higher-Order Function |
|---|---|---|
| Meaning | A function retains access to its lexical environment | A function accepts or returns another function |
| Main concept | Lexical environment | Functions as values |
| Requires nested functions? | Usually involves an outer lexical scope | Not necessarily |
| Example | Counter function remembering `count` | `map()` accepting a callback |

### Can a function be both?

Yes!

```js
function multiplier(factor) {

    return function(number) {
        return number * factor;
    };

}

const double = multiplier(2);

console.log(double(10)); // 20
```

Here:

- `multiplier()` is a higher-order function because it returns another function.
- The returned function forms a closure because it remembers `factor`.

This is a particularly important connection between the two concepts.

---

# 12. Common Mistakes

## Mistake 1: Thinking var is block-scoped

```js
if (true) {
    var x = 10;
}

console.log(x); // 10
```

`var` ignores ordinary block boundaries.

## Mistake 2: Thinking an outer function can access inner variables

```js
function outer() {
    function inner() {
        const value = 100;
    }

    inner();

    console.log(value); // ReferenceError
}
```

Scope lookup moves outward, not inward.

## Mistake 3: Thinking closures copy outer variables

A closure does not simply make a snapshot of an outer variable.

It retains access to the relevant lexical binding.

```js
function counter() {
    let count = 0;

    return function() {
        count++;
        console.log(count);
    };
}

const increment = counter();

increment(); // 1
increment(); // 2
increment(); // 3
```

The same `count` binding is accessed and updated on every call.

## Mistake 4: Confusing calling a function with passing a function

```js
function greet() {
    console.log("Hello");
}

// Passing the function:
setTimeout(greet, 1000);

// Calling the function immediately:
setTimeout(greet(), 1000);
```

The first passes the function itself.

The second executes `greet()` immediately and passes its return value to `setTimeout()`.

## Mistake 5: Thinking map() changes the original array

```js
const numbers = [1, 2, 3];

const result = numbers.map(num => num * 2);

console.log(numbers); // [1, 2, 3]
console.log(result);  // [2, 4, 6]
```

`map()` creates a new array. It does not automatically mutate the original array.

---

# 13. Quick Revision

## Scope

Scope determines where variables can be accessed.

- Global scope: accessible throughout its relevant global environment.
- Function scope: accessible within the function and its nested scopes.
- Block scope: `let` and `const` are accessible only within their block.
- Lexical scope: determined by where code is written.

## Scope Chain

JavaScript searches for variables in this order:

```text
Current Scope
     ↓
Outer Scope
     ↓
Next Outer Scope
     ↓
Global Scope
     ↓
ReferenceError
```

## Closures

A closure allows a function to retain access to variables from its outer lexical environment.

Common applications:

- Private variables
- Counters
- Function factories
- Callbacks
- Maintaining state

## Higher-Order Functions

A function is higher-order if it accepts another function or returns another function.

Important array methods:

- `map()` → Transform elements.
- `filter()` → Select elements.
- `reduce()` → Accumulate values.
- `forEach()` → Execute an action for each element.

---

# 14. Practice Questions

Try solving these without looking at the answers first.

## Level 1 — Scope Fundamentals

### Q1. Predict the output.

```js
let x = 10;

function test() {
    let x = 20;
    console.log(x);
}

test();
console.log(x);
```

### Q2. Find the error.

```js
if (true) {
    const age = 20;
}

console.log(age);
```

### Q3. Predict the output.

```js
var a = 10;

{
    let b = 20;
    var c = 30;
}

console.log(a);
console.log(c);
console.log(b);
```

## Level 2 — Scope Chain and Shadowing

### Q4. Predict the output.

```js
const value = "Global";

function first() {
    const value = "First";

    function second() {
        console.log(value);
    }

    second();
}

first();
```

### Q5. Explain why this code produces an error.

```js
function parent() {

    function child() {
        const secret = 123;
    }

    child();

    console.log(secret);
}

parent();
```

### Q6. Predict the output.

```js
let a = 10;

function test() {
    let a = 20;

    if (true) {
        let a = 30;
        console.log(a);
    }

    console.log(a);
}

test();
console.log(a);
```

## Level 3 — Closures

### Q7. Predict the output.

```js
function outer() {
    let count = 5;

    return function() {
        count += 2;
        console.log(count);
    };
}

const fn = outer();

fn();
fn();
fn();
```

### Q8. What is the output?

```js
function createMultiplier(x) {
    return function(y) {
        return x * y;
    };
}

const multiplyBy5 = createMultiplier(5);

console.log(multiplyBy5(4));
console.log(multiplyBy5(10));
```

### Q9. Create a function called `createCounter()` that:

- Starts from zero.
- Increments the counter by one.
- Returns the updated count.
- Keeps the count private.

### Q10. Create a function factory called `createGreeting()` that accepts a name and returns a function that prints a greeting using that name.

## Level 4 — Higher-Order Functions

### Q11. Predict the output.

```js
const numbers = [1, 2, 3, 4];

const result = numbers.map(num => num + 10);

console.log(result);
```

### Q12. Predict the output.

```js
const numbers = [10, 15, 20, 25, 30];

const result = numbers.filter(num => num > 20);

console.log(result);
```

### Q13. Find the final output.

```js
const numbers = [1, 2, 3, 4];

const result = numbers.reduce((acc, curr) => {
    return acc + curr;
}, 10);

console.log(result);
```

### Q14. Write a higher-order function called `operate()` that:

- Accepts two numbers.
- Accepts a function as its third argument.
- Uses the third argument to perform an operation.
- Returns the result.

Test it with addition, subtraction, and multiplication.

---

## Final Challenge — Closures + Higher-Order Functions

Create a function called `createBankAccount(initialBalance)`.

It should return an object containing:

1. `deposit(amount)` — adds money to the balance.
2. `withdraw(amount)` — subtracts money if sufficient balance exists.
3. `getBalance()` — returns the current balance.

Requirements:

- The balance must remain private.
- The returned methods must be able to access and update the balance.
- Negative deposits and withdrawals must be rejected.
- A withdrawal greater than the current balance must be rejected.

**Concepts tested:** Scope, lexical scope, closures, higher-order functions, and encapsulation.

---

**Learning takeaway:**

Scope tells JavaScript where variables are accessible. Lexical scope establishes the relationships between nested scopes. Closures allow functions to retain access to their surrounding lexical environment. Higher-order functions allow us to pass functions around and build flexible, reusable code.

These concepts form the foundation for understanding callbacks, event listeners, asynchronous JavaScript, functional programming, and many modern JavaScript libraries.