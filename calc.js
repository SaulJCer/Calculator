let storedValues = [];
let pastOperations = [];
let pastResults = [];

const operationValues = []

let number1;
let number2;
let currentOperation;


const calculatorDisplay = document.querySelector('#calculatorDisplay');

// refernces to operations buttons
const divideButton = document.querySelector("#divideBtn");
const multiplyButton = document.querySelector("#multiplyBtn");
const subtractButton = document.querySelector("subtractBtn");
const addButton = document.querySelector("#addBtn");
const resultButton = document.querySelector('#resultBtn');
// button event listners

divideButton.addEventListener("click", () => {
    number1 = calculatorDisplay.value; 
    calculatorDisplay.value = '';
    currentOperation = '/';
})

resultButton.addEventListener("click", () => {
    number2 = calculatorDisplay.value;
    calculatorDisplay.value = doOperation(currentOperation, number1, number2);
})

// event listners for user inputs
operatorOption.addEventListener("change", () => {

    operator.textContent = operatorOpti7on.value;
    console.log(operator.textContent);
    
})




// Calculator Functions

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

// Calculator Functions
