const num = Math.floor(Math.random() * 101);
const form = document.querySelector('form');
const infoPara = document.querySelector('.infoPara');

form.addEventListener('submit', (e) => {
    e.preventDefault();

    const guessedNum = Number(e.target.step.value);

    if (guessedNum === num) {
        infoPara.innerText = "You guessed it right ";
    } else if (guessedNum > num) {
        infoPara.innerText = "Your guess is too high ";
    } else {
        infoPara.innerText = "Your guess is too low ";
    }
});
