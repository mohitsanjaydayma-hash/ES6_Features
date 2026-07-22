// Task 1
const x = 1, y = 2;
const point = { x, y };
console.log(point);

// Task 2
const person = {
  name: 'Mohit',
  describe() {
    return `Hi, I'm ${this.name}`;
  }
};
console.log(person.describe());

// Task 3
const makeEntry = (key, value) => ({ [key]: value });
console.log(makeEntry('age', 30));