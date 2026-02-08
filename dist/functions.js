"use strict";
// Functions in TypeScript
// Basic function
function greet(name) {
    return `Hello, ${name}!`;
}
console.log(greet("World"));
// Function with optional parameters
function greetOptional(name, greeting) {
    if (greeting) {
        return `${greeting}, ${name}!`;
    }
    return `Hello, ${name}!`;
}
console.log(greetOptional("Alice"));
console.log(greetOptional("Bob", "Hi"));
// Function with default parameters
function greetDefault(name, greeting = "Hello") {
    return `${greeting}, ${name}!`;
}
console.log(greetDefault("Charlie"));
console.log(greetDefault("David", "Hey"));
// Rest parameters
function sum(...numbers) {
    return numbers.reduce((total, num) => total + num, 0);
}
console.log("Sum:", sum(1, 2, 3, 4, 5));
// Arrow functions
const multiplyFunc = (x, y) => x * y;
console.log("Multiply:", multiplyFunc(3, 4));
function formatValue(value) {
    if (typeof value === "string") {
        return `"${value}"`;
    }
    else if (typeof value === "number") {
        return value.toFixed(2);
    }
    else if (typeof value === "boolean") {
        return value ? "true" : "false";
    }
    return String(value);
}
console.log("String:", formatValue("Hello"));
console.log("Number:", formatValue(3.14159));
console.log("Boolean:", formatValue(true));
// Generic functions
function identityFunc(arg) {
    return arg;
}
console.log("Identity string:", identityFunc("test"));
console.log("Identity number:", identityFunc(42));
// Higher-order functions
function applyOperation(x, y, operation) {
    return operation(x, y);
}
const addFunc = (a, b) => a + b;
const subtract = (a, b) => a - b;
console.log("Add:", applyOperation(10, 5, addFunc));
console.log("Subtract:", applyOperation(10, 5, subtract));
