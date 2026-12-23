
# CSS — Day 02 Notes

> Topics: CSS Box Model, Width, Height, Margin, Padding, Border, Box Sizing, Block and Inline Elements, and Display Property.

## 1. The CSS Box Model

The browser lays out HTML elements using boxes. The CSS box model describes the space occupied by an element.

It consists of four layers:

1. **Content** — Text, image, or other content.
2. **Padding** — Space between the content and the border.
3. **Border** — The edge surrounding the padding and content.
4. **Margin** — Transparent space outside the border, separating the element from neighboring elements.

**Hinglish Analogy:**

Imagine a framed photograph:

- Photograph = Content
- Space between photograph and frame = Padding
- Frame = Border
- Space outside the frame = Margin

## 2. Content: `width` and `height`

The content area holds the element's actual content.

```css
.box {
    width: 250px;
    height: 120px;
}
```

By default, with `box-sizing: content-box`, these dimensions describe the content box, not the full outer size including padding and border.

## 3. Padding

Padding is the inner space between content and border.

```css
.card {
    padding: 20px;
}
```

Padding is part of the element's box, and the element's background is painted behind it.

### Padding Shorthand

```css
.box {
    padding: 10px;
}
```

Applies 10px to all four sides.

```css
.box {
    padding: 10px 20px;
}
```

- Top and bottom = 10px
- Left and right = 20px

```css
.box {
    padding: 10px 20px 30px;
}
```

- Top = 10px
- Left and right = 20px
- Bottom = 30px

```css
.box {
    padding: 10px 20px 30px 40px;
}
```

- Top = 10px
- Right = 20px
- Bottom = 30px
- Left = 40px

Remember **TRBL**:

Top → Right → Bottom → Left

### Individual Padding Properties

```css
.box {
    padding-top: 10px;
    padding-right: 20px;
    padding-bottom: 30px;
    padding-left: 40px;
}
```

## 4. Border

A border surrounds the content and padding.

```css
.box {
    border: 5px solid black;
}
```

The shorthand order is:

```css
border: width style color;
```

Examples of border styles:

- `solid`
- `dashed`
- `dotted`
- `double`

### Individual Border Properties

```css
.box {
    border-width: 5px;
    border-style: dashed;
    border-color: navy;
}
```

### Border Radius

`border-radius` rounds the corners of an element.

```css
.box {
    border: 2px solid blue;
    border-radius: 12px;
}
```

## 5. Margin

Margin is the space outside the border. It separates an element from neighboring elements.

```css
.box {
    margin: 20px;
}
```

### Margin Shorthand

```css
.box {
    margin: 10px;
}
```

All four sides = 10px.

```css
.box {
    margin: 10px 20px;
}
```

- Top and bottom = 10px
- Left and right = 20px

```css
.box {
    margin: 10px 20px 30px;
}
```

- Top = 10px
- Left and right = 20px
- Bottom = 30px

```css
.box {
    margin: 10px 20px 30px 40px;
}
```

- Top = 10px
- Right = 20px
- Bottom = 30px
- Left = 40px

### Centering a Block Horizontally

```css
.container {
    width: 80%;
    max-width: 700px;
    margin: 20px auto;
}
```

`auto` on the left and right margins distributes the remaining horizontal space equally when a block has a constrained width and sufficient available space.

### Margin Collapse

In normal block layout, vertical margins of certain adjoining block boxes can collapse into one margin rather than add together.

For example:

- First element has `margin-bottom: 20px`.
- Second element has `margin-top: 30px`.

The resulting gap may be 30px instead of 50px.

Margin collapse has specific rules and does not apply in every layout context. Flex and Grid items do not collapse margins in this way.

## 6. Calculating the Total Size of a Box

### 6.1 `box-sizing: content-box`

This is the default value.

The declared `width` and `height` apply to the content only.

Example:

```css
.box {
    width: 200px;
    padding: 20px;
    border: 10px solid black;
}
```

Calculation:

- Content width = 200px
- Left padding = 20px
- Right padding = 20px
- Left border = 10px
- Right border = 10px

Total outer width:

200 + 20 + 20 + 10 + 10 = 260px

### Formula

```text
Outer Width =
Content Width
+ Left Padding
+ Right Padding
+ Left Border
+ Right Border
```

Similarly:

```text
Outer Height =
Content Height
+ Top Padding
+ Bottom Padding
+ Top Border
+ Bottom Border
```

Margin is outside the border and is not included in the border-box dimensions.

### 6.2 `box-sizing: border-box`

With `border-box`, the declared width and height include:

- Content
- Padding
- Border

Example:

```css
.box {
    box-sizing: border-box;
    width: 200px;
    padding: 20px;
    border: 10px solid green;
}
```

The outer border-box width remains 200px.

Content width:

200 - 20 - 20 - 10 - 10 = 140px

**Hinglish:**

- `content-box` mein width sirf content ki hoti hai. Padding aur border add hote hain.
- `border-box` mein jo width set ki hai uske andar content + padding + border fit hote hain.

### Comparison

| Property | content-box | border-box |
|---|---|---|
| Declared width includes content | Yes | Yes |
| Includes padding | No | Yes |
| Includes border | No | Yes |
| Outer width may exceed declared width | Yes | No |

### Common CSS Reset

A common project convention is:

```css
*,
*::before,
*::after {
    box-sizing: border-box;
}
```

This makes sizing easier to understand because declared dimensions include padding and border.

## 7. `width`, `height`, and `max-width`

```css
.container {
    width: 100%;
    max-width: 800px;
}
```

- `width` sets the preferred width.
- `height` sets the preferred height.
- `max-width` prevents the used width from growing beyond a limit.

`width: 100%; max-width: 800px;` means the container can shrink to fit a narrower parent but will stop growing at 800px.

**Hinglish:** Container available space ke hisaab se chhota ho sakta hai, lekin 800px se bada nahi hoga. Ye responsive layouts mein useful hai.

## 8. Block-Level and Inline-Level Elements

HTML elements have default display behavior. Two important categories are block-level and inline-level behavior.

### 8.1 Block-Level Elements

A block-level element normally:

- Starts on a new line in normal flow.
- Takes the available width of its containing block by default.
- Accepts explicit `width` and `height`.
- Has margins and padding on all sides that participate in layout.

Common examples:

- `<div>`
- `<p>`
- `<h1>` to `<h6>`
- `<ul>`
- `<ol>`
- `<li>`
- `<section>`
- `<header>`
- `<footer>`

Example:

```html
<div class="one">First block</div>
<div class="two">Second block</div>
```

```css
div {
    background: lightblue;
    margin: 10px 0;
}
```

The two `div` elements appear on separate lines in normal flow.

**Hinglish:** Block element ko ek nayi row/line samjho. Default behavior mein next block uske neeche aata hai.

### 8.2 Inline-Level Elements

An inline element normally:

- Flows within a line alongside text and other inline content.
- Uses only the width needed by its content.
- Does not accept `width` and `height` in the same way a block does.
- Allows horizontal margin and padding.
- Does not use vertical margin to push line layout like a block element.

Common examples:

- `<span>`
- `<a>`
- `<strong>`
- `<em>`

Example:

```html
<p>
    This is <span class="highlight">highlighted</span>
    and this is <strong>important</strong>.
</p>
```

```css
.highlight {
    background: yellow;
}
```

The inline elements remain within the text flow.

**Hinglish:** Inline element sentence ke andar words ki tarah behave karta hai. Ye normally nayi line start nahi karta.

### Block vs Inline

| Feature | Block | Inline |
|---|---|---|
| New line | Starts on a new line in normal flow | Flows within current line |
| Default width | Fills available containing-block width | Fits inline content |
| Width and height | Respected | Do not apply as ordinary box dimensions |
| Horizontal margin/padding | Supported | Supported |
| Typical examples | `div`, `p`, `h1` | `span`, `a`, `strong` |

Note: Some inline-level elements, such as `img`, have special replaced-element sizing behavior.

## 9. The `display` Property

The `display` property controls how an element participates in layout.

### 9.1 `display: block`

Forces an element to behave as a block-level box.

```css
a {
    display: block;
}
```

A link can now occupy its own line and stretch across the available width by default.

### 9.2 `display: inline`

Makes an element participate as inline content.

```css
li {
    display: inline;
}
```

This can place list items next to one another.

### 9.3 `display: inline-block`

Combines important aspects of inline and block behavior.

- Sits alongside other inline-level content when space allows.
- Accepts `width` and `height`.
- Supports padding and margins on all sides as a box.

```css
.button {
    display: inline-block;
    width: 120px;
    padding: 10px;
    margin: 8px;
}
```

Useful for small buttons, badges, and items that need dimensions while sitting side by side.

### 9.4 `display: none`

Removes the element from layout; it takes up no space.

```css
.hidden {
    display: none;
}
```

This differs from `visibility: hidden`, which hides the element but normally preserves its layout space.

### 9.5 `display: flex`

Establishes a flex formatting context.

Flexbox is commonly used for one-dimensional layouts (a row or a column).

```css
.container {
    display: flex;
}
```

### 9.6 `display: grid`

Establishes a grid formatting context.

Grid is commonly used for two-dimensional layouts (rows and columns).

```css
.container {
    display: grid;
}
```

Flexbox and Grid are introduced here as display values; their detailed properties belong to later lessons.

## 10. Reading the Day02 Practical Files

### 10.1 BoxModel.html

The practical creates a `.box` with:

- `width: 250px`
- `height: 120px`
- `padding: 25px`
- `border: 8px solid blue`
- `margin: 40px auto`

Because the element does not set `box-sizing`, its initial value is `content-box`.

#### Width Calculation

250 + 25 + 25 + 8 + 8 = 316px

#### Height Calculation

120 + 25 + 25 + 8 + 8 = 186px

The 40px vertical margin is outside those dimensions.

The horizontal `auto` margins center the box when there is enough available width.

The practical also compares two `.sizing-box` elements with:

- `width: 200px`
- `padding: 20px`
- `border: 10px`

Results:

- `.content-box` has an outer width of 260px.
- `.border-box` has an outer width of 200px.

### 10.2 styler.css

The stylesheet demonstrates:

- Universal reset using `*`.
- A heading with `box-sizing: content-box`.
- Another heading with `box-sizing: border-box`.
- A `span` changed to `display: block`.

The `span` normally behaves inline. Setting `display: block` makes it start on a new line and accept block-style dimensions.

## 11. Common Mistakes

1. **Adding margin to total box width:** Margin is outside the border and is not included in the border-box width calculation.
2. **Confusing padding and margin:** Padding is inside the border; margin is outside it.
3. **Forgetting `box-sizing`:** The default is `content-box`, not `border-box`.
4. **Assuming inline elements accept width and height:** Ordinary inline boxes do not behave like block boxes for these dimensions.
5. **Assuming `display: none` and `visibility: hidden` are identical:** `none` removes layout space; `hidden` generally preserves it.
6. **Assuming all vertical margins always add:** Adjacent vertical margins can collapse in normal block flow.
7. **Using `margin: auto` without a constrained width:** Horizontal auto margins need available leftover space to visibly center a block.

## 12. Quick Revision

- Box model order: Content → Padding → Border → Margin.
- Padding = Inside spacing.
- Margin = Outside spacing.
- Border shorthand = `border: width style color`.
- TRBL = Top, Right, Bottom, Left.
- Default `box-sizing` = `content-box`.
- `border-box` includes content + padding + border in declared width/height.
- `max-width` sets an upper limit.
- Block elements start on a new line in normal flow.
- Inline elements flow within a line.
- `inline-block` flows inline but accepts box dimensions.
- `display: none` removes layout space.
- `visibility: hidden` preserves layout space.
- Flexbox is commonly one-dimensional.
- Grid is commonly two-dimensional.

## 13. Practice Questions

### Theory Questions

1. Explain the CSS box model with a neat labelled diagram.
2. Differentiate padding and margin.
3. Explain the TRBL order with examples.
4. What are the components of the `border` shorthand?
5. Differentiate `content-box` and `border-box`.
6. What is the purpose of `max-width`?
7. Differentiate block-level and inline-level elements.
8. Explain `display: block`, `inline`, `inline-block`, and `none`.
9. Differentiate `display: none` and `visibility: hidden`.
10. What is margin collapse?

### Numerical Questions

**Q1.** An element has `width: 300px`, `padding: 20px` on all sides, and `border: 5px solid black`. What is its outer border-box width with the default `content-box`?

**Answer:**

300 + 20 + 20 + 5 + 5 = 350px

**Q2.** An element has `width: 300px`, `padding: 20px` on all sides, and `border: 5px solid black`, with `box-sizing: border-box`. What is its content width?

**Answer:**

300 - 20 - 20 - 5 - 5 = 250px

**Q3.** A box has `width: 250px`, `height: 120px`, `padding: 25px`, and `border: 8px solid blue`. It uses default `content-box`. Find the outer width and height.

**Answer:**

Width = 250 + 50 + 16 = 316px

Height = 120 + 50 + 16 = 186px

### Code / Output Questions

**Q4. What happens to the following two elements in normal flow?**

```html
<span>One</span>
<span>Two</span>
```

```css
span {
    display: block;
    width: 150px;
    height: 50px;
}
```

**Answer:** Each span behaves as a block, so they appear on separate lines and accept the declared width and height.

**Q5. What is the difference between these two rules?**

```css
.first {
    display: none;
}

.second {
    visibility: hidden;
}
```

**Answer:**
- `.first` is removed from layout and leaves no space.
- `.second` is invisible but normally keeps its layout space.

**Q6. What does this rule do?**

```css
.container {
    width: 100%;
    max-width: 800px;
    margin: 0 auto;
}
```

**Answer:** The container can shrink to the available width, cannot grow beyond 800px, and is horizontally centered when extra space is available.
