// Lesson 37 - JavaScript Objects

const person1 = {
  firstName: "SpongeBob",
  lastName: "SquarePants",
  age: 30,
  isEmployed: true,
  sayHello: function () {
    console.log("Chào! Tôi là SpongeBob!");
  },
  eat: function () {
    console.log("Tôi đang ăn Krabby Patty");
  },
};

const person2 = {
  firstName: "Patrick",
  lastName: "Star",
  age: 42,
  isEmployed: false,
  sayHello: () => console.log("Này, tôi là Patrick..."),
  eat: () => console.log("Tôi đang ăn thịt bò nướng, gà và pizza"),
};

person1.sayHello();
person1.eat();
person2.sayHello();
person2.eat();
