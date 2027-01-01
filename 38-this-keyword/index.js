// Lesson 38 - What is THIS

const person1 = {
  name: "SpongeBob",
  favFood: "hamburgers",
  sayHello: function () {
    console.log(`Chào! Tôi là ${this.name}`);
  },
  eat: function () {
    console.log(`${this.name} đang ăn ${this.favFood}`);
  },
};

person1.sayHello();
person1.eat();
