let { addTwoNumbers, subtractTwoNumbers, multiplyTwoNumbers, divideTwoNumbers } = require('./calculator.js');

describe('Calculator functions', () => {
    test('adds 1 + 2 to equal 3', () => {
        expect(addTwoNumbers(1, 2)).toBe(3);
    });

    test('subtracts 5 - 3 to equal 2', () => {
        expect(subtractTwoNumbers(5, 3)).toBe(2);
    });

    test('multiplies 4 * 6 to equal 24', () => {
        expect(multiplyTwoNumbers(4, 6)).toBe(24);
    });

    test('divides 10 / 2 to equal 5', () => {
        expect(divideTwoNumbers(10, 2)).toBe(5);
    });

    test('divides by zero to throw error', () => {
        expect(() => divideTwoNumbers(10, 0)).toThrow("Cannot divide by zero");
    });
});