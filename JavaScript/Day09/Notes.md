# JavaScript DOM Manipulation

## Part 1: The Problem – How Does JavaScript Interact with HTML?

### Start with a Question

**You have HTML and JavaScript. How do they communicate with each other?**

Imagine you have created a webpage using HTML, but now you want to:

- Change the heading from `Hello World` to `Goodbye World`.
- Change the paragraph's text color to red.
- Add a new button dynamically.
- Remove an existing element when a user clicks something.

How can JavaScript perform these operations?

### 1. Understanding the Problem

Let's start with a simple HTML document.

**index.html**

```html
<!DOCTYPE html>
<html>
<head>
    <title>My Page</title>
</head>
<body>
    <h1>Hello World</h1>
    <p>This is a paragraph.</p>

    <script src="script.js"></script>
</body>
</html>
```

**script.js**

```js
// How do I change "Hello World" to "Goodbye World"?

// How do I make the paragraph red?

// How do I add a new button?
```

HTML and JavaScript serve different purposes:

| HTML | JavaScript |
|---|---|
| Markup language | Programming language |
| Defines webpage structure | Controls webpage behavior |
| Creates elements | Manipulates elements |
| Describes content | Works with data, objects, functions and logic |

But there is a problem.

JavaScript needs a way to access the elements created by HTML.

**That is where the DOM comes into the picture.**

### 2. Understanding the DOM Through an Analogy

Imagine constructing a house.

- **HTML = Blueprint:** Describes how the house should be structured.
- **Browser = Builder:** Reads the blueprint and constructs the actual structure.
- **DOM = Structured representation of the house:** Provides a way to understand and access its individual parts.
- **JavaScript = Construction crew:** Uses the DOM to modify the structure.

<escape> </escape>

**Key Concept:**

The DOM (Document Object Model) is the interface provided by the browser that allows JavaScript to access and manipulate the structure, content and attributes of an HTML document.

In simple words:

**DOM is the bridge between JavaScript and the webpage.**

---

## Part 2: What is the DOM?

### 1. Definition

The **Document Object Model (DOM)** is a programming interface for HTML and XML documents.

It represents a webpage as a hierarchical tree of objects called **nodes**.

JavaScript can interact with these nodes to:

- Access HTML elements.
- Change text and content.
- Modify attributes.
- Change CSS styles.
- Create and remove elements.
- Respond to user interactions.

### 2. How Does the Browser Create the DOM?

Consider this HTML:

```html
<!DOCTYPE html>
<html>
<head>
    <title>My Site</title>
</head>
<body>
    <h1>Welcome</h1>
    <p>Hello there!</p>
</body>
</html>
```

The browser parses the HTML and creates a tree-like DOM representation.

**DOM Tree:**

```text
Document
└── html
    ├── head
    │   └── title
    │       └── "My Site"
    └── body
        ├── h1
        │   └── "Welcome"
        └── p
            └── "Hello there!"
```

Notice something important:

- `html` is the parent of `head` and `body`.
- `body` is the parent of `h1` and `p`.
- `h1` and `p` are siblings.
- `"Welcome"` is a text node inside `h1`.

The DOM follows a **parent-child-sibling relationship**.

### 3. Important DOM Terminology

| Term | Meaning |
|---|---|
| Parent | Node that directly contains another node |
| Child | Node directly inside another node |
| Sibling | Nodes having the same parent |
| Descendant | Any node nested inside another node |
| Ancestor | Any node above another node in the tree |

### 4. Everything in the DOM is a Node

A node is an individual object in the DOM tree.

Some important node types are:

| Node Type | Description | Example |
|---|---|---|
| Document Node | Represents the entire document | `document` |
| Element Node | Represents an HTML element | `<div>`, `<p>`, `<h1>` |
| Text Node | Represents text inside an element | `Hello World` |
| Comment Node | Represents an HTML comment | `<!-- comment -->` |

Example:

```html
<div>
    Hello
    <p>Welcome</p>
    <!-- Important comment -->
</div>
```

This structure contains:

- One `div` element node.
- One text node containing `Hello`.
- One `p` element node.
- One text node containing `Welcome`.
- One comment node.

**Important distinction:** Every HTML element is a node, but not every node is an HTML element.

### 5. HTML Elements Become DOM Objects

Consider:

```html
<h1 id="title">Hello</h1>
```

The browser creates a DOM element object representing this heading.

You can access its properties using JavaScript:

```js
const heading = document.getElementById("title");

console.log(heading.id);          // title
console.log(heading.tagName);     // H1
console.log(heading.textContent); // Hello
```

An actual DOM element is much more than a simple object containing these three properties.

It also provides methods and properties for:

- Reading and modifying attributes.
- Accessing parent and child elements.
- Changing styles.
- Managing CSS classes.
- Registering event listeners.

**Remember:** HTML elements are represented by DOM objects, which JavaScript can access and manipulate.

### 6. Understanding `window` and `document`

Two important objects in browser-based JavaScript are `window` and `document`.

**Hierarchy:**

```text
window
│
├── document
│   │
│   └── documentElement (<html>)
│       ├── head
│       └── body
│           └── All webpage elements
│
├── alert()
├── setTimeout()
├── localStorage
└── Other browser APIs
```

#### A. `window` Object

The `window` object represents the browser window and acts as the global object in a browser's classic JavaScript environment.

It provides access to several browser APIs.

```js
window.alert("Hello!");

window.setTimeout(() => {
    console.log("Executed after 2 seconds");
}, 2000);

console.log(window.innerWidth);
console.log(window.location.href);
```

You can generally omit `window.` when accessing its global properties and methods:

```js
alert("Hello!");

setTimeout(() => {
    console.log("Hello after 2 seconds");
}, 2000);
```

#### B. `document` Object

The `document` object represents the webpage loaded in the browser.

It provides methods and properties to interact with the DOM.

```js
console.log(document.title);

console.log(document.body);

console.log(document.documentElement);
```

| Object | Responsibility |
|---|---|
| `window` | Represents the browser window and exposes browser APIs |
| `document` | Represents the current webpage |
| `documentElement` | Represents the root `<html>` element |
| `body` | Represents the `<body>` element |

---

# Part 3: Selecting HTML Elements

Before modifying an HTML element, JavaScript needs to access it.

This process is called **DOM Selection**.

There are several ways to select elements using JavaScript.

## Sample HTML

We will use the following HTML throughout this section.

```html
<!DOCTYPE html>
<html>
<head>
    <title>DOM Selection</title>
</head>
<body>

    <div id="main-container" class="container">

        <h1 class="title">Main Title</h1>

        <p>This is the first paragraph.</p>

        <p class="content">
            This is the second paragraph with a class.
        </p>

        <ul id="item-list">
            <li class="item">Item 1</li>
            <li class="item special">Item 2</li>
            <li class="item">Item 3</li>
        </ul>

        <form name="login-form">
            <input type="text" name="username">
        </form>

    </div>

    <div class="container footer">
        <p>Footer content.</p>
    </div>

</body>
</html>
```

## 1. Classic Selection Methods

These methods select elements using their ID, tag name or class name.

### A. `getElementById()`

**Syntax:**

```js
document.getElementById("id");
```

**What it does:** Selects the element having the specified ID.

**Returns:**
- A single element object if found.
- `null` if no matching element exists.

Example:

```js
const mainContainer =
    document.getElementById("main-container");

console.log(mainContainer);

mainContainer.style.border = "2px solid red";
```

Another example:

```js
const itemList = document.getElementById("item-list");

console.log(itemList);
```

**Important points:**

- IDs are intended to be unique within a document.
- It returns only one element.
- It does not require `#` before the ID.

```js
// Correct
document.getElementById("main-container");

// Incorrect
document.getElementById("#main-container");
```

**When to use:** When you need to select an element using its unique ID.

### B. `getElementsByTagName()`

**Syntax:**

```js
document.getElementsByTagName("tagName");
```

**What it does:** Selects all elements having the specified tag name.

**Returns:** A live `HTMLCollection`.

Example:

```js
const allParagraphs =
    document.getElementsByTagName("p");

console.log(allParagraphs.length); // 3
```

Access individual elements:

```js
console.log(allParagraphs[0]);
console.log(allParagraphs[1]);
console.log(allParagraphs[2]);
```

Loop through the collection:

```js
for (let i = 0; i < allParagraphs.length; i++) {
    allParagraphs[i].style.fontStyle = "italic";
}
```

#### What does Live HTMLCollection mean?

A live collection automatically reflects changes made to the DOM.

Example:

```js
const paragraphs =
    document.getElementsByTagName("p");

console.log(paragraphs.length); // 3

const newParagraph = document.createElement("p");

newParagraph.textContent = "New Paragraph";

document.body.appendChild(newParagraph);

console.log(paragraphs.length); // 4
```

Notice that we did not select the paragraphs again.

The collection automatically updated because it is live.

### C. `getElementsByClassName()`

**Syntax:**

```js
document.getElementsByClassName("className");
```

**What it does:** Selects all elements having the specified class name or class names.

**Returns:** A live `HTMLCollection`.

Example:

```js
const allItems =
    document.getElementsByClassName("item");

console.log(allItems.length); // 3
```

Access elements:

```js
console.log(allItems[0]);
console.log(allItems[1]);
console.log(allItems[2]);
```

Selecting elements with multiple classes:

```js
const footerContainer =
    document.getElementsByClassName("container footer");

console.log(footerContainer[0]);
```

**Important:** When passing multiple class names, separate them using spaces.

```js
document.getElementsByClassName("item special");
```

This selects elements having both classes.

---

## 2. Modern Selection Methods – Query Selectors

The modern selection methods allow us to use CSS selector syntax directly inside JavaScript.

They are extremely flexible and are commonly used in modern frontend development.

### A. `querySelector()`

**Syntax:**

```js
document.querySelector("cssSelector");
```

**What it does:** Selects the first element matching the given CSS selector.

**Returns:**
- A single element object.
- `null` if no match is found.

Examples:

```js
// Select using ID
const main = document.querySelector("#main-container");

// Select using class
const container = document.querySelector(".container");

// Select using tag
const paragraph = document.querySelector("p");

// Select an element having both classes
const specialItem = document.querySelector(".item.special");

// Select an input using its name attribute
const usernameInput =
    document.querySelector('input[name="username"]');
```

**Important:** If multiple elements match the selector, `querySelector()` returns only the first matching element.

Example:

```js
const container = document.querySelector(".container");

console.log(container);
```

This selects the first `.container`, which is `main-container`, not the footer.

### B. `querySelectorAll()`

**Syntax:**

```js
document.querySelectorAll("cssSelector");
```

**What it does:** Selects all elements matching the given CSS selector.

**Returns:** A static `NodeList`.

Example:

```js
const allContainers =
    document.querySelectorAll(".container");

console.log(allContainers.length); // 2
```

Select all list items inside a particular list:

```js
const listItems =
    document.querySelectorAll("#item-list li");

console.log(listItems.length); // 3
```

Loop through the elements:

```js
listItems.forEach((item) => {
    item.style.fontWeight = "bold";
});
```

#### What does Static NodeList mean?

A static collection does not automatically update when the DOM changes.

Example:

```js
const paragraphs =
    document.querySelectorAll("p");

console.log(paragraphs.length); // 3

const newParagraph = document.createElement("p");

newParagraph.textContent = "New Paragraph";

document.body.appendChild(newParagraph);

console.log(paragraphs.length); // Still 3
```

Even though a new paragraph was added, the previously selected NodeList remains unchanged.

To get the updated collection, you must execute `querySelectorAll()` again.

---

## 3. Other Selection Methods

### A. `getElementsByName()`

**What it does:** Selects elements having the specified `name` attribute.

**Returns:** A `NodeList`.

Example:

```js
const usernameInputs =
    document.getElementsByName("username");

console.log(usernameInputs);
```

This method is particularly useful when working with form controls.

### B. Traversing the DOM

DOM traversal means navigating through the DOM tree using the relationships between elements.

Once you select an element, you can access its parent, children and siblings.

Example:

```js
const itemList = document.getElementById("item-list");
```

#### Parent Selection

```js
const parent = itemList.parentElement;

console.log(parent);
```

Returns the parent element, which is `main-container`.

#### Children Selection

```js
const children = itemList.children;

console.log(children);
```

Returns an `HTMLCollection` containing the three `<li>` elements.

#### First and Last Child Elements

```js
const first = itemList.firstElementChild;

const last = itemList.lastElementChild;

console.log(first);
console.log(last);
```

#### Next and Previous Siblings

```js
const specialItem = document.querySelector(".special");

const nextItem = specialItem.nextElementSibling;

const previousItem = specialItem.previousElementSibling;

console.log(nextItem);
console.log(previousItem);
```

Remember:

- `nextElementSibling` accesses the next element sibling.
- `previousElementSibling` accesses the previous element sibling.

### Important: Element Properties vs Node Properties

There is a difference between:

- `children` and `childNodes`
- `firstElementChild` and `firstChild`
- `nextElementSibling` and `nextSibling`

The properties containing `Element` work specifically with HTML elements.

The other properties can also return text nodes and comment nodes.

For example:

```html
<div id="box">
    Hello
    <p>Welcome</p>
</div>
```

```js
const box = document.getElementById("box");

console.log(box.children);
console.log(box.childNodes);
```

- `children` contains only the `<p>` element.
- `childNodes` also contains text nodes, including whitespace between the tags.

---

## 4. Comparison: Which Selection Method Should You Use?

| Requirement | Recommended Method | Return Type |
|---|---|---|
| Select one element using ID | `getElementById()` | Element or `null` |
| Select first matching CSS selector | `querySelector()` | Element or `null` |
| Select all matching CSS selectors | `querySelectorAll()` | Static NodeList |
| Select all elements by tag | `getElementsByTagName()` | Live HTMLCollection |
| Select all elements by class | `getElementsByClassName()` | Live HTMLCollection |
| Select elements by name | `getElementsByName()` | NodeList |

**My recommendation:**

- Use `getElementById()` for simple ID-based selection.
- Use `querySelector()` when selecting one element with CSS selector syntax.
- Use `querySelectorAll()` when selecting multiple elements.

---

# Part 4: Manipulating HTML Elements

Selecting an element is only the first step.

After selecting an element, we can interact with it through its properties and methods.

We can:

1. Change its text.
2. Change its HTML content.
3. Modify its attributes.
4. Add or remove CSS classes.
5. Change its inline styles.

Let's understand each operation.

## Sample HTML

We will use this HTML throughout the section.

```html
<div id="product-card" class="card featured">

    <h2 id="product-name">
        Smart Headphones
        <!-- This is a comment -->
        <span style="display: none;">SALE</span>
    </h2>

    <p id="description">
        These headphones have
        <strong>noise-cancelling</strong> features.
    </p>

</div>
```

---

## 1. Properties for Manipulating Content

JavaScript provides three important properties for accessing and modifying content:

- `textContent`
- `innerHTML`
- `innerText`

Although they appear similar, their behavior is different.

### A. `textContent` – Working with Plain Text

**First Thought:** Give me the text content without HTML tags.

`textContent` gets or sets the text content of an element and its descendants.

It does not interpret HTML tags.

#### Reading Content

```js
const description = document.getElementById("description");

console.log(description.textContent);
```

Output:

```text
These headphones have noise-cancelling features.
```

Notice that the `<strong>` tags are not included.

Another example:

```js
const productName = document.getElementById("product-name");

console.log(productName.textContent);
```

It includes the text `SALE` even though the span is hidden using CSS.

**Why?**

Because `textContent` reads text from the DOM tree, not just text visible on the screen.

It also ignores comment contents.

#### Writing Content

```js
const description = document.getElementById("description");

description.textContent =
    "These headphones have excellent sound quality.";
```

The paragraph's text will be replaced.

#### Important Security Advantage

Consider:

```js
const description = document.getElementById("description");

description.textContent =
    "<a href='#'>Click Here</a>";
```

The browser displays:

```text
<a href='#'>Click Here</a>
```

It does not create an actual anchor element.

This is because `textContent` treats the input as plain text.

**Best Use Cases:**

- Displaying text.
- Updating headings.
- Changing paragraph content.
- Safely displaying user-provided text.

**Remember:** `textContent` should generally be your default choice when working with plain text.

### B. `innerHTML` – Working with HTML Content

**First Thought:** Give me everything inside the element, including HTML tags.

`innerHTML` gets or sets the HTML markup contained inside an element.

#### Reading Content

```js
const description = document.getElementById("description");

console.log(description.innerHTML);
```

Output:

```html
These headphones have <strong>noise-cancelling</strong> features.
```

Unlike `textContent`, `innerHTML` preserves the HTML markup in its returned string.

#### Writing Content

```js
const description = document.getElementById("description");

description.innerHTML =
    "Updated features: <strong>Active Noise Cancelling</strong> and <em>Bluetooth 5.0</em>.";
```

The browser parses the string and creates the corresponding HTML elements.

The output will contain:

- Normal text.
- Bold text.
- Italic text.

#### Security Risk – Cross-Site Scripting (XSS)

One of the biggest risks of `innerHTML` is using untrusted user input.

Consider:

```js
const userInput =
    `<img src="invalid-image" onerror="alert('Hacked!')">`;

const description = document.getElementById("description");

// Dangerous!
description.innerHTML = userInput;
```

The browser can process the injected HTML and its event handler, potentially executing unwanted JavaScript.

This is an example of a Cross-Site Scripting vulnerability.

**Important:** Never insert untrusted user input directly into `innerHTML`.

If you need to display user input as text, prefer `textContent`.

**Best Use Cases:**

- Creating HTML from trusted, developer-controlled markup.
- Reading existing HTML markup.
- Updating an element with multiple HTML elements when appropriate.

### C. `innerText` – Working with Rendered Text

**First Thought:** Give me the text as it appears to the user.

`innerText` represents the rendered text content of an element.

Unlike `textContent`, it considers CSS and the visual presentation of the element.

#### Reading Content

```js
const productName = document.getElementById("product-name");

console.log(productName.innerText);
```

Suppose CSS contains:

```css
#product-name {
    text-transform: uppercase;
}
```

The rendered text may be:

```text
SMART HEADPHONES
```

The hidden `SALE` text will generally not be included because its element is hidden.

#### Writing Content

```js
const productName = document.getElementById("product-name");

productName.innerText = "Wireless Headphones";
```

This replaces the existing content with text.

#### Performance Consideration

Reading `innerText` can require the browser to calculate layout and styles to determine what is rendered.

Therefore, it may be more expensive than reading `textContent`.

**Best Use Case:** When you specifically need the text as rendered to the user.

### Comparison: `textContent` vs `innerHTML` vs `innerText`

| Feature | `textContent` | `innerHTML` | `innerText` |
|---|---|---|---|
| Returns text | Yes | Includes markup in string | Yes |
| Includes HTML tags | No | Yes | No |
| Considers CSS visibility | No | No | Yes |
| Can create HTML elements when assigned | No | Yes | No |
| Safe for displaying untrusted text | Yes | Not by default | Yes |
| Can trigger layout calculation when read | Generally no | Generally no | Yes, potentially |

**Quick Revision:**

- Need plain text? Use `textContent`.
- Need to read or create HTML markup? Use `innerHTML` carefully.
- Need rendered text? Use `innerText`.

---

## 2. Properties for Manipulating Attributes

HTML elements have attributes that provide additional information about them.

Example:

```html
<div id="product-card" class="card featured">
    <h2>Smart Headphones</h2>
</div>
```

Here:

- `id` is an attribute.
- `class` is an attribute.

JavaScript provides several ways to access and modify these attributes.

### A. `.id`

The `id` property gets or changes the ID of an element.

```js
const card = document.getElementById("product-card");

console.log(card.id);

// Change ID
card.id = "new-product-card";
```

The element's ID is now `new-product-card`.

### B. `.className`

The `className` property gets or sets the entire class attribute as a string.

```js
const card = document.getElementById("product-card");

console.log(card.className);
```

Output:

```text
card featured
```

Now consider:

```js
card.className = "card-dark-mode";
```

This replaces all existing classes.

The previous classes `card` and `featured` are removed.

**Problem:** What if we only want to add or remove one class without affecting the others?

That is where `classList` becomes useful.

### C. `.classList` – Managing CSS Classes

`classList` provides a collection of methods to manage an element's CSS classes.

It is generally the preferred way to manipulate classes.

#### 1. `classList.add()`

Adds one or more classes.

```js
const card = document.getElementById("product-card");

card.classList.add("in-cart");

card.classList.add("active", "highlight");
```

Existing classes remain unchanged.

#### 2. `classList.remove()`

Removes one or more classes.

```js
card.classList.remove("featured");

card.classList.remove("active", "highlight");
```

#### 3. `classList.toggle()`

Adds a class if it does not exist.

Removes the class if it already exists.

```js
card.classList.toggle("selected");
```

Calling it again will remove `selected`.

You can also use a second argument to force the state:

```js
card.classList.toggle("selected", true);

card.classList.toggle("selected", false);
```

#### 4. `classList.contains()`

Checks whether an element contains a particular class.

Returns `true` or `false`.

```js
if (card.classList.contains("in-cart")) {
    console.log("This product is in the cart.");
}
```

#### 5. `classList.replace()`

Replaces an existing class with another class.

```js
card.classList.replace("featured", "popular");
```

**Summary:**

| Method | Purpose |
|---|---|
| `add()` | Adds a class |
| `remove()` | Removes a class |
| `toggle()` | Adds or removes a class |
| `contains()` | Checks whether a class exists |
| `replace()` | Replaces one class with another |

### D. `getAttribute()` and `setAttribute()`

These methods allow us to work with HTML attributes.

#### `getAttribute()`

Reads the value of an attribute.

```js
const card = document.getElementById("product-card");

console.log(card.getAttribute("id"));
console.log(card.getAttribute("class"));
```

#### `setAttribute()`

Creates or updates an attribute.

```js
card.setAttribute("data-product-id", "xyz-123");
```

Now the HTML contains:

```html
<div id="product-card"
     class="card featured"
     data-product-id="xyz-123">
</div>
```

#### `removeAttribute()`

Removes an attribute.

```js
card.removeAttribute("class");
```

#### `hasAttribute()`

Checks whether an attribute exists.

```js
console.log(card.hasAttribute("id")); // true

console.log(card.hasAttribute("hidden")); // false
```

**Important:** `getAttribute()` returns `null` if the specified attribute does not exist.

#### Quick Comparison

| Property/Method | Purpose |
|---|---|
| `.id` | Read or modify ID |
| `.className` | Read or replace all classes |
| `.classList` | Manage individual classes |
| `getAttribute()` | Read an attribute |
| `setAttribute()` | Create or update an attribute |
| `removeAttribute()` | Remove an attribute |
| `hasAttribute()` | Check whether an attribute exists |

---

## 3. The `.style` Property – Manipulating CSS with JavaScript

**First Thought:** Give me direct control over an element's inline CSS styles.

The `style` property allows JavaScript to read and modify the inline styles of an HTML element.

Example:

```js
const title = document.querySelector(".title");

title.style.color = "blue";

title.style.backgroundColor = "#f0f0f0";

title.style.fontSize = "24px";

title.style.padding = "10px";
```

The browser applies these styles directly to the element.

### Important Concept: camelCase

CSS property names commonly use hyphens.

JavaScript style properties generally use camelCase.

| CSS Property | JavaScript Property |
|---|---|
| `background-color` | `backgroundColor` |
| `font-size` | `fontSize` |
| `border-radius` | `borderRadius` |
| `z-index` | `zIndex` |
| `margin-top` | `marginTop` |
| `text-align` | `textAlign` |

### Important: `.style` Only Reads Inline Styles

Consider this CSS:

```css
.title {
    color: blue;
    font-size: 30px;
}
```

Now:

```js
const title = document.querySelector(".title");

console.log(title.style.color);
```

It may return an empty string because the color was defined in an external stylesheet, not through the inline `style` attribute.

To get the actual computed style, use:

```js
const computedStyles = window.getComputedStyle(title);

console.log(computedStyles.color);

console.log(computedStyles.fontSize);
```

`getComputedStyle()` returns the resolved styles currently applied to the element, including styles originating from stylesheets and the cascade.

### Best Practice: Use CSS Classes Instead of Excessive Inline Styling

Instead of writing:

```js
title.style.color = "blue";
title.style.fontSize = "30px";
title.style.backgroundColor = "yellow";
```

Define a CSS class:

```css
.highlight {
    color: blue;
    font-size: 30px;
    background-color: yellow;
}
```

Then use JavaScript:

```js
title.classList.add("highlight");
```

**Why is this better?**

- Keeps CSS and JavaScript responsibilities separate.
- Makes code easier to maintain.
- Allows multiple elements to reuse the same styling.
- Makes it easier to change the design later.

---

# Part 5: Important Concepts to Remember

## 1. DOM Selection Return Types

| Method | Return Type | Live or Static? |
|---|---|---|
| `getElementById()` | Element or `null` | Not a collection |
| `getElementsByTagName()` | HTMLCollection | Live |
| `getElementsByClassName()` | HTMLCollection | Live |
| `getElementsByName()` | NodeList | Live |
| `querySelector()` | Element or `null` | Not a collection |
| `querySelectorAll()` | NodeList | Static |

## 2. Common Mistakes

**Mistake 1: Using the wrong selector syntax**

```js
// Correct
document.getElementById("title");

// Incorrect
document.getElementById("#title");
```

**Mistake 2: Assuming `querySelector()` selects all matching elements**

```js
// Only the first matching element
document.querySelector(".item");

// All matching elements
document.querySelectorAll(".item");
```

**Mistake 3: Trying to use array methods on an HTMLCollection**

```js
const items = document.getElementsByClassName("item");

// HTMLCollection does not provide forEach() directly.
```

One solution:

```js
Array.from(items).forEach(item => {
    console.log(item);
});
```

**Mistake 4: Overwriting every class accidentally**

```js
// Replaces all existing classes
element.className = "active";

// Adds only one class
element.classList.add("active");
```

**Mistake 5: Using `innerHTML` with untrusted input**

```js
// Prefer this for user-provided text
element.textContent = userInput;
```

**Mistake 6: Expecting `.style` to read external CSS**

```js
// Inline styles only
element.style.color;

// Actual computed style
getComputedStyle(element).color;
```

---

# Part 6: Practical Example – Putting Everything Together

Let's create a small interactive product card.

### HTML

```html
<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>DOM Practice</title>

    <style>
        .card {
            width: 250px;
            padding: 20px;
            border: 1px solid gray;
            border-radius: 10px;
        }

        .highlight {
            background-color: lightyellow;
            border: 2px solid orange;
        }

        .hidden {
            display: none;
        }
    </style>
</head>

<body>

    <div id="product-card" class="card">

        <h2 id="product-name">Smart Headphones</h2>

        <p id="description">
            High-quality wireless headphones.
        </p>

        <button id="change-btn">Change Product</button>

        <button id="highlight-btn">Highlight Card</button>

        <button id="hide-btn">Hide Description</button>

    </div>

    <script src="script.js"></script>

</body>
</html>
```

### JavaScript

```js
const productName = document.getElementById("product-name");

const description = document.getElementById("description");

const card = document.getElementById("product-card");

const changeBtn = document.getElementById("change-btn");

const highlightBtn = document.getElementById("highlight-btn");

const hideBtn = document.getElementById("hide-btn");

// Change heading and paragraph text
changeBtn.addEventListener("click", () => {

    productName.textContent = "Gaming Headphones";

    description.textContent =
        "Premium headphones designed for gaming.";

});

// Highlight the product card
highlightBtn.addEventListener("click", () => {

    card.classList.toggle("highlight");

});

// Hide or show the description
hideBtn.addEventListener("click", () => {

    description.classList.toggle("hidden");

});
```

### What Did We Learn?

This small project combines several DOM concepts:

| Concept | Where We Used It |
|---|---|
| `getElementById()` | Selecting elements |
| `textContent` | Updating text |
| `classList.toggle()` | Adding/removing CSS classes |
| `addEventListener()` | Responding to clicks |
| `classList` | Managing element appearance |

---

# Part 7: Test Your Understanding

Try answering these questions without looking at the notes.

### Conceptual Questions

1. What is the DOM, and why does JavaScript need it?
2. What is the difference between HTML and the DOM?
3. What is the difference between a node and an element?
4. Explain the relationship between `window` and `document`.
5. What is the difference between `children` and `childNodes`?
6. Why does `querySelector()` return only one element?
7. What is the difference between a live HTMLCollection and a static NodeList?
8. Why is `textContent` generally safer than `innerHTML`?
9. What is the difference between `innerText` and `textContent`?
10. Why is `classList` preferred over `className` for managing individual classes?
11. What is the purpose of `getComputedStyle()`?
12. Why should we avoid excessive inline style manipulation?

### Predict the Output

**Question 1**

```html
<p class="message">Hello World</p>
<p class="message">Welcome</p>
```

```js
const result = document.querySelector(".message");

console.log(result.textContent);
```

What will be printed?

**Question 2**

```html
<div id="container">
    <p>One</p>
    <p>Two</p>
</div>
```

```js
const container = document.getElementById("container");

console.log(container.children.length);

console.log(container.childNodes.length);
```

What are the two outputs?

**Question 3**

```js
const element = document.createElement("p");

element.textContent = "<strong>Hello</strong>";

console.log(element.innerHTML);
```

What will be printed?

**Question 4**

```js
const box = document.createElement("div");

box.classList.add("active");

box.classList.toggle("active");

console.log(box.classList.contains("active"));
```

What is the output?

### Practical Assignments

1. Create an HTML page with five paragraphs. Use JavaScript to change all their text colors to blue.
2. Create a heading and a button. Change the heading text whenever the button is clicked.
3. Create a product card and use `classList` to toggle a dark-mode class.
4. Create three list items dynamically using JavaScript.
5. Select all elements having a particular class and change their background color.
6. Create a button that hides and shows a paragraph.
7. Create a form and display the entered username on the webpage using `textContent`.

---

## Final Revision – The DOM in One Page

```text
HTML
 │
 ▼
Browser parses HTML
 │
 ▼
DOM Tree
 │
 ▼
JavaScript accesses DOM through document
 │
 ├── Select Elements
 │   ├── getElementById()
 │   ├── querySelector()
 │   └── querySelectorAll()
 │
 ├── Traverse Elements
 │   ├── parentElement
 │   ├── children
 │   ├── firstElementChild
 │   └── nextElementSibling
 │
 ├── Manipulate Content
 │   ├── textContent
 │   ├── innerHTML
 │   └── innerText
 │
 ├── Manipulate Attributes
 │   ├── getAttribute()
 │   ├── setAttribute()
 │   └── removeAttribute()
 │
 ├── Manipulate Classes
 │   ├── add()
 │   ├── remove()
 │   ├── toggle()
 │   └── contains()
 │
 └── Manipulate Styles
     ├── element.style
     └── getComputedStyle()
```

**The most important takeaway:**

The DOM transforms an HTML document into a structured, programmable representation that JavaScript can access and manipulate. Once you understand how to select elements, traverse the DOM and modify their properties, you have the foundation required to build interactive webpages.