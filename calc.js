let storedValues = [];
let pastOperations = [];
let pastResults = [];

let doAnotherOperation = false;

const operationValues = []

let number1;
let number2;
let currentOperation;



// Think about using and array that will have set places for
// values such as [operation, firstNum, secondNum];


const calculatorDisplay = document.querySelector('#calculatorDisplay');

// refernces to operations buttons
const allButtons = document.querySelectorAll('.calculatorButtons')
const divideButton = document.querySelector("#divideBtn");
const multiplyButton = document.querySelector("#multiplyBtn");
const subtractButton = document.querySelector("#subtractBtn");
const addButton = document.querySelector("#addBtn");
const resultButton = document.querySelector('#resultBtn');

const clearButton = document.querySelector('#clearButton');

// using result button is a place holder, so when it changes when it refernces currentButtonClicked it will ot give and error.;
let currentButtonClicked = resultButton;
// button event listners

;



calculatorDisplay.addEventListener('click', () => {
    // clears display so user can put next value 
    calculatorDisplay.value = '';
})

divideButton.addEventListener("click", () => {
    currentButtonClicked.style.backgroundColor = "lightgray";
    divideButton.style.backgroundColor = "#90D5FF";
    currentButtonClicked = divideButton;
    if (doAnotherOperation) {
        number2 = calculatorDisplay.value;
        number1 = doOperation(currentOperation, number1, number2);
        console.log(number1);
        calculatorDisplay.value = number1; 
        
    }
    else {
        number1 = calculatorDisplay.value; 
        calculatorDisplay.value = '';
        currentOperation = '/';
        doAnotherOperation = true;
    }

})

multiplyButton.addEventListener("click", () => {
    currentButtonClicked.style.backgroundColor = "lightgray";
    multiplyButton.style.backgroundColor = "#90D5FF";
    currentButtonClicked = multiplyButton;
})

addButton.addEventListener("click", () => {
    currentButtonClicked.style.backgroundColor = "lightgray";
    addButton.style.backgroundColor = "#90D5FF";
    currentButtonClicked = addButton;
})

subtractButton.addEventListener("click", () => {
    currentButtonClicked.style.backgroundColor = "lightgray";
    subtractButton.style.backgroundColor = "#90D5FF";
    currentButtonClicked = subtractButton;
})


resultButton.addEventListener("click", () => {
    currentButtonClicked.style.backgroundColor = "lightgray";
    resultButton.style.backgroundColor = "#90D5FF";
    currentButtonClicked = resultButton;
    number2 = calculatorDisplay.value;
    calculatorDisplay.value = doOperation(currentOperation, number1, number2);
})

// event listners for user inputs
// operatorOption.addEventListener("change", () => {

//     operator.textContent = operatorOption.value;
//     console.log(operator.textContent);
    
// })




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
