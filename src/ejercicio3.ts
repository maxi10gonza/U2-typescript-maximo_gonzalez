interface Person {
    firstName: string;
    lastName: string;
}

let person: Person = {
    firstName: "Maximo",
    lastName: "Gonzalez"
}

console.log(`Nombre: ${person.firstName}, Apellido: ${person.lastName}`);