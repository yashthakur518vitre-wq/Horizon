# Lecture 5: Introduction to CSS Grid
## In-Depth First-Principles Breakdown

---

## Introduction: Why Do We Need CSS Grid?

In our previous lecture, we learned **Flexbox**, which helps us arrange elements in a single direction: either a row or a column.

But real-world websites are not always one-dimensional.

Consider a typical website:

- A header at the top.
- A navigation bar or sidebar.
- A main content section.
- An additional sidebar.
- A footer at the bottom.

These elements need to be aligned both horizontally and vertically.

This is where **CSS Grid** comes into the picture.

**CSS Grid is a two-dimensional CSS layout system that allows us to control rows and columns simultaneously.**

Its primary purpose is to make complex webpage layouts easier to create, maintain, and understand.

### Flexbox vs CSS Grid

| Flexbox | CSS Grid |
|---|---|
| One-dimensional layout system | Two-dimensional layout system |
| Works primarily with a row or column | Works with rows and columns together |
| Best for arranging components | Best for arranging page layouts |
| Content-oriented layout | Layout-oriented system |

**Important:** Flexbox and Grid are not competitors. They complement each other.

A common development approach is:

- CSS Grid for the overall webpage layout.
- Flexbox for arranging elements inside individual sections.

---

# Topic 1: The Problem CSS Grid Solves

### 1.1 First Principle

A webpage often requires two-dimensional alignment.

For example, imagine a dashboard containing 9 cards arranged in 3 rows and 3 columns.

We want:

- Every card in the same column to have consistent horizontal alignment.
- Every card in the same row to have consistent vertical alignment.
- Individual cards to occupy multiple rows or columns when required.

This is a two-dimensional layout problem.

### 1.2 The Problem with Flexbox

Flexbox is designed to arrange items along one primary axis.

For example:

```css
.container {
    display: flex;
    flex-direction: row;
}
```

This arranges items horizontally.

Similarly:

```css
.container {
    display: flex;
    flex-direction: column;
}
```

This arranges items vertically.

But what happens when we need both directions to work together?

### 1.3 The Old Approach: Nesting Flexbox

Before CSS Grid, developers often simulated two-dimensional layouts using nested Flexbox containers.

For example, to create a 3 × 3 layout:

```html
<div class="container">

    <div class="row">
        <div>Item 1</div>
        <div>Item 2</div>
        <div>Item 3</div>
    </div>

    <div class="row">
        <div>Item 4</div>
        <div>Item 5</div>
        <div>Item 6</div>
    </div>

    <div class="row">
        <div>Item 7</div>
        <div>Item 8</div>
        <div>Item 9</div>
    </div>

</div>
```

```css
.container {
    display: flex;
    flex-direction: column;
    gap: 10px;
}

.row {
    display: flex;
    gap: 10px;
}
```

This works, but it introduces additional layout wrappers.

The relationship between the items in different rows is not managed by one common two-dimensional layout system.

### 1.4 The Logical Solution: CSS Grid

CSS Grid solves this problem by allowing a single parent container to control both rows and columns.

```css
.container {
    display: grid;
    grid-template-columns: repeat(3, 1fr);
    gap: 10px;
}
```

```html
<div class="container">
    <div>Item 1</div>
    <div>Item 2</div>
    <div>Item 3</div>
    <div>Item 4</div>
    <div>Item 5</div>
    <div>Item 6</div>
    <div>Item 7</div>
    <div>Item 8</div>
    <div>Item 9</div>
</div>
```

The browser automatically arranges the items into three columns.

**Key takeaway:** CSS Grid allows us to define the layout once on the parent rather than manually creating multiple row containers.

---

# Topic 2: The Vocabulary of CSS Grid

Before learning Grid properties, we need to understand its terminology.

Imagine a simple 2 × 2 grid.

### 2.1 Grid Container

The parent element on which we apply:

```css
display: grid;
```

It becomes the **Grid Container**.

Its direct children become **Grid Items**.

```html
<div class="container">
    <div>Item 1</div>
    <div>Item 2</div>
    <div>Item 3</div>
    <div>Item 4</div>
</div>
```

Here:
- `.container` is the Grid Container.
- The four child `<div>` elements are Grid Items.

### 2.2 Grid Lines

Grid lines are the horizontal and vertical dividing lines that form the grid.

Important points:

- Grid lines are numbered.
- Numbering starts from 1.
- A grid with 2 columns has 3 vertical grid lines.
- A grid with 3 rows has 4 horizontal grid lines.

For example:

A grid with three columns has:

- Column line 1
- Column line 2
- Column line 3
- Column line 4

Grid lines are important because we use their numbers to position elements.

### 2.3 Grid Tracks

A Grid Track is the space between two adjacent grid lines.

There are two types:

- Column Track: Space between two vertical grid lines.
- Row Track: Space between two horizontal grid lines.

In simple words:

**A row or a column is a Grid Track.**

### 2.4 Grid Cell

A Grid Cell is the smallest individual unit of a grid.

It is formed by the intersection of one row track and one column track.

For example, a grid with 3 rows and 3 columns contains 9 cells.

### 2.5 Grid Area

A Grid Area is a rectangular region consisting of one or more grid cells.

An element can occupy:

- One grid cell.
- Multiple columns.
- Multiple rows.
- Multiple rows and columns.

### Quick Comparison

| Term | Meaning |
|---|---|
| Grid Container | Parent element containing the grid |
| Grid Item | Direct child of the grid container |
| Grid Line | Boundary line of a track |
| Grid Track | Space between two grid lines |
| Grid Cell | Intersection of one row and one column |
| Grid Area | Rectangular area consisting of one or more cells |

---

# Topic 3: Defining the Grid Structure

## 3.1 First Principle

Before placing elements on a grid, we need to define the grid structure.

The Grid Container is responsible for defining the rows and columns.

We primarily use two properties:

1. `grid-template-columns`
2. `grid-template-rows`

## 3.2 grid-template-columns

This property defines the number and size of the column tracks.

### Example 1: Fixed Width Columns

```css
.container {
    display: grid;
    grid-template-columns: 200px 200px 200px;
}
```

This creates:

- First column: 200px.
- Second column: 200px.
- Third column: 200px.

### Example 2: Percentage-Based Columns

```css
.container {
    display: grid;
    grid-template-columns: 25% 50% 25%;
}
```

This creates three columns whose widths are proportional to the container's content width.

### Example 3: Using auto

```css
.container {
    display: grid;
    grid-template-columns: 100px auto 100px;
}
```

Here:

- First column has a width of 100px.
- Last column has a width of 100px.
- Middle column is sized automatically according to the available space and its content-sizing constraints.

**Important:** `auto` does not simply mean that the column always takes every remaining pixel. Its size is influenced by content and Grid sizing rules.

## 3.3 grid-template-rows

This property defines the height of the row tracks.

```css
.container {
    display: grid;

    grid-template-rows: 100px 300px 100px;
}
```

This creates three rows:

- First row: 100px.
- Second row: 300px.
- Third row: 100px.

Remember:

- `grid-template-columns` controls columns.
- `grid-template-rows` controls rows.

## 3.4 Understanding the fr Unit

One of the most important features of CSS Grid is the `fr` unit.

`fr` stands for **fractional unit**.

It represents a share of the available space in the grid container after accounting for other track sizes and gutters.

### Example 1: Equal Distribution

```css
.container {
    display: grid;
    grid-template-columns: 1fr 1fr 1fr;
}
```

The available flexible space is divided into three equal shares.

Result: Three equally sized columns.

### Example 2: Unequal Distribution

```css
.container {
    display: grid;
    grid-template-columns: 2fr 1fr;
}
```

The available flexible space is divided into three shares.

- First column gets 2 shares.
- Second column gets 1 share.

Result: The first column receives twice the flexible space of the second column.

### Example 3: Combining px and fr

```css
.container {
    display: grid;
    grid-template-columns: 200px 1fr 2fr;
}
```

Here:

- First column has a fixed width of 200px.
- Remaining flexible space is divided into three shares.
- Second column receives one share.
- Third column receives two shares.

**Important:** `fr` does not always mean a percentage of the entire container. It distributes available flexible space after fixed sizing and gaps are accounted for, subject to minimum-size constraints.

## 3.5 repeat() Function

Imagine creating a layout containing 12 equally sized columns.

Writing this would be repetitive:

```css
grid-template-columns:
    1fr 1fr 1fr 1fr 1fr 1fr
    1fr 1fr 1fr 1fr 1fr 1fr;
```

Instead, use the `repeat()` function.

```css
.container {
    display: grid;
    grid-template-columns: repeat(12, 1fr);
}
```

Syntax:

```css
repeat(number-of-repetitions, pattern);
```

Examples:

```css
/* Three equal columns */
grid-template-columns: repeat(3, 1fr);

/* Four columns of 150px each */
grid-template-columns: repeat(4, 150px);

/* Six columns of 100px each */
grid-template-columns: repeat(6, 100px);
```

## 3.6 gap Property

In Grid, we frequently need space between rows and columns.

This space is called the **Gutter**.

We use the `gap` property.

```css
.container {
    display: grid;
    grid-template-columns: repeat(3, 1fr);
    gap: 20px;
}
```

This creates 20px gaps between rows and columns.

We can also control them individually.

```css
.container {
    column-gap: 30px;
    row-gap: 15px;
}
```

Or use the shorthand:

```css
.container {
    gap: 15px 30px;
}
```

The first value represents row-gap, and the second represents column-gap.

**Remember:**

```css
gap: 20px;
```

is equivalent to:

```css
row-gap: 20px;
column-gap: 20px;
```

## 3.7 Explicit Grid vs Implicit Grid

This is an important concept.

### Explicit Grid

The rows and columns that we deliberately define using:

- `grid-template-columns`
- `grid-template-rows`

are part of the Explicit Grid.

### Implicit Grid

What happens if we have more items than the explicitly defined grid can accommodate?

CSS Grid automatically creates additional rows or columns to accommodate those items.

These automatically generated tracks belong to the Implicit Grid.

We can control their sizing using:

```css
grid-auto-rows: 150px;
grid-auto-columns: 200px;
```

Example:

```css
.container {
    display: grid;
    grid-template-columns: repeat(3, 1fr);
    grid-auto-rows: 120px;
}
```

If there are 9 items, the browser automatically creates three rows, each 120px tall.

If there are 12 items, it creates an additional row.

---

# Topic 4: Placing Items on the Grid

## 4.1 First Principle

Once the grid structure is defined, we need to decide where each Grid Item should appear.

CSS Grid provides two approaches:

1. Automatic placement.
2. Manual placement.

## 4.2 Automatic Placement

By default, Grid automatically places items into available cells.

```css
.container {
    display: grid;
    grid-template-columns: repeat(3, 1fr);
    gap: 10px;
}
```

Suppose we have six items.

The browser generally places them in this order:

| Row 1 | Row 1 | Row 1 |
|---|---|---|
| Item 1 | Item 2 | Item 3 |
| Item 4 | Item 5 | Item 6 |

This default behavior is called **Grid Auto-Placement**.

The default flow is row-wise.

We can change the direction using:

```css
grid-auto-flow: column;
```

This makes automatic placement proceed column-wise.

## 4.3 Manual Placement Using Grid Lines

Sometimes we need an element to occupy a specific position.

For this, we use grid-line numbers.

There are four important properties:

1. `grid-column-start`
2. `grid-column-end`
3. `grid-row-start`
4. `grid-row-end`

### Example

```css
.item1 {
    grid-column-start: 1;
    grid-column-end: 3;
}
```

This means:

- Start at column line 1.
- End at column line 3.

The item occupies the first two column tracks.

**Important:** The ending grid line is not included as a track. The item ends at that boundary.

## 4.4 grid-column Shorthand

Instead of writing two separate properties, we can use:

```css
.item1 {
    grid-column: 1 / 3;
}
```

Syntax:

```css
grid-column: start-line / end-line;
```

Examples:

```css
/* Occupies first two columns */
.item1 {
    grid-column: 1 / 3;
}

/* Occupies second and third columns */
.item2 {
    grid-column: 2 / 4;
}
```

## 4.5 grid-row Shorthand

Similarly:

```css
.item1 {
    grid-row: 1 / 3;
}
```

This means that the item occupies two row tracks, beginning at row line 1 and ending at row line 3.

## 4.6 The span Keyword

The `span` keyword specifies how many tracks an element should occupy.

Example:

```css
.item1 {
    grid-column: 1 / span 3;
}
```

Meaning:

Start at column line 1 and span three columns.

This is equivalent to:

```css
.item1 {
    grid-column: 1 / 4;
}
```

Another example:

```css
.item2 {
    grid-column: span 2;
}
```

This tells the browser to place the item across two column tracks, with its starting position determined by Grid placement.

## 4.7 Negative Grid Lines

Grid lines can also be counted from the opposite end using negative numbers.

For example:

```css
.container {
    display: grid;
    grid-template-columns: repeat(3, 1fr);
}

.header {
    grid-column: 1 / -1;
}
```

Here:

- `1` means the first column line.
- `-1` means the final column line.

This is useful when we want an element to span the entire width without hardcoding the final positive line number.

---

# Topic 5: Responsive Grid Layouts

A good website should work on different screen sizes.

For example:

- Desktop: Three columns.
- Tablet: Two columns.
- Mobile: One column.

CSS Grid provides powerful functions to achieve this.

## 5.1 minmax() Function

The `minmax()` function defines the minimum and maximum size of a grid track.

Syntax:

```css
minmax(minimum, maximum);
```

Example:

```css
.container {
    display: grid;
    grid-template-columns: repeat(3, minmax(200px, 1fr));
}
```

This specifies three columns with:

- A minimum track size of 200px.
- A maximum flexible size of 1fr.

Note that this exact three-column layout can overflow if the container is too narrow to fit three minimum-sized tracks and the gaps.

## 5.2 auto-fit

`auto-fit` automatically creates as many columns as can fit in the available space.

```css
.container {
    display: grid;
    grid-template-columns: repeat(auto-fit, minmax(200px, 1fr));
    gap: 20px;
}
```

The browser fits as many columns as possible, each with a minimum size of 200px.

When fewer columns fit, the remaining available space can be distributed among the existing tracks.

## 5.3 auto-fill

`auto-fill` also creates as many columns as can fit.

However, it preserves empty tracks when there are not enough items to fill all the available column positions.

### Difference Between auto-fit and auto-fill

| auto-fit | auto-fill |
|---|---|
| Collapses empty repeated tracks | Preserves empty repeated tracks |
| Existing tracks can expand into available space | Empty track positions remain reserved |
| Useful for flexible card layouts | Useful when maintaining the potential grid structure matters |

### Practical Responsive Example

```css
.container {
    display: grid;
    grid-template-columns: repeat(
        auto-fit,
        minmax(200px, 1fr)
    );
    gap: 20px;
}
```

This creates a responsive card layout without requiring multiple media queries.

---

# Topic 6: Practical Project — Building the Holy Grail Layout

Now we will combine the concepts we have learned.

## 6.1 What Is the Holy Grail Layout?

The Holy Grail Layout is a classic webpage structure containing:

- Header.
- Left navigation.
- Main content.
- Right sidebar.
- Footer.

Traditionally, creating this layout with older CSS techniques was difficult.

CSS Grid makes it much easier.

## 6.2 HTML Structure

We will use semantic HTML elements.

```html
<body class="grid-container">

    <header>
        Header
    </header>

    <nav>
        Navigation
    </nav>

    <main>
        Main Content
    </main>

    <aside>
        Sidebar
    </aside>

    <footer>
        Footer
    </footer>

</body>
```

Notice that we do not need additional wrapper elements for individual rows.

## 6.3 CSS Implementation

```css
* {
    box-sizing: border-box;
}

body {
    margin: 0;
    font-family: Arial, sans-serif;
}

.grid-container {
    min-height: 100vh;

    display: grid;

    grid-template-columns:
        minmax(0, 1fr)
        minmax(0, 3fr)
        minmax(0, 1fr);

    grid-template-rows: auto 1fr auto;

    gap: 20px;
}

header {
    grid-column: 1 / 4;
    background-color: #333;
    color: white;
    padding: 20px;
}

nav {
    background-color: lightblue;
    padding: 20px;
}

main {
    background-color: lightgray;
    padding: 20px;
}

aside {
    background-color: lightgreen;
    padding: 20px;
}

footer {
    grid-column: 1 / 4;
    background-color: #333;
    color: white;
    padding: 20px;
}
```

## 6.4 Understanding the CSS Step by Step

### Step 1: Activate Grid

```css
.grid-container {
    display: grid;
}
```

This converts the body into a Grid Container.

Its direct children become Grid Items.

### Step 2: Define the Columns

```css
grid-template-columns: 1fr 3fr 1fr;
```

This divides the flexible space into five shares.

- Left navigation gets one share.
- Main content gets three shares.
- Right sidebar gets one share.

We use `minmax(0, ...)` in the complete example to help prevent content minimum sizes from forcing unwanted track expansion.

### Step 3: Define the Rows

```css
grid-template-rows: auto 1fr auto;
```

This creates three rows:

- Header: Automatically sized according to its content.
- Main section: Receives the remaining flexible space.
- Footer: Automatically sized according to its content.

We also use:

```css
min-height: 100vh;
```

This ensures that the layout is at least as tall as the viewport.

### Step 4: Define the Gap

```css
gap: 20px;
```

This creates spacing between the rows and columns.

### Step 5: Place the Header

```css
header {
    grid-column: 1 / 4;
}
```

The header starts at column line 1 and ends at column line 4.

Therefore, it spans all three columns.

### Step 6: Place the Footer

```css
footer {
    grid-column: 1 / 4;
}
```

The footer also spans the entire width.

### Step 7: Automatic Placement

The `nav`, `main`, and `aside` elements are automatically placed into the three available columns of the middle row.

We do not need to specify their individual grid positions.

## 6.5 Responsive Improvement

On smaller screens, three columns may become too narrow.

We can change the layout using a media query.

```css
@media (max-width: 768px) {

    .grid-container {
        grid-template-columns: 1fr;
        grid-template-rows: auto;
    }

    header,
    footer {
        grid-column: 1;
    }

}
```

Now the layout changes to one column on smaller screens.

---

# Topic 7: Common CSS Grid Mistakes

### Mistake 1: Applying Grid to the Wrong Element

Incorrect:

```css
.item {
    display: grid;
}
```

This makes `.item` a Grid Container for its own children.

It does not automatically make its parent a Grid Container.

Correct:

```css
.parent {
    display: grid;
}
```

### Mistake 2: Confusing Grid Container and Grid Item

- Grid Container: Element with `display: grid`.
- Grid Item: Direct child of that container.

Nested descendants are not automatically Grid Items of the outer container.

### Mistake 3: Incorrect Grid-Line Counting

```css
.item {
    grid-column: 1 / 3;
}
```

This spans two column tracks, not three.

Why?

Because the end line is a boundary and is not counted as an additional track.

### Mistake 4: Thinking fr Means a Fixed Percentage

```css
grid-template-columns: 1fr 2fr;
```

This does not necessarily mean exactly 33.33% and 66.67% of the container's total width.

It distributes flexible space after other sizing requirements and gaps are considered.

### Mistake 5: Forgetting Responsive Design

A layout that works on desktop may overflow on mobile.

Use:

- `minmax()`
- `auto-fit`
- `auto-fill`
- Media queries

to build layouts that adapt to different screen sizes.

### Mistake 6: Confusing gap and margin

`gap` creates space between Grid tracks.

`margin` creates space around an individual element.

Use `gap` when you want consistent spacing between grid items.

---

# Topic 8: Important CSS Grid Properties — Quick Revision

| Property | Purpose |
|---|---|
| `display: grid` | Activates CSS Grid |
| `grid-template-columns` | Defines column tracks |
| `grid-template-rows` | Defines row tracks |
| `grid-auto-rows` | Controls automatically created rows |
| `grid-auto-columns` | Controls automatically created columns |
| `grid-auto-flow` | Controls automatic placement direction |
| `grid-column` | Controls column placement |
| `grid-row` | Controls row placement |
| `grid-column-start` | Defines starting column line |
| `grid-column-end` | Defines ending column line |
| `grid-row-start` | Defines starting row line |
| `grid-row-end` | Defines ending row line |
| `gap` | Sets spacing between tracks |
| `row-gap` | Sets spacing between rows |
| `column-gap` | Sets spacing between columns |
| `repeat()` | Repeats track definitions |
| `minmax()` | Defines minimum and maximum track sizes |

---

# Topic 9: Important Theory and Interview Questions

## Basic Questions

1. What is CSS Grid?
2. Why was CSS Grid introduced?
3. What is the difference between Flexbox and CSS Grid?
4. What is a Grid Container?
5. What is a Grid Item?
6. Explain Grid Lines, Grid Tracks, Grid Cells, and Grid Areas.
7. What is the purpose of `grid-template-columns`?
8. What is the purpose of `grid-template-rows`?
9. What is the `fr` unit?
10. What is the purpose of the `gap` property?

## Intermediate Questions

11. Explain the `repeat()` function with an example.
12. What is the difference between explicit and implicit grids?
13. Explain Grid Auto-Placement.
14. What is the purpose of `grid-auto-flow`?
15. Explain `grid-column` and `grid-row`.
16. What is the purpose of the `span` keyword?
17. What are negative grid lines?
18. Explain the `minmax()` function.
19. Differentiate between `auto-fit` and `auto-fill`.
20. How can CSS Grid be used to create responsive layouts?

## Advanced Conceptual Questions

21. Why is the ending grid line exclusive when using `grid-column`?
22. What happens when the number of Grid Items exceeds the explicitly defined cells?
23. Why might `1fr` tracks overflow when their content has a large minimum size?
24. Why is `minmax(0, 1fr)` useful in some layouts?
25. Can Grid and Flexbox be used together? Explain with a practical example.
26. What happens when a Grid Item spans multiple rows or columns?
27. What is the difference between `grid-template-rows` and `grid-auto-rows`?

---

# Topic 10: Practical Assignments

Complete these exercises without copying the solution immediately.

### Assignment 1: Basic Grid

Create a webpage containing 9 boxes.

Requirements:
- Three equal columns.
- Three rows.
- 15px gap.
- Each box should have a different background color.

### Assignment 2: Unequal Columns

Create a three-column layout.

Requirements:
- First column: 1fr.
- Second column: 2fr.
- Third column: 1fr.
- Add 20px gap.

### Assignment 3: Grid Item Placement

Create a 3 × 3 grid.

Requirements:
- First item should occupy two columns.
- Second item should occupy two rows.
- Last item should occupy the entire final row.

### Assignment 4: Responsive Card Layout

Create a card layout using:

```css
grid-template-columns:
    repeat(auto-fit, minmax(200px, 1fr));
```

Requirements:
- Minimum card width: 200px.
- Flexible card width.
- 20px gap.
- Layout should adjust automatically with screen width.

### Assignment 5: Holy Grail Layout

Create the complete Holy Grail layout.

Requirements:
- Header.
- Navigation.
- Main content.
- Right sidebar.
- Footer.
- Desktop layout with three columns.
- Mobile layout with one column.

---

# Final Revision: What You Must Remember

1. CSS Grid is a two-dimensional layout system.
2. `display: grid` activates Grid on a parent element.
3. Direct children become Grid Items.
4. Grid Lines define the boundaries of tracks.
5. Grid Tracks are rows and columns.
6. Grid Cells are the smallest units of the grid.
7. Grid Areas consist of one or more cells.
8. `grid-template-columns` defines columns.
9. `grid-template-rows` defines rows.
10. `fr` distributes available flexible space.
11. `repeat()` reduces repetitive code.
12. `gap` creates spacing between tracks.
13. `grid-column` and `grid-row` control item placement.
14. `span` specifies how many tracks an item occupies.
15. Implicit tracks are created automatically when required.
16. `minmax()` defines minimum and maximum track sizes.
17. `auto-fit` and `auto-fill` help create responsive layouts.
18. Grid and Flexbox can work together.

**The most important idea:**

CSS Grid is used to control the overall two-dimensional layout of a webpage, while Flexbox is excellent for arranging content inside individual components.

**Grid for the page. Flexbox for the components.**