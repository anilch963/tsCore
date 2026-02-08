"use strict";
// Type Assertions and Type Guards in TypeScript
// Type Assertions
let someValue = "this is a string";
let strLength = someValue.length;
console.log("String length:", strLength);
// Alternative syntax
let strLength2 = someValue.length;
console.log("String length 2:", strLength2);
// Type Guards
function isString(value) {
    return typeof value === "string";
}
function isNumber(value) {
    return typeof value === "number";
}
function printValue(value) {
    if (isString(value)) {
        console.log("String value:", value.toUpperCase());
    }
    else if (isNumber(value)) {
        console.log("Number value:", value.toFixed(2));
    }
}
printValue("hello");
printValue(42);
// instanceof type guard
class GuardDog {
    bark() {
        console.log("Woof!");
    }
}
class Cat {
    meow() {
        console.log("Meow!");
    }
}
function makeSound(animal) {
    if (animal instanceof GuardDog) {
        animal.bark();
    }
    else {
        animal.meow();
    }
}
let guardDog = new GuardDog();
let cat = new Cat();
makeSound(guardDog);
makeSound(cat);
function pickAB(obj) {
    if ("a" in obj) {
        console.log("A:", obj.a);
    }
    else {
        console.log("B:", obj.b);
    }
}
pickAB({ a: 1 });
pickAB({ b: 2 });
function isFish(pet) {
    return pet.swim !== undefined;
}
function movePet(pet) {
    if (isFish(pet)) {
        pet.swim();
    }
    else {
        pet.fly();
    }
}
// Note: Actual implementation would need proper type checking
// This is a simplified example
// Type assertion with unknown
function assertIsString(value) {
    if (typeof value !== "string") {
        throw new Error("Value is not a string");
    }
}
function processString(value) {
    assertIsString(value);
    console.log("Processed string:", value.toUpperCase());
}
processString("test");
// processString(123); // Would throw error
