# CSS Specificity, Priority & Cascading Rules

## 1. Inline, Internal and External CSS

CSS can be applied to an HTML document in three different ways:

1. **Inline CSS:** CSS is written directly inside an HTML element using the `style` attribute.
2. **Internal CSS:** CSS is written inside the `<style>` tag in the HTML document.
3. **External CSS:** CSS is written in a separate `.css` file and linked using the `<link>` tag.

### Important Concept: CSS Priority

- Inline CSS generally has higher priority than normal internal and external author stylesheets.
- Internal and external CSS do not have a fixed priority over each other.
- Their priority depends on CSS specificity and source order.

**Remember:** Internal CSS is NOT automatically more powerful than External CSS.

---

## 2. Myth: Inline > Internal > External

This is a common misconception.

The actual rule is:

**Specificity determines which CSS declaration wins. If specificity is equal, source order becomes important.**

### Understanding Source Order

When two CSS rules have:
- The same importance.
- The same origin.
- The same specificity.

The rule appearing later in the CSS cascade wins.

### Case 1: Internal CSS Comes After External CSS

**HTML:**
```html
<link rel="stylesheet" href="./style.css">

<style>
    h1 {
        background-color: orange;
    }
</style>
```

**External CSS (style.css):**
```css
h1 {
    background-color: aqua;
}
```

**Output:** Orange

**Reason:** Both selectors have equal specificity. Internal CSS appears later, so its declaration overrides the external CSS declaration.

### Case 2: External CSS Comes After Internal CSS

**HTML:**
```html
<style>
    h1 {
        background-color: orange;
    }
</style>

<link rel="stylesheet" href="./style.css">
```

**External CSS (style.css):**
```css
h1 {
    background-color: aqua;
}
```

**Output:** Aqua

**Reason:** Both selectors have equal specificity. External CSS is loaded later, so its declaration wins.

**Key Takeaway:** Source order matters when competing declarations have equal priority.

---

## 3. Specificity: ID vs Class vs Element

When multiple CSS selectors target the same HTML element, CSS specificity helps determine which declaration wins.

### Specificity Hierarchy

| Selector | Specificity |
|---|---:|
| Inline style | 1-0-0-0 |
| ID selector (`#id`) | 0-1-0-0 |
| Class selector (`.class`) | 0-0-1-0 |
| Element selector (`h1`) | 0-0-0-1 |
| Universal selector (`*`) | 0-0-0-0 |

*Note: These are illustrative specificity weights, not numbers that should be added together as ordinary decimal values.*

### Example:

```html
<h1 id="heading" class="title">
    Hello World
</h1>
```

```css
h1 {
    color: red;
}

.title {
    color: blue;
}

#heading {
    color: green;
}
```

**Output:** Green

**Reason:**
- `h1` targets the element.
- `.title` targets the class.
- `#heading` targets the ID.

The ID selector has higher specificity than the class and element selectors.

**Conclusion:**

`ID > Class > Element`

---

## 4. Source Order: What Happens When Specificity Is Equal?

If two CSS selectors have equal specificity, the declaration appearing later in the cascade wins.

### Example:

```css
h1 {
    background-color: orange;
}

h1 {
    background-color: aqua;
}
```

**Output:** Aqua

**Reason:** Both selectors have the same specificity. The second declaration appears later, so it overrides the first one.

### Important Rule

Source order is considered when competing declarations have equal precedence and specificity.

---

## 5. The `!important` Keyword

The `!important` keyword increases the priority of a CSS declaration within its cascade origin and importance level.

### Syntax:

```css
h1 {
    color: red !important;
}
```

### Example:

```html
<h1 id="heading" style="color: blue;">
    Hello World
</h1>
```

```css
#heading {
    color: green !important;
}
```

**Output:** Green

**Reason:** The author stylesheet declaration marked `!important` overrides the normal inline style.

### Important Points

- `!important` overrides normal declarations, even those with higher specificity.
- If multiple competing declarations are marked `!important`, specificity and source order can still matter.
- Avoid unnecessary use of `!important` because it makes CSS difficult to maintain.

---

## 6. Overall CSS Priority (Simplified)

For normal author CSS declarations, the general specificity order is:

1. Inline style
2. ID selector
3. Class, attribute and pseudo-class selectors
4. Element and pseudo-element selectors
5. Universal selector

**Important:** This is a simplified specificity hierarchy, not the complete CSS cascade.

The actual cascade considers:

1. Origin and importance.
2. Cascade layers.
3. Specificity.
4. Scoping proximity (when applicable).
5. Source order.

Also, `!important` declarations are considered separately from normal declarations.

---

## 7. Important Discussion: ID vs Element Selector

Consider the following example.

### HTML:
```html
<link rel="stylesheet" href="./style.css">

<style>
    h1 {
        background-color: orange;
    }
</style>

<h1 id="first">Hello World</h1>
```

### External CSS (style.css):
```css
#first {
    background-color: pink;
}
```

**Output:** Pink

### Explanation:

Both CSS rules target the same HTML element.

- Internal CSS targets the element using the `h1` selector.
- External CSS targets the same element using the `#first` ID selector.

Now, we compare their specificity:

| Selector | Specificity |
|---|---:|
| `h1` | 0-0-0-1 |
| `#first` | 0-1-0-0 |

Since the ID selector has higher specificity, the background color becomes pink.

**Key Takeaway:** Specificity takes precedence over source order when the competing declarations have different specificity but otherwise equal cascade precedence.

---

## 8. Quick Revision Table

| Situation | Winning Rule |
|---|---|
| ID vs Class | ID |
| Class vs Element | Class |
| ID vs Element | ID |
| Inline vs ID (normal declarations) | Inline |
| Same specificity | Later declaration |
| Normal inline vs author `!important` | Author `!important` |
| Internal vs External (same specificity) | Later declaration |

---

## 9. Important Things to Remember

1. CSS priority is not simply Inline > Internal > External.
2. Specificity determines which selector wins when cascade precedence is otherwise equal.
3. ID selectors have higher specificity than class selectors.
4. Class selectors have higher specificity than element selectors.
5. Source order matters when competing declarations have equal specificity and precedence.
6. `!important` changes the importance level of a declaration.
7. Internal and external CSS can override each other depending on specificity and source order.

**Golden Rule:**

> First check importance and cascade precedence, then specificity, and finally source order.