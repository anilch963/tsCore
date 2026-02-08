// Modules in TypeScript

// Exporting variables
export const PI = 3.14159;
export let counter = 0;

// Exporting functions
export function incrementCounter() {
  counter++;
}

export function getCircumference(radius: number) {
  return 2 * PI * radius;
}

// Exporting classes
export class Calculator {
  add(x: number, y: number): number {
    return x + y;
  }

  subtract(x: number, y: number): number {
    return x - y;
  }
}

// Exporting interfaces
export interface Shape {
  area(): number;
}

// Default export
export default class Circle implements Shape {
  radius: number;

  constructor(radius: number) {
    this.radius = radius;
  }

  area(): number {
    return PI * this.radius * this.radius;
  }
}

// Re-exporting
export { PI as pi } from "./math-constants";

// Example usage (normally this would be in another file)
console.log("PI:", PI);
incrementCounter();
console.log("Counter:", counter);
console.log("Circumference:", getCircumference(5));

let calc = new Calculator();
console.log("Add:", calc.add(10, 5));

let circle = new Circle(10);
console.log("Circle area:", circle.area());