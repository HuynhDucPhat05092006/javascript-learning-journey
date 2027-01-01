// Lesson 41 - STATIC keyword

class User {
  static userCount = 0;

  constructor(username) {
    this.username = username;
    User.userCount++;
  }
  sayHello() {
    console.log(`Xin chào, username của tôi là ${this.username}`);
  }
  static getUserCount() {
    console.log(`Hiện có ${User.userCount} người dùng đang online`);
  }
}

const user1 = new User("SpongeBob");
const user2 = new User("Patrick");
const user3 = new User("Sandy");

user1.sayHello();
User.getUserCount();
