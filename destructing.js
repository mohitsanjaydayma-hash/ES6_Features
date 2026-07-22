// Task 1
const colors = ['red', 'green', 'blue'];
const [primary, ...others] = colors;
console.log(primary);
console.log(others);

// Task 2
const user = { name: 'Ana', age: 28 };
const { name, country = 'N/A' } = user;
console.log(name);
console.log(country);

// Task 3
const area = ({ width, height }) => width * height;
console.log(area({ width: 3, height: 4 }));