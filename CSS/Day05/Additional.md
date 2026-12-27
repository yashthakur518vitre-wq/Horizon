# Additional.md
# CSS Grid — Advanced Alignment, Areas & Layout Techniques

This document covers five important CSS Grid concepts that build upon the fundamentals of CSS Grid.

## Topics Covered

1. `grid-template-areas`
2. `justify-items`, `align-items`, and `place-items`
3. `justify-content`, `align-content`, and `place-content`
4. `justify-self`, `align-self`, and `place-self`
5. Nested Grid and Grid + Flexbox combinations

---

# Topic 1: grid-template-areas

## 1.1 First Principle: Why Do We Need grid-template-areas?

In CSS Grid, we have already learned how to position elements using:

- `grid-column`
- `grid-row`
- `grid-column-start`
- `grid-column-end`
- `grid-row-start`
- `grid-row-end`

However, imagine creating a complex webpage containing:

- Header
- Navigation
- Main content
- Sidebar
- Footer

We would need to specify the position of multiple elements individually.

For example:

```css
header {
    grid-column: 1 / 4;
}

nav {
    grid-column: 1 / 2;
    grid-row: 2 / 3;
}

main {
    grid-column: 2 / 3;
    grid-row: 2 / 3;
}

aside {
    grid-column: 3 / 4;
    grid-row: 2 / 3;
}

footer {
    grid-column: 1 / 4;
}
```

This works, but as the layout becomes more complicated, managing all these coordinates can become difficult.

## 1.2 The Logical Solution

CSS provides a property called:

```css
grid-template-areas
```

It allows us to visually define the layout using named areas.

Instead of remembering grid-line numbers, we assign names to different sections of our webpage.

**In simple words: We draw the layout using names instead of manually calculating positions.**

Hinglish explanation:

Socho tum ek webpage bana rahe ho. Tumhe header, sidebar, main content aur footer chahiye.

Instead of remembering ki header line 1 se 4 tak jayega, tum simply CSS ko bata sakte ho:

- First row = header
- Second row = sidebar + main content
- Third row = footer

CSS automatically layout create kar dega.

## 1.3 Syntax

```css
.container {
    display: grid;

    grid-template-areas:
        "header header"
        "sidebar main"
        "footer footer";
}
```

Here:

- Each string represents one row.
- Each word represents a named grid area.
- Repeating the same name across adjacent cells makes that area span multiple cells.

The layout looks conceptually like this:

```text
+-------------------------+
|         HEADER          |
+-----------+-------------+
|  SIDEBAR  |    MAIN     |
+-----------+-------------+
|         FOOTER          |
+-------------------------+
```

## 1.4 Complete HTML and CSS Example

### HTML

```html
<div class="container">

    <header>Header</header>

    <nav>Navigation</nav>

    <main>Main Content</main>

    <aside>Sidebar</aside>

    <footer>Footer</footer>

</div>
```

### CSS

```css
.container {
    display: grid;

    grid-template-columns: 1fr 3fr 1fr;

    grid-template-rows: auto 1fr auto;

    grid-template-areas:
        "header header header"
        "nav main aside"
        "footer footer footer";

    gap: 15px;
}

header {
    grid-area: header;
    background-color: lightcoral;
}

nav {
    grid-area: nav;
    background-color: lightblue;
}

main {
    grid-area: main;
    background-color: lightgreen;
}

aside {
    grid-area: aside;
    background-color: lightyellow;
}

footer {
    grid-area: footer;
    background-color: lightgray;
}
```

## 1.5 Understanding grid-area

The property:

```css
grid-area: header;
```

assigns the element to the grid area named `header`.

The name must match the corresponding name defined in `grid-template-areas`.

For example:

```css
grid-template-areas:
    "header header"
    "sidebar main";
```

Then:

```css
header {
    grid-area: header;
}

aside {
    grid-area: sidebar;
}

main {
    grid-area: main;
}
```

Remember that the area name in `grid-template-areas` and the value of `grid-area` must match.

## 1.6 Using the Dot (.)

What happens if we want to leave an empty space in our layout?

CSS Grid provides a special symbol:

```css
.
```

A dot represents an empty grid cell.

Example:

```css
.container {
    display: grid;

    grid-template-columns: repeat(3, 1fr);

    grid-template-areas:
        "header header header"
        "sidebar main ."
        "footer footer footer";
}
```

Conceptual layout:

```text
+-----------------------------+
|           HEADER            |
+----------+----------+-------+
| SIDEBAR  |   MAIN   | EMPTY |
+----------+----------+-------+
|           FOOTER            |
+-----------------------------+
```

Important rules:

1. Every row must contain the same number of cells.
2. A named area must form a single rectangle.
3. The same area name can appear multiple times to make an area span multiple cells.
4. A dot represents an empty cell.

An invalid example:

```css
grid-template-areas:
    "header header main"
    "header sidebar main";
```

This is invalid because the `header` area does not form a rectangle.

## 1.7 Responsive Layout Using grid-template-areas

One of the biggest advantages of named grid areas is that we can change the entire layout using media queries.

```css
.container {
    display: grid;

    grid-template-columns: 1fr 3fr 1fr;

    grid-template-areas:
        "header header header"
        "nav main aside"
        "footer footer footer";

    gap: 15px;
}

@media (max-width: 768px) {

    .container {
        grid-template-columns: 1fr;

        grid-template-areas:
            "header"
            "nav"
            "main"
            "aside"
            "footer";
    }

}
```

On desktop, the layout contains three columns.

On smaller screens, everything changes into a single column.

### Important Takeaway

`grid-template-areas` makes complex layouts easier to understand because the CSS itself describes the visual structure of the webpage.

---

# Topic 2: justify-items, align-items and place-items

## 2.1 First Principle: Creating a Grid Is Not Enough

Suppose we create a grid with three columns.

```css
.container {
    display: grid;
    grid-template-columns: repeat(3, 1fr);
}
```

Now imagine that each grid cell is 200px wide and 150px tall.

We place a small card inside each cell.

By default, grid items generally stretch to fill their grid areas when their sizing permits.

But what if we want to position the cards:

- At the beginning of their cells?
- At the center?
- At the end?
- At the top or bottom?

This is where item alignment properties become useful.

There are two important alignment directions.

### Horizontal Alignment: justify

In the normal horizontal writing mode, `justify` controls alignment along the horizontal inline axis.

### Vertical Alignment: align

In the normal horizontal writing mode, `align` controls alignment along the vertical block axis.

Important: These directions are based on writing modes. In languages or layouts with different writing modes, the physical directions may differ.

## 2.2 justify-items

`justify-items` controls the horizontal alignment of all grid items inside their respective grid areas.

Syntax:

```css
justify-items: start | end | center | stretch;
```

### Example

```css
.container {
    display: grid;

    grid-template-columns: repeat(2, 200px);

    grid-template-rows: repeat(2, 150px);

    justify-items: center;
}
```

Here, all grid items are horizontally centered inside their respective cells.

Common values:

| Value | Meaning |
|---|---|
| `start` | Aligns items to the starting edge |
| `end` | Aligns items to the ending edge |
| `center` | Centers items horizontally |
| `stretch` | Stretches items across the available inline space |

### Visual Understanding

```text
START:

+----------------+
| [CARD]         |
+----------------+

CENTER:

+----------------+
|      [CARD]    |
+----------------+

END:

+----------------+
|         [CARD] |
+----------------+
```

## 2.3 align-items

`align-items` controls the vertical alignment of all grid items inside their respective grid areas in the normal horizontal writing mode.

Syntax:

```css
align-items: start | end | center | stretch;
```

Example:

```css
.container {
    display: grid;

    grid-template-columns: repeat(2, 200px);

    grid-template-rows: repeat(2, 150px);

    align-items: center;
}
```

Now all items are vertically centered inside their respective grid areas.

Common values:

| Value | Meaning |
|---|---|
| `start` | Aligns items to the starting block edge |
| `end` | Aligns items to the ending block edge |
| `center` | Centers items vertically in normal horizontal writing mode |
| `stretch` | Stretches items across available block space |

## 2.4 Combining justify-items and align-items

What if we want to center every grid item both horizontally and vertically?

We could write:

```css
.container {
    display: grid;

    justify-items: center;

    align-items: center;
}
```

This centers every item inside its respective grid area.

## 2.5 place-items

CSS provides a shorthand property:

```css
place-items
```

It combines:

- `align-items`
- `justify-items`

Syntax:

```css
place-items: align-value justify-value;
```

Example:

```css
.container {
    display: grid;

    place-items: center;
}
```

This is equivalent to:

```css
.container {
    display: grid;

    align-items: center;

    justify-items: center;
}
```

Another example:

```css
.container {
    place-items: start end;
}
```

Meaning:

- First value (`start`) controls vertical/block alignment.
- Second value (`end`) controls horizontal/inline alignment.

If only one value is supplied, it is used for both directions.

### Hinglish Explanation

`justify-items` aur `align-items` dono container ki properties hain.

- `justify-items`: Sabhi items ko horizontally kaise align karna hai.
- `align-items`: Sabhi items ko vertically kaise align karna hai.
- `place-items`: Dono ko ek saath control karna hai.

Ek important baat: Ye properties har item ko uske apne grid cell ke andar align karti hain. Ye poore grid ko move nahi karti.

---

# Topic 3: justify-content, align-content and place-content

## 3.1 First Principle: Items and Tracks Are Different

In the previous topic, we learned how to align Grid Items inside their cells.

But consider a different situation.

Suppose:

- Your Grid Container is 1000px wide.
- Your grid tracks together occupy only 600px.
- There is 400px of extra horizontal space.

What should happen to that extra space?

Should the grid stay at the beginning?

Should it move to the center?

Should the extra space be distributed between the tracks?

CSS Grid provides content alignment properties to control this.

**Important difference:**

- `justify-items` aligns items inside their grid areas.
- `justify-content` aligns the grid tracks inside the Grid Container.

Similarly:

- `align-items` aligns items inside their grid areas.
- `align-content` aligns the grid tracks inside the Grid Container.

## 3.2 justify-content

`justify-content` controls how the entire grid is positioned or distributed along the inline axis when there is extra space.

Common values:

| Value | Meaning |
|---|---|
| `start` | Grid tracks stay at the starting edge |
| `end` | Grid tracks move to the ending edge |
| `center` | Grid tracks are centered |
| `stretch` | Auto-sized tracks may expand |
| `space-between` | Equal space between tracks |
| `space-around` | Equal space around tracks |
| `space-evenly` | Equal space between tracks and container edges |

### Example

```css
.container {
    display: grid;

    width: 800px;

    grid-template-columns: 100px 100px 100px;

    justify-content: center;
}
```

Total track width = 300px.

Container width = 800px.

The remaining 500px is distributed as empty space around the centered grid.

Conceptually:

```text
+------------------------------------------+
|                                          |
|        [100px] [100px] [100px]           |
|                                          |
+------------------------------------------+
```

### Understanding space-between

```css
.container {
    justify-content: space-between;
}
```

The first track starts at the beginning, the last track ends at the end, and the remaining space is distributed between tracks.

### Understanding space-around

```css
.container {
    justify-content: space-around;
}
```

Each track receives equal space around it.

The spaces at the outer edges are half the size of the spaces between adjacent tracks.

### Understanding space-evenly

```css
.container {
    justify-content: space-evenly;
}
```

The space between tracks and the spaces at the two outer edges are equal.

## 3.3 align-content

`align-content` controls the position and distribution of the entire grid along the block axis.

In a normal horizontal writing mode, this means vertical alignment.

It becomes useful when the grid's total row-track height is smaller than the available height of its container.

Example:

```css
.container {
    display: grid;

    height: 600px;

    grid-template-columns: repeat(2, 150px);

    grid-template-rows: repeat(2, 100px);

    align-content: center;
}
```

The total row-track height is 200px.

The container height is 600px.

The remaining space is distributed around the grid so that it is vertically centered.

Common values:

```css
align-content: start;
align-content: end;
align-content: center;
align-content: stretch;
align-content: space-between;
align-content: space-around;
align-content: space-evenly;
```

## 3.4 place-content

`place-content` is the shorthand for:

- `align-content`
- `justify-content`

Syntax:

```css
place-content: align-value justify-value;
```

Example:

```css
.container {
    display: grid;

    place-content: center;
}
```

Equivalent to:

```css
.container {
    align-content: center;

    justify-content: center;
}
```

Another example:

```css
.container {
    place-content: start space-between;
}
```

Meaning:

- `start`: Align the grid tracks at the start of the block axis.
- `space-between`: Distribute tracks along the inline axis.

### Hinglish Explanation

Ab tak humne individual items ko unke cells ke andar move karna seekha.

Lekin agar poora grid hi container ke andar chhota hai, toh usko center ya right side mein kaise le jayenge?

Yahi kaam `justify-content` aur `align-content` karte hain.

- `justify-content`: Poore grid tracks ko horizontally align karta hai.
- `align-content`: Poore grid tracks ko vertically align karta hai.
- `place-content`: Dono ko ek saath control karta hai.

**Important:** Content alignment generally tabhi visibly useful hoti hai jab container mein extra space available ho. Agar grid tracks already poori available space occupy kar rahe hain, toh alignment ka visible effect nahi bhi ho sakta.

---

# Topic 4: justify-self, align-self and place-self

## 4.1 First Principle: What If Only One Item Needs Different Alignment?

So far, we have learned:

- `justify-items`: Controls horizontal alignment of all grid items.
- `align-items`: Controls vertical alignment of all grid items.

But what happens if we want to align only one particular item differently?

For example:

- All cards should be centered.
- One special card should be positioned at the bottom-right corner.

We need individual control over a Grid Item.

CSS provides:

- `justify-self`
- `align-self`
- `place-self`

## 4.2 justify-self

`justify-self` controls the inline-axis alignment of an individual Grid Item inside its grid area.

Example:

```css
.container {
    display: grid;

    grid-template-columns: repeat(2, 200px);

    justify-items: center;
}

.item1 {
    justify-self: start;
}
```

Here:

- All items are horizontally centered by default.
- Item 1 is horizontally aligned to the start of its cell.

Common values:

```css
justify-self: start;
justify-self: end;
justify-self: center;
justify-self: stretch;
```

## 4.3 align-self

`align-self` controls the block-axis alignment of an individual Grid Item inside its grid area.

Example:

```css
.container {
    display: grid;

    grid-template-rows: repeat(2, 150px);

    align-items: center;
}

.item1 {
    align-self: end;
}
```

Here:

- All items are vertically centered.
- Item 1 is positioned at the bottom of its grid area.

Common values:

```css
align-self: start;
align-self: end;
align-self: center;
align-self: stretch;
```

## 4.4 place-self

`place-self` is the shorthand for:

- `align-self`
- `justify-self`

Syntax:

```css
place-self: align-value justify-value;
```

Example:

```css
.item1 {
    place-self: center;
}
```

Equivalent to:

```css
.item1 {
    align-self: center;

    justify-self: center;
}
```

Another example:

```css
.item1 {
    place-self: end start;
}
```

Meaning:

- Vertically/block-axis: End.
- Horizontally/inline-axis: Start.

## 4.5 Understanding All Three Alignment Levels

This comparison is extremely important.

| Property | Applied To | Controls |
|---|---|---|
| `justify-items` | Grid Container | Inline alignment of all items inside their cells |
| `align-items` | Grid Container | Block alignment of all items inside their cells |
| `justify-content` | Grid Container | Inline alignment/distribution of grid tracks |
| `align-content` | Grid Container | Block alignment/distribution of grid tracks |
| `justify-self` | Individual Grid Item | Inline alignment of one item |
| `align-self` | Individual Grid Item | Block alignment of one item |

### Complete Example

```html
<div class="container">

    <div class="item item1">1</div>

    <div class="item">2</div>

    <div class="item">3</div>

    <div class="item">4</div>

</div>
```

```css
.container {
    display: grid;

    width: 600px;
    height: 400px;

    grid-template-columns: repeat(2, 200px);

    grid-template-rows: repeat(2, 150px);

    justify-items: center;

    align-items: center;

    justify-content: center;

    align-content: center;
}

.item1 {
    justify-self: end;

    align-self: start;
}
```

In this example:

1. The grid tracks are centered inside the container.
2. Every item is centered inside its own grid area.
3. Item 1 overrides the default alignment.
4. Item 1 moves to the end of the inline axis and start of the block axis.

### Hinglish Explanation

Yahan ek simple difference yaad rakho:

- `items` = container se sabhi items ki alignment control karo.
- `self` = ek particular item ki alignment control karo.
- `content` = poore grid tracks ki alignment control karo.

Agar teacher pooche ki `justify-items` aur `justify-self` mein kya difference hai, toh answer hoga:

`justify-items` ek Grid Container ke sabhi items ko affect karta hai, jabki `justify-self` sirf ek particular Grid Item ko affect karta hai.

---

# Topic 5: Nested Grid

## 5.1 First Principle: Can a Grid Item Become Another Grid Container?

Imagine that you have created a dashboard.

The entire dashboard uses CSS Grid.

Inside its main content section, you want to create another layout containing:

- Statistics cards.
- Charts.
- Recent activity.
- Notifications.

Can we create another Grid inside the main content area?

Yes!

This technique is called **Nested Grid**.

A Grid Item can also become a Grid Container by applying:

```css
display: grid;
```

This creates an independent nested grid.

## 5.2 Example

### HTML

```html
<div class="container">

    <header>Header</header>

    <aside>Sidebar</aside>

    <main>

        <div class="dashboard">

            <div>Card 1</div>

            <div>Card 2</div>

            <div>Card 3</div>

            <div>Card 4</div>

        </div>

    </main>

    <footer>Footer</footer>

</div>
```

### CSS

```css
.container {
    display: grid;

    grid-template-columns: 200px 1fr;

    grid-template-rows: 100px 1fr 80px;

    grid-template-areas:
        "header header"
        "sidebar main"
        "footer footer";

    gap: 15px;
}

header {
    grid-area: header;
}

aside {
    grid-area: sidebar;
}

main {
    grid-area: main;
}

footer {
    grid-area: footer;
}

/* Nested Grid */

.dashboard {
    display: grid;

    grid-template-columns: repeat(2, 1fr);

    gap: 15px;
}
```

Here:

- `.container` is the outer Grid Container.
- `main` is a Grid Item of the outer grid.
- `.dashboard` is a Grid Container inside `main`.
- The four cards are Grid Items of `.dashboard`.

Conceptual structure:

```text
OUTER GRID
+----------------------------------+
|              HEADER              |
+------------+---------------------+
|            |       MAIN          |
|  SIDEBAR   |  +-------+-------+  |
|            |  | Card1 | Card2 |  |
|            |  +-------+-------+  |
|            |  | Card3 | Card4 |  |
|            |  +-------+-------+  |
+------------+---------------------+
|              FOOTER              |
+----------------------------------+
```

## 5.3 Important Concept: Independent Grids

By default, a nested Grid creates its own independent grid structure.

The inner grid does not automatically share the row and column tracks of the outer grid.

For example:

```css
.parent {
    display: grid;
    grid-template-columns: 1fr 1fr;
}

.child {
    display: grid;
    grid-template-columns: 100px 100px;
}
```

The parent and child have their own track definitions.

### Advanced Note: Subgrid

CSS also provides a feature called `subgrid`.

It allows a nested grid to inherit the track sizing of its parent in one or both dimensions.

Example:

```css
.parent {
    display: grid;

    grid-template-columns: repeat(3, 1fr);
}

.child {
    display: grid;

    grid-column: 1 / 4;

    grid-template-columns: subgrid;
}
```

The child can align its columns with the parent grid's column tracks.

`subgrid` is useful when nested components need to align with the outer layout.

---

# Topic 6: Combining CSS Grid and Flexbox

## 6.1 First Principle: Grid and Flexbox Are Not Enemies

A common mistake made by beginners is thinking:

"If I know CSS Grid, why should I use Flexbox?"

Or:

"If I know Flexbox, why should I learn CSS Grid?"

Both systems solve different layout problems.

### CSS Grid

Best suited for:

- Overall page layouts.
- Dashboards.
- Product grids.
- Complex two-dimensional structures.
- Layouts requiring alignment across rows and columns.

### Flexbox

Best suited for:

- Navigation bars.
- Buttons.
- Toolbars.
- Aligning icons and text.
- Arranging items along one direction.
- Distributing content within individual components.

**The best approach is to combine them.**

Use Grid to build the overall structure and Flexbox to arrange the content inside individual sections.

## 6.2 Example 1: Grid for Page, Flexbox for Navbar

### HTML

```html
<div class="page">

    <header class="header">

        <div class="logo">
            MyWebsite
        </div>

        <nav class="navbar">

            <a href="#">Home</a>

            <a href="#">About</a>

            <a href="#">Services</a>

            <a href="#">Contact</a>

        </nav>

    </header>

    <main>
        Main Content
    </main>

    <aside>
        Sidebar
    </aside>

    <footer>
        Footer
    </footer>

</div>
```

### CSS

```css
.page {
    display: grid;

    grid-template-columns: 3fr 1fr;

    grid-template-rows: 80px 1fr 80px;

    grid-template-areas:
        "header header"
        "main aside"
        "footer footer";

    gap: 15px;
}

.header {
    grid-area: header;

    display: flex;

    justify-content: space-between;

    align-items: center;

    padding: 15px;
}

.navbar {
    display: flex;

    gap: 20px;
}

main {
    grid-area: main;
}

aside {
    grid-area: aside;
}

footer {
    grid-area: footer;
}
```

### Understanding

Here:

- Grid controls the entire page structure.
- Flexbox aligns the logo and navigation links inside the header.
- Flexbox also distributes the navigation links horizontally.

This is a very common real-world pattern.

## 6.3 Example 2: Product Cards

Suppose we are creating an e-commerce website.

We need:

- Multiple product cards arranged in rows and columns.
- Inside every card, product image, name, price, and button.

We can use Grid for the product collection and Flexbox for each card.

### HTML

```html
<div class="products">

    <div class="card">

        <img src="product1.jpg" alt="Product 1">

        <h3>Product 1</h3>

        <p>₹999</p>

        <button>Buy Now</button>

    </div>

    <div class="card">

        <img src="product2.jpg" alt="Product 2">

        <h3>Product 2</h3>

        <p>₹1299</p>

        <button>Buy Now</button>

    </div>

    <div class="card">

        <img src="product3.jpg" alt="Product 3">

        <h3>Product 3</h3>

        <p>₹799</p>

        <button>Buy Now</button>

    </div>

</div>
```

### CSS

```css
.products {
    display: grid;

    grid-template-columns:
        repeat(auto-fit, minmax(220px, 1fr));

    gap: 20px;
}

.card {
    display: flex;

    flex-direction: column;

    align-items: center;

    padding: 20px;

    border: 1px solid gray;

    border-radius: 10px;
}

.card img {
    width: 100%;

    height: 150px;

    object-fit: cover;
}

.card button {
    margin-top: auto;
}
```

### Understanding

Grid:

- Creates multiple columns.
- Automatically adjusts the number of columns.
- Controls the spacing between cards.

Flexbox:

- Arranges the image, heading, price, and button vertically.
- Centers the card contents.
- `margin-top: auto` pushes the button towards the bottom when the card has extra vertical space.

This combination creates a clean product layout.

## 6.4 Example 3: Dashboard Layout

A dashboard is another excellent example.

The outer layout can use Grid:

```css
.dashboard {
    display: grid;

    grid-template-columns: 220px 1fr;

    grid-template-rows: 70px 1fr;

    grid-template-areas:
        "sidebar header"
        "sidebar main";

    min-height: 100vh;

    gap: 15px;
}
```

The statistics section can also use Grid:

```css
.stats {
    display: grid;

    grid-template-columns:
        repeat(auto-fit, minmax(180px, 1fr));

    gap: 20px;
}
```

Each statistics card can use Flexbox:

```css
.stat-card {
    display: flex;

    flex-direction: column;

    justify-content: center;

    align-items: center;

    padding: 20px;
}
```

This shows how different layout systems can work together at multiple levels.

---

# Topic 7: Comparison and Quick Revision

## 7.1 Alignment Properties Comparison

| Property | Applied To | Purpose |
|---|---|---|
| `justify-items` | Container | Aligns all items along inline axis |
| `align-items` | Container | Aligns all items along block axis |
| `place-items` | Container | Shorthand for both item alignment properties |
| `justify-content` | Container | Aligns/distributes grid tracks along inline axis |
| `align-content` | Container | Aligns/distributes grid tracks along block axis |
| `place-content` | Container | Shorthand for both content alignment properties |
| `justify-self` | Grid Item | Aligns one item along inline axis |
| `align-self` | Grid Item | Aligns one item along block axis |
| `place-self` | Grid Item | Shorthand for both individual alignment properties |

## 7.2 Three Questions to Identify the Correct Property

Whenever you are confused, ask yourself:

**Question 1: Do I want to move all items inside their cells?**

Use:

```css
justify-items
align-items
place-items
```

**Question 2: Do I want to move the entire grid inside its container?**

Use:

```css
justify-content
align-content
place-content
```

**Question 3: Do I want to move only one specific item inside its cell?**

Use:

```css
justify-self
align-self
place-self
```

Remember that content alignment distributes or positions tracks; it does not directly move individual items within their cells.

## 7.3 Shorthand Revision

| Shorthand | First Property | Second Property |
|---|---|---|
| `place-items` | `align-items` | `justify-items` |
| `place-content` | `align-content` | `justify-content` |
| `place-self` | `align-self` | `justify-self` |

**Important:** The first value of these shorthand properties controls alignment on the block axis, and the second controls alignment on the inline axis.

If only one value is provided, it is used for both.

---

# Topic 8: Common Mistakes

### Mistake 1: Incorrect Area Names

Incorrect:

```css
grid-template-areas:
    "header header"
    "sidebar main";
```

```css
aside {
    grid-area: aside;
}
```

The name `aside` does not match `sidebar`.

Correct:

```css
aside {
    grid-area: sidebar;
}
```

### Mistake 2: Invalid Grid Areas

Every named area must form a rectangle.

Incorrect:

```css
grid-template-areas:
    "header header main"
    "header sidebar main";
```

The header area is not rectangular.

### Mistake 3: Confusing items with content

Incorrect understanding:

`justify-content` moves individual items inside their cells.

Correct understanding:

`justify-content` controls the alignment or distribution of grid tracks inside the Grid Container.

### Mistake 4: Applying justify-self to the Container

Incorrect:

```css
.container {
    justify-self: center;
}
```

`justify-self` is intended for an individual Grid Item.

Correct:

```css
.item {
    justify-self: center;
}
```

### Mistake 5: Expecting Alignment to Work Without Extra Space

For example:

```css
.container {
    display: grid;

    grid-template-columns: repeat(3, 1fr);

    justify-content: center;
}
```

The tracks already consume the available inline space, so `justify-content: center` may have no visible effect.

### Mistake 6: Assuming Nested Grids Automatically Share Tracks

A nested Grid has its own independent track structure unless features such as `subgrid` are used.

---

# Topic 9: Important Theory and Interview Questions

## Basic Questions

1. What is `grid-template-areas`?
2. What is the purpose of `grid-area`?
3. What does a dot (`.`) represent in `grid-template-areas`?
4. What is the difference between `justify-items` and `align-items`?
5. What is the purpose of `place-items`?
6. What is the difference between `justify-content` and `align-content`?
7. What is `place-content`?
8. What is the purpose of `justify-self`?
9. Differentiate between `align-self` and `align-items`.
10. What is Nested Grid?

## Intermediate Questions

11. Explain the rules of `grid-template-areas`.
12. How can we create a responsive layout using `grid-template-areas`?
13. Differentiate between `justify-items` and `justify-content`.
14. Differentiate between `align-items` and `align-content`.
15. Explain all three `place-*` shorthand properties.
16. What happens when only one value is supplied to `place-items`?
17. Can a Grid Item also become a Grid Container?
18. Explain the concept of `subgrid`.
19. Why do we combine Flexbox and CSS Grid?
20. Explain a practical example of Grid + Flexbox.

## Advanced Questions

21. Why might `justify-content: center` have no visible effect?
22. What is the difference between aligning Grid Items and aligning Grid Tracks?
23. How does the browser interpret repeated names in `grid-template-areas`?
24. Why must a named Grid Area form a rectangle?
25. How would you build a responsive dashboard using nested grids?
26. Why is Flexbox suitable for navigation bars even when the page uses CSS Grid?
27. Explain how Grid and Flexbox can be combined inside an e-commerce product layout.

---

# Topic 10: Practical Assignments

Complete these assignments yourself before looking for solutions.

## Assignment 1: Create a Layout Using grid-template-areas

Create a webpage containing:

- Header
- Navigation
- Main Content
- Sidebar
- Footer

Requirements:

1. Use `grid-template-areas`.
2. Use `grid-area` to assign elements.
3. Create three columns.
4. Make the header and footer span all columns.

## Assignment 2: Responsive Named Areas

Take the previous layout and make it responsive.

Requirements:

- Desktop: Three-column layout.
- Mobile: Single-column layout.
- Use a media query.
- Change `grid-template-areas` instead of manually changing each item's position.

## Assignment 3: Item Alignment

Create a 2 × 2 grid.

Requirements:

1. Use `justify-items: center`.
2. Use `align-items: center`.
3. Change one item using `justify-self`.
4. Change another item using `align-self`.

## Assignment 4: Content Alignment

Create a Grid Container with:

- Width: 800px.
- Height: 600px.
- Three columns of 100px each.
- Two rows of 100px each.

Experiment with:

```css
justify-content: center;
align-content: center;
```

Then test:

```css
place-content: space-evenly;
```

Observe how the tracks move inside the container.

## Assignment 5: Nested Grid

Create a dashboard containing:

- Sidebar
- Header
- Main section

Inside the main section, create a second grid containing four statistics cards.

Requirements:

- Use CSS Grid for the outer layout.
- Use another CSS Grid for the statistics section.
- Use different background colors for each area.

## Assignment 6: Grid + Flexbox

Create an e-commerce product section.

Requirements:

- Use Grid to arrange product cards.
- Use Flexbox inside every card.
- Add an image, product name, price, and Buy Now button.
- Use `auto-fit` and `minmax()` for responsive columns.
- Keep the buttons aligned at the bottom of the cards.

---

# Final Revision: What You Must Remember

1. `grid-template-areas` creates named regions in a grid.
2. `grid-area` assigns an element to a named region.
3. A dot (`.`) represents an empty cell.
4. Every named grid area must form a rectangle.
5. `justify-items` aligns all items along the inline axis.
6. `align-items` aligns all items along the block axis.
7. `place-items` combines both properties.
8. `justify-content` aligns or distributes grid tracks along the inline axis.
9. `align-content` aligns or distributes grid tracks along the block axis.
10. `place-content` combines both properties.
11. `justify-self` controls the inline alignment of an individual item.
12. `align-self` controls the block alignment of an individual item.
13. `place-self` combines both properties.
14. A Grid Item can also become a Grid Container.
15. Nested Grid creates an independent inner grid by default.
16. `subgrid` allows a nested grid to use its parent's track sizing.
17. Grid is excellent for two-dimensional layouts.
18. Flexbox is excellent for one-dimensional component layouts.
19. Grid and Flexbox can be combined in the same webpage.

## The Golden Rule

**Grid for the overall structure. Flexbox for arranging components.**

Use Grid when you need to control rows and columns together.

Use Flexbox when you need to arrange elements along one direction.

Use both when building complex, real-world interfaces.

---

**End of Additional CSS Grid Notes**