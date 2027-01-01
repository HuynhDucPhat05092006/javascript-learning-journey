// Lesson 43 - SUPER keyword

class Animal {
  constructor(name, age) {
    this.name = name;
    this.age = age;
  }
  move(speed) {
    console.log(`${this.name} di chuyển với tốc độ ${speed} mph`);
  }
}

class Rabbit extends Animal {
  constructor(name, age, runSpeed) {
    super(name, age);
    this.runSpeed = runSpeed;
  }
  run() {
    console.log(`${this.name} có thể chạy`);
    super.move(this.runSpeed);
  }
}

const rabbit = new Rabbit("Thỏ", 1, 25);
rabbit.run();
