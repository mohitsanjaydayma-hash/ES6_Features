// Task 1
const scores = { a: 1, b: 2 };
const doubled = Object.fromEntries(
  Object.entries(scores).map(([key, value]) => [key, value * 2])
);
console.log(doubled);
console.log(scores);

// Task 2
const people = [
  { name: 'Ana', age: 28 },
  { name: 'Sam', age: 15 },
  { name: 'Raj', age: 20 },
  { name: 'Zoe', age: 17 }
];
const adultNames = people.filter(person => person.age > 18).map(person => person.name);
console.log(adultNames);

// Task 3
const items = [
  { name: 'Pen', inStock: true },
  { name: 'Pencil', inStock: false },
  { name: 'Eraser', inStock: true }
];
const anyInStock = items.some(item => item.inStock);
const allInStock = items.every(item => item.inStock);
console.log(anyInStock);
console.log(allInStock);