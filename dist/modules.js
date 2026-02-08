"use strict";
// Modules in TypeScript
Object.defineProperty(exports, "__esModule", { value: true });
exports.pi = exports.Calculator = exports.counter = exports.PI = void 0;
exports.incrementCounter = incrementCounter;
exports.getCircumference = getCircumference;
// Exporting variables
exports.PI = 3.14159;
exports.counter = 0;
// Exporting functions
function incrementCounter() {
    exports.counter++;
}
function getCircumference(radius) {
    return 2 * exports.PI * radius;
}
// Exporting classes
class Calculator {
    add(x, y) {
        return x + y;
    }
    subtract(x, y) {
        return x - y;
    }
}
exports.Calculator = Calculator;
// Default export
class Circle {
    constructor(radius) {
        this.radius = radius;
    }
    area() {
        return exports.PI * this.radius * this.radius;
    }
}
exports.default = Circle;
// Re-exporting
var math_constants_1 = require("./math-constants");
Object.defineProperty(exports, "pi", { enumerable: true, get: function () { return math_constants_1.PI; } });
// Example usage (normally this would be in another file)
console.log("PI:", exports.PI);
incrementCounter();
console.log("Counter:", exports.counter);
console.log("Circumference:", getCircumference(5));
let calc = new Calculator();
console.log("Add:", calc.add(10, 5));
let circle = new Circle(10);
console.log("Circle area:", circle.area());
