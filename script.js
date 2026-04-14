let a = 10;
let b = 20;

[a, b] = [b, a];

console.log("After swap:");
console.log("a =", a);
console.log("b =", b);


function getMinMax(...arr) {
  let max = Math.max(...arr);
  let min = Math.min(...arr);

  return { max, min };
}

let result = getMinMax(10, 5, 20, 3, 8);

console.log("\nMin & Max:");
console.log("Max:", result.max);
console.log("Min:", result.min);


let fruits = ["apple", "strawberry", "banana", "orange", "mango"];

// a) التأكد إن كل العناصر string
let allStrings = fruits.every(item => typeof item === "string");
console.log("\nAll elements are strings:", allStrings);

let someStartWithA = fruits.some(item => item.startsWith("a"));
console.log("Some elements start with 'a':", someStartWithA);


let filtered = fruits.filter(item =>
  item.startsWith("b") || item.startsWith("s")
);
console.log("Filtered fruits (b or s):", filtered);


let likedFruits = fruits.map(item => `I like ${item}`);
console.log("Liked fruits:", likedFruits);


console.log("\nUsing forEach:");
likedFruits.forEach(item => console.log(item));