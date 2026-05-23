const cells = document.querySelectorAll('.cell')
const statusText = document.querySelector('.status')
const resetBtn = document.querySelector('.reset')

let currentPlayer = 'X'
let gameActive = true

const winningCombos = [
  [0,1,2], [3,4,5], [6,7,8],
  [0,3,6], [1,4,7], [2,5,8],
  [0,4,8], [2,4,6]
]

cells.forEach((cell, index) => {
  cell.addEventListener('click', () => {
    if (cell.innerText !== '' || !gameActive) return

    cell.innerText = currentPlayer
    checkWinner()
    currentPlayer = currentPlayer === 'X' ? 'O' : 'X'
    statusText.innerText = `Player ${currentPlayer} Turn`
  })
})

function checkWinner() {
  for (let combo of winningCombos) {
    const [a, b, c] = combo

    if (
      cells[a].innerText &&
      cells[a].innerText === cells[b].innerText &&
      cells[a].innerText === cells[c].innerText
    ) {
      statusText.innerText = `Player ${cells[a].innerText} Wins!`
      gameActive = false
      return
    }
  }
}

resetBtn.addEventListener('click', () => {
  cells.forEach(cell => cell.innerText = '')
  currentPlayer = 'X'
  gameActive = true
  statusText.innerText = 'Player X Turn'
})
