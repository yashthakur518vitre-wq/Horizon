# Modern JavaScript Array Methods, Set, Map & Weak Collections

## Table of Contents

1. [Understanding Higher-Order Array Methods](#1-understanding-higher-order-array-methods)
2. [forEach() — The Simple Looper](#2-foreach--the-simple-looper)
3. [map() — The Transformer](#3-map--the-transformer)
4. [filter() — The Sieve](#4-filter--the-sieve)
5. [reduce() — The Accumulator](#5-reduce--the-accumulator)
6. [Other Essential Array Methods](#6-other-essential-array-methods)
7. [Combining Array Methods](#7-combining-array-methods)
8. [Understanding Set](#8-understanding-set)
9. [Understanding Map](#9-understanding-map)
10. [WeakMap and WeakSet](#10-weakmap-and-weakset)
11. [Array vs Set vs Map vs Object](#11-array-vs-set-vs-map-vs-object)
12. [Common Mistakes](#12-common-mistakes)
13. [Quick Revision](#13-quick-revision)
14. [Practice Questions](#14-practice-questions)

---

# 1. Understanding Higher-Order Array Methods

## What are Higher-Order Functions?

A **Higher-Order Function (HOF)** is a function that does at least one of the following:

1. Accepts another function as an argument.
2. Returns another function as its result.

JavaScript provides several built-in higher-order array methods.

Examples:

- `forEach()`
- `map()`
- `filter()`
- `reduce()`
- `find()`
- `some()`
- `every()`

These methods accept a function called a **callback function**.

### What is a Callback Function?

A callback is a function passed to another function so that the receiving function can execute it at an appropriate time.

Example:

```js
function greet(name) {
    console.log(`Hello, ${name}`);
}

function processUser(callback) {
    callback("Alex");
}

processUser(greet);
```

**Output:**

```text
Hello, Alex
```

Here:

- `processUser()` is a higher-order function.
- `greet()` is the callback function.
- `callback("Alex")` executes the function passed to `processUser()`.

## Why do we need Array Methods?

Suppose we have an array of products and want to:

- Display every product.
- Extract only product names.
- Find products that are in stock.
- Calculate the total value of available products.

We could write traditional `for` loops for all these tasks.

However, JavaScript provides array methods that make the code more expressive and easier to maintain.

**Core idea:** Instead of manually controlling every iteration, we describe what operation we want to perform on the array.

### Our Common Dataset

We will use this dataset throughout the examples.

```js
const products = [
    {
        id: 1,
        name: "Laptop",
        category: "Electronics",
        price: 1200,
        inStock: true
    },
    {
        id: 2,
        name: "Book",
        category: "Books",
        price: 30,
        inStock: true
    },
    {
        id: 3,
        name: "Coffee Maker",
        category: "Appliances",
        price: 150,
        inStock: false
    },
    {
        id: 4,
        name: "Headphones",
        category: "Electronics",
        price: 200,
        inStock: true
    }
];
```

Each element is an object containing product information.

---

# 2. forEach() — The Simple Looper

## What is forEach()?

`forEach()` executes a callback function once for every element in an array.

Think of it as walking through a list and performing an action on every item.

### Core Purpose

To perform an operation on each array element without creating a new array from the callback's return values.

### Syntax

```js
array.forEach((element, index, array) => {
    // Your code
});
```

The callback receives three arguments:

| Parameter | Meaning |
|---|---|
| `element` | Current element |
| `index` | Current element's index |
| `array` | Original array being traversed |

The last two parameters are optional.

## Example 1: Display Every Product

```js
products.forEach(product => {
    console.log(product.name);
});
```

**Output:**

```text
Laptop
Book
Coffee Maker
Headphones
```

### Dry Run

| Iteration | Current product | Operation |
|---|---|---|
| 1 | Laptop | Print Laptop |
| 2 | Book | Print Book |
| 3 | Coffee Maker | Print Coffee Maker |
| 4 | Headphones | Print Headphones |

## Example 2: Using the Index

```js
products.forEach((product, index) => {
    console.log(`${index + 1}. ${product.name}`);
});
```

**Output:**

```text
1. Laptop
2. Book
3. Coffee Maker
4. Headphones
```

## Important Characteristics

1. Executes the callback for each element.
2. Returns `undefined`.
3. Does not create a transformed array.
4. Cannot be stopped using `break` or skipped using `continue`.
5. Can perform side effects, such as logging or updating external state.

### Important: Does forEach() Modify the Original Array?

Not automatically.

However, if the callback modifies an object inside the array, the change is visible through the original array because the object is shared.

```js
const numbers = [1, 2, 3];

numbers.forEach((num, index) => {
    numbers[index] = num * 2;
});

console.log(numbers);
```

**Output:**

```text
[2, 4, 6]
```

This is a mutation performed explicitly inside the callback.

## When Should You Use forEach()?

Use it when you want to perform an action for every element and do not need a transformed array.

Examples:

- Logging information.
- Updating UI elements.
- Sending notifications.
- Performing operations on each item.

---

# 3. map() — The Transformer

## What is map()?

`map()` creates a new array by applying a callback function to every element of the original array.

Think of it as a transformation machine:

```text
Original Array
      |
      v
Transformation Function
      |
      v
New Array
```

### Core Purpose

To transform every element of an array into a new value.

### Syntax

```js
const newArray = array.map((element, index, array) => {
    return newValue;
});
```

**Important:** The value returned by the callback becomes the corresponding element in the new array.

## Example 1: Extracting Product Names

```js
const productNames = products.map(product => {
    return product.name;
});

console.log(productNames);
```

**Output:**

```js
[
    "Laptop",
    "Book",
    "Coffee Maker",
    "Headphones"
]
```

Notice that we transformed an array of objects into an array of strings.

## Example 2: Increasing Product Prices

Suppose we want to increase every product's price by 10%.

```js
const updatedProducts = products.map(product => {
    return {
        ...product,
        price: product.price * 1.10
    };
});

console.log(updatedProducts);
```

The original array remains unchanged.

The spread operator creates a new object with the existing properties, while `price` is overwritten with the updated value.

### Important Characteristics

1. Returns a new array.
2. Produces one output element for each visited array element.
3. Does not automatically modify the original array.
4. The callback's return value determines the new element.
5. Does not automatically deep-copy nested objects.

### Important Detail: map() and Undefined

What happens if you forget to return a value?

```js
const result = [1, 2, 3].map(num => {
    num * 2;
});

console.log(result);
```

**Output:**

```js
[undefined, undefined, undefined]
```

Why?

Because the callback has curly braces but no `return` statement.

Correct version:

```js
const result = [1, 2, 3].map(num => {
    return num * 2;
});
```

Or:

```js
const result = [1, 2, 3].map(num => num * 2);
```

### When Should You Use map()?

Use it when you need a new array containing transformed values.

Examples:

- Extracting names from objects.
- Converting prices.
- Formatting data for display.
- Creating a new array of calculated values.

---

# 4. filter() — The Sieve

## What is filter()?

`filter()` creates a new array containing only those elements that satisfy a specified condition.

Think of it as a sieve:

```text
Original Array
      |
      v
Condition / Test
      |
   +--+--+
   |     |
 True   False
   |     |
 Keep   Reject
   |
   v
Filtered Array
```

### Core Purpose

To select a subset of elements from an array.

### Syntax

```js
const newArray = array.filter((element, index, array) => {
    return condition;
});
```

- If the callback returns a truthy value, the element is included.
- If it returns a falsy value, the element is excluded.

## Example 1: Finding In-Stock Products

```js
const availableProducts = products.filter(product => {
    return product.inStock === true;
});

console.log(availableProducts);
```

**Result:** Laptop, Book, and Headphones.

## Example 2: Finding Electronics

```js
const electronics = products.filter(product => {
    return product.category === "Electronics";
});

console.log(electronics);
```

**Result:** Laptop and Headphones.

## Example 3: Combining Multiple Conditions

Find products that:

- Are in stock.
- Belong to the Electronics category.
- Cost more than $100.

```js
const result = products.filter(product => {
    return (
        product.inStock &&
        product.category === "Electronics" &&
        product.price > 100
    );
});

console.log(result);
```

**Result:** Laptop and Headphones.

### Understanding Logical Operators

Here we used:

```js
product.inStock &&
product.category === "Electronics" &&
product.price > 100
```

The `&&` operator requires all three conditions to be truthy.

If even one condition fails, the product is rejected.

### Important Characteristics

1. Returns a new array.
2. Keeps the original elements that pass the test.
3. The resulting array can have fewer elements or the same number of elements.
4. Does not automatically mutate the original array.
5. If no elements pass, returns an empty array `[]`.

### When Should You Use filter()?

Use it whenever you need to select data based on conditions.

Examples:

- Finding available products.
- Filtering students who passed an exam.
- Finding users above a certain age.
- Selecting completed tasks.

---

# 5. reduce() — The Accumulator

## What is reduce()?

`reduce()` executes a reducer function on each array element and combines the results into one accumulated value.

Think of it as a snowball rolling down a hill.

As it moves, it collects more information until it becomes the final result.

### Core Purpose

To transform an array into a single accumulated result.

That result can be:

- A number.
- A string.
- An object.
- Another array.
- Any other JavaScript value.

### Syntax

```js
const result = array.reduce(
    (accumulator, currentValue, currentIndex, array) => {
        return updatedAccumulator;
    },
    initialValue
);
```

### Understanding the Parameters

| Parameter | Meaning |
|---|---|
| `accumulator` | The accumulated result from previous iterations |
| `currentValue` | Current array element |
| `currentIndex` | Index of the current element |
| `array` | Original array |
| `initialValue` | Starting value of the accumulator |

The `initialValue` is optional in JavaScript, but explicitly providing it is usually a good practice.

## Example 1: Calculate the Sum

```js
const numbers = [10, 20, 30, 40];

const sum = numbers.reduce((accumulator, currentValue) => {
    return accumulator + currentValue;
}, 0);

console.log(sum);
```

**Output:**

```text
100
```

### Detailed Dry Run

We start with:

```js
initialValue = 0;
```

| Step | Accumulator | Current Value | New Accumulator |
|---|---:|---:|---:|
| Initial | 0 | - | 0 |
| 1 | 0 | 10 | 10 |
| 2 | 10 | 20 | 30 |
| 3 | 30 | 30 | 60 |
| 4 | 60 | 40 | 100 |

Final result = `100`.

## Example 2: Calculate the Total Value of In-Stock Products

```js
const totalStockValue = products.reduce((total, product) => {

    if (product.inStock) {
        return total + product.price;
    }

    return total;

}, 0);

console.log(totalStockValue);
```

**Output:**

```text
1430
```

### Dry Run

| Product | In Stock? | Current Total | New Total |
|---|---|---:|---:|
| Laptop | Yes | 0 | 1200 |
| Book | Yes | 1200 | 1230 |
| Coffee Maker | No | 1230 | 1230 |
| Headphones | Yes | 1230 | 1430 |

Final result:

```text
1200 + 30 + 200 = 1430
```

## Example 3: Finding the Most Expensive Product

```js
const mostExpensive = products.reduce((maxProduct, currentProduct) => {

    if (currentProduct.price > maxProduct.price) {
        return currentProduct;
    }

    return maxProduct;

}, products[0]);

console.log(mostExpensive.name);
```

**Output:**

```text
Laptop
```

Here, the accumulator stores the current most expensive product rather than a number.

## Example 4: Counting Product Categories

```js
const categoryCount = products.reduce((count, product) => {

    count[product.category] = (count[product.category] || 0) + 1;

    return count;

}, {});

console.log(categoryCount);
```

**Output:**

```js
{
    Electronics: 2,
    Books: 1,
    Appliances: 1
}
```

Here:

- The initial accumulator is an empty object.
- Each product increases the count of its category.
- The final accumulator is an object containing category frequencies.

### Important Characteristics

1. Returns one accumulated result.
2. Can produce any type of value.
3. The accumulator carries information between iterations.
4. Does not automatically mutate the original array.
5. Can be used for summation, counting, grouping, and many other operations.

### Important: Why Should We Provide an Initial Value?

Consider:

```js
const numbers = [10, 20, 30];

const result = numbers.reduce((acc, curr) => {
    return acc + curr;
});
```

Here, JavaScript uses the first array element as the initial accumulator.

The first callback receives:

```text
acc = 10
curr = 20
```

This can create unexpected behavior, especially with empty arrays.

Without an initial value, calling `reduce()` on an empty array throws a `TypeError`.

Therefore, prefer explicitly supplying an initial value when it makes sense.

---

# 6. Other Essential Array Methods

The previous four methods are important, but JavaScript provides several more methods for searching and testing arrays.

## 6.1 find()

`find()` returns the first element that satisfies the given condition.

If no element matches, it returns `undefined`.

### Example

```js
const coffeeMaker = products.find(product => {
    return product.name === "Coffee Maker";
});

console.log(coffeeMaker);
```

**Result:** The Coffee Maker object.

### Important Difference: find() vs filter()

```js
const numbers = [10, 20, 30, 20];

const firstMatch = numbers.find(num => num === 20);
const allMatches = numbers.filter(num => num === 20);

console.log(firstMatch);
console.log(allMatches);
```

**Output:**

```text
20
[20, 20]
```

| find() | filter() |
|---|---|
| Returns the first matching element | Returns all matching elements |
| Returns an element or undefined | Returns an array |
| Stops after the first match | Checks until the end |

## 6.2 findIndex()

Returns the index of the first element that satisfies a condition.

If no element matches, it returns `-1`.

```js
const index = products.findIndex(product => {
    return product.name === "Book";
});

console.log(index);
```

**Output:**

```text
1
```

## 6.3 some()

Checks whether at least one element satisfies a condition.

Returns a Boolean value.

```js
const hasOutOfStockItems = products.some(product => {
    return product.inStock === false;
});

console.log(hasOutOfStockItems);
```

**Output:**

```text
true
```

It stops as soon as it finds a matching element.

## 6.4 every()

Checks whether all elements satisfy a condition.

Returns a Boolean value.

```js
const areAllProductsAvailable = products.every(product => {
    return product.inStock === true;
});

console.log(areAllProductsAvailable);
```

**Output:**

```text
false
```

It stops as soon as it finds an element that fails the condition.

### Important Edge Case: Empty Arrays

```js
console.log([].some(x => x > 0));  // false
console.log([].every(x => x > 0)); // true
```

`every()` returns `true` for an empty array because there is no element that violates the condition. This is called *vacuous truth*.

## 6.5 includes()

Checks whether an array contains a particular value.

```js
const languages = ["Java", "JavaScript", "Python"];

console.log(languages.includes("Java")); // true
console.log(languages.includes("C++"));  // false
```

## 6.6 sort()

Sorts the elements of an array.

**Important:** `sort()` modifies the original array.

By default, it sorts values as strings, not numerically.

```js
const numbers = [10, 5, 100, 20];

numbers.sort();

console.log(numbers);
```

**Output:**

```js
[10, 100, 20, 5]
```

This happens because default sorting compares string representations.

For numerical sorting:

```js
const numbers = [10, 5, 100, 20];

numbers.sort((a, b) => a - b);

console.log(numbers);
```

**Output:**

```js
[5, 10, 20, 100]
```

For descending order:

```js
numbers.sort((a, b) => b - a);
```

**Output:**

```js
[100, 20, 10, 5]
```

If you want to preserve the original array:

```js
const sortedNumbers = [...numbers].sort((a, b) => a - b);
```

Modern JavaScript also provides `toSorted()`, which returns a sorted copy without modifying the original array.

## 6.7 flat()

Flattens nested arrays by the specified depth.

```js
const numbers = [1, 2, [3, 4, [5, 6]]];

console.log(numbers.flat());
```

**Output:**

```js
[1, 2, 3, 4, [5, 6]]
```

To flatten all nested levels:

```js
console.log(numbers.flat(Infinity));
```

**Output:**

```js
[1, 2, 3, 4, 5, 6]
```

### Quick Comparison

| Method | Main Purpose | Returns |
|---|---|---|
| `forEach()` | Perform an action for each element | undefined |
| `map()` | Transform every element | New array |
| `filter()` | Select matching elements | New array |
| `reduce()` | Accumulate values | Any accumulated value |
| `find()` | Find first matching element | Element or undefined |
| `findIndex()` | Find first matching index | Number |
| `some()` | Check whether at least one matches | Boolean |
| `every()` | Check whether all match | Boolean |
| `includes()` | Check whether a value exists | Boolean |
| `sort()` | Sort elements | Same array, mutated |
| `flat()` | Flatten nested arrays | New array |

---

# 7. Combining Array Methods

The real power of array methods comes when we combine them.

Consider this problem:

**Find the total price of all in-stock Electronics products.**

Instead of writing a complicated loop, we can combine `filter()` and `reduce()`.

```js
const total = products
    .filter(product => {
        return product.inStock &&
               product.category === "Electronics";
    })
    .reduce((sum, product) => {
        return sum + product.price;
    }, 0);

console.log(total);
```

**Output:**

```text
1400
```

### Step-by-Step Execution

**Step 1: filter()**

Selects products that are:

- In stock.
- In the Electronics category.

Result:

```js
[
    { name: "Laptop", price: 1200 },
    { name: "Headphones", price: 200 }
]
```

**Step 2: reduce()**

Adds their prices:

```text
1200 + 200 = 1400
```

### Another Example: Extract Names of Expensive Products

```js
const expensiveProductNames = products
    .filter(product => product.price > 100)
    .map(product => product.name);

console.log(expensiveProductNames);
```

**Output:**

```js
["Laptop", "Coffee Maker", "Headphones"]
```

### Important Concept: Method Chaining

Method chaining means calling multiple methods one after another.

```js
array
    .filter(...)
    .map(...)
    .reduce(...);
```

The output of one method becomes the input of the next method.

This is extremely common in modern JavaScript development.

---

# 8. Understanding Set

## What is a Set?

A `Set` is a built-in JavaScript collection that stores **unique values**.

In simple words:

> A Set is a collection where duplicate values are automatically ignored.

Think of it as a club membership list.

A person can become a member, but adding the same person again does not create another membership entry.

### 8.1 Creating a Set

```js
const mySet = new Set();

const numbersArray = [1, 2, 3, 3, 4, 2, 5];

const numbersSet = new Set(numbersArray);

console.log(numbersSet);
```

**Output:**

```text
Set(5) { 1, 2, 3, 4, 5 }
```

JavaScript automatically removes duplicate values.

### 8.2 Core Set Methods

A Set provides the following methods:

| Method | Purpose |
|---|---|
| `add(value)` | Adds a value |
| `has(value)` | Checks whether a value exists |
| `delete(value)` | Removes a value |
| `clear()` | Removes all values |

Example:

```js
const userRoles = new Set();

userRoles.add("editor");
userRoles.add("viewer");

console.log(userRoles);

userRoles.add("editor");

console.log(userRoles.has("admin"));  // false
console.log(userRoles.has("editor")); // true

userRoles.delete("viewer");

console.log(userRoles);

userRoles.clear();

console.log(userRoles);
```

**Important:** `add()` returns the Set itself, which allows method chaining.

```js
const roles = new Set();

roles.add("admin")
     .add("editor")
     .add("viewer");
```

### 8.3 The size Property

Arrays use `.length`.

Sets use `.size`.

```js
const numbers = new Set([1, 2, 3, 3, 4]);

console.log(numbers.size);
```

**Output:**

```text
4
```

### 8.4 Iterating Over a Set

Sets are iterable and preserve insertion order.

```js
const permissions = new Set([
    "read",
    "write",
    "execute"
]);

for (const permission of permissions) {
    console.log(permission);
}
```

**Output:**

```text
read
write
execute
```

You can also use `forEach()`:

```js
permissions.forEach(permission => {
    console.log(permission);
});
```

### 8.5 Removing Duplicates from an Array

One of the most common uses of Set is removing duplicate values.

```js
const emails = [
    "a@gmail.com",
    "b@gmail.com",
    "a@gmail.com",
    "c@gmail.com"
];

const uniqueEmails = [...new Set(emails)];

console.log(uniqueEmails);
```

**Output:**

```js
[
    "a@gmail.com",
    "b@gmail.com",
    "c@gmail.com"
]
```

### How does this work?

First:

```js
new Set(emails)
```

Creates a Set containing unique values.

Then:

```js
[...new Set(emails)]
```

Uses the spread operator to convert the Set back into an array.

### 8.6 Set and Object References

Sets compare objects by reference, not by their contents.

```js
const set = new Set();

const user1 = { name: "Alex" };
const user2 = { name: "Alex" };

set.add(user1);
set.add(user2);

console.log(set.size);
```

**Output:**

```text
2
```

Although both objects contain the same property values, they are two different objects in memory.

However:

```js
set.add(user1);

console.log(set.has(user1)); // true
console.log(set.has(user2)); // true if user2 was also added; otherwise false
```

The exact object reference matters.

### 8.7 Real-World Uses of Set

**1. Tracking unique visitors**

```js
const visitedUsers = new Set();

function userVisits(userId) {

    if (!visitedUsers.has(userId)) {
        console.log(`New visitor: ${userId}`);
        visitedUsers.add(userId);
    } else {
        console.log(`Returning visitor: ${userId}`);
    }

}

userVisits(101);
userVisits(102);
userVisits(101);
```

**Output:**

```text
New visitor: 101
New visitor: 102
Returning visitor: 101
```

**2. Removing duplicate tags**

**3. Tracking already processed records**

**4. Checking membership efficiently**

Set lookups are generally expected to be efficient. In particular, the specification requires average access time that is sublinear in the number of elements, although exact performance depends on the JavaScript engine.

---

# 9. Understanding Map

## What is a Map?

A `Map` is a built-in JavaScript collection that stores data as key-value pairs.

It is similar to a normal JavaScript object, but it has an important difference:

> A Map allows keys of any JavaScript value type, including objects and functions.

### 9.1 The Problem with Plain Objects

In a normal object, property keys are strings or Symbols.

Other values used as property keys are converted to strings.

Example:

```js
const myObject = {};

const keyObject1 = { id: 1 };
const keyObject2 = { id: 2 };

myObject[keyObject1] = "First value";
myObject[keyObject2] = "Second value";

console.log(myObject);
```

Both objects become the same string key:

```text
"[object Object]"
```

Therefore, the second assignment overwrites the first.

This is a limitation when we want to use objects themselves as distinct keys.

### 9.2 Creating a Map

```js
const myMap = new Map();
```

You can also initialize a Map with key-value pairs:

```js
const userMap = new Map([
    ["name", "Alice"],
    [true, "Verified"],
    [100, "Points"]
]);

console.log(userMap);
```

Unlike normal objects, Map preserves the key types.

### 9.3 Core Map Methods

| Method | Purpose |
|---|---|
| `set(key, value)` | Adds or updates a key-value pair |
| `get(key)` | Retrieves a value |
| `has(key)` | Checks whether a key exists |
| `delete(key)` | Removes a key-value pair |
| `clear()` | Removes all entries |

Example:

```js
const user = new Map();

user.set("name", "Alice");
user.set("age", 20);
user.set("isStudent", true);

console.log(user.get("name"));      // Alice
console.log(user.get("age"));       // 20
console.log(user.has("email"));     // false

user.delete("age");

console.log(user.has("age"));       // false

user.clear();

console.log(user.size);             // 0
```

### Important: set() Can Be Chained

```js
const user = new Map();

user.set("name", "Alex")
    .set("age", 21)
    .set("city", "Delhi");
```

### 9.4 The size Property

Like Set, Map uses `.size`.

```js
const metadata = new Map([
    ["name", "Alice"],
    ["age", 20],
    ["city", "Delhi"]
]);

console.log(metadata.size);
```

**Output:**

```text
3
```

### 9.5 Using Objects as Map Keys

This is one of the most important features of Map.

```js
const metadata = new Map();

const user1 = { name: "Alice" };
const user2 = { name: "Bob" };

metadata.set(user1, {
    lastLogin: "2026-12-30"
});

metadata.set(user2, {
    lastLogin: "2026-12-29"
});

console.log(metadata.get(user1));
```

**Output:**

```js
{
    lastLogin: "2026-12-30"
}
```

Map compares object keys by identity, not by matching their contents.

Therefore, you must use the same object reference to retrieve the associated value.

```js
const anotherUser = { name: "Alice" };

console.log(metadata.get(anotherUser)); // undefined
```

Even though `anotherUser` has the same properties as `user1`, it is a different object.

### 9.6 Iterating Over a Map

Map preserves insertion order.

The easiest way to iterate over its entries is using `for...of`.

```js
const userMap = new Map([
    ["name", "Alice"],
    ["age", 30]
]);

for (const [key, value] of userMap) {
    console.log(`${key} -> ${value}`);
}
```

**Output:**

```text
name -> Alice
age -> 30
```

Here we use array destructuring to extract the key and value from each entry.

### Other Iteration Methods

```js
const data = new Map([
    ["name", "Alex"],
    ["age", 21]
]);
```

**keys():**

```js
for (const key of data.keys()) {
    console.log(key);
}
```

**values():**

```js
for (const value of data.values()) {
    console.log(value);
}
```

**entries():**

```js
for (const entry of data.entries()) {
    console.log(entry);
}
```

You can also use `forEach()`:

```js
data.forEach((value, key) => {
    console.log(key, value);
});
```

Notice that Map's `forEach()` callback receives the value first and the key second.

### 9.7 Real-World Applications of Map

**1. Storing Metadata**

You can associate extra information with an object without modifying the original object.

```js
const elementData = new Map();

const button = document.querySelector("#btn1");

if (button) {
    elementData.set(button, {
        clicks: 0,
        lastClickTime: null
    });
}
```

**2. Caching**

A Map can store previously calculated results.

```js
const cache = new Map();

function square(number) {

    if (cache.has(number)) {
        console.log("Returning cached result");
        return cache.get(number);
    }

    const result = number * number;

    cache.set(number, result);

    return result;
}

console.log(square(5)); // 25
console.log(square(5)); // 25, cached
```

**3. Frequency Counting**

```js
const fruits = [
    "apple",
    "banana",
    "apple",
    "orange",
    "banana",
    "apple"
];

const frequency = new Map();

for (const fruit of fruits) {
    frequency.set(
        fruit,
        (frequency.get(fruit) ?? 0) + 1
    );
}

console.log(frequency);
```

The resulting frequencies are:

```text
apple  -> 3
banana -> 2
orange -> 1
```

### Map vs Object

| Feature | Object | Map |
|---|---|---|
| Keys | Strings and Symbols | Any value |
| Object keys | Converted to property keys | Preserved by reference |
| Size | No direct size property | `.size` |
| Iteration | Not directly iterable by default | Directly iterable |
| Insertion order | Defined ordering rules | Insertion order |
| Frequent additions/removals | Possible | Designed for collection-style operations |
| Typical purpose | Structured records | Dynamic key-value collections |

**When should you use an Object?**

When representing a structured entity:

```js
const student = {
    name: "Alex",
    age: 20,
    course: "CSE"
};
```

**When should you use a Map?**

When managing a dynamic collection of key-value pairs, especially when keys may be objects or other non-string values.

---

# 10. WeakMap and WeakSet

## What does Weak Mean?

JavaScript also provides:

- `WeakMap`
- `WeakSet`

The word *weak* refers to how these collections hold references to objects.

### Understanding Strong References

A normal Map holds strong references to its keys.

```js
const map = new Map();

let user = {
    name: "Alex"
};

map.set(user, "User metadata");
```

Even if we later write:

```js
user = null;
```

The Map still holds a strong reference to the original object.

Therefore, the object remains reachable through the Map and cannot be garbage-collected while that entry remains.

### Understanding Weak References

A WeakMap does not keep its object keys alive merely because they are keys in the WeakMap.

If an object has no other strong references, it becomes eligible for garbage collection.

```js
const weakMap = new WeakMap();

let user = {
    name: "Alex"
};

weakMap.set(user, {
    role: "Admin"
});

console.log(weakMap.get(user));

user = null;
```

At this point, the original object may become eligible for garbage collection.

**Important:** Garbage collection is not immediate or predictable. JavaScript does not promise exactly when an object will be collected.

## 10.1 WeakMap

A WeakMap stores key-value pairs where keys must be objects or non-registered Symbols.

For beginner-level use, remember that ordinary objects and functions are commonly used as keys.

### Syntax

```js
const weakMap = new WeakMap();
```

### Available Methods

| Method | Purpose |
|---|---|
| `set(key, value)` | Adds or updates an entry |
| `get(key)` | Retrieves the associated value |
| `has(key)` | Checks whether an entry exists |
| `delete(key)` | Removes an entry |

Example:

```js
const weakMap = new WeakMap();

const user = {
    name: "Alice"
};

weakMap.set(user, "Admin");

console.log(weakMap.get(user)); // Admin
console.log(weakMap.has(user)); // true

weakMap.delete(user);

console.log(weakMap.has(user)); // false
```

### Why can't we iterate over a WeakMap?

WeakMap does not provide:

- `keys()`
- `values()`
- `entries()`
- `forEach()`
- `size`

The reason is that garbage collection can happen at unpredictable times.

If WeakMap exposed a complete list of its entries, that list could change as objects become unreachable and are collected.

Therefore, WeakMap intentionally does not expose enumeration.

## 10.2 WeakSet

A WeakSet stores unique object references.

Unlike a normal Set, it does not hold strong references to its members.

```js
const weakSet = new WeakSet();

const user1 = {
    name: "Alice"
};

const user2 = {
    name: "Bob"
};

weakSet.add(user1);
weakSet.add(user2);

console.log(weakSet.has(user1)); // true

weakSet.delete(user2);

console.log(weakSet.has(user2)); // false
```

### Available Methods

| Method | Purpose |
|---|---|
| `add(value)` | Adds an object |
| `has(value)` | Checks whether an object exists |
| `delete(value)` | Removes an object |

WeakSet does not support iteration or a size property.

### WeakMap vs WeakSet

| Feature | WeakMap | WeakSet |
|---|---|---|
| Stores | Key-value pairs | Unique objects |
| Keys/members | Objects and non-registered Symbols for WeakMap keys; objects for WeakSet | Objects |
| `get()` | Yes | No |
| `set()` | Yes | No |
| `add()` | No | Yes |
| `has()` | Yes | Yes |
| `delete()` | Yes | Yes |
| Iterable | No | No |
| Size property | No | No |

### Real-World Applications

**WeakMap:**

- Associating private metadata with objects.
- Managing additional information about DOM elements.
- Caching information without keeping object keys alive unnecessarily.

**WeakSet:**

- Tracking which objects have already been processed.
- Tracking object membership without creating a strong reference.
- Preventing repeated processing of objects in certain algorithms.

### Important Note About Memory Leaks

A WeakMap can help prevent a collection from keeping an otherwise unreachable key object alive.

However, it does not automatically solve every memory leak.

For example, if another part of your program still holds a strong reference to the object, the object remains reachable.

Also, removing a DOM element from the page does not automatically mean it is unreachable: other references may still exist.

---

# 11. Array vs Set vs Map vs Object

These four structures serve different purposes.

| Feature | Array | Set | Map | Object |
|---|---|---|---|---|
| Stores | Ordered elements | Unique values | Key-value pairs | Properties |
| Duplicates | Allowed | Not allowed | Keys are unique | Property keys are unique |
| Index-based access | Yes | No | No | No |
| Any value as a key | No | Not applicable | Yes | No |
| Size | `.length` | `.size` | `.size` | No direct property |
| Iteration | Yes | Yes | Yes | Not directly iterable by default |
| Main purpose | Ordered collections | Unique collections | Dynamic key-value data | Structured records |

### How to Decide?

**Use an Array when:**

- You need an ordered list.
- Duplicates are allowed.
- You need index-based access.
- You need methods like `map()`, `filter()`, and `reduce()`.

**Use a Set when:**

- Every value should be unique.
- You need to check membership.
- You frequently add or remove unique values.

**Use a Map when:**

- You need key-value pairs.
- Keys may be objects or other non-string values.
- You need an easily iterable collection.

**Use an Object when:**

- You are representing a structured entity.
- You want properties such as `name`, `age`, and `email`.
- You need a simple record.

---

# 12. Common Mistakes

## Mistake 1: Expecting map() to return values without return

Incorrect:

```js
const result = [1, 2, 3].map(num => {
    num * 2;
});

console.log(result);
```

Output:

```js
[undefined, undefined, undefined]
```

Correct:

```js
const result = [1, 2, 3].map(num => num * 2);
```

## Mistake 2: Using map() when you need filter()

Incorrect approach:

```js
const result = [1, 2, 3, 4].map(num => {
    if (num > 2) {
        return num;
    }
});
```

Output:

```js
[undefined, undefined, 3, 4]
```

Correct:

```js
const result = [1, 2, 3, 4].filter(num => num > 2);
```

## Mistake 3: Confusing find() and filter()

```js
const numbers = [10, 20, 20, 30];

console.log(numbers.find(num => num === 20));   // 20
console.log(numbers.filter(num => num === 20)); // [20, 20]
```

## Mistake 4: Forgetting that sort() mutates the original array

```js
const numbers = [5, 2, 10];

const sorted = numbers.sort((a, b) => a - b);

console.log(numbers); // [2, 5, 10]
```

The original array has changed.

Use `toSorted()` or a copy if you need to preserve the original.

## Mistake 5: Thinking Set compares objects by their contents

```js
const set = new Set();

set.add({ id: 1 });
set.add({ id: 1 });

console.log(set.size); // 2
```

These are different object references.

## Mistake 6: Thinking Map converts object keys into strings

```js
const map = new Map();

const key = { id: 1 };

map.set(key, "Hello");

console.log(map.get(key)); // Hello
```

Map preserves the object reference as the key.

## Mistake 7: Assuming WeakMap deletes entries immediately

WeakMap does not provide deterministic garbage-collection timing.

An unreachable key becomes eligible for collection, but the exact time depends on the garbage collector.

---

# 13. Quick Revision

## Array Methods

| Method | Remember It As |
|---|---|
| `forEach()` | Do something with every element |
| `map()` | Transform every element |
| `filter()` | Keep matching elements |
| `reduce()` | Accumulate into one result |
| `find()` | Find the first match |
| `findIndex()` | Find the index of the first match |
| `some()` | At least one must match |
| `every()` | All must match |
| `includes()` | Check whether a value exists |
| `sort()` | Sort elements |
| `flat()` | Flatten nested arrays |

## Set

- Stores unique values.
- Uses `add()`, `has()`, `delete()`, and `clear()`.
- Uses `.size`.
- Maintains insertion order.
- Compares objects by reference.

## Map

- Stores key-value pairs.
- Keys can be any value.
- Uses `set()`, `get()`, `has()`, `delete()`, and `clear()`.
- Uses `.size`.
- Maintains insertion order.

## WeakMap and WeakSet

- Hold weak references to their object members/keys.
- Do not prevent otherwise unreachable objects from being garbage-collected.
- Cannot be iterated.
- Do not expose a size property.

---

# 14. Practice Questions

Try solving these without looking at the examples.

## Level 1 — Array Fundamentals

### Q1. Predict the output.

```js
const numbers = [2, 4, 6, 8];

const result = numbers.map(num => num / 2);

console.log(result);
console.log(numbers);
```

### Q2. Predict the output.

```js
const numbers = [10, 15, 20, 25, 30];

const result = numbers.filter(num => num >= 20);

console.log(result);
```

### Q3. Find the mistake.

```js
const numbers = [1, 2, 3];

const result = numbers.map(num => {
    num * 10;
});

console.log(result);
```

### Q4. What is the difference between these two?

```js
const numbers = [1, 2, 3];

numbers.forEach(num => console.log(num));
```

```js
const numbers = [1, 2, 3];

const result = numbers.map(num => num * 2);
```

## Level 2 — reduce() and Searching

### Q5. Calculate the output.

```js
const numbers = [5, 10, 15, 20];

const result = numbers.reduce((acc, curr) => {
    return acc + curr;
}, 100);

console.log(result);
```

### Q6. Find the most expensive product using `reduce()`.

Use the following array:

```js
const products = [
    { name: "Phone", price: 500 },
    { name: "Laptop", price: 1200 },
    { name: "Tablet", price: 700 }
];
```

### Q7. Find all students who scored at least 75 marks.

```js
const students = [
    { name: "Alex", marks: 80 },
    { name: "Sam", marks: 60 },
    { name: "John", marks: 90 },
    { name: "Mike", marks: 70 }
];
```

### Q8. Find the first number greater than 50.

```js
const numbers = [10, 25, 40, 60, 80];
```

## Level 3 — Combining Methods

### Q9. Given the products array, find the total price of products that:

- Are in stock.
- Cost more than 100.

Use `filter()` and `reduce()`.

### Q10. Given an array of students, return an array containing only the names of students who passed.

Use `filter()` and `map()`.

## Level 4 — Set and Map

### Q11. Remove duplicates.

```js
const numbers = [1, 2, 2, 3, 4, 4, 5, 5, 6];
```

Convert the result back into an array.

### Q12. Predict the output.

```js
const set = new Set();

set.add(10);
set.add(20);
set.add(10);

console.log(set.size);
console.log(set.has(20));
```

### Q13. Predict the output.

```js
const map = new Map();

const user1 = { id: 1 };
const user2 = { id: 1 };

map.set(user1, "Alice");
map.set(user2, "Bob");

console.log(map.size);
console.log(map.get(user1));
console.log(map.get({ id: 1 }));
```

### Q14. Create a frequency counter using Map.

Given:

```js
const fruits = [
    "apple",
    "banana",
    "apple",
    "orange",
    "banana",
    "apple"
];
```

Expected result:

```text
apple  -> 3
banana -> 2
orange -> 1
```

---

## Final Challenge — Mini Product Analytics System

Build a small product analytics program using the following dataset:

```js
const products = [
    { id: 1, name: "Laptop", category: "Electronics", price: 1200, inStock: true },
    { id: 2, name: "Book", category: "Books", price: 30, inStock: true },
    { id: 3, name: "Coffee Maker", category: "Appliances", price: 150, inStock: false },
    { id: 4, name: "Headphones", category: "Electronics", price: 200, inStock: true },
    { id: 5, name: "Keyboard", category: "Electronics", price: 80, inStock: true },
    { id: 6, name: "Mouse", category: "Electronics", price: 40, inStock: false }
];
```

Implement the following:

1. Display all product names using `forEach()`.
2. Create an array of product names using `map()`.
3. Find all in-stock products using `filter()`.
4. Find all Electronics products using `filter()`.
5. Calculate the total price of in-stock products using `reduce()`.
6. Find the most expensive product using `reduce()`.
7. Check whether any product is out of stock using `some()`.
8. Check whether every product costs more than zero using `every()`.
9. Find the first product that costs more than 100 using `find()`.
10. Count how many products belong to each category using `Map`.

**Concepts tested:** Higher-order functions, callbacks, array iteration, transformations, filtering, accumulation, searching, Set, and Map.

---

## Final Learning Takeaway

Remember these four core operations:

```text
forEach()  → Perform an action
map()      → Transform data
filter()   → Select data
reduce()   → Accumulate data
```

And remember the difference between the collections:

```text
Array → Ordered collection, duplicates allowed
Set   → Unique values
Map   → Key-value pairs with keys of any type
Object → Structured properties
```

These concepts are essential for working with APIs, manipulating JSON data, building frontend applications, handling backend data, and writing clean, maintainable JavaScript.