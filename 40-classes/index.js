// Lesson 40 - Classes

class Product {
  constructor(name, price) {
    this.name = name;
    this.price = price;
  }
  displayProduct() {
    console.log(`Sản phẩm: ${this.name}`);
    console.log(`Giá: $${this.price.toFixed(2)}`);
  }
  calculateTotal(salesTax) {
    return this.price + this.price * salesTax;
  }
}

const salesTax = 0.05;
const product1 = new Product("Áo thun", 19.99);
product1.displayProduct();
const total = product1.calculateTotal(salesTax);
console.log(`Tổng tiền (gồm thuế): $${total.toFixed(2)}`);
