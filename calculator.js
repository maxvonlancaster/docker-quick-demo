function addTwoNumbers(num1, num2) {
    return num1 + num2;
}

function subtractTwoNumbers(num1, num2) {
    return num1 - num2;
}   

function multiplyTwoNumbers(num1, num2) {
    return num1 * num2;
}

function divideTwoNumbers(num1, num2) {
    if (num2 === 0) {
        throw new Error("Cannot divide by zero");
    }
    return num1 / num2;
}

// module.exports = {
//     addTwoNumbers,
//     subtractTwoNumbers, 
//     multiplyTwoNumbers,
//     divideTwoNumbers
// };

export { addTwoNumbers, subtractTwoNumbers, multiplyTwoNumbers, divideTwoNumbers };