// Interfaces in TypeScript

// Basic Interface
interface Person {
  name: string;
  age: number;
  email?: string; // Optional property
}

let person1: Person = {
  name: "Alice",
  age: 30,
  email: "alice@example.com"
};

let person2: Person = {
  name: "Bob",
  age: 25
};

console.log("Person 1:", person1);
console.log("Person 2:", person2);

// Interface with methods
interface Animal {
  name: string;
  makeSound(): void;
}

class AnimalDog implements Animal {
  name: string;

  constructor(name: string) {
    this.name = name;
  }

  makeSound(): void {
    console.log(`${this.name} says: Woof!`);
  }
}

let animalDog = new AnimalDog("Buddy");
animalDog.makeSound();

// Extending interfaces
interface Employee extends Person {
  employeeId: number;
  department: string;
}

let employee: Employee = {
  name: "Charlie",
  age: 28,
  email: "charlie@company.com",
  employeeId: 12345,
  department: "Engineering"
};

console.log("Employee:", employee);

// Interface for function types
interface MathOperation {
  (x: number, y: number): number;
}

let addOperation: MathOperation = (x, y) => x + y;
let multiplyOperation: MathOperation = (x, y) => x * y;

console.log("Add:", addOperation(5, 3));
console.log("Multiply:", multiplyOperation(5, 3));

// Indexable types
interface StringArray {
  [index: number]: string;
}

let myArray: StringArray = ["Hello", "World"];
console.log("Array:", myArray[0], myArray[1]);