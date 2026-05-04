console.log('Hello World!');
let display = document.getElementById("display");

// Button press
function press(value) {
  if (display.value === "0") {
    display.value = value;
  } else {
    display.value += value;
  }
}

// Calculate
function calculate() {
  try {
    let exp = display.value;

    // Symbols convert
    exp = exp.replace(/×/g, "*")
             .replace(/÷/g, "/");

    // Percent fix (number% → number/100)
    exp = exp.replace(/(\d+(\.\d+)?)%/g, "($1/100)");

    let result = eval(exp);

    // Error check
    if (!isFinite(result)) {
      display.value = "Error";
    } else {
      display.value = result;
    }

  } catch {
    display.value = "Error";
  }
}

// C button (last delete)
function clearDisplay() {
  display.value = display.value.slice(0, -1);

  if (display.value === "") {
    display.value = "0";
  }
}

// AC button (full clear)
function clearAll() {
  display.value = "0";
}