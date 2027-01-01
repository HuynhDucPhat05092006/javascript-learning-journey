// Lesson 55 - ES6 Modules

import { PI, getCircumference, getArea, getVolume } from "./mathUtil.js";

console.log("PI:", PI);
console.log("Chu vi:", getCircumference(10).toFixed(2) + "cm");
console.log("Diện tích:", getArea(10).toFixed(2) + "cm^2");
console.log("Thể tích:", getVolume(10).toFixed(2) + "cm^3");
