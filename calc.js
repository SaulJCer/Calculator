let storedValues = [];
let pastOperations = [];
let pastResults = [];

// these are for the display anc calculator to use for operation
const number1 = document.querySelector('#firstNumber');
const number2 = document.querySelector('#secondNumber');
const operator = document.querySelector('#operator');
const endResult = document.querySelector('#endResult');

// user inputs
const operatorOption = document.querySelector('#operatorSelector');
const userInput1 = document.querySelector("#userFirstNumber");
const userInput2 = document.querySelector("#userSecondNumber")

// buttons for users numbers
const number1Button = document.querySelector('#firstNumberButton');
const number2Button = document.querySelector('#secondNumberButton');
const doOperationButton = document.querySelector("#doOperationButton");

// event listners for user inputs
number1Button.addEventListener("click", () => {
    tempUserValue = parseInt(userInput1.value);
    if (isNaN(tempUserValue)) {
        userInput1.value = '';
        return alert("Enter a number. Try again");
    } 
    number1.textContent = tempUserValue;
    userInput1.value = '';
    
})

number2Button.addEventListener("click", () => {
    tempUserValue = parseInt(userInput2.value);
    if (isNaN(tempUserValue)) {
        userInput2.value = '';
        return alert("Enter a number. Try again");
    } 
    number2.textContent = tempUserValue;
    userInput2.value = '';
})

operatorOption.addEventListener("change", () => {

    operator.textContent = operatorOpti7on.value;
    console.log(operator.textContent);
    
})

doOperationButton.addEventListener("click", () => {
    let tempOperation = operator.textContent;
    let tempNumber1 = parseInt(number1.textContent);
    let tempNumber2 = parseInt(number2.textContent);
    let result = doOperation(tempOperation, tempNumber1, tempNumber2);
    pastResults.push(result);
    let endStatment = `${tempNumber1} ${tempOperation} ${tempNumber2} = ${result}`;
    endResult.textContent = endStatment;
    pastOperations.push(endStatment);
    // clears the page of previous numbers
    number1.textContent = '';
    number2.textContent = '';
    operator.textContent = '';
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
