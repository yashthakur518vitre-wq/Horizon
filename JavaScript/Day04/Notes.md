# JavaScript Objects — Complete In-Depth Notes

## Table of Contents

1. Introduction to JavaScript Objects
2. Creating Objects
3. Accessing Object Properties
4. Adding, Updating and Deleting Properties
5. Methods and the `this` Keyword
6. Iterating Over Objects
7. Objects as Reference Types
8. Copying Objects: Shallow vs Deep Copy
9. Modern ES6+ Object Syntax
10. Object Destructuring
11. Array Destructuring
12. Symbols in JavaScript
13. Important Object Methods
14. Common Mistakes and Interview Questions
15. Practice Questions

---

# Part 1: Introduction to JavaScript Objects

## 1.1 What is an Object?

**First Principle: An object is a collection of related data stored in the form of key-value pairs.**

Imagine a real-world person. A person has several characteristics:

- Name: Alice
- Age: 30
- Is Student: true
- City: New York

Instead of storing these values in separate variables, JavaScript allows us to group related information into a single structure called an **object**.

An object stores information using key-value pairs.

```javascript
const person = {
    name: "Alice",
    age: 30,
    isStudent: true,
    city: "New York"
};

console.log(person);
```

**Output:**

```text
{
    name: "Alice",
    age: 30,
    isStudent: true,
    city: "New York"
}
```

### Understanding Key-Value Pairs

Consider:

```javascript
const student = {
    name: "Rahul",
    age: 20,
    course: "BTech CSE"
};
```

| Component | Meaning |
|---|---|
| `name` | Key |
| `"Rahul"` | Value |
| `age` | Key |
| `20` | Value |
| `course` | Key |
| `"BTech CSE"` | Value |

**Important points:**

1. Object keys are generally strings or Symbols.
2. Values can be of any JavaScript data type.
3. An object can contain another object.
4. An object can contain arrays.
5. An object can contain functions, which are commonly called methods when used as object properties.

Example:

```javascript
const student = {
    name: "Rahul",
    age: 20,

    marks: [85, 90, 95],

    address: {
        city: "Lucknow",
        state: "Uttar Pradesh"
    },

    greet: function() {
        console.log("Hello!");
    }
};

console.log(student.marks[0]);        // 85
console.log(student.address.city);    // Lucknow

student.greet();                      // Hello!
```

### Hinglish Explanation

Object ko ek container samjho jisme related information store hoti hai.

Jaise ek student ke naam, age, marks aur address ko alag-alag variables mein rakhne ke bajaye ek object mein rakh sakte hain.

Har information ke saath ek label hota hai:

- `name` → label
- `"Rahul"` → value

Isliye object ko key-value pair ka collection kehte hain.

---

# Part 2: Creating JavaScript Objects

## 2.1 Object Literal

**First Principle: The easiest way to create an object is by using curly braces `{}`.**

This is called object literal syntax.

```javascript
const user = {
    username: "js_dev",
    age: 20,
    isPremium: true
};
```

An empty object can also be created:

```javascript
const user = {};

user.name = "Rahul";
user.age = 20;

console.log(user);
```

**Output:**

```text
{ name: "Rahul", age: 20 }
```

## 2.2 Objects with Special Keys

Normally, object keys do not need quotation marks.

However, if a key contains spaces, hyphens or other characters that are not valid in an unquoted property name, use quotation marks.

```javascript
const user = {
    name: "Rahul",
    age: 20,

    "is-premium-member": true,
    "home address": "Lucknow"
};

console.log(user);
```

**Important:** Numeric-looking property names are converted to strings when used as ordinary object keys.

```javascript
const obj = {
    1: "One",
    2: "Two"
};

console.log(obj["1"]); // One
```

## 2.3 Objects Are Dynamic

JavaScript objects are dynamic, meaning properties can be added or removed after the object has been created.

```javascript
const laptop = {
    brand: "Lenovo"
};

laptop.price = 55000;
laptop.ram = "8GB";

console.log(laptop);
```

**Hinglish Explanation:**

Object banate waqt saari properties define karna compulsory nahi hai. Tum baad mein bhi new properties add kar sakte ho.

---

# Part 3: Accessing Object Properties

There are two primary ways to access properties.

## 3.1 Dot Notation (`.`)

This is the most commonly used method.

```javascript
const user = {
    name: "Alice",
    age: 30,
    city: "New York"
};

console.log(user.name);
console.log(user.age);
console.log(user.city);
```

**Output:**

```text
Alice
30
New York
```

### Limitation of Dot Notation

Dot notation cannot directly access property names containing spaces or hyphens.

```javascript
const user = {
    "full-name": "Alice Smith"
};

// Incorrect:
// console.log(user.full-name);

// Correct:
console.log(user["full-name"]);
```

## 3.2 Bracket Notation (`[]`)

Bracket notation allows you to access properties using strings or expressions.

```javascript
const user = {
    name: "Alice",
    age: 30,
    "is-premium": true
};

console.log(user["name"]);
console.log(user["age"]);
console.log(user["is-premium"]);
```

**Output:**

```text
Alice
30
true
```

### The Most Important Use Case: Dynamic Property Access

Bracket notation allows us to use a variable to determine which property should be accessed.

```javascript
const user = {
    name: "Alice",
    age: 30,
    city: "New York"
};

let property = "name";

console.log(user[property]);
```

**Output:**

```text
Alice
```

Now change the variable:

```javascript
property = "city";

console.log(user[property]);
```

**Output:**

```text
New York
```

Why does this work?

Because JavaScript evaluates the expression inside the brackets.

Compare:

```javascript
console.log(user.property);
console.log(user[property]);
```

The first statement searches for a property literally named `"property"`.

The second statement evaluates the variable `property` and uses its value as the key.

### Hinglish Explanation

Dot notation mein hum directly property ka naam likhte hain.

Bracket notation mein hum property ka naam dynamically decide kar sakte hain.

Isliye jab property ka naam kisi variable se aa raha ho, tab bracket notation use karna chahiye.

---

# Part 4: Adding, Updating and Deleting Properties

These operations are part of basic object manipulation.

## 4.1 Adding Properties

If a property does not exist, assigning a value creates it.

```javascript
const book = {
    title: "The Hobbit"
};

book.author = "J.R.R. Tolkien";
book.pages = 310;

console.log(book);
```

## 4.2 Updating Properties

If a property already exists, assigning a new value updates it.

```javascript
const book = {
    title: "The Hobbit",
    pages: 310
};

book.title = "The Lord of the Rings";

console.log(book.title);
```

**Output:**

```text
The Lord of the Rings
```

## 4.3 Deleting Properties

Use the `delete` operator.

```javascript
const book = {
    title: "The Hobbit",
    author: "J.R.R. Tolkien",
    pages: 310
};

delete book.pages;

console.log(book);
```

**Output:**

```text
{
    title: "The Hobbit",
    author: "J.R.R. Tolkien"
}
```

**Important:** `delete` removes a property from the object. It does not delete the entire object or the variable holding the object.

---

# Part 5: Methods and the `this` Keyword

## 5.1 What is a Method?

**First Principle: A method is a function stored as an object property.**

Objects can store both data and behavior.

```javascript
const user = {
    name: "Alice",
    age: 30,

    greet: function() {
        console.log("Hello!");
    }
};

user.greet();
```

**Output:**

```text
Hello!
```

Here:

- `name` is a property.
- `age` is a property.
- `greet` is a method.

## 5.2 The `this` Keyword

**First Principle: `this` refers to the value determined by how a function is called.**

When a regular function is called as an object method, `this` refers to the object before the dot.

```javascript
const user = {
    name: "Alice",
    age: 30,

    greet: function() {
        console.log(`Hello, my name is ${this.name}`);
    }
};

user.greet();
```

**Output:**

```text
Hello, my name is Alice
```

Why?

When we execute:

```javascript
user.greet();
```

The function is called through `user`.

Therefore, inside this regular method call:

```javascript
this === user
```

So:

```javascript
this.name
```

is equivalent to:

```javascript
user.name
```

## 5.3 Method Shorthand

JavaScript provides a shorter syntax for defining methods.

```javascript
const user = {
    name: "Alice",

    greet() {
        console.log(`Hello ${this.name}`);
    }
};

user.greet();
```

## 5.4 Important: `this` in Arrow Functions

Arrow functions do not create their own `this`.

They inherit `this` from the surrounding lexical scope.

Consider:

```javascript
const user = {
    name: "Alice",

    regularMethod() {
        console.log(this.name);
    },

    arrowMethod: () => {
        console.log(this.name);
    }
};

user.regularMethod(); // Alice
user.arrowMethod();   // Usually undefined in a normal browser script
```

Why does this happen?

- A regular method gets its `this` from its call site.
- An arrow function inherits `this` from its surrounding scope.
- It does not automatically receive the object as `this` just because it is stored inside that object.

**Rule:** Avoid using arrow functions when you need a method's `this` to refer to the object containing that method.

### Hinglish Explanation

`this` ko samajhne ka sabse important rule hai: function ko kaise call kiya gaya hai?

Agar regular method ko `user.greet()` se call kiya, toh `this` user object ko refer karega.

Lekin arrow function ka apna `this` nahi hota. Woh surrounding scope se `this` leta hai.

---

# Part 6: Iterating Over Objects

Sometimes we need to access every key and value inside an object.

JavaScript provides several ways to do this.

## 6.1 The `for...in` Loop

**First Principle: `for...in` iterates over enumerable string property keys.**

Syntax:

```javascript
for (const key in object) {
    // Code
}
```

Example:

```javascript
const car = {
    brand: "Honda",
    model: "Civic",
    year: 2021
};

for (const key in car) {
    console.log(key);
}
```

**Output:**

```text
brand
model
year
```

To access values:

```javascript
for (const key in car) {
    console.log(`${key}: ${car[key]}`);
}
```

**Output:**

```text
brand: Honda
model: Civic
year: 2021
```

### Important: `for...in` and Inherited Properties

A `for...in` loop can also visit enumerable properties inherited through the prototype chain.

```javascript
const parent = {
    country: "India"
};

const student = Object.create(parent);

student.name = "Rahul";

for (const key in student) {
    console.log(key);
}
```

**Output:**

```text
name
country
```

Here:

- `name` belongs directly to `student`.
- `country` is inherited from `parent`.

This is one reason why `Object.keys()` and related methods are often preferred when you only want an object's own properties.

To check whether a property belongs directly to an object:

```javascript
for (const key in student) {
    if (Object.hasOwn(student, key)) {
        console.log(key);
    }
}
```

**Output:**

```text
name
```

`Object.hasOwn()` is the modern recommended ownership check.

## 6.2 `Object.keys()`

**First Principle: Get an array containing an object's own enumerable string keys.**

```javascript
const user = {
    name: "Alice",
    age: 30,
    city: "New York"
};

const keys = Object.keys(user);

console.log(keys);
```

**Output:**

```text
["name", "age", "city"]
```

We can now use a `for...of` loop:

```javascript
for (const key of Object.keys(user)) {
    console.log(key);
}
```

To get the values:

```javascript
for (const key of Object.keys(user)) {
    console.log(user[key]);
}
```

## 6.3 `Object.values()`

Returns an array containing the object's own enumerable string-keyed property values.

```javascript
const user = {
    name: "Alice",
    age: 30,
    city: "New York"
};

console.log(Object.values(user));
```

**Output:**

```text
["Alice", 30, "New York"]
```

Useful when you need values but do not need their keys.

## 6.4 `Object.entries()`

**First Principle: Get both keys and values together.**

It returns an array of arrays. Each inner array contains:

- Index `0`: Key
- Index `1`: Value

```javascript
const user = {
    name: "Alice",
    age: 30,
    city: "New York"
};

console.log(Object.entries(user));
```

**Output:**

```text
[
    ["name", "Alice"],
    ["age", 30],
    ["city", "New York"]
]
```

### Using `Object.entries()` with Destructuring

```javascript
for (const [key, value] of Object.entries(user)) {
    console.log(`${key}: ${value}`);
}
```

**Output:**

```text
name: Alice
age: 30
city: New York
```

### Comparison

| Method | Returns | Best use |
|---|---|---|
| `Object.keys()` | Array of keys | When you need property names |
| `Object.values()` | Array of values | When you need only values |
| `Object.entries()` | Array of key-value pairs | When you need both |
| `for...in` | Iterates over enumerable string keys, including inherited ones | When inherited enumerable properties matter |

**Recommendation:** Prefer `Object.entries()` when you need both keys and values.

### Hinglish Explanation

Object directly iterable nahi hota in the same way as an array.

Isliye hum `Object.keys()`, `Object.values()` ya `Object.entries()` se uske data ko arrays mein convert karke `for...of` use kar sakte hain.

---

# Part 7: Objects Are Reference Types

This is one of the most important concepts in JavaScript.

## 7.1 Primitive vs Reference Types

Primitive values include:

- Number
- String
- Boolean
- Undefined
- Null
- BigInt
- Symbol

Objects, including arrays and functions, are reference-type values.

Consider primitive assignment:

```javascript
let a = 10;
let b = a;

b = 20;

console.log(a); // 10
console.log(b); // 20
```

Changing `b` does not change `a`.

Now consider objects:

```javascript
let obj1 = {
    value: 10
};

let obj2 = obj1;

obj2.value = 20;

console.log(obj1.value); // 20
console.log(obj2.value); // 20
```

Why?

Because assigning an object to another variable does not create a new object.

Both variables refer to the same object.

Conceptual representation:

```text
obj1 ─────┐
         ├────> { value: 20 }
obj2 ─────┘
```

Both variables access the same object.

## 7.2 Comparing Objects

Consider:

```javascript
const obj1 = {
    name: "Alice"
};

const obj2 = {
    name: "Alice"
};

const obj3 = obj1;

console.log(obj1 === obj2);
console.log(obj1 === obj3);
```

**Output:**

```text
false
true
```

Why?

- `obj1` and `obj2` are two different objects.
- Their contents are identical, but their references are different.
- `obj3` refers to the exact same object as `obj1`.

**Important:** Objects are compared by identity, not by comparing all their properties automatically.

---

# Part 8: Copying Objects — Shallow Copy vs Deep Copy

## 8.1 Why Do We Need to Copy Objects?

Suppose you have an original object and want to make changes without modifying the original.

This will not work:

```javascript
const original = {
    name: "Alice"
};

const copy = original;

copy.name = "Bob";

console.log(original.name); // Bob
```

Both variables refer to the same object.

We need to create a separate object.

## 8.2 Shallow Copy

**First Principle: A shallow copy creates a new top-level object, but nested objects are still shared.**

There are two common ways to create shallow copies.

### Method 1: Spread Syntax (`...`)

```javascript
const original = {
    name: "Alice",
    age: 30
};

const copy = { ...original };

copy.age = 31;

console.log(original.age); // 30
console.log(copy.age);     // 31
```

This creates a new top-level object.

### The Shallow Copy Problem

What happens when the original contains another object?

```javascript
const originalUser = {
    name: "Alice",
    age: 30,

    address: {
        city: "New York"
    }
};

const copyUser = { ...originalUser };
```

Let's modify a top-level property:

```javascript
copyUser.age = 31;

console.log(originalUser.age); // 30
```

The original remains unchanged.

But now modify the nested object:

```javascript
copyUser.address.city = "London";

console.log(originalUser.address.city); // London
```

Surprising, right?

Why did the original change?

Because the nested `address` object was not copied. Both objects contain a reference to the same nested object.

Conceptual representation:

```text
originalUser ──> { name, age, address ──┐
                                       │
                                       ▼
                                  { city: "London" }
                                       ▲
copyUser ──────> { name, age, address ─┘
```

### Method 2: `Object.assign()`

This is another way to make a shallow copy.

```javascript
const original = {
    name: "Alice",
    age: 30
};

const copy = Object.assign({}, original);

copy.age = 31;

console.log(original.age); // 30
console.log(copy.age);     // 31
```

The first argument is the target object. The remaining arguments are the source objects.

```javascript
Object.assign(target, source);
```

**Remember:** `Object.assign()` also performs a shallow copy.

---

## 8.3 Deep Copy

**First Principle: A deep copy creates an independent copy of the object, including its nested data.**

Unlike a shallow copy, a deep copy also creates separate copies of nested objects and arrays.

### Modern Method: `structuredClone()`

JavaScript provides a built-in function called `structuredClone()`.

```javascript
const originalUser = {
    name: "Alice",
    age: 30,

    address: {
        city: "New York"
    },

    roles: ["editor", "viewer"],

    joined: new Date("2023-01-15")
};

const deepCopy = structuredClone(originalUser);
```

Now modify the copied object:

```javascript
deepCopy.name = "Bob";

deepCopy.address.city = "London";

deepCopy.roles.push("admin");

deepCopy.joined.setFullYear(2024);
```

Check the original:

```javascript
console.log(originalUser.name);
console.log(originalUser.address.city);
console.log(originalUser.roles);
console.log(originalUser.joined.getFullYear());
```

**Output:**

```text
Alice
New York
["editor", "viewer"]
2023
```

The original remains unchanged.

### What Does `structuredClone()` Support?

It supports many built-in data types, including:

- Objects
- Arrays
- Date
- Map
- Set
- RegExp
- ArrayBuffer and related supported binary data

It can also handle circular references.

Example:

```javascript
const original = {
    name: "Alice"
};

original.self = original;

const copy = structuredClone(original);

console.log(copy.name);           // Alice
console.log(copy.self === copy);  // true
```

The circular relationship is preserved in the cloned object.

### Limitations of `structuredClone()`

It is not a universal clone-everything function.

It cannot clone:

- Functions
- DOM nodes
- Certain host objects and unsupported values

It also does not preserve custom class prototypes. A custom class instance generally becomes a plain object containing its cloneable data.

Example:

```javascript
const original = {
    name: "Alice",

    greet() {
        console.log("Hello");
    }
};

try {
    const copy = structuredClone(original);
} catch (error) {
    console.log(error.name);
}
```

**Output:**

```text
DataCloneError
```

The function property prevents cloning.

---

## 8.4 The Older Method: JSON-Based Deep Copy

Before `structuredClone()`, developers commonly used:

```javascript
const copy = JSON.parse(JSON.stringify(original));
```

Example:

```javascript
const original = {
    name: "Alice",
    age: 30,
    address: {
        city: "New York"
    }
};

const copy = JSON.parse(JSON.stringify(original));

copy.address.city = "London";

console.log(original.address.city); // New York
```

This creates independent nested JSON-compatible data.

### Limitations

JSON-based copying has important limitations:

- Functions are omitted from objects.
- `undefined` properties are omitted from objects.
- `undefined` array elements become `null`.
- Dates become strings.
- `Map` and `Set` are not preserved as their original types.
- Circular references cause an error.
- Special numeric values such as `NaN` and `Infinity` become `null`.

Therefore, prefer `structuredClone()` for supported data.

## 8.5 Lodash `cloneDeep()`

For applications that need more specialized cloning behavior, developers sometimes use Lodash.

Installation:

```bash
npm install lodash
```

Example:

```javascript
import cloneDeep from "lodash/cloneDeep";

const original = {
    name: "Alice",
    address: {
        city: "New York"
    }
};

const copy = cloneDeep(original);

copy.address.city = "London";

console.log(original.address.city); // New York
```

Lodash handles many complex structures, but it does not make every possible value universally cloneable. Check its documentation for the specific types and behaviors you need.

### Shallow vs Deep Copy Comparison

| Feature | Shallow Copy | Deep Copy |
|---|---|---|
| New top-level object | Yes | Yes |
| Nested objects copied independently | No | Yes |
| Nested arrays copied independently | No | Yes |
| Common method | `{...obj}` | `structuredClone(obj)` |
| Best for | Simple objects | Nested data |

### Hinglish Explanation

Shallow copy mein outer object naya ban jaata hai, lekin uske andar ke nested objects ke references same rehte hain.

Deep copy mein nested objects bhi independently copy hote hain.

Isliye agar tum nested data ko modify karna chahte ho without changing the original, toh deep copy useful hoti hai.

---

# Part 9: Modern ES6+ Object Syntax

JavaScript introduced several features that make object creation easier and cleaner.

## 9.1 Property Value Shorthand

Suppose you have variables:

```javascript
const name = "Alice";
const age = 30;
```

Old approach:

```javascript
const user = {
    name: name,
    age: age
};
```

Modern approach:

```javascript
const user = {
    name,
    age
};
```

JavaScript automatically uses the variable names as property keys.

## 9.2 Method Shorthand

Old approach:

```javascript
const user = {
    greet: function() {
        console.log("Hello");
    }
};
```

Modern approach:

```javascript
const user = {
    greet() {
        console.log("Hello");
    }
};
```

## 9.3 Computed Property Names

**First Principle: Sometimes we want the property name to be decided dynamically.**

Use square brackets while creating the object.

```javascript
const propertyName = "email";

const user = {
    name: "Alice",
    [propertyName]: "alice@example.com"
};

console.log(user);
```

**Output:**

```text
{
    name: "Alice",
    email: "alice@example.com"
}
```

The expression inside the brackets is evaluated to determine the key.

## 9.4 Combining Objects

The spread syntax can also combine multiple objects.

```javascript
const personal = {
    name: "Alice",
    age: 30
};

const professional = {
    role: "Developer",
    company: "TechCorp"
};

const user = {
    ...personal,
    ...professional
};

console.log(user);
```

**Output:**

```text
{
    name: "Alice",
    age: 30,
    role: "Developer",
    company: "TechCorp"
}
```

### Important: Duplicate Keys

When the same property appears more than once, the later value overwrites the earlier value.

```javascript
const first = {
    name: "Alice",
    age: 30
};

const second = {
    name: "Bob"
};

const result = {
    ...first,
    ...second
};

console.log(result.name); // Bob
```

If the order is reversed:

```javascript
const result2 = {
    ...second,
    ...first
};

console.log(result2.name); // Alice
```

---

# Part 10: Object Destructuring

## 10.1 What is Destructuring?

**First Principle: Destructuring allows us to extract values from an object and store them in separate variables.**

Without destructuring:

```javascript
const user = {
    id: 123,
    name: "Alice",
    email: "alice@example.com"
};

const name = user.name;
const email = user.email;
```

With destructuring:

```javascript
const { name, email } = user;

console.log(name);
console.log(email);
```

**Output:**

```text
Alice
alice@example.com
```

Notice that the variable names match the property names.

## 10.2 Renaming Variables

What if you want a different variable name?

Use a colon.

```javascript
const user = {
    name: "Alice",
    age: 30
};

const { name: userName, age: userAge } = user;

console.log(userName); // Alice
console.log(userAge);  // 30
```

Here:

- `name` is the object property.
- `userName` is the new variable.

## 10.3 Default Values

What happens if a property does not exist?

```javascript
const user = {
    name: "Alice"
};

const { name, role = "User" } = user;

console.log(name); // Alice
console.log(role); // User
```

The default value is used when the property is missing or its value is `undefined`.

Important:

```javascript
const user = {
    name: "Alice",
    role: null
};

const { role = "User" } = user;

console.log(role); // null
```

A default value does not replace `null`.

## 10.4 Nested Destructuring

You can also extract properties from nested objects.

```javascript
const user = {
    name: "Alice",

    address: {
        city: "New York",
        country: "USA"
    }
};

const {
    address: { city, country }
} = user;

console.log(city);    // New York
console.log(country); // USA
```

Notice that this does not create a variable called `address`. It creates variables called `city` and `country`.

If you also need the original nested object:

```javascript
const {
    address,
    address: { city }
} = user;

console.log(address);
console.log(city);
```

## 10.5 Destructuring Function Parameters

This is especially useful in modern JavaScript.

Without destructuring:

```javascript
function displayUser(user) {
    console.log(user.name);
    console.log(user.age);
}

displayUser({
    name: "Alice",
    age: 30
});
```

With destructuring:

```javascript
function displayUser({ name, age }) {
    console.log(name);
    console.log(age);
}

displayUser({
    name: "Alice",
    age: 30
});
```

This is a very common pattern in React components and modern JavaScript applications.

### Hinglish Explanation

Destructuring ka simple meaning hai: object ke andar se required properties ko directly variables mein nikal lena.

Agar tumhe `user.name` aur `user.age` baar-baar likhna pad raha hai, toh destructuring code ko clean bana sakta hai.

---

# Part 11: Array Destructuring

Object destructuring works using property names.

Array destructuring works using positions.

## 11.1 Basic Array Destructuring

```javascript
const scores = [98, 85, 100, 92];

const [first, second, third] = scores;

console.log(first);  // 98
console.log(second); // 85
console.log(third);  // 100
```

## 11.2 Skipping Elements

Use an empty position separated by commas.

```javascript
const scores = [98, 85, 100, 92];

const [first, , third] = scores;

console.log(first); // 98
console.log(third); // 100
```

## 11.3 Default Values

```javascript
const scores = [98];

const [first, second = 0] = scores;

console.log(first);  // 98
console.log(second); // 0
```

## 11.4 Rest Syntax

Use `...` to collect the remaining elements.

```javascript
const numbers = [10, 20, 30, 40, 50];

const [first, second, ...remaining] = numbers;

console.log(first);     // 10
console.log(second);    // 20
console.log(remaining); // [30, 40, 50]
```

## 11.5 Swapping Variables

One useful application:

```javascript
let a = 10;
let b = 20;

[a, b] = [b, a];

console.log(a); // 20
console.log(b); // 10
```

JavaScript allows us to swap variables without creating a temporary variable.

---

# Part 12: Symbols in JavaScript

## 12.1 What is a Symbol?

**First Principle: A Symbol is a unique and immutable primitive value that can be used as an object property key.**

Why do we need Symbols?

Imagine two developers working on the same object.

Developer A adds a property called `id`.

Developer B also adds a property called `id`.

One property could accidentally overwrite the other.

Symbols help avoid these kinds of property-name collisions.

## 12.2 Creating Symbols

Use the `Symbol()` function.

```javascript
const sym1 = Symbol("id");
const sym2 = Symbol("id");

console.log(sym1 === sym2);
```

**Output:**

```text
false
```

Even though both symbols have the same description, they are unique.

The description is only for debugging. It does not determine identity.

## 12.3 Using Symbols as Object Keys

```javascript
const secretId = Symbol("userId");

const user = {
    name: "Alice",
    age: 30,

    [secretId]: "xyz-987"
};

console.log(user.name);       // Alice
console.log(user[secretId]);  // xyz-987
```

Notice the square brackets:

```javascript
[secretId]: "xyz-987"
```

They tell JavaScript to use the Symbol stored in the variable as the property key.

## 12.4 Symbol Properties Are Not Included in Normal Enumeration

Consider:

```javascript
const id = Symbol("id");

const user = {
    name: "Alice",
    age: 30,
    [id]: "12345"
};

console.log(Object.keys(user));
console.log(Object.values(user));
```

**Output:**

```text
["name", "age"]
["Alice", 30]
```

Symbol properties are excluded from:

- `Object.keys()`
- `Object.values()`
- `Object.entries()`
- `for...in`

However, they are not completely invisible.

To retrieve Symbol keys:

```javascript
console.log(Object.getOwnPropertySymbols(user));
```

**Output:**

```text
[Symbol(id)]
```

To retrieve all own keys, including string and Symbol keys:

```javascript
console.log(Reflect.ownKeys(user));
```

This returns both types of keys.

## 12.5 Symbol.for() and Symbol.keyFor()

JavaScript also provides a global Symbol registry.

```javascript
const sym1 = Symbol.for("userId");
const sym2 = Symbol.for("userId");

console.log(sym1 === sym2); // true
```

Unlike `Symbol()`, `Symbol.for()` looks up a shared Symbol using the given key.

You can retrieve its registry key:

```javascript
console.log(Symbol.keyFor(sym1)); // userId
```

### Important Comparison

| `Symbol()` | `Symbol.for()` |
|---|---|
| Creates a new unique Symbol | Looks up or creates a registry Symbol |
| Same description does not mean same Symbol | Same registry key returns the same Symbol |
| Not registered in global Symbol registry | Registered in global Symbol registry |

**Hinglish Explanation**

Symbol ek unique identifier ki tarah kaam karta hai.

Agar do developers same object mein properties add kar rahe hain aur dono ko same string key use karne se conflict ho sakta hai, toh Symbol useful ho sakta hai.

Lekin yaad rakho: Symbol properties truly private nahi hoti. Unhe `Reflect.ownKeys()` ya `Object.getOwnPropertySymbols()` se access kiya ja sakta hai.

---

# Part 13: Important Object Methods

JavaScript provides several built-in methods for working with objects.

## 13.1 `Object.hasOwn()`

Checks whether a property belongs directly to the object.

```javascript
const user = {
    name: "Alice"
};

console.log(Object.hasOwn(user, "name")); // true
console.log(Object.hasOwn(user, "age"));  // false
```

This is useful for distinguishing an object's own properties from inherited properties.

## 13.2 `Object.freeze()`

Prevents an object from being modified through ordinary property operations.

```javascript
const user = {
    name: "Alice",
    age: 30
};

Object.freeze(user);

user.age = 40;
user.city = "London";

console.log(user);
```

In non-strict mode, these modification attempts generally fail silently. In strict mode, they throw a `TypeError`.

**Important:** `Object.freeze()` is shallow.

```javascript
const user = {
    name: "Alice",

    address: {
        city: "New York"
    }
};

Object.freeze(user);

user.address.city = "London";

console.log(user.address.city); // London
```

The nested object was not frozen.

## 13.3 `Object.seal()`

Prevents adding or deleting properties, but existing writable properties can still be updated.

```javascript
const user = {
    name: "Alice",
    age: 30
};

Object.seal(user);

user.age = 40;       // Allowed
user.city = "Paris"; // Not allowed
delete user.name;    // Not allowed

console.log(user);
```

## 13.4 `Object.create()`

Creates a new object with a specified prototype.

```javascript
const person = {
    greet() {
        console.log("Hello!");
    }
};

const student = Object.create(person);

student.name = "Rahul";

student.greet(); // Hello!
```

Here, `student` inherits the `greet()` method from `person`.

This is an important foundation for understanding JavaScript prototypes and inheritance.

## 13.5 `Object.assign()`

Copies enumerable own properties from one or more source objects into a target object.

```javascript
const target = {
    name: "Alice"
};

const source = {
    age: 30
};

Object.assign(target, source);

console.log(target);
```

**Output:**

```text
{
    name: "Alice",
    age: 30
}
```

Remember: `Object.assign()` mutates the target object and performs a shallow copy.

## 13.6 `Object.fromEntries()`

Converts an array of key-value pairs into an object.

```javascript
const entries = [
    ["name", "Alice"],
    ["age", 30],
    ["city", "New York"]
];

const user = Object.fromEntries(entries);

console.log(user);
```

**Output:**

```text
{
    name: "Alice",
    age: 30,
    city: "New York"
}
```

This is particularly useful when transforming object entries.

---

# Part 14: Common Mistakes and Important Concepts

## Mistake 1: Using Dot Notation with Dynamic Keys

Incorrect:

```javascript
const key = "name";

console.log(user.key);
```

This searches for a property literally named `key`.

Correct:

```javascript
console.log(user[key]);
```

## Mistake 2: Assuming Assignment Copies an Object

Incorrect assumption:

```javascript
const copy = original;
```

This does not create a new object.

Both variables refer to the same object.

## Mistake 3: Assuming Spread Syntax Creates a Deep Copy

```javascript
const copy = { ...original };
```

This creates a shallow copy, not a deep copy.

Nested objects remain shared.

## Mistake 4: Using Arrow Functions for Methods That Need Their Own `this`

```javascript
const user = {
    name: "Alice",

    greet: () => {
        console.log(this.name);
    }
};
```

This arrow function does not receive `user` as its `this`.

Use a regular method instead:

```javascript
const user = {
    name: "Alice",

    greet() {
        console.log(this.name);
    }
};
```

## Mistake 5: Thinking `Object.keys()` Returns Every Key

It returns own enumerable string keys.

It does not include Symbol keys or inherited keys.

Use `Reflect.ownKeys()` when you need all own string and Symbol keys, including non-enumerable ones.

## Mistake 6: Thinking `Object.freeze()` Freezes Nested Objects

It does not recursively freeze nested objects.

You need a separate deep-freezing strategy if that behavior is required.

---

# Part 15: Quick Revision Sheet

| Concept | Meaning |
|---|---|
| Object | Collection of key-value pairs |
| Key | Property name |
| Value | Data stored in a property |
| Method | Function stored in an object |
| Dot notation | Access property using `.` |
| Bracket notation | Access property using `[]` |
| `this` | Depends on the function's call context; arrow functions inherit it lexically |
| `for...in` | Iterates enumerable string keys, including inherited ones |
| `Object.keys()` | Returns own enumerable string keys |
| `Object.values()` | Returns own enumerable string-keyed values |
| `Object.entries()` | Returns own enumerable string-keyed key-value pairs |
| Reference type | Object variables refer to objects rather than copying their contents |
| Shallow copy | New outer object, shared nested references |
| Deep copy | Independent nested data copy |
| Spread syntax | Common way to create shallow copies |
| `structuredClone()` | Built-in deep cloning for supported values |
| Destructuring | Extract values into variables |
| Symbol | Unique primitive usable as an object key |
| `Object.freeze()` | Prevents ordinary changes to an object |
| `Object.seal()` | Prevents adding or deleting properties |
| `Object.create()` | Creates an object with a specified prototype |
| `Object.fromEntries()` | Converts key-value pairs into an object |

---

# Part 16: Practice Questions

Try solving these without looking at the answers first.

## Level 1: Fundamentals

**Q1. What will be the output?**

```javascript
const user = {
    name: "Alice",
    age: 20
};

console.log(user.name);
console.log(user["age"]);
```

**Q2. What will be the output?**

```javascript
const user = {
    name: "Alice"
};

user.age = 25;
user.name = "Bob";

console.log(user);
```

**Q3. Find the mistake:**

```javascript
const user = {
    "full-name": "Alice Smith"
};

console.log(user.full-name);
```

**Q4. What will be the output?**

```javascript
const user = {
    name: "Alice",
    age: 20
};

const property = "name";

console.log(user.property);
console.log(user[property]);
```

## Level 2: Methods and Iteration

**Q5. Predict the output.**

```javascript
const user = {
    name: "Rahul",

    greet() {
        console.log(`Hello ${this.name}`);
    }
};

user.greet();
```

**Q6. Predict the output.**

```javascript
const student = {
    name: "Rahul",
    marks: 90
};

for (const key of Object.keys(student)) {
    console.log(key);
}
```

**Q7. What is the difference between `Object.keys()` and `for...in`?**

**Q8. What does `Object.entries()` return? Give an example.

## Level 3: Reference and Copying

**Q9. Predict the output.**

```javascript
const obj1 = {
    value: 10
};

const obj2 = obj1;

obj2.value = 50;

console.log(obj1.value);
```

**Q10. Predict the output.**

```javascript
const original = {
    name: "Alice",
    address: {
        city: "Delhi"
    }
};

const copy = { ...original };

copy.name = "Bob";
copy.address.city = "Mumbai";

console.log(original.name);
console.log(original.address.city);
```

**Q11. Explain the difference between shallow copy and deep copy with an example.**

**Q12. Why is `structuredClone()` better than JSON-based copying for many data structures?**

## Level 4: Advanced Concepts

**Q13. Predict the output.**

```javascript
const user = {
    name: "Alice",
    age: 20
};

const { name: username, age = 25, city = "Delhi" } = user;

console.log(username);
console.log(age);
console.log(city);
```

**Q14. What will be the output?**

```javascript
const sym1 = Symbol("id");
const sym2 = Symbol("id");

console.log(sym1 === sym2);
```

**Q15. What will be the output?**

```javascript
const id = Symbol("id");

const user = {
    name: "Alice",
    [id]: 123
};

console.log(Object.keys(user));
console.log(user[id]);
```

**Q16. Explain the difference between `Object.freeze()` and `Object.seal()`.**

---

# Part 17: Mini Coding Assignments

Complete these assignments to check whether you can actually use objects rather than simply remember their definitions.

### Assignment 1: Student Management

Create an object containing:

- Student name
- Student ID
- Course
- Marks in three subjects
- A method that calculates the average marks

### Assignment 2: Product Inventory

Create an object representing a product with:

- Product name
- Price
- Quantity
- Category

Write code to:

1. Add a new property called `discount`.
2. Update the price.
3. Calculate the total inventory value.
4. Delete the category.

### Assignment 3: Object Iteration

Create an object containing five students and their marks.

Use:

- `Object.keys()`
- `Object.values()`
- `Object.entries()`

Print each student's name and marks.

### Assignment 4: Shallow vs Deep Copy

Create an object with:

- Name
- Age
- Address object
- Skills array

Create a shallow copy and a deep copy.

Modify the nested address and skills in both copies.

Observe which changes affect the original object and explain why.

### Assignment 5: Symbol-Based ID

Create a user object with a Symbol property representing a unique ID.

Demonstrate that:

1. The Symbol property can be accessed using its original Symbol variable.
2. `Object.keys()` does not return the Symbol property.
3. `Object.getOwnPropertySymbols()` can retrieve it.

---

# Final Learning Checklist

Before moving to JavaScript prototypes and object-oriented programming, make sure you can:

- [ ] Create objects using object literal syntax.
- [ ] Access properties using dot and bracket notation.
- [ ] Add, update and delete object properties.
- [ ] Create methods and understand `this`.
- [ ] Explain why arrow functions behave differently with `this`.
- [ ] Iterate using `for...in` and `Object` methods.
- [ ] Explain object references and equality.
- [ ] Differentiate shallow and deep copying.
- [ ] Use spread syntax and `structuredClone()`.
- [ ] Use object and array destructuring.
- [ ] Explain Symbols and use them as object keys.
- [ ] Understand `Object.freeze()`, `Object.seal()` and `Object.create()`.

**Next recommended topics:** JavaScript Prototypes → Prototype Chain → Constructor Functions → Classes → Inheritance → Encapsulation → Static Methods.

These concepts build directly on the object fundamentals covered in this document.