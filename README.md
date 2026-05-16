# Currency Converter

A simple, beautiful, and beginner-friendly Currency Converter built with only HTML, CSS, and Vanilla JavaScript. 
This project is designed specifically for open source events and beginner contributors.

## Project Overview

This is a front-end only Currency Converter that uses predefined exchange rates (No Backend or APIs). 
It features a premium UX design with glassmorphism, gradient backgrounds, and smooth micro-animations. 
It supports multiple currencies: USD, INR, EUR, GBP, JPY, AUD, and CAD.

> **Beginners are welcome to contribute. This project contains beginner-friendly issues related to UI improvements, JavaScript bugs, and feature enhancements.**

## Features

- Modern Card-style UI with glassmorphism
- Convert between 7 major currencies
- Fully responsive design
- Smooth hover and transition effects
- Designed to be easily readable and modifiable

## Tech Stack

- **HTML5** (Semantic structure)
- **CSS3** (Styling, animations, responsive design - No frameworks)
- **Vanilla JavaScript** (Logic, DOM manipulation)

## Folder Structure

```text
currency-converter/
│
├── index.html       # The main HTML entry point
├── style.css        # All CSS styling
├── script.js        # Logic & conversion calculations
├── README.md        # Documentation
└── assets/          # Directory for any images or static assets
```

## Setup Instructions

1. **Fork** this repository.
2. **Clone** your forked repository to your local machine:
   `git clone https://github.com/<your-username>/currency-converter.git`
3. Navigate to the project directory.
4. Simply open `index.html` in your web browser. No complicated tools, `npm install`, or backend setup required!

## Contribution Guide

1. Find an issue you want to work on (see Sample GitHub Issues below).
2. Create a new branch: `git checkout -b fix-issue-name`
3. Make your changes and commit them: `git commit -m "Fixed missing validation"`
4. Push everything to your branch: `git push origin fix-issue-name`
5. Open a Pull Request (PR) in this repository!

## Sample GitHub Issues

We have intentionally left some minor bugs and missing features for you to solve! Look for `// TODO:` comments inside the code.

1. **Fix Incorrect Conversion Logic**
   The conversion function isn't giving the right values! Find the bug in the formula (`script.js`) and fix decimal precision so output isn't too long.
2. **Add Currency Swap Button Functionality**
   The swap button swaps the selected values in the dropdowns but doesn't auto-calculate the conversion after swapping (`script.js`).
3. **Improve Dropdown UI**
   The styling for the "To Currency" dropdown looks terribly out of place compared to the overall premium UI (`style.css`).
4. **Fix Invalid Input Handling Bug**
   The calculator attempts to process empty and negative numbers instead of showing a friendly error message (`script.js`).

Happy Hacking!
