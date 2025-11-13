const circle = require("./circle.js");

const radius = 5;
console.log(`Radius: ${radius}`);
console.log(`Circumference: ${circle.circumference(radius).toFixed(2)}`);
console.log(`Area: ${circle.area(radius).toFixed(2)}`);