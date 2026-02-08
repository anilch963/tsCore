// Decorators in TypeScript

// Class Decorator
function sealed(constructor: Function) {
  Object.seal(constructor);
  Object.seal(constructor.prototype);
}

@sealed
class Greeter {
  greeting: string;
  constructor(message: string) {
    this.greeting = message;
  }
  greet() {
    return "Hello, " + this.greeting;
  }
}

let greeter = new Greeter("world");
console.log("Greeting:", greeter.greet());

// Note: Method and property decorators require experimental decorator support
// This demonstrates basic decorator concepts with class decorators