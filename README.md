# Frontend Mentor - Interactive Rating Component Solution

This is a solution to the [Interactive rating component challenge on Frontend Mentor](https://www.frontendmentor.io/challenges/interactive-rating-component-koxpeBUmI). Frontend Mentor challenges help you improve your coding skills by building realistic projects.

## Table of contents

- [Overview](#overview)
  - [The challenge](#the-challenge)
  - [Screenshot](#screenshot)
  - [Links](#links)
- [My process](#my-process)
  - [Built with](#built-with)
  - [What I learned](#what-i-learned)
  - [Continued development](#continued-development)
  - [Useful resources](#useful-resources)
- [Author](#author)
- [Acknowledgments](#acknowledgments)

## Overview

### The challenge

Users should be able to:

- View the optimal layout for the app depending on their device's screen size
- See hover states for all interactive elements on the page
- Select and submit a number rating
- See the "Thank you" card state after submitting a rating

### Screenshot

![](./preview.jpg)

The component features two states:
1. **Rating State** - Initial view with a 5-star rating system
2. **Thank You State** - Displayed after submitting a rating

### Links

- Solution URL:(https://github.com/bedo22/interactive-rating-component-main)
- Live Site URL:(https://bedo22.github.io/interactive-rating-component-main/)

## My process

### Built with

- Semantic HTML5 markup
- CSS custom properties (CSS variables)
- SCSS preprocessor (Sass)
- Flexbox layout
- CSS Grid for centering
- Mobile-first responsive design
- Vanilla JavaScript (no frameworks)
- Accessibility-first approach (WCAG 2.1 compliant)

### What I learned

This project was an excellent opportunity to deepen my understanding of several key frontend development concepts:

#### 1. Accessibility-First Development

Building with accessibility in mind from the start taught me the importance of semantic HTML and ARIA attributes:

```html
<!-- Visually hidden but accessible to screen readers -->
<p id="rating-instructions" class="visually-hidden">
  Select one rating option from 1 to 5. A rating is required before submitting.
</p>

<!-- Live region for dynamic announcements -->
<p id="rating-error" role="alert" hidden>
  Please select a rating before submitting.
</p>
```

Key accessibility features implemented:
- **Screen reader support**: Used `aria-labelledby`, `aria-describedby`, and `aria-live` for dynamic content
- **Keyboard navigation**: Native radio buttons work with keyboard out of the box
- **Focus management**: Programmatically moved focus to the thank-you state after submission
- **Visual hiding**: Created a `.visually-hidden` class to hide content from sighted users while keeping it available to assistive technologies

#### 2. SCSS Features and Benefits

This was my first time working with SCSS, and I learned several powerful features:

**Variables and Mixins:**
```scss
// SCSS variables for reusable values
$font-family: "Overpass", sans-serif;
$bp-desktop: 48rem;

// Mixin for responsive breakpoints
@mixin desktop {
  @media (min-width: $bp-desktop) {
    @content;
  }
}

// Mixin for creating circles with centered content
@mixin circle($size) {
  width: $size;
  height: $size;
  border-radius: 50%;
  display: grid;
  place-items: center;
}
```

**Nesting for better organization:**
```scss
#rating-state {
  .icon-wrapper {
    @include circle(2.5rem);
    margin-bottom: 1rem;
    
    @include desktop {
      @include circle(3rem);
    }
  }
}
```

**Key insight:** I learned the difference between CSS custom properties (`--variable`) and SCSS variables (`$variable`):
- **CSS variables** are used for colors because they can be changed at runtime (great for theming)
- **SCSS variables** are used for static values like fonts and breakpoints (compiled away, slightly faster)

#### 3. Form Accessibility with Native Elements

Instead of using custom divs with JavaScript-managed state, I used native radio inputs:

```scss
// Style the label based on the input's :checked state
input:checked + label {
  background-color: var(--white);
  color: var(--grey-950);
}

// Focus ring for keyboard users
input:focus-visible + label {
  @include focus-ring;
}
```

Benefits of this approach:
- ✅ Works without JavaScript
- ✅ Built-in keyboard navigation
- ✅ Automatic form validation with `required` attribute
- ✅ Screen readers announce it as a radio group
- ✅ Browser manages single-selection logic

#### 4. Progressive Enhancement

The JavaScript enhances an already functional form:

```javascript
// Disable browser's default validation popup
// so our custom accessible error message is shown instead
ratingForm.noValidate = true;

// Handle form submission
ratingForm.addEventListener('submit', (event) => {
  event.preventDefault();
  
  const checkedRating = ratingForm.querySelector('input[name="rating"]:checked');
  
  if (!checkedRating) {
    showError(); // Shows error with role="alert" for screen readers
    return;
  }
  
  // Update thank-you message and toggle states
  selectedRating.textContent = checkedRating.value;
  ratingState.hidden = true;
  thankYouState.hidden = false;
  
  // Move focus for accessibility
  thankYouState.focus();
});
```

### Continued development

Areas I want to focus on in future projects:

1. **Advanced SCSS features** - Explore partials, modules, and more advanced mixin patterns
2. **CSS animations** - Add smooth transitions between rating and thank-you states
3. **Server-side form handling** - Connect the form to a backend API
4. **Testing** - Implement accessibility testing with tools like axe-core
5. **Performance optimization** - Explore CSS containment and critical CSS extraction

### Useful resources

- [MDN Web Docs - ARIA](https://developer.mozilla.org/en-US/docs/Web/Accessibility/ARIA) - Comprehensive guide to accessibility attributes
- [CSS-Tricks - Complete Guide to Sass](https://css-tricks.com/guides/sass/) - Excellent SCSS tutorials and examples
- [WebAIM - Accessibility Guidelines](https://webaim.org/standards/wcag/) - Clear explanations of WCAG requirements
- [Frontend Mentor Community](https://www.frontendmentor.io/community) - Great for feedback and seeing how others approached the challenge
- [The A11Y Project](https://www.a11yproject.com/) - Practical accessibility resources

## Author

- Website - [Add your website here]
- Frontend Mentor - (https://www.frontendmentor.io/profile/bedo22)

## Acknowledgments

Huge thanks to the Frontend Mentor community for the excellent design and challenge specifications. This project helped me solidify my understanding of:

- Accessibility best practices
- SCSS preprocessing
- Form handling with native HTML elements
- Progressive enhancement techniques

Special thanks to anyone who provided feedback or inspiration along the way!
