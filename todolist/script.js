const input = document.querySelector('input');
const addBtn = document.querySelector('.addBtn');
const containerDown = document.querySelector('.containerDown');

addBtn.addEventListener('click', () => {
    const value = input.value.trim();
    if (value === "") return;

    // parent task div
    const item = document.createElement('div');
    item.classList.add('task');

    // text span
    const text = document.createElement('span');
    text.textContent = value;

    // remove button
    const removeBtn = document.createElement('button');
    removeBtn.textContent = '❌';
    removeBtn.classList.add('removeBtn');

    // remove logic
    removeBtn.addEventListener('click', () => {
        item.remove();
    });

    // build structure
    item.appendChild(text);
    item.appendChild(removeBtn);
    containerDown.appendChild(item);

    
});
