// Type Assertions and Type Guards in TypeScript

// Type Assertions
let someValue: any = "this is a string";
let strLength: number = (someValue as string).length;
console.log("String length:", strLength);

// Alternative syntax
let strLength2: number = (<string>someValue).length;
console.log("String length 2:", strLength2);

// Type Guards
function isString(value: any): value is string {
  return typeof value === "string";
}

function isNumber(value: any): value is number {
  return typeof value === "number";
}

function printValue(value: string | number) {
  if (isString(value)) {
    console.log("String value:", value.toUpperCase());
  } else if (isNumber(value)) {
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

function makeSound(animal: GuardDog | Cat) {
  if (animal instanceof GuardDog) {
    animal.bark();
  } else {
    animal.meow();
  }
}

let guardDog = new GuardDog();
let cat = new Cat();
makeSound(guardDog);
makeSound(cat);

// in operator
interface InterfaceA {
  a: number;
}

interface InterfaceB {
  b: number;
}

function pickAB(obj: InterfaceA | InterfaceB) {
  if ("a" in obj) {
    console.log("A:", (obj as InterfaceA).a);
  } else {
    console.log("B:", (obj as InterfaceB).b);
  }
}

pickAB({ a: 1 });
pickAB({ b: 2 });

// Custom type guard with interface
interface Fish {
  swim(): void;
}

interface Bird {
  fly(): void;
}

function isFish(pet: Fish | Bird): pet is Fish {
  return (pet as Fish).swim !== undefined;
}

function movePet(pet: Fish | Bird) {
  if (isFish(pet)) {
    pet.swim();
  } else {
    pet.fly();
  }
}

// Note: Actual implementation would need proper type checking
// This is a simplified example

// Type assertion with unknown
function assertIsString(value: unknown): asserts value is string {
  if (typeof value !== "string") {
    throw new Error("Value is not a string");
  }
}

function processString(value: unknown) {
  assertIsString(value);
  console.log("Processed string:", value.toUpperCase());
}

processString("test");
// processString(123); // Would throw error