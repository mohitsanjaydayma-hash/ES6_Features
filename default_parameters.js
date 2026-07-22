// Task 1
const greet = (name = 'friend') => name;
console.log(greet());
console.log(greet('Sam'));
console.log(greet(''));

// Task 2
const rectangle = (w, h = w) => `${w}x${h}`;
console.log(rectangle(5));

// Task 3
const timestamp = (label, time = Date.now()) => `${label}: ${time}`;
console.log(timestamp('first'));
console.log(timestamp('second'));