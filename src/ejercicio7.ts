class Car {
    make: string = "Toyota"

    drive(): void {
        console.log(`Driving a ${this.make}`);
    }
}

let car = new Car();
car.drive();