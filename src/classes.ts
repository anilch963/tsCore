// Classes in TypeScript

// Basic Class
class Car {
  make: string;
  model: string;
  year: number;

  constructor(make: string, model: string, year: number) {
    this.make = make;
    this.model = model;
    this.year = year;
  }

  getDescription(): string {
    return `${this.year} ${this.make} ${this.model}`;
  }
}

let myCar = new Car("Toyota", "Camry", 2020);
console.log("Car:", myCar.getDescription());

// Access Modifiers
class BankAccount {
  private balance: number;
  protected accountNumber: string;

  constructor(initialBalance: number, accountNumber: string) {
    this.balance = initialBalance;
    this.accountNumber = accountNumber;
  }

  public deposit(amount: number): void {
    this.balance += amount;
  }

  public getBalance(): number {
    return this.balance;
  }
}

class SavingsAccount extends BankAccount {
  private interestRate: number;

  constructor(initialBalance: number, accountNumber: string, interestRate: number) {
    super(initialBalance, accountNumber);
    this.interestRate = interestRate;
  }

  public addInterest(): void {
    let interest = this.getBalance() * this.interestRate;
    this.deposit(interest);
  }
}

let savings = new SavingsAccount(1000, "123456", 0.05);
savings.addInterest();
console.log("Savings Balance:", savings.getBalance());

// Static members
class MathUtils {
  static PI: number = 3.14159;

  static calculateCircumference(radius: number): number {
    return 2 * this.PI * radius;
  }
}

console.log("PI:", MathUtils.PI);
console.log("Circumference:", MathUtils.calculateCircumference(5));

// Abstract classes
abstract class AbstractShape {
  abstract getArea(): number;

  getDescription(): string {
    return `Area: ${this.getArea()}`;
  }
}

class ShapeCircle extends AbstractShape {
  radius: number;

  constructor(radius: number) {
    super();
    this.radius = radius;
  }

  getArea(): number {
    return Math.PI * this.radius * this.radius;
  }
}

let shapeCircle = new ShapeCircle(10);
console.log("Circle:", shapeCircle.getDescription());