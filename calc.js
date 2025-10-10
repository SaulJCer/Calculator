let storedValues = [];
let pastOperations = [];
let pastResults = [];

let doAnotherOperation = false;

const operationValues = [];

let number1 = "";
let number2 = "";
let currentOperation = '';
let lastOperation; // this is for the case when they press the equal button again after entering a number

let didUserInputANumber = true;


// Think about using and array that will have set places for
// values such as [operation, firstNum, secondNum];


const calculatorDisplay = document.querySelector('#calculatorDisplay');



// refernces to operations buttons

const divideButton = document.querySelector("#divideBtn");
const multiplyButton = document.querySelector("#multiplyBtn");
const subtractButton = document.querySelector("#subtractBtn");
const addButton = document.querySelector("#addBtn");
const resultButton = document.querySelector('#resultBtn');
const allButtons = [divideButton, multiplyButton, subtractButton, addButton, resultButton];

const clearButton = document.querySelector('#clearButton');

// using result button is a place holder, so when it changes when it refernces currentButtonClicked it will ot give and error.;
let currentButtonClicked = resultButton;
// button event listners

;

calculatorDisplay.addEventListener('input', () => {
    didUserInputANumber = false;
    //  console.log('event activated')
})

calculatorDisplay.addEventListener('click', () => {
    // clears display so user can put next value 
    calculatorDisplay.value = '';
   
})

function updateCalculatorValues (operationClicked, operationButton) {
   if(didUserInputANumber) {
        console.log(didUserInputANumber);
        return alert('enter a number, even if its the same number');
   }

//    currentOperation = operationClicked;
   if (doAnotherOperation) {
        number2 = calculatorDisplay.value;
        console.log(`${number1} ${currentOperation} ${number2}`)
        number1 = doOperation(currentOperation, number1, number2);
        calculatorDisplay.value = number1; 
        currentOperation = operationClicked;
    }
    else {
        number1 = calculatorDisplay.value; 
        calculatorDisplay.value = '';
        currentOperation = operationClicked;
        doAnotherOperation = true;
    }
    changeButtonClicked(operationButton);
    didUserInputANumber = true;
}

function changeButtonClicked(clickedButton) {
    currentButtonClicked.style.backgroundColor = "lightgray";
    clickedButton.style.backgroundColor = "#90D5FF";
    currentButtonClicked = clickedButton;
}



divideButton.addEventListener("click", () => {
    if (calculatorDisplay.value === '' && number2 === '') {
        return alert('please enter a value');
    }
    if (currentOperation === '' && doAnotherOperation) {
        currentOperation = '/';
    }
    updateCalculatorValues('/', divideButton);
    

})

multiplyButton.addEventListener("click", () => {
    if (calculatorDisplay.value === '' && number2 === '') {
        return alert('please enter a value');
    }
    if (currentOperation === '' && doAnotherOperation) {
        currentOperation = "*";
    }
    updateCalculatorValues('*', multiplyButton);
    // changeButtonClicked(multiplyButton);
})

addButton.addEventListener("click", () => {
    if (calculatorDisplay.value === '' && number2 === '') {
        return alert('please enter a value');
    }
    if (currentOperation === '' && doAnotherOperation) {
        currentOperation = '+';
    }
    updateCalculatorValues("+", addButton);
})

subtractButton.addEventListener("click", () => {
    if (calculatorDisplay.value === '' && number2 === '') {
        return alert('please enter a value');
    }
    if (currentOperation === '' && doAnotherOperation) {
        currentOperation = "-";
    }
    updateCalculatorValues('-', subtractButton);
})


resultButton.addEventListener("click", () => {
    if (currentOperation === '') {
        currentOperation = lastOperation;
    }
    if (calculatorDisplay.value === '') {
        return alert('please enter a value');
    }
    if( (number1 === "") || (number2 === "") && (calculatorDisplay.value === '') || (currentOperation === '') ) {
        return alert('Make sure to add numbers for the operation');
    }
    updateCalculatorValues(currentOperation, resultButton);
    lastOperation = currentOperation;
    didUserInputANumber = false;
    currentOperation = '';
    doAnotherOperation = true;
    number2 = "";
})

clearButton.addEventListener("click", () => {
    number1 = "";
    number2 = "";
    currentOperation = '';
    lastOperation = "";
    didUserInputANumber = true;
    // doAnotherOperation = false;
    calculatorDisplay.value = '';
    for (button in allButtons) {
        allButtons[button].style.backgroundColor = "lightgrey";
    }

})

// event listners for user inputs
// operatorOption.addEventListener("change", () => {

//     operator.textContent = operatorOption.value;
//     console.log(operator.textContent);
    
// })




// Calculator Functions

function add(num1, num2) {
    num1 = parseInt(num1);
    num2 = parseInt(num2);
    return (num1 + num2);
};

function subtract(num1, num2) {
    num1 = parseInt(num1);
    num2 = parseInt(num2);
    return (num1 - num2);
};

function multiply(num1, num2) {
    num1 = parseInt(num1);
    num2 = parseInt(num2);
    return (num1 * num2);
};

function divide(num1, num2) {
    num1 = parseInt(num1);
    num2 = parseInt(num2);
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
