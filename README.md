# Calculator

A responsive web-based calculator built as part of **The Odin Project** Foundations curriculum. It handles multi-step arithmetic expressions with proper order of operations, floating-point rounding, and edge-case protections.

## Live Demo
[View Live Project](https://marwannuwelati.github.io/calculator/)

## Features
- **Order of Operations:** Evaluates multiplication and division before addition and subtraction using a two-pass array evaluation algorithm.
- **Chained Calculations:** Supports continuous calculations using the previous result as the starting operand.
- **Decimal & Input Validation:** Prevents multiple decimal points in a single number, handles leading zeroes, and allows switching operators mid-expression.
- **Error Handling:** Safely catches division by zero (`Error`) and resets cleanly on subsequent input.
- **Display History:** Shows the ongoing expression in a secondary display above the active input.

## Built With
- HTML5 (Semantic structure & `data-*` attributes)
- CSS3 (CSS Grid & Flexbox)
- Vanilla JavaScript (ES6+)

## What I Practiced
- Managing application state using parallel arrays for operands and operators.
- Implementing operator precedence without `eval()`.
- Handling floating-point precision issues (`IEEE 754`) in JavaScript.
- Event delegation and DOM manipulation via `dataset` attributes.
