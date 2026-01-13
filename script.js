// Access display
let display = document.getElementById("display");

// Append value to display
function append(value) {
    display.value += value;
}

// Clear display
function clearDisplay() {
    display.value = "";
}

// Calculate expression
function calculate() {
    try {
        display.value = eval(display.value);
    } catch (error) {
        alert("Invalid calculation");
    }
}

// Square of number
function square() {
    if (display.value !== "") {
        display.value = display.value * display.value;
    }
}
