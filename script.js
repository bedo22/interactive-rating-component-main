'use strict';

document.addEventListener('DOMContentLoaded', () => {
  const ratingState = document.getElementById('rating-state');
  const thankYouState = document.getElementById('thank-you-state');
  const ratingForm = document.getElementById('rating-form');
  const ratingError = document.getElementById('rating-error');
  const selectedRating = document.getElementById('selected-rating');
  const ratingInputs = ratingForm.querySelectorAll('input[name="rating"]');

  // Disable the browser's default validation popup so our
  // custom role="alert" error message is the only one shown.
  ratingForm.noValidate = true;

  function hideError() {
    ratingError.hidden = true;
  }

  function showError() {
    // role="alert" on #rating-error will auto-announce
    // this message to screen readers when hidden is removed.
    ratingError.hidden = false;
  }

  ratingForm.addEventListener('submit', (event) => {
    event.preventDefault();

    const checkedRating = ratingForm.querySelector('input[name="rating"]:checked');

    if (!checkedRating) {
      showError();
      return;
    }

    hideError();

    // Update the thank-you message with the chosen rating.
    selectedRating.textContent = checkedRating.value;

    // Toggle states using the native hidden attribute.
    // CSS rule [hidden] { display: none !important } handles visibility.
    ratingState.hidden = true;
    thankYouState.hidden = false;

    // Move focus to the thank-you section (tabindex="-1" makes it
    // programmatically focusable). This ensures keyboard and screen
    // reader users are taken to the new content immediately.
    thankYouState.focus();
  });

  // Clear the error as soon as the user selects a rating.
  ratingInputs.forEach((input) => {
    input.addEventListener('change', () => {
      if (!ratingError.hidden) {
        hideError();
      }
    });
  });
});
