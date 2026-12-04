# Frontend Mentor - Newsletter sign-up form with success message solution

This is a solution to the [Newsletter sign-up form with success message
challenge on Frontend
Mentor](https://www.frontendmentor.io/challenges/newsletter-signup-form-with-success-message-3FC1AZbNrv).
Frontend Mentor challenges help improve coding skills through realistic
projects.

## Table of contents

-   [Overview](#overview)
    -   [The challenge](#the-challenge)
    -   [Screenshot](#screenshot)
    -   [Links](#links)
-   [My process](#my-process)
    -   [Built with](#built-with)
    -   [What I learned](#what-i-learned)
    -   [Continued development](#continued-development)
    -   [Useful resources](#useful-resources)
    -   [AI Collaboration](#ai-collaboration)
-   [Author](#author)
-   [Acknowledgments](#acknowledgments)

## Overview

### The challenge

Users should be able to:

-   Enter an email address and submit the form.
-   View a success message displaying the submitted email address.
-   Receive validation feedback when the email field is empty.
-   Receive validation feedback when the email address has an invalid
    format.
-   View an optimized layout across different screen sizes.
-   Experience hover and focus states on interactive elements.

### Screenshot

![](./screenshot.jpg)

### Links

-   Solution URL: [Sign Up Card Files](https://github.com/nexvyar/news-letter-signup)
-   Live Site URL: [Sign Up Card Site](https://nexvyar.github.io/news-letter-signup/)

## My process

### Built with

-   Semantic HTML5 markup
-   CSS custom properties
-   CSS Flexbox
-   CSS Grid
-   Responsive design and media queries
-   JavaScript
-   DOM manipulation
-   JavaScript event listeners
-   HTML form validation
-   Mobile-first workflow

### What I learned

The project provided practical experience with JavaScript form handling,
DOM manipulation, responsive layouts, and browser validation behaviour.

**1. Form submission and event handling**

Understanding `preventDefault()` made custom form submission possible
without triggering the browser's default submission behaviour.

``` js
form.addEventListener('submit', (event) => {
    event.preventDefault();
});
```

**2. Email validation**

Working with input validation highlighted the importance of checking
input values correctly before accessing validation methods.

``` js
const emailInput = document.querySelector('.email-input');

if (!emailInput.checkValidity()) {
    // Display custom error message
} else {
    // Display success message
}
```

**3. Custom validation feedback**

Replacing default browser validation messages with custom error messages
provided greater control over the interface and user experience.

**4. Responsive images**

The `<picture>` element and responsive image sources provided a
practical approach to displaying different illustrations depending on
screen size.

``` html
<picture>
    <source
        media="(min-width: 768px)"
        srcset="assets/images/illustration-sign-up-desktop.svg"
    >
    <img
        src="assets/images/illustration-sign-up-mobile.svg"
        alt=""
    >
</picture>
```

**5. CSS gradients and interactive states**

Additional practice with linear gradients, input focus styling, and
interactive form elements improved understanding of CSS presentation and
browser behaviour.

### Continued development

Future development priorities include:

-   Improving JavaScript form validation and error handling.
-   Understanding HTML constraint validation methods in greater depth.
-   Improving accessibility through appropriate labels, focus
    indicators, and ARIA attributes where necessary.
-   Strengthening responsive design techniques using CSS Grid, Flexbox,
    and container queries.
-   Writing cleaner JavaScript through reusable functions and better
    code organization.
-   Improving form feedback and interactive state management.

### Useful resources

-   [MDN - HTML
    Forms](https://developer.mozilla.org/en-US/docs/Learn_web_development/Extensions/Forms) -
    Useful reference for understanding form structure, input types, and
    validation.
-   [MDN - Constraint
    Validation](https://developer.mozilla.org/en-US/docs/Web/HTML/Constraint_validation) -
    Helpful explanation of built-in browser validation and custom
    validation techniques.
-   [MDN -
    Event.preventDefault()](https://developer.mozilla.org/en-US/docs/Web/API/Event/preventDefault) -
    Clarified how to control default browser behaviour.
-   [MDN - Picture
    Element](https://developer.mozilla.org/en-US/docs/Web/HTML/Element/picture) -
    Useful reference for responsive image handling.

### AI Collaboration

**Tool used:** ChatGPT

AI assistance supported the development process through:

-   Debugging JavaScript form validation.
-   Understanding input validation methods such as `checkValidity()`.
-   Troubleshooting browser-generated validation messages.
-   Understanding `preventDefault()` and default browser behaviour.
-   Refining responsive image implementation.
-   Exploring CSS focus states and gradient styling.
-   Reviewing implementation approaches and identifying potential
    improvements.

Practical experimentation and code adjustments reinforced the concepts
throughout development.

## Author

-   Frontend Mentor -
    [@awesomeclarence-byte](https://www.frontendmentor.io/profile/awesomeclarence-byte)

## Acknowledgments

-   Frontend Mentor for providing the project challenge and design
    specifications.
-   MDN Web Docs for technical documentation and learning resources.
-   ChatGPT for debugging assistance and technical explanations.
