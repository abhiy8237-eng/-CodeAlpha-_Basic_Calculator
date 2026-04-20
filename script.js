const input = document.getElementById('input');
const result = document.getElementById('result');
const buttons = document.querySelectorAll('.btn');

let currentInput = '';

function updateDisplay() {
  input.value = currentInput || '0';

  try {
    const evalResult = eval(currentInput);
    result.textContent = currentInput && !isNaN(evalResult) ? evalResult : '';
  } catch {
    result.textContent = '';
  }
}

// Handle button clicks
buttons.forEach(btn => {
  btn.addEventListener('click', () => {
    const value = btn.textContent;

    if (btn.classList.contains('clear')) {
      currentInput = '';
    } else if (btn.classList.contains('delete')) {
      currentInput = currentInput.slice(0, -1);
    } else if (btn.classList.contains('equal')) {
      try {
        currentInput = String(eval(currentInput));
      } catch {
        currentInput = 'Error';
      }
    } else {
      currentInput += value;
    }

    updateDisplay();
  });
});

// Handle keyboard input
document.addEventListener('keydown', (e) => {
  if (/[0-9+\-*/.]/.test(e.key)) {
    currentInput += e.key;
  } else if (e.key === 'Backspace') {
    currentInput = currentInput.slice(0, -1);
  } else if (e.key === 'Enter') {
    try {
      currentInput = String(eval(currentInput));
    } catch {
      currentInput = 'Error';
    }
  } else if (e.key.toLowerCase() === 'c') {
    currentInput = '';
  }

  updateDisplay();
});

updateDisplay();
