const prevEl = document.getElementById("prev-operation");
const currEl = document.getElementById("current-operation");
const keys = document.querySelector(".keys");

let current = "0";
let previous = "";
let operator = null;
let justCalculated = false;

function updateDisplay() {
  currEl.textContent = current;
  prevEl.textContent = previous;
}

function appendNumber(num) {
  if (justCalculated) {
    current = num;
    justCalculated = false;
    return updateDisplay();
  }
  if (current === "0" && num !== ".") {
    current = num;
  } else if (num === "." && current.includes(".")) {
    return;
  } else {
    current += num;
  }
  updateDisplay();
}

function chooseOperator(op) {
  if (current === "") return;
  if (previous && operator) {
    compute();
  } else {
    previous = current;
  }
  operator = op;
  previous = `${previous} ${operator}`;
  current = "";
  updateDisplay();
}

function compute() {
  if (!operator || previous === "" || current === "") return;
  const prevNumber = parseFloat(previous);
  const currNumber = parseFloat(current);
  let result;

  switch (operator) {
    case "+":
      result = prevNumber + currNumber;
      break;
    case "-":
      result = prevNumber - currNumber;
      break;
    case "*":
      result = prevNumber * currNumber;
      break;
    case "/":
      result = currNumber === 0 ? "Error" : prevNumber / currNumber;
      break;
    default:
      return;
  }

  previous = `${prevNumber} ${operator} ${currNumber} =`;
  current = String(result);
  operator = null;
  justCalculated = true;
  updateDisplay();
}

function clearAll() {
  current = "0";
  previous = "";
  operator = null;
  justCalculated = false;
  updateDisplay();
}

function deleteDigit() {
  if (justCalculated) {
    current = "0";
    justCalculated = false;
    return updateDisplay();
  }
  if (current.length <= 1) {
    current = "0";
  } else {
    current = current.slice(0, -1);
  }
  updateDisplay();
}

// Button click support
keys.addEventListener("click", (e) => {
  const btn = e.target;
  if (btn.tagName !== "BUTTON") return;

  const action = btn.dataset.action;
  const value = btn.textContent;

  if (!action) {
    appendNumber(value);
  } else if (action === "operator") {
    chooseOperator(value);
  } else if (action === "equals") {
    compute();
  } else if (action === "clear") {
    clearAll();
  } else if (action === "delete") {
    deleteDigit();
  }
});




function handleKeyboard(e) {
  const key = e.key;

  if ((key >= "0" && key <= "9") || key === ".") {
    appendNumber(key);
  }

  if (key === "+" || key === "-" || key === "*" || key === "/") {
    chooseOperator(key);
  }

  if (key === "Enter" || key === "=") {
    e.preventDefault();
    compute();
  }

  if (key === "Backspace") {
    deleteDigit();
  }

  if (key === "Escape") {
    clearAll();
  }
}

window.addEventListener("keydown", handleKeyboard);
