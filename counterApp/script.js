const plusBtn = document.querySelector(".plusBtn");
const minusBtn = document.querySelector(".minusBtn");
const value = document.querySelector(".value");
const reset = document.querySelector(".reset");
const form = document.querySelector("form");

let otherValue = 1; // 

reset.addEventListener("click", function () {
    value.innerText = 0;
});

form.addEventListener("submit", (e) => {
    e.preventDefault();
    otherValue = Number(e.target.step.value); // 
});

plusBtn.addEventListener("click", function () {
    value.innerText = Number(value.innerText) + otherValue;
});

minusBtn.addEventListener("click", function () {
    value.innerText = Number(value.innerText) - otherValue;
});
