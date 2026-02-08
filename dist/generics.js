"use strict";
// Generics in TypeScript
// Generic function
function identity(arg) {
    return arg;
}
let output1 = identity("myString");
let output2 = identity(100);
console.log("String identity:", output1);
console.log("Number identity:", output2);
let myIdentity = identity;
console.log("Generic interface:", myIdentity(42));
// Generic class
class GenericNumber {
    constructor(zeroValue, add) {
        this.zeroValue = zeroValue;
        this.add = add;
    }
}
let myGenericNumber = new GenericNumber(0, (x, y) => x + y);
console.log("Generic class add:", myGenericNumber.add(5, 10));
function loggingIdentity(arg) {
    console.log("Length:", arg.length);
    return arg;
}
loggingIdentity({ length: 10, value: 3 });
loggingIdentity([1, 2, 3]);
// Using type parameters in generic constraints
function getProperty(obj, key) {
    return obj[key];
}
let x = { a: 1, b: 2, c: 3, d: 4 };
console.log("Property a:", getProperty(x, "a"));
console.log("Property d:", getProperty(x, "d"));
// Generic classes with constraints
class DataStorage {
    constructor() {
        this.data = [];
    }
    addItem(item) {
        this.data.push(item);
    }
    removeItem(item) {
        this.data = this.data.filter(i => i !== item);
    }
    getItems() {
        return [...this.data];
    }
}
let textStorage = new DataStorage();
textStorage.addItem("Hello");
textStorage.addItem("World");
console.log("Text storage:", textStorage.getItems());
let numberStorage = new DataStorage();
numberStorage.addItem(1);
numberStorage.addItem(2);
console.log("Number storage:", numberStorage.getItems());
