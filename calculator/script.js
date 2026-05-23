
const display = document.querySelector('.display')
const buttons = document.querySelectorAll('button')

let currentInput = ''
let operator = ''
let previousInput = ''

buttons.forEach(button => {
  button.addEventListener('click', () => {
    const value = button.innerText

    // Clear
    if (value === 'C') {
      currentInput = ''
      previousInput = ''
      operator = ''
      display.value = ''
      return
    }

    // Backspace
    if (value === '⌫') {
      currentInput = currentInput.slice(0, -1)
      display.value = currentInput
      return
    }

    // Operators
    if (['+', '−', '×', '÷', '%'].includes(value)) {
      if (currentInput === '') return
      operator = value
      previousInput = currentInput
      currentInput = ''
      return
    }

    // Equal
    if (value === '=') {
      if (previousInput === '' || currentInput === '') return

      const result = calculate(
        Number(previousInput),
        Number(currentInput),
        operator
      )

      display.value = result
      currentInput = result.toString()
      previousInput = ''
      operator = ''
      return
    }

    // Numbers & Dot
    if (value === '.' && currentInput.includes('.')) return

    currentInput += value
    display.value = currentInput
  })
})

function calculate(a, b, op) {
  switch (op) {
    case '+':
      return a + b
    case '−':
      return a - b
    case '×':
      return a * b
    case '÷':
      return b === 0 ? 'Error' : a / b
    case '%':
      return a % b
    default:
      return ''
  }
}
