const buttonElement = document.querySelector('.js-button');
console.log(buttonElement.classList.contains('js-button'));

// 10f
function toogleButton(selector) {
  const buttonElement = document.querySelector(selector);

  if (!buttonElement.classList.contains('is-toogled')) {
    // Before turning this button ON, check if there's already
    // a button that is turned ON and turn it OFF
    turnOffPreviousButton();
    buttonElement.classList.add('is-toogled');
  } else {
    buttonElement.classList.remove('is-toogled');
  }
}

function turnOffPreviousButton() {
  const previousButton = document.querySelector('.is-toogled');
  
  if (previousButton) {
    previousButton.classList.remove('is-toogled');
  }
}


