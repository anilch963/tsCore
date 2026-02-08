"use strict";
// Interfaces in TypeScript
let person1 = {
    name: "Alice",
    age: 30,
    email: "alice@example.com"
};
let person2 = {
    name: "Bob",
    age: 25
};
console.log("Person 1:", person1);
console.log("Person 2:", person2);
class AnimalDog {
    constructor(name) {
        this.name = name;
    }
    makeSound() {
        console.log(`${this.name} says: Woof!`);
    }
}
let animalDog = new AnimalDog("Buddy");
animalDog.makeSound();
let employee = {
    name: "Charlie",
    age: 28,
    email: "charlie@company.com",
    employeeId: 12345,
    department: "Engineering"
};
console.log("Employee:", employee);
let addOperation = (x, y) => x + y;
let multiplyOperation = (x, y) => x * y;
console.log("Add:", addOperation(5, 3));
console.log("Multiply:", multiplyOperation(5, 3));
let myArray = ["Hello", "World"];
console.log("Array:", myArray[0], myArray[1]);
