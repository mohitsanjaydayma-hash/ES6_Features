// Task 1
const arr1 = [1, 2];
const arr2 = [3, 4];
const merged = [...arr1, ...arr2];
console.log(merged);
console.log(arr1, arr2);

const obj = { theme: 'dark', size: 'M' };
const updatedObj = { ...obj, size: 'L' };
console.log(updatedObj);
console.log(obj);

// Task 2
const average = (...nums) => nums.reduce((sum, n) => sum + n, 0) / nums.length;
console.log(average(2, 4, 6));

// Task 3
const { id, ...rest } = { id: 1, a: 2, b: 3 };
console.log(id);
console.log(rest);