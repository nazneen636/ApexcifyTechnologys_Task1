const display = document.querySelector("#display");
const buttons = document.querySelectorAll(".button");

let string = "";
let memory = 0;

function calculate(expr) {
  try {
    return Function(`return ${expr.replace("%", "/100")}`)();
  } catch {
    return "Error";
  }
}

// Handle button clicks
buttons.forEach((button) => {
  button.addEventListener("click", () => {
    const btn = button.innerText.trim();

    switch (btn) {
      case "=":
        string = calculate(string).toString();
        display.value = string;
        string = "";
        break;
      case "AC":
        string = "";
        display.value = "";
        break;
      case "DEL":
        string = string.slice(0, -1);
        display.value = string;
        break;
      case "M+":
        memory += parseFloat(display.value) || 0;
        string = "";
        display.value = "";
        break;
      case "M-":
        memory -= parseFloat(display.value) || 0;
        string = "";
        display.value = "";
        break;
      case "MR":
        display.value = memory;
        string = memory.toString();
        break;
      default:
        string += btn;
        display.value = string;
        break;
    }
  });
});

// Keyboard
document.addEventListener("keydown", (e) => {
  const key = e.key;

  if (!isNaN(key) || key === ".") {
    string += key;
    display.value = string;
  } else if (key === "+" || key === "-" || key === "*" || key === "/") {
    string += key;
    display.value = string;
  } else if (key === "Enter") {
    e.preventDefault();
    string = calculate(string).toString();
    display.value = string;
    string = "";
  } else if (key === "Backspace") {
    string = string.slice(0, -1);
    display.value = string;
  } else if (key === "Escape") {
    string = "";
    display.value = "";
  }
});
