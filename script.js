const btnEl = document.querySelector(".btn");
const ageElement = document.querySelector(".age");
const inputEl = document.querySelector("input");
const date = new Date();

const btnElClickHandler = (e) => {
    e.preventDefault();
    const value = new Date(inputEl.value);
    const answer = Math.floor((date - value) / (1000 * 60 * 60 * 24 * 365));
    if (answer >= 1) {
        ageElement.textContent = `Your age is ${answer} years old`;
    }
};


btnEl.addEventListener("click", btnElClickHandler);