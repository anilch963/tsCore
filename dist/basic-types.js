"use strict";
// Basic Types in TypeScript
// String
let personName = "John Doe";
console.log("Name:", personName);
// Number
let age = 30;
console.log("Age:", age);
// Boolean
let isStudent = false;
console.log("Is Student:", isStudent);
// Array
let hobbies = ["reading", "coding", "gaming"];
console.log("Hobbies:", hobbies);
// Tuple
let person = ["Alice", 25];
console.log("Person:", person);
// Enum
var BasicColor;
(function (BasicColor) {
    BasicColor[BasicColor["Red"] = 0] = "Red";
    BasicColor[BasicColor["Green"] = 1] = "Green";
    BasicColor[BasicColor["Blue"] = 2] = "Blue";
})(BasicColor || (BasicColor = {}));
let favoriteColor = BasicColor.Blue;
console.log("Favorite Color:", favoriteColor);
// Any
let randomValue = "anything";
randomValue = 42;
console.log("Random Value:", randomValue);
// Void
function logMessage(message) {
    console.log(message);
}
logMessage("Hello, TypeScript!");
// Null and Undefined
let nullValue = null;
let undefinedValue = undefined;
console.log("Null:", nullValue, "Undefined:", undefinedValue);
// Never
function throwError(message) {
    throw new Error(message);
}
// throwError("This will never return"); // Uncomment to see
// Object
let user = { name: "Bob", age: 35 };
console.log("User:", user);
