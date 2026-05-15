// const {addTwoNumbers, subtractTwoNumbers, multiplyTwoNumbers, divideTwoNumbers} = require('./calculator.js');
// import { addTwoNumbers, subtractTwoNumbers, multiplyTwoNumbers, divideTwoNumbers } from './calculator.js';

function add() {
    let num1 = parseFloat(document.getElementById("a").value);
    let num2 = parseFloat(document.getElementById("b").value);

    // let result = addTwoNumbers(num1, num2);
    let result = num1 + num2;

    document.getElementById("result").innerText = "Result: " + result;
}

function subtract() {
    let num1 = parseFloat(document.getElementById("a").value);
    let num2 = parseFloat(document.getElementById("b").value);

    // let result = subtractTwoNumbers(num1, num2);
    let result = num1 - num2;

    document.getElementById("result").innerText = "Result: " + result;
}

function multiply() {
    let num1 = parseFloat(document.getElementById("a").value);
    let num2 = parseFloat(document.getElementById("b").value);

    // let result = multiplyTwoNumbers(num1, num2);
    let result = num1 * num2;

    document.getElementById("result").innerText = "Result: " + result;
}

// // function divide() {
// //     let num1 = parseFloat(document.getElementById("a").value);
// //     let num2 = parseFloat(document.getElementById("b").value);

// //     try {
// //         let result = divideTwoNumbers(num1, num2);
// //         document.getElementById("result").innerText = "Result: " + result;
// //     } catch (error) {
// //         document.getElementById("result").innerText = "Error: " + error.message;
// //     }
// // }