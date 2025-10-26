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
let acceptNewInput = false;


// Think about using and array that will have set places for
// values such as [operation, firstNum, secondNum];


const calculatorDisplay = document.querySelector('#calculatorDisplay');



// refernces to operations buttons

const divideButton = document.querySelector("#divideBtn");
const multiplyButton = document.querySelector("#multiplyBtn");
const subtractButton = document.querySelector("#subtractBtn");
const addButton = document.querySelector("#addBtn");
const resultButton = document.querySelector('#resultBtn');
const negativePostiveButton = document.querySelector('#negativePostiveButton');
const allButtons = [divideButton, multiplyButton, subtractButton, addButton, resultButton];

const clearButton = document.querySelector('#clearButton');
const backSpaceButton = document.querySelector("#backSpaceButton");
const decimalPointButton = document.querySelector("#decimalPointButton");

// number buttons
const number0Button = document.querySelector('#number0');
const number1Button = document.querySelector('#number1');
const number2Button = document.querySelector('#number2');
const number3Button = document.querySelector('#number3');
const number4Button = document.querySelector('#number4');
const number5Button = document.querySelector('#number5');
const number6Button = document.querySelector('#number6');
const number7Button = document.querySelector('#number7');
const number8Button = document.querySelector('#number8');
const number9Button = document.querySelector('#number9');



let currentDisplayValue;
// Number Buttons event listners

number0Button.addEventListener('click', () => {
    currentDisplayValue = (parseInt(calculatorDisplay.value));
    
    if (currentDisplayValue === number1) {
        calculatorDisplay.value = '';
    }
    
    calculatorDisplay.value = parseInt(`${calculatorDisplay.value}0`);
    didUserInputANumber = false;

})
number1Button.addEventListener('click', () => {
    if (parseInt(calculatorDisplay.value) === number1) {
        calculatorDisplay.value = '';
    }
    calculatorDisplay.value = parseInt(`${calculatorDisplay.value}1`);
    didUserInputANumber = false;

})


number2Button.addEventListener('click', () => {
    if (parseInt(calculatorDisplay.value) === number1) {
        calculatorDisplay.value = '';
    }
    calculatorDisplay.value = parseInt(`${calculatorDisplay.value}2`);
    didUserInputANumber = false;
})

number3Button.addEventListener('click', () => {
    if (parseInt(calculatorDisplay.value) === number1) {
        calculatorDisplay.value = '';
    }
    calculatorDisplay.value = parseInt(`${calculatorDisplay.value}3`);
    didUserInputANumber = false;
})

number4Button.addEventListener('click', () => {
    if (parseInt(calculatorDisplay.value) === number1) {
        calculatorDisplay.value = '';
    }
    calculatorDisplay.value = parseInt(`${calculatorDisplay.value}4`);
    didUserInputANumber = false;
})

number5Button.addEventListener('click', () => {
    if (parseInt(calculatorDisplay.value) === number1) {
        calculatorDisplay.value = '';
    }
    calculatorDisplay.value = parseInt(`${calculatorDisplay.value}5`);
    didUserInputANumber = false;
})

number6Button.addEventListener('click', () => {
    if (parseInt(calculatorDisplay.value) === number1) {
        calculatorDisplay.value = '';
    }
    calculatorDisplay.value = parseInt(`${calculatorDisplay.value}6`);
    didUserInputANumber = false;
})
number7Button.addEventListener('click', () => {
    if (parseInt(calculatorDisplay.value) === number1) {
        calculatorDisplay.value = '';
    }
    calculatorDisplay.value = parseInt(`${calculatorDisplay.value}7`);
    didUserInputANumber = false;
})
number8Button.addEventListener('click', () => {
    if (parseInt(calculatorDisplay.value) === number1) {
        calculatorDisplay.value = '';
    }
    calculatorDisplay.value = parseInt(`${calculatorDisplay.value}8`);
    didUserInputANumber = false;
})

number9Button.addEventListener('click', () => {
    if (parseInt(calculatorDisplay.value) === number1) {
        calculatorDisplay.value = '';
    }
    calculatorDisplay.value = parseInt(`${calculatorDisplay.value}9`);
    didUserInputANumber = false;
})

// Number Buttons event listners //



// using result button is a place holder, so when it changes when it refernces currentButtonClicked it will ot give and error.;
let currentButtonClicked = resultButton;
// button event listners




calculatorDisplay.addEventListener('input', () => {
    didUserInputANumber = false;
     console.log('event activated')
})

calculatorDisplay.addEventListener('click', () => {
    // clears display so user can put next value 
    if (number1 === calculatorDisplay.value){
        calculatorDisplay.value = '';
    }
    
})

function updateCalculatorValues (operationClicked, operationButton) {
   if(didUserInputANumber) {
        console.log(didUserInputANumber);
        return alert('enter a number, even if its the same number');
   }

//    currentOperation = operationClicked;
   if (doAnotherOperation) {
        number2 = calculatorDisplay.value;
        console.log(number2);
        console.log(currentOperation);
        if (((parseInt(number2)) === 0) && currentOperation === '/'){
            calculatorDisplay.value = '';
            number2 = '';
             didUserInputANumber = true;
            return alert("THE MATH OVERLOARDS SAY DO NOT DIVIDE BY ZERO, try a diffrent number")
            
        }
        console.log(`${number1} ${currentOperation} ${number2}`)
        number1 = doOperation(currentOperation, number1, number2);
        calculatorDisplay.value = number1.toFixed(3); 
        currentOperation = operationClicked;
        console.log(currentOperation);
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



// operation buttons event listners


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
    acceptNewInput = false;

    doAnotherOperation = false;
    calculatorDisplay.value = '';
    for (button in allButtons) {
        allButtons[button].style.backgroundColor = "lightgrey";
    }
   
})

let valuePlaceHolder;

negativePostiveButton.addEventListener("click", () => {
    if(calculatorDisplay.value[0] === '-') {
        valuePlaceHolder = calculatorDisplay.value.replace("-","");
        return calculatorDisplay.value = valuePlaceHolder;
    }
    calculatorDisplay.value = '-' + calculatorDisplay.value;
})


backSpaceButton.addEventListener("click", () => {
    console.log('backspace clicked');
    tempString = calculatorDisplay.value.slice(0, -1);
    calculatorDisplay.value = tempString;
})

decimalPointButton.addEventListener("click", () => {
    if (calculatorDisplay.value.includes(".")) {
        return;
    }
    calculatorDisplay.value = calculatorDisplay.value + '.';
})

// operation buttons event listners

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


// keyboard support
document.addEventListener("keydown", function(event) {
  switch(event.key) {
    case "0":
      calculatorDisplay.value = calculatorDisplay.value + 0;
      break;
    case "1":
      calculatorDisplay.value = calculatorDisplay.value + 1;
      break;
    case "2":
      calculatorDisplay.value = calculatorDisplay.value + 2;
      break;
    case "3":
      calculatorDisplay.value = calculatorDisplay.value + 3;
      break;
    case "4":
      calculatorDisplay.value = calculatorDisplay.value + 4;
      break;
    case "5":
      calculatorDisplay.value = calculatorDisplay.value + 5;
      break;
    case "5":
      calculatorDisplay.value = calculatorDisplay.value + 5;
      break;
    case "6":
      calculatorDisplay.value = calculatorDisplay.value + 6;
      break;
    case "7":
      calculatorDisplay.value = calculatorDisplay.value + 7;
      break;
    case "8":
      calculatorDisplay.value = calculatorDisplay.value + 8;
      break;
    case "9":
      calculatorDisplay.value = calculatorDisplay.value + 9;
      break;
      // operations
    case "/":
        if (calculatorDisplay.value === '' && number2 === '') {
        return alert('please enter a value');
        }
        if (currentOperation === '' && doAnotherOperation) {
            currentOperation = '/';
        }
        updateCalculatorValues('/', divideButton);
      break;
    case "*":
        if (calculatorDisplay.value === '' && number2 === '') {
        return alert('please enter a value');
        }
        if (currentOperation === '' && doAnotherOperation) {
            currentOperation = "*";
        }
        updateCalculatorValues('*', multiplyButton);
      break;
    case "-":
        if (calculatorDisplay.value === '' && number2 === '') {
            return alert('please enter a value');
        }
        if (currentOperation === '' && doAnotherOperation) {
            currentOperation = "-";
        }
        updateCalculatorValues('-', subtractButton);
      break;
    case "+":
        if (calculatorDisplay.value === '' && number2 === '') {
        return alert('please enter a value');
        }
        if (currentOperation === '' && doAnotherOperation) {
            currentOperation = '+';
        }
        updateCalculatorValues("+", addButton);
      break;
    case "=": 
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
    case ".":
            if (calculatorDisplay.value.includes(".")) {
        return;
        }
        calculatorDisplay.value = calculatorDisplay.value + '.';
    }
   

});