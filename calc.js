
// these are for the display anc calculator to use for operation
const number1 = document.querySelector('#firstNumber');
const number2 = document.querySelector('#secondNumber');
const operator = document.querySelector('#operator');

// user inputs
const operatorOption = document.querySelector('#operatorSelector');
const userInput1 = document.querySelector("#userFirstNumber");
const userInput2 = document.querySelector("#userSecondNumber")

// buttons for users numbers
const number1Button = document.querySelector('#firstNumberButton');
const number2Button = document.querySelector('#secondNumberButton');


// event listners for user inputs
number1Button.addEventListener("click", () => {
    number1.textContent = userInput1.value;
})

number2Button.addEventListener("click", () => {
    number2.textContent = userInput2.value;
})

operatorOption.addEventListener("change", () => {
    operator.textContent = operatorOption.value;
})


function add(num1, num2) {
    return (num1 + num2);
};

function subtract(num1, num2) {
    return (num1 - num2);
};

function multiply(num1, num2) {
    return (num1 * num2);
};

function divide(num1, num2) {
    return (num1 / num2);
};

function doOperation(operator, num1, num2) {
    if (operator === "+") {
        return add(num1,num2);
    }
    else if(operator === "-") {
        return subtract(num1,num2);
    }
    else if(operator === "/") {
        return divide(num1,num2);
    }
    else if(operator === "*") {
        return multiply(num1,num2);
    }
    return "error";
};

