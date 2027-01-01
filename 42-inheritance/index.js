// Lesson 42 - Inheritance

class Animal {
  alive = true;
  eat() {
    console.log(`${this.name} đang ăn`);
  }
  sleep() {
    console.log(`${this.name} đang ngủ`);
  }
}

class Rabbit extends Animal {
  name = "Thỏ";
  run() {
    console.log(`${this.name} đang chạy`);
  }
}
class Fish extends Animal {
  name = "Cá";
  swim() {
    console.log(`${this.name} đang bơi`);
  }
}

const rabbit = new Rabbit();
const fish = new Fish();
rabbit.eat();
rabbit.run();
fish.swim();
