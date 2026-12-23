
# CSS — Day 01 Notes

> Topics: CSS Introduction, Ways to Apply CSS, Selectors, Specificity, Color Formats, Fonts, and CSS Units.

## 1. What is CSS?

**CSS (Cascading Style Sheets)** is a stylesheet language used to describe how HTML elements should look and how they should be presented on a webpage.

HTML provides the structure and meaning of content, while CSS controls its visual presentation.

CSS is used to control:
- Text color, font, size, and alignment
- Backgrounds and borders
- Spacing and dimensions
- Layout and responsive presentation

### Basic CSS Syntax

```css
selector {
    property: value;
}
```

Example:

```css
h1 {
    color: darkblue;
    font-size: 36px;
}
```

- `h1` is the selector.
- `color` and `font-size` are properties.
- `darkblue` and `36px` are values.
- The complete property-value pair is called a declaration.

## 2. Three Ways to Apply CSS

### 2.1 Inline CSS

CSS is written directly inside an HTML element using the `style` attribute.

```html
<h1 style="background-color: aqua; color: black;">
    Gym Website
</h1>
```

**Hinglish:** Style directly HTML tag ke andar likhte hain. Isliye ye sirf us particular element par apply hota hai.

**Advantages:**
- Quick for small, one-time styling.
- Useful for testing a property.

**Disadvantages:**
- Difficult to maintain across many elements.
- Mixes presentation with HTML structure.
- Reusing the same style becomes inconvenient.

### 2.2 Internal CSS

CSS is written inside a `<style>` element, usually in the HTML document's `<head>`.

```html
<head>
    <style>
        h1 {
            background-color: blue;
        }

        h2 {
            background-color: antiquewhite;
        }
    </style>
</head>
```

**Hinglish:** CSS same HTML file mein hoti hai, lekin alag `<style>` block mein. Ye us HTML page ke liye useful hai.

### 2.3 External CSS

CSS is written in a separate `.css` file and connected using the HTML `<link>` element.

**HTML (index.html):**

```html
<head>
    <link rel="stylesheet" href="./style.css">
</head>
```

**CSS (style.css):**

```css
h1 {
    background-color: pink;
}

h2 {
    background-color: aquamarine;
}
```

**Hinglish:** Styling alag file mein rakhte hain. Multiple HTML pages same CSS file use kar sakte hain, isliye maintenance easy hoti hai.

### Comparison

| Feature | Inline | Internal | External |
|---|---|---|---|
| Where written? | `style` attribute | `<style>` element | `.css` file |
| Scope | Particular element | One HTML document | Any linked HTML document |
| Reusability | Low | Limited to that page | High |
| Maintenance | Difficult at scale | Moderate | Easier for larger projects |

**Practical recommendation:** Prefer external CSS for normal projects.

> Important: CSS priority is not simply Inline > Internal > External. The browser considers origin, importance, cascade layers, specificity, scoping proximity, and source order. Inline styles generally outrank normal selector-based author rules, but `!important` and other cascade factors can change the result.

## 3. CSS Selectors

A **selector** identifies the HTML elements to which a CSS rule applies.

### 3.1 Universal Selector (`*`)

Selects every element.

```css
* {
    margin: 0;
    padding: 0;
}
```

Commonly used for a simple CSS reset.

### 3.2 Element Selector

Selects elements by their tag name.

```css
p {
    color: green;
}

h1 {
    text-align: center;
}
```

### 3.3 ID Selector (`#`)

Selects an element whose `id` matches the given name.

```html
<h1 id="main-title">CSS Notes</h1>
```

```css
#main-title {
    color: darkblue;
}
```

An ID should be unique within an HTML document.

### 3.4 Class Selector (`.`)

Selects all elements containing the specified class.

```html
<p class="highlight">Important paragraph</p>
<h2 class="highlight">Important heading</h2>
```

```css
.highlight {
    background-color: yellow;
}
```

A class can be reused on multiple elements, and one element can have multiple classes.

### 3.5 Grouping Selector (`,`)

Applies the same declarations to multiple selectors.

```css
h1, h2, p {
    font-family: Arial, sans-serif;
}
```

### 3.6 Descendant Selector (Space)

Selects matching elements located anywhere inside another element.

```css
.container p {
    color: green;
}
```

This selects every `<p>` inside `.container`, including nested paragraphs.

### 3.7 Child Selector (`>`)

Selects only direct children.

```css
.container > p {
    font-weight: bold;
}
```

A paragraph nested inside another element will not match this selector.

### 3.8 Adjacent Sibling Selector (`+`)

Selects the element immediately following another element and sharing the same parent.

```css
h2 + p {
    color: red;
}
```

Only the first matching `<p>` immediately after an `<h2>` is selected.

### 3.9 General Sibling Selector (`~`)

Selects all matching following siblings that share the same parent.

```css
h2 ~ h3 {
    color: purple;
}
```

It can match multiple `<h3>` elements after the `<h2>`.

### 3.10 Attribute Selector

Selects elements based on an attribute or its value.

```css
input[type="text"] {
    border: 2px solid blue;
}
```

Other examples:

```css
[disabled] {
    opacity: 0.5;
}

a[target="_blank"] {
    color: teal;
}
```

### 3.11 Pseudo-Classes (`:`)

A pseudo-class selects an element in a particular state or position.

```css
button:hover {
    background-color: darkblue;
    color: white;
}

input:focus {
    outline: 3px solid orange;
}

li:first-child {
    color: red;
}

li:last-child {
    color: blue;
}
```

Important pseudo-classes:

- `:hover` — when the pointer is over an element.
- `:focus` — when an element has keyboard/input focus.
- `:first-child` — when the element is the first child of its parent.
- `:last-child` — when the element is the last child of its parent.

### 3.12 Pseudo-Elements (`::`)

A pseudo-element styles a specific part of an element or creates a generated part.

```css
.description::first-letter {
    font-size: 30px;
    color: red;
}

.description::after {
    content: " — End of Description";
    color: gray;
}
```

Important pseudo-elements:

- `::first-letter` — styles the first letter.
- `::after` — creates generated content after the element's content.
- `::before` — creates generated content before the element's content.

### 3.13 Multiple Classes on One Element

An element can have more than one class.

```html
<div class="box special">Special box</div>
```

```css
.box {
    padding: 15px;
}

.box.special {
    background-color: lightblue;
    border: 2px solid blue;
}
```

`.box.special` selects an element having both classes.

`.box .special` selects an element with class `special` that is a descendant of an element with class `box`.

## 4. CSS Specificity

Specificity determines which selector wins when multiple CSS rules target the same element and property, assuming higher-level cascade factors are tied.

A useful specificity notation is:

**(IDs, Classes/Attributes/Pseudo-classes, Elements/Pseudo-elements)**

| Selector | Specificity |
|---|---|
| `p` | (0, 0, 1) |
| `.note` | (0, 1, 0) |
| `#intro` | (1, 0, 0) |
| `div.note` | (0, 1, 1) |
| `#intro p.note` | (1, 1, 1) |
| `*` | (0, 0, 0) |

Example:

```css
p {
    color: green;
}

.note {
    color: blue;
}

#intro {
    color: red;
}
```

```html
<p id="intro" class="note">Hello CSS</p>
```

**Output:** The text will be red because the ID selector has greater specificity than the class and element selectors.

**Hinglish:** Specificity ko selector ki priority score samajh sakte ho. Lekin specificity tab compare hoti hai jab cascade ke higher-level factors resolve ho chuke hon.

## 5. CSS Color Formats

The `color` property changes text color, while `background-color` changes the element's background.

### 5.1 Named Colors

Uses predefined CSS color names.

```css
.box {
    background-color: red;
    color: white;
}
```

Examples: `red`, `blue`, `tomato`, `darkblue`.

### 5.2 HEX

HEX uses hexadecimal notation, usually `#RRGGBB`.

```css
.box {
    background-color: #3498db;
}
```

- `RR` represents red.
- `GG` represents green.
- `BB` represents blue.
- Each pair ranges from `00` to `FF`.

Shorthand such as `#f00` is equivalent to `#ff0000`.

### 5.3 RGB

RGB represents red, green, and blue channel values.

```css
.box {
    background-color: rgb(46, 204, 113);
}
```

Each channel is commonly expressed from 0 to 255.

### 5.4 RGBA

RGBA adds an alpha channel to RGB.

```css
.box {
    background-color: rgba(231, 76, 60, 0.5);
}
```

Alpha ranges from 0 (fully transparent) to 1 (fully opaque).

Modern CSS also supports:

```css
.box {
    background-color: rgb(231 76 60 / 50%);
}
```

### 5.5 HSL

HSL stands for:

- Hue
- Saturation
- Lightness

```css
.box {
    background-color: hsl(280, 59%, 19%);
}
```

- Hue: Color angle, typically 0–360 degrees.
- Saturation: Intensity of the color, from 0% to 100%.
- Lightness: From 0% (black) to 100% (white).

### 5.6 HSLA

HSLA adds alpha transparency to HSL.

```css
.box {
    background-color: hsla(200, 80%, 50%, 0.2);
}
```

### Quick Comparison

| Format | Example | Main Idea |
|---|---|---|
| Named | `red` | Predefined name |
| HEX | `#3498db` | Hexadecimal RGB |
| RGB | `rgb(46, 204, 113)` | Red, Green, Blue |
| RGBA | `rgba(46, 204, 113, 0.5)` | RGB + Alpha |
| HSL | `hsl(200, 80%, 50%)` | Hue, Saturation, Lightness |
| HSLA | `hsla(200, 80%, 50%, 0.5)` | HSL + Alpha |

## 6. Fonts and Text Styling

### 6.1 `font-family`

Specifies the preferred font and fallback fonts.

```css
body {
    font-family: Arial, Helvetica, sans-serif;
}
```

The browser tries the fonts from left to right.

### 6.2 `font-size`

Controls the size of text.

```css
h1 {
    font-size: 40px;
}
```

It accepts units such as `px`, `em`, and `rem`.

### 6.3 `font-weight`

Controls the thickness of text.

```css
h2 {
    font-weight: 300;
}

strong {
    font-weight: 700;
}
```

Common numeric values range from 100 to 900, depending on the font.

- `normal` is generally 400.
- `bold` is generally 700.

### 6.4 `font-style`

Controls normal or italic text styling.

```css
p {
    font-style: italic;
}
```

### 6.5 `text-align`

Controls horizontal alignment of inline content inside a block container.

```css
h1 {
    text-align: center;
}
```

Common values:

- `left`
- `right`
- `center`
- `justify`

### 6.6 Using a Web Font

A font can be loaded from a font provider and then referenced in CSS.

```html
<link rel="preconnect" href="https://fonts.googleapis.com">
<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>

<link href="https://fonts.googleapis.com/css2?family=Roboto:wght@400;700&display=swap"
      rel="stylesheet">
```

```css
body {
    font-family: "Roboto", Arial, sans-serif;
}
```

## 7. CSS Units

CSS units describe dimensions such as font size, width, height, margin, and padding.

### 7.1 Pixels (`px`)

A CSS pixel is a reference unit, not necessarily one physical screen pixel on every device.

```css
h1 {
    font-size: 32px;
}
```

Useful when a specific fixed dimension is required.

### 7.2 `em`

For `font-size`, `em` is relative to the inherited/computed font size of the parent.

```css
.parent {
    font-size: 20px;
}

.child {
    font-size: 1.5em;
}
```

**Calculation:**

20 × 1.5 = 30px

**Hinglish:** Parent ka font-size 20px hai. Child ka `1.5em` matlab 20 × 1.5 = 30px.

For many other properties, `em` is relative to the element's own computed font size.

### 7.3 `rem`

`rem` is relative to the root element's (`html`) font size.

```css
html {
    font-size: 16px;
}

.heading {
    font-size: 2rem;
}
```

**Calculation:**

16 × 2 = 32px

**Hinglish:** `rem` root HTML ke font-size ko reference karta hai. Nested elements mein `em` ki tarah repeatedly compound nahi hota.

### 7.4 Viewport Units (`vw` and `vh`)

- `1vw` = 1% of viewport width.
- `1vh` = 1% of viewport height.

```css
.hero {
    width: 80vw;
    min-height: 50vh;
}
```

The viewport is the browser's visible area.

### 7.5 Percentage (`%`)

A percentage is relative to a reference value determined by the property.

For `width`, it is generally relative to the containing block's width.

```css
.parent {
    width: 400px;
}

.child {
    width: 50%;
}
```

**Calculation:** 400 × 50 / 100 = 200px.

**Hinglish:** Agar parent ki width 400px hai, child ki `width: 50%` simple case mein 200px hogi. Percentage har CSS property mein same reference use nahi karta.

### Unit Comparison

| Unit | Relative To |
|---|---|
| `px` | CSS reference pixel |
| `em` | Context-dependent font size |
| `rem` | Root (`html`) font size |
| `vw` | 1% of viewport width |
| `vh` | 1% of viewport height |
| `%` | Property-dependent reference |

## 8. Common Mistakes

1. Writing `font-size: 20;` without a unit. Use `20px`, `1.2rem`, etc.
2. Using `#` for a class selector. Use `.className`; `#idName` selects an ID.
3. Confusing `.box.special` with `.box .special`.
4. Confusing `>` and a space. `>` selects direct children; a space selects descendants.
5. Assuming `h2 + p` selects every later paragraph. It selects only the immediately following matching sibling.
6. Assuming alpha transparency on a background makes all child content transparent.
7. Assuming `em`, `rem`, `%`, `vw`, and `vh` all use the same reference.

## 9. Quick Revision

- CSS = Cascading Style Sheets.
- CSS controls the presentation of HTML.
- CSS rule = Selector + Declaration Block.
- Inline CSS = `style` attribute.
- Internal CSS = `<style>` element.
- External CSS = linked `.css` file.
- `*` = Universal selector.
- `#id` = ID selector.
- `.class` = Class selector.
- `A B` = Descendant selector.
- `A > B` = Direct child selector.
- `A + B` = Adjacent sibling selector.
- `A ~ B` = General sibling selector.
- `:hover` = Pseudo-class.
- `::after` = Pseudo-element.
- RGB = Red, Green, Blue.
- HSL = Hue, Saturation, Lightness.
- `em` = Context-relative.
- `rem` = Root-relative.
- `vw` and `vh` = Viewport-relative.

## 10. Practice Questions

### Theory Questions

1. Define CSS. Explain the role of CSS in web development.
2. Differentiate inline, internal, and external CSS.
3. What is a selector? Explain element, class, ID, and universal selectors.
4. Differentiate descendant and child selectors with examples.
5. Differentiate adjacent sibling and general sibling selectors.
6. What is the difference between a pseudo-class and a pseudo-element?
7. Explain HEX, RGB, RGBA, HSL, and HSLA color formats.
8. Differentiate `em` and `rem`.
9. Explain `vw`, `vh`, and percentage units.
10. What is a fallback font and why is it useful?

### Output / Selector Tracing

**Q1. Predict which elements match the selectors.**

```html
<div class="wrap">
    <p>One</p>
    <section>
        <p>Two</p>
    </section>
</div>
```

```css
.wrap > p {
    color: red;
}

.wrap p {
    background: yellow;
}
```

**Answer:**
- Both paragraphs receive a yellow background.
- Only `One` receives red text because it is a direct child of `.wrap`.

**Q2. Predict the output.**

```html
<h2>Heading</h2>
<p>First</p>
<p>Second</p>
<h3>Subheading</h3>
```

```css
h2 + p {
    color: red;
}

h2 ~ p {
    background: yellow;
}

h2 ~ h3 {
    color: purple;
}
```

**Answer:**
- `First` is red because it immediately follows `h2`.
- Both paragraphs receive a yellow background.
- `Subheading` is purple because it is a following sibling of `h2`.

**Q3. Predict the output.**

```html
<div class="box special">A</div>

<div class="box">
    <span class="special">B</span>
</div>
```

```css
.box.special {
    color: blue;
}

.box .special {
    color: red;
}
```

**Answer:**
- `A` is blue because the same element has both classes.
- `B` is red because `.special` is a descendant inside `.box`.
