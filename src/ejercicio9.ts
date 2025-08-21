class Car {
  private make: string;

  constructor(make: string) {
    this.make = make;
  }

  drive(): void {
    console.log(`Driving a ${this.make}`);
  }

  getMake(): string {
    return this.make;
  }
}

let car = new Car("Ford");
car.drive();
console.log(car.getMake());
