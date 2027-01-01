// Lesson 60 - Element selectors

const myHeading = document.getElementById("my-heading");
myHeading.style.backgroundColor = "yellow";
myHeading.style.textAlign = "center";

const fruits = document.getElementsByClassName("fruits");
Array.from(fruits).forEach((fruit) => {
  fruit.style.backgroundColor = "lightgreen";
});

const foods = document.querySelectorAll("li");
foods.forEach((food) => {
  food.style.backgroundColor = "lightblue";
});
