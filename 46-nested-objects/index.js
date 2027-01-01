// Lesson 46 - Nested objects

class Address {
  constructor(street, city, country) {
    this.street = street;
    this.city = city;
    this.country = country;
  }
}

class Person {
  constructor(name, age, ...address) {
    this.name = name;
    this.age = age;
    this.address = new Address(...address);
  }
}

const person1 = new Person(
  "SpongeBob",
  30,
  "124 Conch St.",
  "Bikini Bottom",
  "Int. Waters",
);
console.log(person1.name);
console.log(person1.address.street);
console.log(person1.address.city);
