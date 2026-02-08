"use strict";
// Classes in TypeScript
// Basic Class
class Car {
    constructor(make, model, year) {
        this.make = make;
        this.model = model;
        this.year = year;
    }
    getDescription() {
        return `${this.year} ${this.make} ${this.model}`;
    }
}
let myCar = new Car("Toyota", "Camry", 2020);
console.log("Car:", myCar.getDescription());
// Access Modifiers
class BankAccount {
    constructor(initialBalance, accountNumber) {
        this.balance = initialBalance;
        this.accountNumber = accountNumber;
    }
    deposit(amount) {
        this.balance += amount;
    }
    getBalance() {
        return this.balance;
    }
}
class SavingsAccount extends BankAccount {
    constructor(initialBalance, accountNumber, interestRate) {
        super(initialBalance, accountNumber);
        this.interestRate = interestRate;
    }
    addInterest() {
        let interest = this.getBalance() * this.interestRate;
        this.deposit(interest);
    }
}
let savings = new SavingsAccount(1000, "123456", 0.05);
savings.addInterest();
console.log("Savings Balance:", savings.getBalance());
// Static members
class MathUtils {
    static calculateCircumference(radius) {
        return 2 * this.PI * radius;
    }
}
MathUtils.PI = 3.14159;
console.log("PI:", MathUtils.PI);
console.log("Circumference:", MathUtils.calculateCircumference(5));
// Abstract classes
class AbstractShape {
    getDescription() {
        return `Area: ${this.getArea()}`;
    }
}
class ShapeCircle extends AbstractShape {
    constructor(radius) {
        super();
        this.radius = radius;
    }
    getArea() {
        return Math.PI * this.radius * this.radius;
    }
}
let shapeCircle = new ShapeCircle(10);
console.log("Circle:", shapeCircle.getDescription());
